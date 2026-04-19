import { average, formatNumber, formatSigned } from '../../utils/format.js';

const FOCUS_YEARS = [2022, 2023, 2024, 2025];

function getNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : NaN;
}

function getYearFromLabel(label) {
  const match = String(label).match(/\b(19|20)\d{2}\b/u);
  return match ? Number(match[0]) : NaN;
}

function trimSeriesName(value) {
  return String(value || '')
    .trim()
    .replace(/\.\s*$/u, '');
}

function dedupeAnnualPoints(data) {
  const seen = new Map();

  (data ?? []).forEach((item) => {
    const year = Number(item.Anyo) || getYearFromLabel(item.NombrePeriodo);
    const value = getNumber(item.Valor);

    if (!Number.isFinite(year) || !Number.isFinite(value) || seen.has(year)) {
      return;
    }

    seen.set(year, value);
  });

  return [...seen.entries()]
    .sort((left, right) => left[0] - right[0])
    .map(([year, value]) => ({ year, value }));
}

function buildPointIndex(points) {
  return new Map((points ?? []).map((point) => [point.year, point.value]));
}

function rankValues(values) {
  const sorted = values
    .map((value, index) => ({ value, index }))
    .sort((left, right) => left.value - right.value);

  const ranks = new Array(values.length);
  let cursor = 0;

  while (cursor < sorted.length) {
    let end = cursor + 1;
    while (end < sorted.length && sorted[end].value === sorted[cursor].value) {
      end += 1;
    }

    const rank = (cursor + end - 1) / 2 + 1;
    for (let index = cursor; index < end; index += 1) {
      ranks[sorted[index].index] = rank;
    }
    cursor = end;
  }

  return ranks;
}

function pearsonCorrelation(valuesX, valuesY) {
  if (valuesX.length !== valuesY.length || valuesX.length < 3) {
    return NaN;
  }

  const meanX = average(valuesX);
  const meanY = average(valuesY);
  const centered = valuesX.map((value, index) => ({
    x: value - meanX,
    y: valuesY[index] - meanY
  }));
  const numerator = centered.reduce((sum, item) => sum + item.x * item.y, 0);
  const denominatorX = Math.sqrt(centered.reduce((sum, item) => sum + item.x ** 2, 0));
  const denominatorY = Math.sqrt(centered.reduce((sum, item) => sum + item.y ** 2, 0));

  if (!denominatorX || !denominatorY) {
    return NaN;
  }

  return numerator / (denominatorX * denominatorY);
}

function spearmanCorrelation(valuesX, valuesY) {
  return pearsonCorrelation(rankValues(valuesX), rankValues(valuesY));
}

function getCorrelationDisplay(correlation) {
  if (!Number.isFinite(correlation)) {
    return 'n/d';
  }

  return `${correlation >= 0 ? '+' : ''}${formatNumber(correlation, 2)}`;
}

// ---------------------------------------------------------------------------
// Población por nacionalidad (padrón nacional)
// ---------------------------------------------------------------------------

function parsePopulationIndex(raw) {
  const spanish = new Map();
  const total = new Map();
  const spanishMen = new Map();
  const spanishWomen = new Map();
  const totalMen = new Map();
  const totalWomen = new Map();

  (raw ?? []).forEach((item) => {
    const name = trimSeriesName(item.Nombre);
    const lower = name.toLowerCase();

    // En la tabla 9683 existe serie "Total Nacional. Total..." y "Total Nacional. Española...".
    // La población extranjera NO aparece como serie única: se calcula como Total - Española.
  const isSpanish = /^total\s+nacional\./u.test(lower) && /\bespa[nñ]ola\b/u.test(lower);
  const isTotal = /^total\s+nacional\./u.test(lower) && /\btotal\b/u.test(lower) && !/\bespa[nñ]ola\b/u.test(lower);

  const isMen = /\bhombres\b/u.test(lower);
  const isWomen = /\bmujeres\b/u.test(lower);
  const isSexTotal = /\.\s*total\./u.test(lower) && !isMen && !isWomen;

    // Nos quedamos únicamente con el total nacional, todas las edades, total sexo.
    // (acota el universo y evita mezclar hombres/mujeres u otros desgloses)
    if ((isSpanish || isTotal) && !/todas\s+las\s+edades/u.test(lower)) {
      return;
    }
  if ((isSpanish || isTotal) && !(isSexTotal || isMen || isWomen)) {
      return;
    }

    if (!isSpanish && !isTotal) {
      return;
    }

    dedupeAnnualPoints(item.Data).forEach(({ year, value }) => {
      if (!Number.isFinite(year) || !Number.isFinite(value)) {
        return;
      }

      if (isSpanish) {
        if (isSexTotal && !spanish.has(year)) spanish.set(year, value);
        if (isMen && !spanishMen.has(year)) spanishMen.set(year, value);
        if (isWomen && !spanishWomen.has(year)) spanishWomen.set(year, value);
      }

      if (isTotal) {
        if (isSexTotal && !total.has(year)) total.set(year, value);
        if (isMen && !totalMen.has(year)) totalMen.set(year, value);
        if (isWomen && !totalWomen.has(year)) totalWomen.set(year, value);
      }
    });
  });

  const foreign = new Map();
  const foreignMen = new Map();
  const foreignWomen = new Map();

  [...total.entries()].forEach(([year, totalPop]) => {
    const spanishPop = spanish.get(year);
    if (!Number.isFinite(spanishPop)) {
      return;
    }
    foreign.set(year, totalPop - spanishPop);
  });

  [...totalMen.entries()].forEach(([year, totalPop]) => {
    const spanishPop = spanishMen.get(year);
    if (!Number.isFinite(spanishPop)) return;
    foreignMen.set(year, totalPop - spanishPop);
  });

  [...totalWomen.entries()].forEach(([year, totalPop]) => {
    const spanishPop = spanishWomen.get(year);
    if (!Number.isFinite(spanishPop)) return;
    foreignWomen.set(year, totalPop - spanishPop);
  });

  return {
    spanish,
    foreign,
    total,
    spanishMen,
    spanishWomen,
    foreignMen,
    foreignWomen,
    totalMen,
    totalWomen
  };
}

// Nota: la tabla 26014 (delitos por nacionalidad) NO incluye sexo.
// Intentamos usar tablas de condenados para segregación por sexo solo si existe un cruce oficial.

function parseConvictions25698(raw) {
  // 25698: "Condenados según sexo, nacionalidad y número de delitos".
  // Formato observado en los nombres: "Total Nacional. <Sexo>. Dato base. <Grupo nº delitos>. <Nacionalidad>."
  // Usaremos el grupo "Total" (todas las personas condenadas, independientemente de nº delitos).
  // Y construiremos extranjeros como Total - Española (mismo enfoque que con padrón).
  const series = new Map();

  (raw ?? []).forEach((item) => {
    const name = trimSeriesName(item.Nombre);
  const match = name.match(/^Total Nacional\.\s(.*?)\.\sDato base\.\s(.*?)\.\s(.*?)\.?$/u);
    if (!match) return;

    const sexLabel = match[1].trim();
    const groupLabel = match[2].trim();
    const natLabel = match[3].trim();

    if (groupLabel !== 'Total') return;
    if (!['Total', 'Hombres', 'Mujeres'].includes(sexLabel)) return;
    if (!['Total', 'Española'].includes(natLabel)) return;

    series.set(`${sexLabel}|${natLabel}`, dedupeAnnualPoints(item.Data));
  });

  return series;
}

function resolvePopulationForYear(index, year) {
  const direct = index.get(year);
  if (Number.isFinite(direct)) return direct;

  // Fallback: usa el último año disponible <= year (evita NaN cuando la tabla no trae todos los años).
  const candidates = [...index.entries()]
    .filter(([candidateYear, value]) => candidateYear <= year && Number.isFinite(value))
    .sort((a, b) => b[0] - a[0]);

  return candidates.length ? candidates[0][1] : NaN;
}

function parseSeriesIndex(raw) {
  const series = new Map();

  raw.forEach((item) => {
    const name = trimSeriesName(item.Nombre);
    const match = name.match(/^Total Nacional\.\sDato base\.\s(.*?)\.\s(.*?)$/u);
    if (!match) {
      return;
    }

    const offenseLabel = match[1].trim();
    const nationalityLabel = match[2].trim();
    series.set(`${offenseLabel}|${nationalityLabel}`, dedupeAnnualPoints(item.Data));
  });

  return series;
}

function ratePerSample(crimes, population, sampleSize = 100) {
  if (!Number.isFinite(crimes) || !Number.isFinite(population) || population === 0) {
    return NaN;
  }

  return (crimes / population) * sampleSize;
}

function buildOffenseRows(seriesIndex, offenseLabel, populationIndex) {
  const total = buildPointIndex(seriesIndex.get(`${offenseLabel}|Total`));
  const spanish = buildPointIndex(seriesIndex.get(`${offenseLabel}|Española`));

  if (!total.size || !spanish.size) {
    throw new Error(`No se pudo reconstruir la serie nacional para ${offenseLabel}.`);
  }

  return [...total.entries()]
    .map(([year, totalCrimes]) => {
      const spanishCrimes = spanish.get(year);
      if (!Number.isFinite(spanishCrimes)) {
        return null;
      }

      const foreignCrimes = totalCrimes - spanishCrimes;

  const spanishPop = populationIndex?.spanish ? resolvePopulationForYear(populationIndex.spanish, year) : NaN;
  const foreignPop = populationIndex?.foreign ? resolvePopulationForYear(populationIndex.foreign, year) : NaN;
  const spanishRate = ratePerSample(spanishCrimes, spanishPop, 100);
  const foreignRate = ratePerSample(foreignCrimes, foreignPop, 100);

      return {
        year,
        totalCrimes,
        spanishCrimes,
        foreignCrimes,
        spanishPop,
        foreignPop,
        spanishRate,
        foreignRate,
        rateRatio: (Number.isFinite(spanishRate) && spanishRate !== 0 && Number.isFinite(foreignRate))
          ? foreignRate / spanishRate
          : NaN,
  // Nota: se conservan por si en el futuro se necesitan, pero la UI ya no las muestra.
  spanishShare: totalCrimes ? (spanishCrimes / totalCrimes) * 100 : NaN,
  foreignShare: totalCrimes ? (foreignCrimes / totalCrimes) * 100 : NaN,
  foreignVsSpanishRatio: spanishCrimes ? (foreignCrimes / spanishCrimes) * 100 : NaN
      };
    })
    .filter(Boolean)
    .sort((left, right) => left.year - right.year);
}

function buildRelation(rows, {
  id,
  leftKey,
  rightKey,
  leftLabel,
  rightLabel,
  xLabel,
  yLabel,
  xDigits = 0,
  yDigits = 0
}) {
  const points = rows
    .map((row) => ({
      label: String(row.year),
      x: row[leftKey],
      y: row[rightKey]
    }))
    .filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y));

  return {
    id,
    leftLabel,
    rightLabel,
    xLabel,
    yLabel,
    xDigits,
    yDigits,
    correlation: spearmanCorrelation(
      points.map((point) => point.x),
      points.map((point) => point.y)
    ),
    sampleSize: points.length,
    points
  };
}

function buildFocusRows(totalRows, bloodRows, injuryRows) {
  const totalIndex = new Map(totalRows.map((row) => [row.year, row]));
  const bloodIndex = new Map(bloodRows.map((row) => [row.year, row]));
  const injuryIndex = new Map(injuryRows.map((row) => [row.year, row]));

  return FOCUS_YEARS.map((year) => {
    const total = totalIndex.get(year);
    const blood = bloodIndex.get(year);
    const injuries = injuryIndex.get(year);

    if (!total || !blood || !injuries) {
      return {
        label: String(year),
        published: false,
        totalSpanishRate: NaN,
        totalForeignRate: NaN,
        totalRateRatio: NaN,
        bloodSpanishRate: NaN,
        bloodForeignRate: NaN,
        bloodRateRatio: NaN,
  injuriesSpanishRate: NaN,
  injuriesForeignRate: NaN,
  injuriesRateRatio: NaN
      };
    }

    return {
      label: String(year),
      published: true,
      totalSpanishRate: total.spanishRate,
      totalForeignRate: total.foreignRate,
      totalRateRatio: total.rateRatio,
      bloodSpanishRate: blood.spanishRate,
      bloodForeignRate: blood.foreignRate,
      bloodRateRatio: blood.rateRatio,
  injuriesSpanishRate: injuries.spanishRate,
  injuriesForeignRate: injuries.foreignRate,
  injuriesRateRatio: injuries.rateRatio
    };
  });
}

function buildCategoryRanking(year, rowsByCategory) {
  return rowsByCategory
    .map(({ label, rows }) => {
      const row = rows.find((item) => item.year === year);
      if (!row) {
        return null;
      }

      return {
        label,
        score: row.foreignShare,
        meta: [
          `${formatNumber(row.foreignCrimes, 0)} extr.`,
          `${formatNumber(row.spanishCrimes, 0)} esp.`
        ]
      };
    })
    .filter(Boolean)
    .sort((left, right) => right.score - left.score);
}

export function buildAnalysis({ nationalityCrimeRaw, populationRaw, convictionsSexRaw }) {
  const seriesIndex = parseSeriesIndex(nationalityCrimeRaw);
  const populationIndex = parsePopulationIndex(populationRaw);

  const convictionsSeries = convictionsSexRaw ? parseConvictions25698(convictionsSexRaw) : new Map();

  // Guard: sin población comparable no se puede construir "misma muestra".
  const requiredYears = [2022, 2023, 2024];
  const missingYears = requiredYears.filter((year) => {
    const foreign = resolvePopulationForYear(populationIndex.foreign, year);
    const spanish = resolvePopulationForYear(populationIndex.spanish, year);
    return !(Number.isFinite(foreign) && foreign > 0 && Number.isFinite(spanish) && spanish > 0);
  });
  if (missingYears.length) {
    throw new Error(`No hay padrón nacional por nacionalidad para calcular tasas comparables (muestra=100) en: ${missingYears.join(', ')}.`);
  }
  const totalRows = buildOffenseRows(seriesIndex, 'Delitos', populationIndex);
  const bloodRows = buildOffenseRows(seriesIndex, 'Homicidio y sus formas', populationIndex);
  const homicideRows = buildOffenseRows(seriesIndex, 'Homicidio', populationIndex);
  const murderRows = buildOffenseRows(seriesIndex, 'Asesinato', populationIndex);
  const injuryRows = buildOffenseRows(seriesIndex, 'Lesiones', populationIndex);

  const baseRow = totalRows[0];
  const latestRow = totalRows.at(-1);
  const focusRows = buildFocusRows(totalRows, bloodRows, injuryRows);

  const total2022 = totalRows.find((row) => row.year === 2022);
  const total2023 = totalRows.find((row) => row.year === 2023);
  const total2024 = totalRows.find((row) => row.year === 2024);
  const blood2022 = bloodRows.find((row) => row.year === 2022);
  const blood2023 = bloodRows.find((row) => row.year === 2023);
  const blood2024 = bloodRows.find((row) => row.year === 2024);
  const murder2024 = murderRows.find((row) => row.year === 2024);
  const injury2024 = injuryRows.find((row) => row.year === 2024);

  if (!total2022 || !total2023 || !total2024 || !blood2022 || !blood2023 || !blood2024 || !murder2024 || !injury2024) {
    throw new Error('No se pudieron reconstruir los años 2022-2024 para la comparación nacional de delitos.');
  }

  const totalRelation = buildRelation(totalRows, {
    id: 'total-rate-spanish-vs-foreign',
    leftKey: 'spanishRate',
    rightKey: 'foreignRate',
    leftLabel: 'Tasa delitos · nacionales',
    rightLabel: 'Tasa delitos · extranjeros',
    xLabel: 'Nacionales (/100k)',
    yLabel: 'Extranjeros (/100k)',
    xDigits: 1,
    yDigits: 1
  });
  const bloodRelation = buildRelation(bloodRows, {
    id: 'blood-rate-spanish-vs-foreign',
    leftKey: 'spanishRate',
    rightKey: 'foreignRate',
    leftLabel: 'Tasa sangre · nacionales',
    rightLabel: 'Tasa sangre · extranjeros',
    xLabel: 'Nacionales (/100k)',
    yLabel: 'Extranjeros (/100k)',
    xDigits: 2,
    yDigits: 2
  });
  const murderRelation = buildRelation(murderRows, {
    id: 'murder-rate-spanish-vs-foreign',
    leftKey: 'spanishRate',
    rightKey: 'foreignRate',
    leftLabel: 'Tasa asesinato · nacionales',
    rightLabel: 'Tasa asesinato · extranjeros',
    xLabel: 'Nacionales (/100k)',
    yLabel: 'Extranjeros (/100k)',
    xDigits: 2,
    yDigits: 2
  });
  const injuryRelation = buildRelation(injuryRows, {
    id: 'injury-rate-spanish-vs-foreign',
    leftKey: 'spanishRate',
    rightKey: 'foreignRate',
    leftLabel: 'Tasa lesiones · nacionales',
    rightLabel: 'Tasa lesiones · extranjeros',
    xLabel: 'Nacionales (/100k)',
    yLabel: 'Extranjeros (/100k)',
    xDigits: 1,
    yDigits: 1
  });

  const categoryRanking = buildCategoryRanking(2024, [
    { label: 'Asesinato', rows: murderRows },
    { label: 'Lesiones', rows: injuryRows },
    { label: 'Homicidio', rows: homicideRows },
    { label: 'Delitos totales', rows: totalRows },
    { label: 'Homicidio y sus formas', rows: bloodRows }
  ]);

  const observations = [
    `Todas las cifras se expresan sobre la misma muestra: infracciones por cada 100 personas de cada grupo (nacionales vs extranjeros).`,
    `En 2024, delitos totales: extranjeros ${formatNumber(total2024.foreignRate, 3)} por cada 100 extranjeros vs nacionales ${formatNumber(total2024.spanishRate, 3)} por cada 100 nacionales (ratio ${formatNumber(total2024.rateRatio, 2)}x).`,
    `Sangre (Homicidio y sus formas) 2024: extranjeros ${formatNumber(blood2024.foreignRate, 4)} por cada 100 vs nacionales ${formatNumber(blood2024.spanishRate, 4)} (ratio ${formatNumber(blood2024.rateRatio, 2)}x).`,
    `Asesinato 2024: extranjeros ${formatNumber(murder2024.foreignRate, 4)} por cada 100 vs nacionales ${formatNumber(murder2024.spanishRate, 4)} (ratio ${formatNumber(murder2024.rateRatio, 2)}x).`,
    `Lesiones 2024: extranjeros ${formatNumber(injury2024.foreignRate, 3)} por cada 100 vs nacionales ${formatNumber(injury2024.spanishRate, 3)} (ratio ${formatNumber(injury2024.rateRatio, 2)}x).`,
    `A 5 de abril de 2026, 2025 todavía no aparece publicado en esta operación del INE.`
  ];

  const signalCards = [
    {
  label: 'Extranjeros (por 100) 2024',
  valueDisplay: formatNumber(total2024.foreignRate, 3),
  unit: '/100',
  note: 'Infracciones por cada 100 extranjeros (muestra equivalente).',
      delta: total2024.foreignRate - total2023.foreignRate,
  deltaText: `vs 2023 ${formatSigned(total2024.foreignRate - total2023.foreignRate, 3)}`,
      period: 'España 2024'
    },
    {
  label: 'Nacionales (por 100) 2024',
  valueDisplay: formatNumber(total2024.spanishRate, 3),
  unit: '/100',
  note: 'Infracciones por cada 100 nacionales (muestra equivalente).',
      delta: total2024.spanishRate - total2023.spanishRate,
  deltaText: `vs 2023 ${formatSigned(total2024.spanishRate - total2023.spanishRate, 3)}`,
      period: 'España 2024'
    },
    {
      label: 'Ratio de tasas 2024',
      valueDisplay: `${formatNumber(total2024.rateRatio, 2)}x`,
      note: 'Extranjeros / nacionales usando tasa /100k (misma muestra).',
      delta: total2024.rateRatio - total2023.rateRatio,
      deltaText: `vs 2023 ${formatSigned(total2024.rateRatio - total2023.rateRatio, 2)}x`,
      period: 'España 2024'
    },
    {
      label: 'Sangre · ratio 2024',
      valueDisplay: `${formatNumber(blood2024.rateRatio, 2)}x`,
      note: 'Ratio extranjeros/nacionales, muestra equivalente (por 100).',
      delta: blood2024.rateRatio - blood2023.rateRatio,
      deltaText: `vs 2023 ${formatSigned(blood2024.rateRatio - blood2023.rateRatio, 2)}x`,
      period: 'España 2024'
    }
  ];

  const patternCards = [
    {
      title: 'Sangre 2024 · tasa extranjeros',
  valueDisplay: `${formatNumber(blood2024.foreignRate, 4)} /100`,
  note: `Vs nacionales ${formatNumber(blood2024.spanishRate, 4)} /100 · ratio ${formatNumber(blood2024.rateRatio, 2)}x.`,
      delta: blood2024.rateRatio,
      deltaText: `ratio ${formatNumber(blood2024.rateRatio, 2)}x`
    },
    {
      title: 'Asesinato 2024 · ratio tasas',
      valueDisplay: `${formatNumber(murder2024.rateRatio, 2)}x`,
  note: `Extr. ${formatNumber(murder2024.foreignRate, 4)} /100 vs nac. ${formatNumber(murder2024.spanishRate, 4)} /100.`,
      delta: murder2024.rateRatio,
  deltaText: 'ratio /100'
    },
    {
      title: 'Lesiones 2024 · ratio tasas',
      valueDisplay: `${formatNumber(injury2024.rateRatio, 2)}x`,
  note: `Extr. ${formatNumber(injury2024.foreignRate, 3)} /100 vs nac. ${formatNumber(injury2024.spanishRate, 3)} /100.`,
      delta: injury2024.rateRatio,
  deltaText: 'ratio /100'
    },
    {
      title: 'Delitos 2024 · ratio tasas',
      valueDisplay: `${formatNumber(total2024.rateRatio, 2)}x`,
  note: `Extr. ${formatNumber(total2024.foreignRate, 3)} /100 vs nac. ${formatNumber(total2024.spanishRate, 3)} /100.`,
      delta: total2024.rateRatio,
  deltaText: 'ratio /100'
    }
  ];

  const insights = [
  `La comparación usa SIEMPRE la misma muestra: infracciones por cada 100 personas de cada grupo (nacionales y extranjeros).`,
  `En delitos totales 2024: extranjeros ${formatNumber(total2024.foreignRate, 3)} /100 vs nacionales ${formatNumber(total2024.spanishRate, 3)} /100 → ratio ${formatNumber(total2024.rateRatio, 2)}x.`,
    `En la categoría de sangre (Homicidio y sus formas) el ratio es ${formatNumber(blood2024.rateRatio, 2)}x, y en Asesinato ${formatNumber(murder2024.rateRatio, 2)}x.`,
  `Como todas las cifras están normalizadas por población, no se muestran recuentos brutos ni cuotas para evitar lecturas no comparables.`
  ];

  const matrix = {
    labelColumn: 'Año',
    columns: [
      { key: 'totalSpanishRate', label: 'Nac. /100', digits: 3 },
      { key: 'totalForeignRate', label: 'Extr. /100', digits: 3 },
      { key: 'totalRateRatio', label: 'Ratio x', digits: 2 },
      { key: 'bloodSpanishRate', label: 'Sangre nac. /100', digits: 4 },
      { key: 'bloodForeignRate', label: 'Sangre extr. /100', digits: 4 },
      { key: 'bloodRateRatio', label: 'Sangre ratio x', digits: 2 },
      { key: 'injuriesRateRatio', label: 'Lesiones ratio x', digits: 2 }
    ],
    rows: focusRows,
    note: 'Todas las métricas están normalizadas a una muestra equivalente: infracciones por cada 100 personas de cada grupo. 2025 figura como no publicado en delitos.'
  };

  // -------------------------------------------------------------------------
  // Ratios por sexo (condenados) — mismos 100 vs 100
  // -------------------------------------------------------------------------
  const convictionSexAvailable = convictionsSeries.size > 0
    && convictionsSeries.has('Hombres|Total')
    && convictionsSeries.has('Hombres|Española')
    && convictionsSeries.has('Mujeres|Total')
    && convictionsSeries.has('Mujeres|Española');

  if (convictionSexAvailable) {
    const menTotal = buildPointIndex(convictionsSeries.get('Hombres|Total'));
    const menSpanish = buildPointIndex(convictionsSeries.get('Hombres|Española'));
    const womenTotal = buildPointIndex(convictionsSeries.get('Mujeres|Total'));
    const womenSpanish = buildPointIndex(convictionsSeries.get('Mujeres|Española'));

    const sexRates = [2022, 2023, 2024].map((year) => {
      const foreignMen = getNumber(menTotal.get(year)) - getNumber(menSpanish.get(year));
      const foreignWomen = getNumber(womenTotal.get(year)) - getNumber(womenSpanish.get(year));
      const spanishMen = getNumber(menSpanish.get(year));
      const spanishWomen = getNumber(womenSpanish.get(year));

      const spanishMenPop = resolvePopulationForYear(populationIndex.spanishMen, year);
      const foreignMenPop = resolvePopulationForYear(populationIndex.foreignMen, year);
      const spanishWomenPop = resolvePopulationForYear(populationIndex.spanishWomen, year);
      const foreignWomenPop = resolvePopulationForYear(populationIndex.foreignWomen, year);

      const menSpanishRate = ratePerSample(spanishMen, spanishMenPop, 100);
      const menForeignRate = ratePerSample(foreignMen, foreignMenPop, 100);
      const womenSpanishRate = ratePerSample(spanishWomen, spanishWomenPop, 100);
      const womenForeignRate = ratePerSample(foreignWomen, foreignWomenPop, 100);

      return {
        year,
        menSpanishRate,
        menForeignRate,
        menRateRatio: (Number.isFinite(menSpanishRate) && menSpanishRate !== 0 && Number.isFinite(menForeignRate)) ? menForeignRate / menSpanishRate : NaN,
        womenSpanishRate,
        womenForeignRate,
        womenRateRatio: (Number.isFinite(womenSpanishRate) && womenSpanishRate !== 0 && Number.isFinite(womenForeignRate)) ? womenForeignRate / womenSpanishRate : NaN
      };
    });

    const menRelation = buildRelation(sexRates, {
      id: 'convicted-men-rate-spanish-vs-foreign',
      leftKey: 'menSpanishRate',
      rightKey: 'menForeignRate',
      leftLabel: 'Condenados hombres · nacionales (/100)',
      rightLabel: 'Condenados hombres · extranjeros (/100)',
      xLabel: 'Hombres nacionales (/100)',
      yLabel: 'Hombres extranjeros (/100)',
      xDigits: 3,
      yDigits: 3
    });

    const womenRelation = buildRelation(sexRates, {
      id: 'convicted-women-rate-spanish-vs-foreign',
      leftKey: 'womenSpanishRate',
      rightKey: 'womenForeignRate',
      leftLabel: 'Condenadas mujeres · nacionales (/100)',
      rightLabel: 'Condenadas mujeres · extranjeras (/100)',
      xLabel: 'Mujeres nacionales (/100)',
      yLabel: 'Mujeres extranjeras (/100)',
      xDigits: 3,
      yDigits: 3
    });

    matrix.columns.push(
      { key: 'menRateRatio', label: 'Condenados hombres ratio x', digits: 2 },
      { key: 'womenRateRatio', label: 'Condenadas mujeres ratio x', digits: 2 }
    );

    matrix.rows = matrix.rows.map((row) => {
      const year = Number(row.label);
      const sexRow = sexRates.find((item) => item.year === year);
      if (!sexRow) return row;
      return {
        ...row,
        menRateRatio: sexRow.menRateRatio,
        womenRateRatio: sexRow.womenRateRatio
      };
    });

    return {
      latestYear: latestRow.year,
      baseYear: baseRow.year,
      latestPeriod: `Comparativa normalizada ${baseRow.year}-${latestRow.year} · nacionales vs extranjeros`,
      readyStatus: `Comparativa normalizada lista · último año publicado ${latestRow.year}`,
      coverageCopy: `Serie anual ${baseRow.year}-${latestRow.year}. Todo por 100 personas. Incluye ratios por sexo en condenados (25698).`,
      resolutionCopy: 'Delitos por nacionalidad (26014) se comparan por 100 personas. Ratios hombres/mujeres provienen de condenados (25698), también por 100 personas.',
      observations: [
        ...observations,
        `Ratios por sexo (condenados, por 100): hombres ${formatNumber(sexRates.at(-1).menRateRatio, 2)}x · mujeres ${formatNumber(sexRates.at(-1).womenRateRatio, 2)}x en ${sexRates.at(-1).year}.`
      ],
      signalCards,
      insights,
      patternCards,
      relations: [totalRelation, bloodRelation, murderRelation, injuryRelation],
      menRelation,
      womenRelation,
      territoryMatrix: matrix,
      territoryRanking: categoryRanking,
      coverage: {
        datasetCount: 3,
        featureCount: 11,
        metricCount: focusRows.length * 9,
        territoryCount: focusRows.length
      },
      warnings: [
        '2025 todavía no está publicado por el INE en esta operación.',
        'La tabla de delitos por nacionalidad (26014) no incluye sexo; el desglose hombres/mujeres se hace con condenados (25698).'
      ],
      methodCards: [
        {
          title: 'Fuentes oficiales',
          items: [
            'Tabla 26014 del INE: Delitos según nacionalidad.',
            'Tabla 9683 del INE: Población por nacionalidad y sexo (padrón).',
            'Tabla 25698 del INE: Condenados según sexo, nacionalidad y número de delitos (se usa grupo Total).'
          ]
        }
      ]
    };
  }

  return {
    latestYear: latestRow.year,
    baseYear: baseRow.year,
  latestPeriod: `Comparativa normalizada ${baseRow.year}-${latestRow.year} · nacionales vs extranjeros`,
  readyStatus: `Comparativa normalizada lista · último año publicado ${latestRow.year}`,
  coverageCopy: `Serie anual ${baseRow.year}-${latestRow.year} con foco directo en 2022, 2023 y 2024. Métrica prioritaria: tasa /100k por grupo para igualar muestra.`,
  resolutionCopy: 'La comparación enfrenta nacionales y extranjeros con tasas por 100.000 habitantes de cada grupo (muestra equivalente). La lectura de sangre usa Homicidio y sus formas.',
    observations,
    signalCards,
    insights,
    patternCards,
    relations: [
      totalRelation,
      bloodRelation,
      murderRelation,
      injuryRelation
    ],
  menRelation: totalRelation,
  womenRelation: bloodRelation,
    territoryMatrix: matrix,
    territoryRanking: categoryRanking,
    coverage: {
  datasetCount: 2,
  featureCount: 9,
  metricCount: focusRows.length * 7,
      territoryCount: focusRows.length
    },
  warnings: [
      '2025 todavía no está publicado por el INE en esta operación.',
  'El INE no ofrece en la tabla 26014 un cruce directo sexo × nacionalidad para delitos; para ratios hombres/mujeres se necesita una tabla específica con ambas dimensiones.',
      'La comparativa de sangre se apoya en la categoría oficial Homicidio y sus formas; además se muestran Homicidio, Asesinato y Lesiones como apoyo.'
    ],
    methodCards: [
      {
        title: 'Fuente oficial',
        items: [
          'Tabla 26014 del INE: Delitos según nacionalidad.',
          'Tabla 9683 del INE: Población según nacionalidad (padrón).',
          'Unidad de la serie utilizada: infracciones.',
          'Última nota visible en la operación: Año 2024, publicada el 18 de septiembre de 2025.'
        ]
      },
      {
        title: 'Qué se compara',
        items: [
          'Nacionales frente a extranjeros en el mismo año.',
          'Comparación prioritaria: tasas /100k (muestra equivalente por población).',
          'Bloque general de delitos y bloque de sangre en Homicidio y sus formas.',
          'Apoyos adicionales: Homicidio, Asesinato y Lesiones.'
        ]
      },
      {
        title: 'Lectura directa',
        items: [
          `2024 total: ${formatNumber(total2024.spanishCrimes, 0)} españoles frente a ${formatNumber(total2024.foreignCrimes, 0)} extranjeros.`,
          `2024 sangre: ${formatNumber(blood2024.spanishCrimes, 0)} españoles frente a ${formatNumber(blood2024.foreignCrimes, 0)} extranjeros.`,
          `Cuota extranjera total 2024: ${formatNumber(total2024.foreignShare, 1)}%.`,
          `Cuota extranjera sangre 2024: ${formatNumber(blood2024.foreignShare, 1)}%.`
        ]
      }
    ]
  };
}
