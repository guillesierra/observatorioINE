import { average, formatNumber, formatSigned, normalizeText } from '../../utils/format.js';

const COMPARISON_YEARS = [5, 10, 15];
const COLORS = {
  dark: '#11110f',
  red: '#c43b2b',
  green: '#1c6a42'
};

const TERRITORY_DEFINITIONS = [
  { label: 'España', patterns: ['total nacional', 'total espana', 'espana'] },
  { label: 'Andalucía', patterns: ['andalucia'] },
  { label: 'Aragón', patterns: ['aragon'] },
  { label: 'Asturias, Principado de', patterns: ['asturias, principado de', 'principado de asturias'] },
  { label: 'Balears, Illes', patterns: ['balears, illes', 'illes balears'] },
  { label: 'Canarias', patterns: ['canarias'] },
  { label: 'Cantabria', patterns: ['cantabria'] },
  { label: 'Castilla y León', patterns: ['castilla y leon'] },
  { label: 'Castilla-La Mancha', patterns: ['castilla-la mancha', 'castilla la mancha', 'castilla - la mancha'] },
  { label: 'Cataluña', patterns: ['cataluna', 'catalunya'] },
  { label: 'Comunitat Valenciana', patterns: ['comunitat valenciana'] },
  { label: 'Extremadura', patterns: ['extremadura'] },
  { label: 'Galicia', patterns: ['galicia'] },
  { label: 'Madrid, Comunidad de', patterns: ['madrid, comunidad de', 'comunidad de madrid'] },
  { label: 'Murcia, Región de', patterns: ['murcia, region de', 'region de murcia'] },
  { label: 'Navarra, Comunidad Foral de', patterns: ['navarra, comunidad foral de', 'comunidad foral de navarra'] },
  { label: 'País Vasco', patterns: ['pais vasco', 'euskadi'] },
  { label: 'Rioja, La', patterns: ['rioja, la', 'la rioja'] },
  { label: 'Ceuta', patterns: ['ceuta'] },
  { label: 'Melilla', patterns: ['melilla'] }
];

const CENSUS_BUCKETS = {
  total: 'total',
  metro: 'mas de 500.000',
  large: 'de 100.001 a 500.000',
  medium3: 'de 50.001 a 100.000',
  medium2: 'de 20.001 a 50.000',
  medium1: 'de 10.001 a 20.000',
  small6: 'de 5.001 a 10.000',
  small5: 'de 2.001 a 5.000',
  small4: 'de 1.001 a 2.000',
  small3: 'de 501 a 1.000',
  small2: 'de 101 a 500',
  small1: 'menos de 101'
};

function getNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : NaN;
}

function getYearFromLabel(label) {
  const match = String(label).match(/\b(19|20)\d{2}\b/u);
  return match ? Number(match[0]) : NaN;
}

function getCanonicalTerritoryLabel(value) {
  const normalized = normalizeText(value).replace(/\s+/g, ' ');
  if (!normalized) {
    return null;
  }

  if (normalized.includes('total nacional') || normalized.includes('total espana')) {
    return 'España';
  }

  const direct = TERRITORY_DEFINITIONS.find((definition) => definition.patterns.some((pattern) => normalized === pattern));
  if (direct) {
    return direct.label;
  }

  const embedded = TERRITORY_DEFINITIONS.find((definition) => definition.patterns.some((pattern) => {
    return normalized.startsWith(`${pattern},`)
      || normalized.startsWith(`${pattern}.`)
      || normalized.startsWith(`${pattern} `)
      || normalized.endsWith(` ${pattern}`)
      || normalized.endsWith(`, ${pattern}`)
      || normalized.endsWith(`. ${pattern}`)
      || normalized.includes(` ${pattern},`)
      || normalized.includes(` ${pattern}.`);
  }));

  return embedded?.label ?? null;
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

function mergeAnnualSeries(seriesList) {
  const map = new Map();

  seriesList
    .flat()
    .filter(Boolean)
    .forEach((point) => {
      if (!Number.isFinite(point.year) || !Number.isFinite(point.value)) {
        return;
      }

      map.set(point.year, point.value);
    });

  return [...map.entries()]
    .sort((left, right) => left[0] - right[0])
    .map(([year, value]) => ({ year, value }));
}

function sumAnnualSeries(seriesList) {
  const map = new Map();

  (seriesList ?? []).forEach((series) => {
    (series ?? []).forEach((point) => {
      if (!Number.isFinite(point.year) || !Number.isFinite(point.value)) {
        return;
      }

      map.set(point.year, (map.get(point.year) ?? 0) + point.value);
    });
  });

  return [...map.entries()]
    .sort((left, right) => left[0] - right[0])
    .map(([year, value]) => ({ year, value }));
}

function buildRatioSeries(numeratorPoints, denominatorPoints, factor = 100) {
  const denominatorMap = new Map((denominatorPoints ?? []).map((point) => [point.year, point.value]));

  return (numeratorPoints ?? [])
    .map((point) => {
      const denominator = denominatorMap.get(point.year);
      if (!Number.isFinite(denominator) || !denominator) {
        return null;
      }

      return {
        year: point.year,
        value: (point.value / denominator) * factor
      };
    })
    .filter(Boolean);
}

function buildZeroSeries(basePoints) {
  return (basePoints ?? []).map((point) => ({
    year: point.year,
    value: 0
  }));
}

function buildAlignedValues(labels, points) {
  const valueMap = new Map((points ?? []).map((point) => [point.year, point.value]));
  return labels.map((year) => valueMap.get(year) ?? NaN);
}

function getComparison(stat, yearsBack) {
  return stat?.comparisons?.find((comparison) => comparison.yearsBack === yearsBack) ?? null;
}

function getComparisonDelta(stat, yearsBack) {
  return getComparison(stat, yearsBack)?.delta ?? NaN;
}

function getComparisonPct(stat, yearsBack) {
  return getComparison(stat, yearsBack)?.pctChange ?? NaN;
}

function getHistoryWindowLabel(stat) {
  return `Serie ${stat.historical.availableFrom}-${stat.historical.availableTo}`;
}

function buildAnnualStat(points) {
  if (!points?.length) {
    throw new Error('No hay puntos suficientes para construir una serie anual.');
  }

  const latest = points.at(-1);
  const previous = points.at(-2) ?? null;
  const values = points.map((point) => point.value);
  const mean = average(values);
  const variance = average(values.map((value) => (value - mean) ** 2));
  const stdDev = Math.sqrt(variance);

  return {
    points,
    latest,
    previous,
    current: latest.value,
    deltaYoY: previous ? latest.value - previous.value : 0,
    comparisons: COMPARISON_YEARS.map((yearsBack) => {
      const point = points.find((candidate) => candidate.year === latest.year - yearsBack);
      if (!point) {
        return null;
      }

      return {
        yearsBack,
        point,
        delta: latest.value - point.value,
        pctChange: point.value ? ((latest.value - point.value) / point.value) * 100 : NaN
      };
    }).filter(Boolean),
    sparklineValues: points.slice(-12).map((point) => point.value),
    historical: {
      availableFrom: points[0].year,
      availableTo: latest.year,
      mean,
      stdDev,
      deltaVsMean: latest.value - mean,
      zScore: stdDev ? (latest.value - mean) / stdDev : 0
    }
  };
}

function scaleAnnualStat(stat, divisor) {
  if (!stat || !divisor) {
    return stat;
  }

  return {
    ...stat,
    points: stat.points.map((point) => ({ ...point, value: point.value / divisor })),
    latest: { ...stat.latest, value: stat.latest.value / divisor },
    previous: stat.previous ? { ...stat.previous, value: stat.previous.value / divisor } : null,
    current: stat.current / divisor,
    deltaYoY: stat.deltaYoY / divisor,
    comparisons: stat.comparisons.map((comparison) => ({
      ...comparison,
      point: { ...comparison.point, value: comparison.point.value / divisor },
      delta: comparison.delta / divisor
    })),
    sparklineValues: stat.sparklineValues.map((value) => value / divisor),
    historical: {
      ...stat.historical,
      mean: stat.historical.mean / divisor,
      stdDev: stat.historical.stdDev / divisor,
      deltaVsMean: stat.historical.deltaVsMean / divisor
    }
  };
}

function getComparisonStrip(stat, digits = 1, unit = '') {
  return COMPARISON_YEARS.map((yearsBack) => {
    const comparison = getComparison(stat, yearsBack);
    if (!comparison) {
      return `${yearsBack}a n/d`;
    }

    return `${yearsBack}a ${formatSigned(comparison.delta, digits)}${unit ? ` ${unit}` : ''}`;
  }).join(' · ');
}

function buildHistoricalDeck({ eyebrow, title, pill, stat, unit, digits = 1, note }) {
  return {
    eyebrow,
    title,
    pill,
    steps: [
      {
        label: 'Actual',
        value: stat.current,
        unit,
        digits,
        period: String(stat.latest.year),
        current: true
      },
      ...COMPARISON_YEARS.map((yearsBack) => {
        const comparison = getComparison(stat, yearsBack);
        if (!comparison) {
          return {
            label: `Hace ${yearsBack} años`,
            valueDisplay: 'n/d',
            period: `Serie ${stat.historical.availableFrom}-${stat.historical.availableTo}`,
            unavailable: true
          };
        }

        return {
          label: `Hace ${yearsBack} años`,
          value: comparison.point.value,
          unit,
          digits,
          period: String(comparison.point.year)
        };
      })
    ],
    note
  };
}

function getTopBy(list, selector) {
  return [...list].sort((left, right) => selector(right) - selector(left))[0] ?? null;
}

function getBottomBy(list, selector) {
  return [...list].sort((left, right) => selector(left) - selector(right))[0] ?? null;
}

function getChangeSinceStart(stat) {
  const start = stat?.points?.[0];
  if (!start) {
    return { delta: NaN, pctChange: NaN, fromYear: NaN };
  }

  return {
    delta: stat.current - start.value,
    pctChange: start.value ? ((stat.current - start.value) / start.value) * 100 : NaN,
    fromYear: start.year
  };
}

function buildIndicatorSeries(raw) {
  return (raw ?? [])
    .map((item) => ({
      label: getCanonicalTerritoryLabel(item.Nombre),
      points: dedupeAnnualPoints(item.Data)
    }))
    .filter((entry) => entry.label && entry.points.length >= 4);
}

function parsePadronDescriptor(name) {
  const parts = String(name ?? '').split(',').map((part) => part.trim());
  if (parts.length < 4) {
    return null;
  }

  return {
    territory: getCanonicalTerritoryLabel(parts.slice(0, -3).join(', ')),
    age: parts.at(-3),
    nationality: parts.at(-2),
    sex: parts.at(-1)
  };
}

function normalizePadronKey(value) {
  return normalizeText(value).replace(/\s+/g, ' ');
}

function buildPadronEntries(raw) {
  const territoryMap = new Map();

  (raw ?? []).forEach((item) => {
    const descriptor = parsePadronDescriptor(item.Nombre);
    if (!descriptor?.territory || descriptor.sex !== 'Ambos sexos') {
      return;
    }

    const points = dedupeAnnualPoints(item.Data);
    if (!points.length) {
      return;
    }

    const bucket = territoryMap.get(descriptor.territory) ?? {};
    const ageKey = normalizePadronKey(descriptor.age);
    const nationalityKey = normalizePadronKey(descriptor.nationality);

    if (ageKey === 'total edades' && nationalityKey === 'total') {
      bucket.total = points;
    } else if (ageKey === 'total edades' && nationalityKey === 'extranjeros') {
      bucket.foreignCount = points;
    } else if (ageKey === 'total edades' && nationalityKey === '% extranjeros') {
      bucket.foreignShare = points;
    } else if (ageKey === '0-15 anos' && nationalityKey === 'total') {
      bucket.youth = points;
    } else if (ageKey === '16-64 anos' && nationalityKey === 'total') {
      bucket.working = points;
    } else if (ageKey === '65 y mas' && nationalityKey === 'total') {
      bucket.senior = points;
    }

    territoryMap.set(descriptor.territory, bucket);
  });

  return [...territoryMap.entries()]
    .map(([label, bucket]) => {
      if (!bucket.total || !bucket.youth || !bucket.senior || (!bucket.foreignShare && !bucket.foreignCount)) {
        return null;
      }

      const total = buildAnnualStat(bucket.total);
      const youthShare = buildAnnualStat(buildRatioSeries(bucket.youth, bucket.total));
      const seniorShare = buildAnnualStat(buildRatioSeries(bucket.senior, bucket.total));
      const workingShare = bucket.working ? buildAnnualStat(buildRatioSeries(bucket.working, bucket.total)) : null;
      const foreignShare = buildAnnualStat(bucket.foreignShare ?? buildRatioSeries(bucket.foreignCount, bucket.total));

      return {
        label,
        total,
        totalMillions: scaleAnnualStat(total, 1e6),
        youthShare,
        seniorShare,
        workingShare,
        foreignShare,
        growth5Pct: getComparisonPct(total, 5),
        growth10Pct: getComparisonPct(total, 10),
        growth15Pct: getComparisonPct(total, 15),
        growth15AbsMillions: Number.isFinite(getComparison(total, 15)?.delta) ? getComparison(total, 15).delta / 1e6 : NaN,
        seniorYouthGap: seniorShare.current - youthShare.current
      };
    })
    .filter(Boolean);
}

function buildPadronSignalCards({ national, growthLeader15, oldest, foreignLeader }) {
  const national15 = getComparison(national.totalMillions, 15);

  return [
    {
      label: 'España',
      value: national.totalMillions.current,
      digits: 2,
      unit: ' M',
      delta: national15?.delta ?? 0,
      deltaText: national15 ? `${formatSigned(national15.delta, 2)} M a 15 años` : '15a n/d',
      note: `El padrón nacional combina ${formatNumber(national.seniorShare.current, 1)}% de población de 65 y más con ${formatNumber(national.foreignShare.current, 1)}% de población extranjera.`,
      period: getHistoryWindowLabel(national.totalMillions),
      sparklineValues: national.totalMillions.sparklineValues,
      sparklineColor: COLORS.dark
    },
    {
      label: 'Mayor crecimiento 15a',
      value: growthLeader15?.growth15Pct ?? NaN,
      digits: 1,
      unit: '%',
      delta: growthLeader15?.growth15AbsMillions ?? 0,
      deltaText: growthLeader15 ? `${formatSigned(growthLeader15.growth15AbsMillions, 2)} M` : '15a n/d',
      note: growthLeader15
        ? `${growthLeader15.label} es el territorio que más crece frente a hace 15 años.`
        : 'No hay suficiente histórico para detectar el mayor crecimiento a 15 años.',
      period: growthLeader15 ? getHistoryWindowLabel(growthLeader15.totalMillions) : '',
      sparklineValues: growthLeader15?.totalMillions.sparklineValues ?? [],
      sparklineColor: COLORS.red
    },
    {
      label: 'Territorio más envejecido',
      value: oldest.current,
      digits: 1,
      unit: '%',
      delta: oldest.current - national.seniorShare.current,
      deltaText: `${formatSigned(oldest.current - national.seniorShare.current, 1)} pp vs España`,
      note: `${oldest.label} marca hoy la mayor cuota de población de 65 y más del mapa.`,
      period: getHistoryWindowLabel(oldest.stat),
      sparklineValues: oldest.stat.sparklineValues,
      sparklineColor: COLORS.green
    },
    {
      label: 'Mayor peso extranjero',
      value: foreignLeader.current,
      digits: 1,
      unit: '%',
      delta: foreignLeader.current - national.foreignShare.current,
      deltaText: `${formatSigned(foreignLeader.current - national.foreignShare.current, 1)} pp`,
      note: `${foreignLeader.label} concentra el mayor peso relativo de población extranjera en el último corte oficial.`,
      period: getHistoryWindowLabel(foreignLeader.stat),
      sparklineValues: foreignLeader.stat.sparklineValues,
      sparklineColor: COLORS.red
    }
  ];
}

function buildPadronInsights({ national, growthLeader15, growthLaggard15, oldest, youngest, foreignLeader }) {
  const national15 = getComparison(national.totalMillions, 15);

  return [
    national15
      ? `España alcanza ${formatNumber(national.totalMillions.current, 2)} millones en ${national.total.latest.year}, ${formatSigned(national15.delta, 2)} millones frente a ${national15.point.year}. En la estructura actual, la población de 65 y más (${formatNumber(national.seniorShare.current, 1)}%) ya supera a la de 0 a 15 años (${formatNumber(national.youthShare.current, 1)}%).`
      : `España alcanza ${formatNumber(national.totalMillions.current, 2)} millones en el último corte del padrón, pero la comparación a 15 años no está disponible en la serie cargada.`,
    growthLeader15 && growthLaggard15
      ? `${growthLeader15.label} es el territorio que más gana población a 15 años (${formatSigned(growthLeader15.growth15Pct, 1)}%), mientras ${growthLaggard15.label} registra el peor balance relativo (${formatSigned(growthLaggard15.growth15Pct, 1)}%).`
      : 'La serie cargada no permite separar con solidez el territorio que más avanza y el que más retrocede a 15 años.',
    `${oldest.label} encabeza el envejecimiento con ${formatNumber(oldest.current, 1)}% de mayores de 65, ${youngest.label} conserva el perfil relativamente más joven y ${foreignLeader.label} lidera el peso extranjero con ${formatNumber(foreignLeader.current, 1)}% del total.`
  ];
}

function buildPadronPatternCards({ territories, national, growthLaggard15, youngest, balancedAgeing, workingLeader }) {
  const moreSeniorsThanYouth = territories.filter((territory) => territory.seniorShare.current > territory.youthShare.current).length;

  return [
    {
      title: 'Más mayores que menores',
      value: moreSeniorsThanYouth,
      digits: 0,
      delta: moreSeniorsThanYouth - territories.length / 2,
      deltaText: `${moreSeniorsThanYouth}/${territories.length}`,
      note: `En ${moreSeniorsThanYouth} de ${territories.length} territorios la cuota de mayores de 65 años ya supera a la de 0 a 15 años.`
    },
    {
      title: 'Territorio más joven',
      value: youngest.youthShare.current,
      digits: 1,
      unit: '%',
      delta: youngest.youthShare.current - national.youthShare.current,
      deltaText: `${formatSigned(youngest.youthShare.current - national.youthShare.current, 1)} pp vs España`,
      note: `${youngest.label} conserva el mayor peso relativo de población de 0 a 15 años.`
    },
    {
      title: 'Peor balance a 15 años',
      value: growthLaggard15?.growth15Pct ?? NaN,
      digits: 1,
      unit: '%',
      delta: growthLaggard15?.growth15AbsMillions ?? 0,
      deltaText: growthLaggard15 ? `${formatSigned(growthLaggard15.growth15AbsMillions, 2)} M` : '15a n/d',
      note: growthLaggard15
        ? `${growthLaggard15.label} es el territorio con peor cambio relativo frente a hace 15 años.`
        : 'No hay suficiente histórico para detectar el mayor retroceso de largo plazo.'
    },
    {
      title: 'Más cerca de la edad España',
      value: balancedAgeing.seniorShare.current,
      digits: 1,
      unit: '%',
      delta: balancedAgeing.seniorShare.current - national.seniorShare.current,
      deltaText: `${formatSigned(balancedAgeing.seniorShare.current - national.seniorShare.current, 1)} pp`,
      note: `${balancedAgeing.label} es el territorio más alineado con la cuota de mayores del promedio nacional. ${workingLeader ? `${workingLeader.label} lidera además la cuota de edad laboral con ${formatNumber(workingLeader.workingShare.current, 1)}%.` : ''}`.trim()
    }
  ];
}

function buildPadronMethodCards(national) {
  return [
    {
      title: 'Qué detecta',
      items: [
        'Cambio de población frente a 5, 10 y 15 años',
        'Brecha entre población mayor y joven',
        'Peso extranjero total dentro del padrón',
        'Territorios que más se alejan de la estructura media de España'
      ]
    },
    {
      title: 'Cobertura real',
      items: [
        `${national.total.historical.availableFrom}-${national.total.historical.availableTo} para la serie del padrón`,
        'Comunidades autónomas, Ceuta, Melilla y total España',
        'Tres grandes grupos de edad y nacionalidad',
        'Lectura descriptiva, no causal'
      ]
    }
  ];
}

export function buildPadronAnalysis({ profile, raw }) {
  const entries = buildPadronEntries(raw);
  const national = entries.find((entry) => entry.label === 'España');
  const territories = entries.filter((entry) => entry.label !== 'España');

  if (!national || territories.length < 5) {
    throw new Error('No se han encontrado suficientes series del padrón para construir el módulo.');
  }

  const growthLeader15 = getTopBy(territories.filter((territory) => Number.isFinite(territory.growth15Pct)), (territory) => territory.growth15Pct);
  const growthLaggard15 = getBottomBy(territories.filter((territory) => Number.isFinite(territory.growth15Pct)), (territory) => territory.growth15Pct);
  const oldestTerritory = getTopBy(territories, (territory) => territory.seniorShare.current);
  const youngestTerritory = getTopBy(territories, (territory) => territory.youthShare.current);
  const foreignLeader = getTopBy(territories, (territory) => territory.foreignShare.current);
  const balancedAgeing = getBottomBy(territories, (territory) => Math.abs(territory.seniorShare.current - national.seniorShare.current));
  const workingLeader = getTopBy(territories.filter((territory) => territory.workingShare), (territory) => territory.workingShare.current);
  const populationRanking = [...territories].sort((left, right) => right.total.current - left.total.current);
  const growthRanking = territories
    .filter((territory) => Number.isFinite(territory.growth15Pct))
    .sort((left, right) => right.growth15Pct - left.growth15Pct);
  const labels = national.seniorShare.points.map((point) => point.year);

  return {
    profile,
    latestPeriod: String(national.total.latest.year),
    coverageCopy: `${territories.length} territorios y serie anual ${national.total.historical.availableFrom}-${national.total.historical.availableTo} del padrón por edad y nacionalidad.`,
    resolutionCopy: 'La lectura compara tamaño, envejecimiento y peso extranjero frente a 5, 10 y 15 años y detecta territorios que cambian más deprisa que el promedio nacional.',
    readyStatus: `Lectura lista · padrón ${national.total.latest.year}`,
    signalCards: buildPadronSignalCards({
      national,
      growthLeader15,
      oldest: { label: oldestTerritory.label, current: oldestTerritory.seniorShare.current, stat: oldestTerritory.seniorShare },
      foreignLeader: { label: foreignLeader.label, current: foreignLeader.foreignShare.current, stat: foreignLeader.foreignShare }
    }),
    insights: buildPadronInsights({
      national,
      growthLeader15,
      growthLaggard15,
      oldest: { label: oldestTerritory.label, current: oldestTerritory.seniorShare.current },
      youngest: { label: youngestTerritory.label, current: youngestTerritory.youthShare.current },
      foreignLeader: { label: foreignLeader.label, current: foreignLeader.foreignShare.current }
    }),
    patternCards: buildPadronPatternCards({
      territories,
      national,
      growthLaggard15,
      youngest: { label: youngestTerritory.label, youthShare: youngestTerritory.youthShare },
      balancedAgeing,
      workingLeader
    }),
    comparisonDecks: [
      buildHistoricalDeck({
        eyebrow: 'Serie nacional',
        title: 'Población total en España',
        pill: `${formatNumber(national.totalMillions.current, 2)} M`,
        stat: national.totalMillions,
        unit: ' M',
        digits: 2,
        note: `Comparativas: ${getComparisonStrip(national.totalMillions, 2, 'M')}. Serie ${national.total.historical.availableFrom}-${national.total.historical.availableTo}.`
      }),
      buildHistoricalDeck({
        eyebrow: 'Estructura por edad',
        title: 'Población de 65 y más',
        pill: `${formatNumber(national.seniorShare.current, 1)}%`,
        stat: national.seniorShare,
        unit: '%',
        digits: 1,
        note: `Comparativas: ${getComparisonStrip(national.seniorShare, 1, 'pp')}. La cuota de 0 a 15 años queda hoy en ${formatNumber(national.youthShare.current, 1)}%.`
      }),
      buildHistoricalDeck({
        eyebrow: 'Composición del padrón',
        title: 'Peso extranjero',
        pill: `${formatNumber(national.foreignShare.current, 1)}%`,
        stat: national.foreignShare,
        unit: '%',
        digits: 1,
        note: `Comparativas: ${getComparisonStrip(national.foreignShare, 1, 'pp')}. La lectura se mantiene dentro del padrón oficial del INE.`
      })
    ],
    trendChart: {
      kind: 'line',
      ariaLabel: 'Cuota de población de 65 y más en España, territorio más envejecido y territorio más joven',
      digits: 1,
      xLabel: 'Año',
      yLabel: 'Población de 65 y más (%)',
      labels: labels.map(String),
      series: [
        {
          label: 'España',
          color: COLORS.dark,
          values: buildAlignedValues(labels, national.seniorShare.points)
        },
        {
          label: oldestTerritory.label,
          color: COLORS.red,
          values: buildAlignedValues(labels, oldestTerritory.seniorShare.points)
        },
        {
          label: youngestTerritory.label,
          color: COLORS.green,
          values: buildAlignedValues(labels, youngestTerritory.seniorShare.points)
        }
      ]
    },
    extremesCards: [
      {
        title: 'Territorio más envejecido',
        value: oldestTerritory.seniorShare.current,
        digits: 1,
        unit: '%',
        delta: oldestTerritory.seniorShare.current - national.seniorShare.current,
        deltaText: `${formatSigned(oldestTerritory.seniorShare.current - national.seniorShare.current, 1)} pp`,
        note: `${oldestTerritory.label} lidera la cuota de población de 65 y más.`
      },
      {
        title: 'Territorio más joven',
        value: youngestTerritory.youthShare.current,
        digits: 1,
        unit: '%',
        delta: youngestTerritory.youthShare.current - national.youthShare.current,
        deltaText: `${formatSigned(youngestTerritory.youthShare.current - national.youthShare.current, 1)} pp`,
        note: `${youngestTerritory.label} conserva la mayor cuota de 0 a 15 años.`
      },
      {
        title: 'Mayor peso extranjero',
        value: foreignLeader.foreignShare.current,
        digits: 1,
        unit: '%',
        delta: foreignLeader.foreignShare.current - national.foreignShare.current,
        deltaText: `${formatSigned(foreignLeader.foreignShare.current - national.foreignShare.current, 1)} pp`,
        note: `${foreignLeader.label} concentra la mayor participación extranjera del padrón.`
      },
      {
        title: 'Mayor cambio a 15 años',
        value: growthLeader15?.growth15Pct ?? NaN,
        digits: 1,
        unit: '%',
        delta: growthLeader15?.growth15AbsMillions ?? 0,
        deltaText: growthLeader15 ? `${formatSigned(growthLeader15.growth15AbsMillions, 2)} M` : '15a n/d',
        note: growthLeader15
          ? `${growthLeader15.label} es el territorio con mayor variación relativa frente a hace 15 años.`
          : 'No hay suficiente histórico para medir el cambio a 15 años.'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'population', label: 'Población M', digits: 2 },
          { key: 'growth15Pct', label: 'Vs 15a %', digits: 1, signed: true },
          { key: 'foreignShare', label: 'Extranj. %', digits: 1 },
          { key: 'seniorShare', label: '65+ %', digits: 1 },
          { key: 'youthShare', label: '0-15 %', digits: 1 },
          { key: 'seniorYouthGap', label: '65+ vs 0-15', digits: 1, signed: true }
        ],
        rows: populationRanking.map((territory) => ({
          label: territory.label,
          population: territory.totalMillions.current,
          growth15Pct: territory.growth15Pct,
          foreignShare: territory.foreignShare.current,
          seniorShare: territory.seniorShare.current,
          youthShare: territory.youthShare.current,
          seniorYouthGap: territory.seniorYouthGap
        })),
        note: 'Rojo indica valores por encima de la media de la columna; verde, por debajo.'
      },
      ranking: {
        items: populationRanking.slice(0, 10).map((territory) => ({
          label: territory.label,
          value: territory.totalMillions.current,
          digits: 2,
          unit: 'M',
          metaPrimary: `65+ ${formatNumber(territory.seniorShare.current, 1)}%`,
          metaSecondary: `Extranj. ${formatNumber(territory.foreignShare.current, 1)}%`,
          metaTertiary: Number.isFinite(territory.growth5Pct) ? `5a ${formatSigned(territory.growth5Pct, 1)}%` : '5a n/d',
          metaQuaternary: Number.isFinite(territory.growth15Pct) ? `15a ${formatSigned(territory.growth15Pct, 1)}%` : '15a n/d'
        }))
      }
    },
    axisSection: {
      ranking: {
        items: growthRanking.slice(0, 10).map((territory) => ({
          label: territory.label,
          value: Math.max(territory.growth15Pct, 0),
          valueDisplay: `${formatSigned(territory.growth15Pct, 1)}%`,
          metaPrimary: `Población ${formatNumber(territory.totalMillions.current, 2)} M`,
          metaSecondary: `65+ ${formatNumber(territory.seniorShare.current, 1)}%`
        }))
      },
      cards: [
        {
          title: 'Media del top 3 poblacional',
          value: average(populationRanking.slice(0, 3).map((territory) => territory.totalMillions.current)),
          digits: 2,
          unit: ' M',
          delta: average(populationRanking.slice(0, 3).map((territory) => territory.growth15Pct)),
          deltaText: `${formatSigned(average(populationRanking.slice(0, 3).map((territory) => territory.growth15Pct)), 1)}% a 15 años`,
          note: `Promedio de ${populationRanking.slice(0, 3).map((territory) => territory.label).join(', ')}.`
        },
        {
          title: 'Media del top 3 extranjero',
          value: average([...territories].sort((left, right) => right.foreignShare.current - left.foreignShare.current).slice(0, 3).map((territory) => territory.foreignShare.current)),
          digits: 1,
          unit: '%',
          delta: average([...territories].sort((left, right) => right.foreignShare.current - left.foreignShare.current).slice(0, 3).map((territory) => territory.foreignShare.current - national.foreignShare.current)),
          deltaText: `${formatSigned(average([...territories].sort((left, right) => right.foreignShare.current - left.foreignShare.current).slice(0, 3).map((territory) => territory.foreignShare.current - national.foreignShare.current)), 1)} pp vs España`,
          note: 'Promedio del peso extranjero entre los tres territorios con mayor cuota relativa.'
        },
        {
          title: 'Territorio más alineado con España',
          value: balancedAgeing.seniorShare.current,
          digits: 1,
          unit: '%',
          delta: balancedAgeing.seniorShare.current - national.seniorShare.current,
          deltaText: `${formatSigned(balancedAgeing.seniorShare.current - national.seniorShare.current, 1)} pp`,
          note: `${balancedAgeing.label} es quien más se acerca a la cuota nacional de población mayor.`
        },
        {
          title: 'Mayor peso en edad laboral',
          value: workingLeader?.workingShare.current ?? NaN,
          digits: 1,
          unit: '%',
          delta: workingLeader ? workingLeader.workingShare.current - average(territories.filter((territory) => territory.workingShare).map((territory) => territory.workingShare.current)) : 0,
          deltaText: workingLeader ? `${formatSigned(workingLeader.workingShare.current - average(territories.filter((territory) => territory.workingShare).map((territory) => territory.workingShare.current)), 1)} pp vs media` : 'n/d',
          note: workingLeader
            ? `${workingLeader.label} conserva la mayor cuota de población entre 16 y 64 años.`
            : 'No hay suficiente detalle para medir la población en edad laboral.'
        }
      ]
    },
    methodCards: buildPadronMethodCards(national)
  };
}

function normalizeBucket(value) {
  return normalizeText(value).replace(/\s+/g, ' ');
}

function buildCensusEntries(raw) {
  const territoryMap = new Map();

  (raw ?? []).forEach((item) => {
    const parts = String(item.Nombre ?? '').split('. ').map((part) => part.trim()).filter(Boolean);
    const territory = getCanonicalTerritoryLabel(parts[0]);
    const bucket = normalizeBucket(parts[2] ?? '');
    const points = dedupeAnnualPoints(item.Data);

    if (!territory || !bucket || !points.length) {
      return;
    }

    const row = territoryMap.get(territory) ?? {};
    row[bucket] = points;
    territoryMap.set(territory, row);
  });

  return [...territoryMap.entries()]
    .map(([label, buckets]) => {
      if (!buckets[CENSUS_BUCKETS.total]) {
        return null;
      }

      const total = buildAnnualStat(buckets[CENSUS_BUCKETS.total]);
      const zeroSeries = buildZeroSeries(buckets[CENSUS_BUCKETS.total]);
      const metroSeries = buckets[CENSUS_BUCKETS.metro] ?? zeroSeries;
      const urbanSeries = sumAnnualSeries([buckets[CENSUS_BUCKETS.large] ?? zeroSeries, metroSeries]);
      const ruralSeries = sumAnnualSeries([
        buckets[CENSUS_BUCKETS.small1],
        buckets[CENSUS_BUCKETS.small2],
        buckets[CENSUS_BUCKETS.small3],
        buckets[CENSUS_BUCKETS.small4],
        buckets[CENSUS_BUCKETS.small5],
        buckets[CENSUS_BUCKETS.small6]
      ]);

      const urbanShare = buildAnnualStat(buildRatioSeries(urbanSeries.length ? urbanSeries : zeroSeries, buckets[CENSUS_BUCKETS.total]));
      const metroShare = buildAnnualStat(buildRatioSeries(metroSeries.length ? metroSeries : zeroSeries, buckets[CENSUS_BUCKETS.total]));
      const ruralShare = buildAnnualStat(buildRatioSeries(ruralSeries.length ? ruralSeries : zeroSeries, buckets[CENSUS_BUCKETS.total]));
      const totalMillions = scaleAnnualStat(total, 1e6);
      const urbanChange = getChangeSinceStart(urbanShare);
      const ruralChange = getChangeSinceStart(ruralShare);
      const totalChange = getChangeSinceStart(totalMillions);

      return {
        label,
        total,
        totalMillions,
        urbanShare,
        metroShare,
        ruralShare,
        urbanChange,
        ruralChange,
        totalChange
      };
    })
    .filter(Boolean);
}

function buildCensusMethodCards(national) {
  return [
    {
      title: 'Qué detecta',
      items: [
        'Peso de los municipios grandes y metropolitanos',
        'Huella rural dentro del territorio',
        'Cambios desde el inicio de la serie disponible',
        'Territorios más concentrados o más dispersos'
      ]
    },
    {
      title: 'Cobertura real',
      items: [
        `${national.total.historical.availableFrom}-${national.total.historical.availableTo} para la serie territorial`,
        'Comunidades autónomas, ciudades autónomas y total España',
        'Tamaño del municipio como eje principal',
        'Cuando no existe 5, 10 o 15 años, se deja explícito como n/d'
      ]
    }
  ];
}

export function buildCensusAnalysis({ profile, raw }) {
  const entries = buildCensusEntries(raw);
  const national = entries.find((entry) => entry.label === 'España');
  const territories = entries.filter((entry) => entry.label !== 'España');

  if (!national || territories.length < 5) {
    throw new Error('No se han encontrado suficientes series censales para construir el módulo.');
  }

  const urbanLeader = getTopBy(territories, (territory) => territory.urbanShare.current);
  const ruralLeader = getTopBy(territories, (territory) => territory.ruralShare.current);
  const metroLeader = getTopBy(territories, (territory) => territory.metroShare.current);
  const fastestUrbanisation = getTopBy(territories, (territory) => territory.urbanChange.delta);
  const closestToSpain = getBottomBy(territories, (territory) => Math.abs(territory.urbanShare.current - national.urbanShare.current));
  const urbanRanking = [...territories].sort((left, right) => right.urbanShare.current - left.urbanShare.current);
  const urbanChangeRanking = [...territories].sort((left, right) => right.urbanChange.delta - left.urbanChange.delta);
  const labels = national.urbanShare.points.map((point) => point.year);

  return {
    profile,
    latestPeriod: String(national.total.latest.year),
    coverageCopy: `${territories.length} territorios y serie anual ${national.total.historical.availableFrom}-${national.total.historical.availableTo} sobre tamaño del municipio.`,
    resolutionCopy: 'La lectura mide concentración en municipios grandes, peso metropolitano y huella rural, y deja explícito que la serie aún no permite 5, 10 y 15 años completos.',
    readyStatus: `Lectura lista · censos ${national.total.latest.year}`,
    signalCards: [
      {
        label: 'España urbana',
        value: national.urbanShare.current,
        digits: 1,
        unit: '%',
        delta: national.urbanChange.delta,
        deltaText: `${formatSigned(national.urbanChange.delta, 1)} pp desde ${national.urbanChange.fromYear}`,
        note: `El ${formatNumber(national.metroShare.current, 1)}% de la población nacional ya vive en municipios de más de 500.000 habitantes.`,
        period: getHistoryWindowLabel(national.urbanShare),
        sparklineValues: national.urbanShare.sparklineValues,
        sparklineColor: COLORS.dark
      },
      {
        label: 'Territorio más urbano',
        value: urbanLeader.urbanShare.current,
        digits: 1,
        unit: '%',
        delta: urbanLeader.urbanShare.current - national.urbanShare.current,
        deltaText: `${formatSigned(urbanLeader.urbanShare.current - national.urbanShare.current, 1)} pp vs España`,
        note: `${urbanLeader.label} concentra la mayor parte de su población en municipios de más de 100.000 habitantes.`,
        period: getHistoryWindowLabel(urbanLeader.urbanShare),
        sparklineValues: urbanLeader.urbanShare.sparklineValues,
        sparklineColor: COLORS.red
      },
      {
        label: 'Territorio más rural',
        value: ruralLeader.ruralShare.current,
        digits: 1,
        unit: '%',
        delta: ruralLeader.ruralShare.current - national.ruralShare.current,
        deltaText: `${formatSigned(ruralLeader.ruralShare.current - national.ruralShare.current, 1)} pp vs España`,
        note: `${ruralLeader.label} mantiene la mayor cuota de población en municipios de hasta 10.000 habitantes.`,
        period: getHistoryWindowLabel(ruralLeader.ruralShare),
        sparklineValues: ruralLeader.ruralShare.sparklineValues,
        sparklineColor: COLORS.green
      },
      {
        label: 'Mayor urbanización reciente',
        value: fastestUrbanisation.urbanChange.delta,
        digits: 1,
        unit: ' pp',
        delta: fastestUrbanisation.totalChange.pctChange,
        deltaText: `${formatSigned(fastestUrbanisation.totalChange.pctChange, 1)}% población`,
        note: `${fastestUrbanisation.label} es el territorio que más eleva la cuota urbana desde ${fastestUrbanisation.urbanChange.fromYear}.`,
        period: getHistoryWindowLabel(fastestUrbanisation.urbanShare),
        sparklineValues: fastestUrbanisation.urbanShare.sparklineValues,
        sparklineColor: COLORS.red
      }
    ],
    insights: [
      `España concentra hoy el ${formatNumber(national.urbanShare.current, 1)}% de su población en municipios de más de 100.000 habitantes y el ${formatNumber(national.metroShare.current, 1)}% en áreas de más de 500.000; la huella rural de hasta 10.000 habitantes queda en ${formatNumber(national.ruralShare.current, 1)}%.`,
      `${urbanLeader.label} es el territorio más concentrado en grandes municipios, mientras ${ruralLeader.label} conserva la mayor huella rural. La diferencia entre ambos perfila una fractura territorial clara entre concentración y dispersión.`,
      `${fastestUrbanisation.label} es quien más aumenta la cuota urbana desde ${fastestUrbanisation.urbanChange.fromYear}, mientras ${closestToSpain.label} se mantiene como el territorio más cercano al patrón nacional actual.`
    ],
    patternCards: [
      {
        title: 'Peso metropolitano en España',
        value: national.metroShare.current,
        digits: 1,
        unit: '%',
        delta: national.metroShare.current - national.ruralShare.current,
        deltaText: `${formatSigned(national.metroShare.current - national.ruralShare.current, 1)} pp vs rural`,
        note: 'Compara la población en municipios de más de 500.000 habitantes con la que reside en municipios de hasta 10.000.'
      },
      {
        title: 'Territorio más metropolitano',
        value: metroLeader.metroShare.current,
        digits: 1,
        unit: '%',
        delta: metroLeader.metroShare.current - national.metroShare.current,
        deltaText: `${formatSigned(metroLeader.metroShare.current - national.metroShare.current, 1)} pp`,
        note: `${metroLeader.label} lidera el peso de la población que vive en municipios de más de 500.000 habitantes.`
      },
      {
        title: 'Más cerca de España',
        value: closestToSpain.urbanShare.current,
        digits: 1,
        unit: '%',
        delta: closestToSpain.urbanShare.current - national.urbanShare.current,
        deltaText: `${formatSigned(closestToSpain.urbanShare.current - national.urbanShare.current, 1)} pp`,
        note: `${closestToSpain.label} es el territorio más parecido al patrón nacional de concentración urbana.`
      },
      {
        title: 'Mayor retroceso rural',
        value: -fastestUrbanisation.ruralChange.delta,
        digits: 1,
        unit: ' pp',
        delta: fastestUrbanisation.ruralChange.delta,
        deltaText: `${formatSigned(fastestUrbanisation.ruralChange.delta, 1)} pp`,
        note: `${fastestUrbanisation.label} también es quien más reduce la cuota de población en municipios pequeños desde el inicio de la serie.`
      }
    ],
    comparisonDecks: [
      buildHistoricalDeck({
        eyebrow: 'Serie nacional',
        title: 'Población total en España',
        pill: `${formatNumber(national.totalMillions.current, 2)} M`,
        stat: national.totalMillions,
        unit: ' M',
        digits: 2,
        note: `Comparativas: ${getComparisonStrip(national.totalMillions, 2, 'M')}. La serie disponible arranca en ${national.total.historical.availableFrom}, así que el módulo deja 5, 10 y 15 años como n/d cuando no existen.`
      }),
      buildHistoricalDeck({
        eyebrow: 'Concentración urbana',
        title: 'Municipios de más de 100.000 habitantes',
        pill: `${formatNumber(national.urbanShare.current, 1)}%`,
        stat: national.urbanShare,
        unit: '%',
        digits: 1,
        note: `Comparativas: ${getComparisonStrip(national.urbanShare, 1, 'pp')}. Cambio visible desde ${national.urbanChange.fromYear}: ${formatSigned(national.urbanChange.delta, 1)} pp.`
      }),
      buildHistoricalDeck({
        eyebrow: 'Peso metropolitano',
        title: 'Municipios de más de 500.000 habitantes',
        pill: `${formatNumber(national.metroShare.current, 1)}%`,
        stat: national.metroShare,
        unit: '%',
        digits: 1,
        note: `Comparativas: ${getComparisonStrip(national.metroShare, 1, 'pp')}. El módulo mantiene explícito el límite real del histórico disponible.`
      })
    ],
    trendChart: {
      kind: 'line',
      ariaLabel: 'Concentración urbana en España, territorio más urbano y territorio más rural',
      digits: 1,
      xLabel: 'Año',
      yLabel: 'Población en municipios grandes (%)',
      labels: labels.map(String),
      series: [
        {
          label: 'España',
          color: COLORS.dark,
          values: buildAlignedValues(labels, national.urbanShare.points)
        },
        {
          label: urbanLeader.label,
          color: COLORS.red,
          values: buildAlignedValues(labels, urbanLeader.urbanShare.points)
        },
        {
          label: ruralLeader.label,
          color: COLORS.green,
          values: buildAlignedValues(labels, ruralLeader.urbanShare.points)
        }
      ]
    },
    extremesCards: [
      {
        title: 'Territorio más urbano',
        value: urbanLeader.urbanShare.current,
        digits: 1,
        unit: '%',
        delta: urbanLeader.urbanShare.current - national.urbanShare.current,
        deltaText: `${formatSigned(urbanLeader.urbanShare.current - national.urbanShare.current, 1)} pp`,
        note: `${urbanLeader.label} lidera la concentración en municipios grandes.`
      },
      {
        title: 'Territorio más rural',
        value: ruralLeader.ruralShare.current,
        digits: 1,
        unit: '%',
        delta: ruralLeader.ruralShare.current - national.ruralShare.current,
        deltaText: `${formatSigned(ruralLeader.ruralShare.current - national.ruralShare.current, 1)} pp`,
        note: `${ruralLeader.label} conserva la mayor huella rural del conjunto.`
      },
      {
        title: 'Mayor peso metropolitano',
        value: metroLeader.metroShare.current,
        digits: 1,
        unit: '%',
        delta: metroLeader.metroShare.current - national.metroShare.current,
        deltaText: `${formatSigned(metroLeader.metroShare.current - national.metroShare.current, 1)} pp`,
        note: `${metroLeader.label} concentra la mayor población en municipios de más de 500.000 habitantes.`
      },
      {
        title: 'Mayor urbanización 2021-2025',
        value: fastestUrbanisation.urbanChange.delta,
        digits: 1,
        unit: ' pp',
        delta: fastestUrbanisation.totalChange.pctChange,
        deltaText: `${formatSigned(fastestUrbanisation.totalChange.pctChange, 1)}% población`,
        note: `${fastestUrbanisation.label} es quien más aumenta el peso de los municipios grandes desde el arranque de la serie.`
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'population', label: 'Población M', digits: 2 },
          { key: 'urbanShare', label: 'Urbano %', digits: 1 },
          { key: 'metroShare', label: '500k+ %', digits: 1 },
          { key: 'ruralShare', label: 'Rural %', digits: 1 },
          { key: 'urbanDelta', label: 'Urbano Δ', digits: 1, signed: true },
          { key: 'populationDeltaPct', label: 'Población Δ %', digits: 1, signed: true }
        ],
        rows: urbanRanking.map((territory) => ({
          label: territory.label,
          population: territory.totalMillions.current,
          urbanShare: territory.urbanShare.current,
          metroShare: territory.metroShare.current,
          ruralShare: territory.ruralShare.current,
          urbanDelta: territory.urbanChange.delta,
          populationDeltaPct: territory.totalChange.pctChange
        })),
        note: 'Rojo indica valores por encima de la media de la columna; verde, por debajo.'
      },
      ranking: {
        items: urbanRanking.slice(0, 10).map((territory) => ({
          label: territory.label,
          value: territory.urbanShare.current,
          digits: 1,
          unit: '%',
          metaPrimary: `500k+ ${formatNumber(territory.metroShare.current, 1)}%`,
          metaSecondary: `Rural ${formatNumber(territory.ruralShare.current, 1)}%`,
          metaTertiary: `Inicio ${territory.total.historical.availableFrom}`,
          metaQuaternary: `${formatSigned(territory.urbanChange.delta, 1)} pp urbanos`
        }))
      }
    },
    axisSection: {
      ranking: {
        items: urbanChangeRanking.slice(0, 10).map((territory) => ({
          label: territory.label,
          value: Math.max(territory.urbanChange.delta, 0),
          valueDisplay: `${formatSigned(territory.urbanChange.delta, 1)} pp`,
          metaPrimary: `Urbano ${formatNumber(territory.urbanShare.current, 1)}%`,
          metaSecondary: `Rural ${formatNumber(territory.ruralShare.current, 1)}%`
        }))
      },
      cards: [
        {
          title: 'Media del top 3 urbano',
          value: average(urbanRanking.slice(0, 3).map((territory) => territory.urbanShare.current)),
          digits: 1,
          unit: '%',
          delta: average(urbanRanking.slice(0, 3).map((territory) => territory.urbanShare.current - national.urbanShare.current)),
          deltaText: `${formatSigned(average(urbanRanking.slice(0, 3).map((territory) => territory.urbanShare.current - national.urbanShare.current)), 1)} pp vs España`,
          note: `Promedio de ${urbanRanking.slice(0, 3).map((territory) => territory.label).join(', ')}.`
        },
        {
          title: 'Media del top 3 rural',
          value: average([...territories].sort((left, right) => right.ruralShare.current - left.ruralShare.current).slice(0, 3).map((territory) => territory.ruralShare.current)),
          digits: 1,
          unit: '%',
          delta: average([...territories].sort((left, right) => right.ruralShare.current - left.ruralShare.current).slice(0, 3).map((territory) => territory.ruralShare.current - national.ruralShare.current)),
          deltaText: `${formatSigned(average([...territories].sort((left, right) => right.ruralShare.current - left.ruralShare.current).slice(0, 3).map((territory) => territory.ruralShare.current - national.ruralShare.current)), 1)} pp vs España`,
          note: 'Promedio de los tres territorios con mayor huella rural.'
        },
        {
          title: 'Más cerca del patrón nacional',
          value: closestToSpain.urbanShare.current,
          digits: 1,
          unit: '%',
          delta: closestToSpain.urbanShare.current - national.urbanShare.current,
          deltaText: `${formatSigned(closestToSpain.urbanShare.current - national.urbanShare.current, 1)} pp`,
          note: `${closestToSpain.label} es quien más se parece a España en concentración urbana.`
        },
        {
          title: 'Mayor peso metropolitano',
          value: metroLeader.metroShare.current,
          digits: 1,
          unit: '%',
          delta: metroLeader.metroShare.current - national.metroShare.current,
          deltaText: `${formatSigned(metroLeader.metroShare.current - national.metroShare.current, 1)} pp`,
          note: `${metroLeader.label} domina la capa más metropolitana del módulo.`
        }
      ]
    },
    methodCards: buildCensusMethodCards(national)
  };
}

function mergeIndicatorCollections(primary, secondary) {
  const map = new Map(primary.map((entry) => [entry.label, entry.points]));

  secondary.forEach((entry) => {
    const current = map.get(entry.label) ?? [];
    map.set(entry.label, mergeAnnualSeries([current, entry.points]));
  });

  return [...map.entries()].map(([label, points]) => ({ label, points }));
}

function buildDemographicMethodCards(nationalGrowth) {
  return [
    {
      title: 'Qué detecta',
      items: [
        'Crecimiento demográfico actual y frente a 5, 10 y 15 años',
        'Saldo vegetativo y saldo migratorio con el extranjero',
        'Territorios donde la migración compensa el desgaste natural',
        'Brecha entre nacimientos y defunciones'
      ]
    },
    {
      title: 'Cobertura real',
      items: [
        `${nationalGrowth.historical.availableFrom}-${nationalGrowth.historical.availableTo} en crecimiento y saldo vegetativo`,
        'Saldo migratorio exterior combinado entre 2008 y 2024',
        'Indicadores expresados por mil habitantes o por cada 1000 defunciones',
        'Lectura descriptiva, no causal'
      ]
    }
  ];
}

export function buildDemographicEventsAnalysis({
  profile,
  growthRaw,
  naturalRaw,
  migrationLegacyRaw,
  migrationCurrentRaw,
  birthDeathRaw
}) {
  const growthSeries = buildIndicatorSeries(growthRaw);
  const naturalSeries = buildIndicatorSeries(naturalRaw);
  const migrationSeries = mergeIndicatorCollections(buildIndicatorSeries(migrationLegacyRaw), buildIndicatorSeries(migrationCurrentRaw));
  const birthDeathSeries = buildIndicatorSeries(birthDeathRaw);

  const growthMap = new Map(growthSeries.map((entry) => [entry.label, entry.points]));
  const naturalMap = new Map(naturalSeries.map((entry) => [entry.label, entry.points]));
  const migrationMap = new Map(migrationSeries.map((entry) => [entry.label, entry.points]));
  const birthDeathMap = new Map(birthDeathSeries.map((entry) => [entry.label, entry.points]));

  const entries = [...growthMap.keys()]
    .filter((label) => naturalMap.has(label) && migrationMap.has(label) && birthDeathMap.has(label))
    .map((label) => {
      const growth = buildAnnualStat(growthMap.get(label));
      const natural = buildAnnualStat(naturalMap.get(label));
      const migration = buildAnnualStat(migrationMap.get(label));
      const birthDeath = buildAnnualStat(birthDeathMap.get(label));

      return {
        label,
        growth,
        natural,
        migration,
        birthDeath,
        migrationBuffer: migration.current + natural.current,
        growthDelta15: getComparisonDelta(growth, 15),
        migrationDelta15: getComparisonDelta(migration, 15),
        birthDeathGap: birthDeath.current - 1000
      };
    });

  const national = entries.find((entry) => entry.label === 'España');
  const territories = entries.filter((entry) => entry.label !== 'España');

  if (!national || territories.length < 5) {
    throw new Error('No se han encontrado suficientes series de fenómenos demográficos para construir el módulo.');
  }

  const leader = getTopBy(territories, (territory) => territory.growth.current);
  const laggard = getBottomBy(territories, (territory) => territory.growth.current);
  const worstNatural = getBottomBy(territories, (territory) => territory.natural.current);
  const highestMigration = getTopBy(territories, (territory) => territory.migration.current);
  const strongestBuffer = getTopBy(territories, (territory) => territory.migrationBuffer);
  const weakestBirthDeath = getBottomBy(territories, (territory) => territory.birthDeath.current);
  const strongestRecovery15 = getTopBy(territories.filter((territory) => Number.isFinite(territory.growthDelta15)), (territory) => territory.growthDelta15);
  const positiveGrowthNegativeNatural = territories.filter((territory) => territory.growth.current > 0 && territory.natural.current < 0);
  const migrationOffsetsNatural = territories.filter((territory) => territory.natural.current < 0 && territory.migrationBuffer > 0);
  const growthRanking = [...territories].sort((left, right) => right.growth.current - left.growth.current);
  const bufferRanking = [...territories].sort((left, right) => right.migrationBuffer - left.migrationBuffer);
  const migrationYears = national.migration.points.map((point) => point.year);

  return {
    profile,
    latestPeriod: String(national.growth.latest.year),
    coverageCopy: `${territories.length} territorios, crecimiento y saldo vegetativo ${national.growth.historical.availableFrom}-${national.growth.historical.availableTo}, migración exterior ${national.migration.historical.availableFrom}-${national.migration.historical.availableTo}.`,
    resolutionCopy: 'La lectura cruza crecimiento total, saldo natural, migración exterior y nacidos por cada 1000 defunciones para detectar dónde cambia de verdad el patrón demográfico.',
    readyStatus: `Lectura lista · fenómenos ${national.growth.latest.year}`,
    signalCards: [
      {
        label: 'España',
        value: national.growth.current,
        digits: 2,
        unit: ' ‰',
        delta: national.growthDelta15,
        deltaText: Number.isFinite(national.growthDelta15) ? `${formatSigned(national.growthDelta15, 2)} ‰ a 15 años` : '15a n/d',
        note: `El crecimiento nacional convive con un saldo vegetativo de ${formatNumber(national.natural.current, 2)}‰ y un saldo migratorio exterior de ${formatNumber(national.migration.current, 2)}‰.`,
        period: getHistoryWindowLabel(national.growth),
        sparklineValues: national.growth.sparklineValues,
        sparklineColor: COLORS.dark
      },
      {
        label: 'Peor saldo natural',
        value: worstNatural.natural.current,
        digits: 2,
        unit: ' ‰',
        delta: worstNatural.natural.current - national.natural.current,
        deltaText: `${formatSigned(worstNatural.natural.current - national.natural.current, 2)} ‰ vs España`,
        note: `${worstNatural.label} registra el saldo vegetativo más negativo del mapa actual.`,
        period: getHistoryWindowLabel(worstNatural.natural),
        sparklineValues: worstNatural.natural.sparklineValues,
        sparklineColor: COLORS.green
      },
      {
        label: 'Mayor migración exterior',
        value: highestMigration.migration.current,
        digits: 2,
        unit: ' ‰',
        delta: highestMigration.migration.current - national.migration.current,
        deltaText: `${formatSigned(highestMigration.migration.current - national.migration.current, 2)} ‰ vs España`,
        note: `${highestMigration.label} concentra la mayor intensidad reciente de saldo migratorio con el extranjero.`,
        period: getHistoryWindowLabel(highestMigration.migration),
        sparklineValues: highestMigration.migration.sparklineValues,
        sparklineColor: COLORS.red
      },
      {
        label: 'Crecen con déficit natural',
        value: positiveGrowthNegativeNatural.length,
        digits: 0,
        delta: migrationOffsetsNatural.length,
        deltaText: `${migrationOffsetsNatural.length}/${territories.length} compensan con migración`,
        note: 'Cuenta los territorios donde el crecimiento total sigue siendo positivo a pesar de tener un saldo vegetativo negativo.'
      }
    ],
    insights: [
      `España crece hoy ${formatNumber(national.growth.current, 2)}‰, pero lo hace con un saldo vegetativo negativo (${formatSigned(national.natural.current, 2)}‰). La intensidad del saldo migratorio exterior (${formatNumber(national.migration.current, 2)}‰) explica buena parte del patrón actual.`,
      `${leader.label} lidera el crecimiento con ${formatNumber(leader.growth.current, 2)}‰, mientras ${laggard.label} cierra la tabla con ${formatNumber(laggard.growth.current, 2)}‰. El peor deterioro natural aparece en ${worstNatural.label}.`,
      `${positiveGrowthNegativeNatural.length} territorios mantienen crecimiento pese a tener saldo natural negativo y en ${migrationOffsetsNatural.length} la migración exterior más que compensa ese desgaste. ${strongestBuffer.label} es el ejemplo más claro de ese patrón.`
    ],
    patternCards: [
      {
        title: 'Compensación migratoria máxima',
        value: strongestBuffer.migrationBuffer,
        digits: 2,
        unit: ' ‰',
        delta: strongestBuffer.migration.current,
        deltaText: `${formatNumber(strongestBuffer.migration.current, 2)} ‰ migración`,
        note: `${strongestBuffer.label} es el territorio donde la migración exterior más supera al déficit natural.`
      },
      {
        title: 'Peor relación nacidos/defunciones',
        value: weakestBirthDeath.birthDeath.current,
        digits: 0,
        delta: weakestBirthDeath.birthDeathGap,
        deltaText: `${formatSigned(weakestBirthDeath.birthDeathGap, 0)} vs 1000`,
        note: `${weakestBirthDeath.label} registra la relación más baja de nacidos por cada 1000 defunciones.`
      },
      {
        title: 'Mayor mejora a 15 años',
        value: strongestRecovery15?.growthDelta15 ?? NaN,
        digits: 2,
        unit: ' ‰',
        delta: strongestRecovery15?.growth.current ?? 0,
        deltaText: strongestRecovery15 ? `Actual ${formatNumber(strongestRecovery15.growth.current, 2)} ‰` : '15a n/d',
        note: strongestRecovery15
          ? `${strongestRecovery15.label} es quien más mejora el crecimiento frente a hace 15 años.`
          : 'No hay suficiente histórico homogéneo para medir la mejora a 15 años.'
      },
      {
        title: 'Déficit natural compensado',
        value: migrationOffsetsNatural.length,
        digits: 0,
        delta: migrationOffsetsNatural.length - territories.length / 2,
        deltaText: `${migrationOffsetsNatural.length}/${territories.length}`,
        note: 'Territorios donde la migración exterior actual basta para compensar un saldo vegetativo negativo.'
      }
    ],
    comparisonDecks: [
      buildHistoricalDeck({
        eyebrow: 'Serie nacional',
        title: 'Crecimiento de la población',
        pill: `${formatNumber(national.growth.current, 2)}‰`,
        stat: national.growth,
        unit: '‰',
        digits: 2,
        note: `Comparativas: ${getComparisonStrip(national.growth, 2, '‰')}. La unidad es crecimiento por mil habitantes.`
      }),
      buildHistoricalDeck({
        eyebrow: 'Componente natural',
        title: 'Saldo vegetativo',
        pill: `${formatNumber(national.natural.current, 2)}‰`,
        stat: national.natural,
        unit: '‰',
        digits: 2,
        note: `Comparativas: ${getComparisonStrip(national.natural, 2, '‰')}. El último dato sigue en negativo.`
      }),
      buildHistoricalDeck({
        eyebrow: 'Componente exterior',
        title: 'Saldo migratorio con el extranjero',
        pill: `${formatNumber(national.migration.current, 2)}‰`,
        stat: national.migration,
        unit: '‰',
        digits: 2,
        note: `Comparativas: ${getComparisonStrip(national.migration, 2, '‰')}. La serie de migración exterior combina los tramos oficiales 2008-2020 y 2021-2024.`
      })
    ],
    trendChart: {
      kind: 'line',
      ariaLabel: 'Trayectoria de España en crecimiento, saldo vegetativo y saldo migratorio con el extranjero',
      digits: 2,
      xLabel: 'Año',
      yLabel: 'Indicador demográfico (‰)',
      labels: migrationYears.map(String),
      series: [
        {
          label: 'Crecimiento total',
          color: COLORS.dark,
          values: buildAlignedValues(migrationYears, national.growth.points)
        },
        {
          label: 'Saldo vegetativo',
          color: COLORS.green,
          values: buildAlignedValues(migrationYears, national.natural.points)
        },
        {
          label: 'Migración exterior',
          color: COLORS.red,
          values: buildAlignedValues(migrationYears, national.migration.points)
        }
      ]
    },
    extremesCards: [
      {
        title: 'Mayor crecimiento',
        value: leader.growth.current,
        digits: 2,
        unit: ' ‰',
        delta: leader.growth.current - national.growth.current,
        deltaText: `${formatSigned(leader.growth.current - national.growth.current, 2)} ‰`,
        note: `${leader.label} lidera el crecimiento demográfico actual.`
      },
      {
        title: 'Menor crecimiento',
        value: laggard.growth.current,
        digits: 2,
        unit: ' ‰',
        delta: laggard.growth.current - national.growth.current,
        deltaText: `${formatSigned(laggard.growth.current - national.growth.current, 2)} ‰`,
        note: `${laggard.label} es el territorio más rezagado en crecimiento demográfico.`
      },
      {
        title: 'Saldo natural más negativo',
        value: worstNatural.natural.current,
        digits: 2,
        unit: ' ‰',
        delta: worstNatural.natural.current - national.natural.current,
        deltaText: `${formatSigned(worstNatural.natural.current - national.natural.current, 2)} ‰`,
        note: `${worstNatural.label} es el caso más extremo de desgaste natural.`
      },
      {
        title: 'Mayor compensación migratoria',
        value: strongestBuffer.migrationBuffer,
        digits: 2,
        unit: ' ‰',
        delta: strongestBuffer.migration.current,
        deltaText: `${formatNumber(strongestBuffer.migration.current, 2)} ‰ migración`,
        note: `${strongestBuffer.label} es donde la migración exterior más compensa el deterioro natural.`
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'growth', label: 'Crec. ‰', digits: 2 },
          { key: 'natural', label: 'Veget. ‰', digits: 2, signed: true },
          { key: 'migration', label: 'Migr. ext. ‰', digits: 2 },
          { key: 'birthDeath', label: 'Nac./1000 def.', digits: 0 },
          { key: 'buffer', label: 'Compens. ‰', digits: 2, signed: true },
          { key: 'growth15', label: 'Vs 15a', digits: 2, signed: true }
        ],
        rows: growthRanking.map((territory) => ({
          label: territory.label,
          growth: territory.growth.current,
          natural: territory.natural.current,
          migration: territory.migration.current,
          birthDeath: territory.birthDeath.current,
          buffer: territory.migrationBuffer,
          growth15: territory.growthDelta15
        })),
        note: 'Rojo indica valores por encima de la media de la columna; verde, por debajo.'
      },
      ranking: {
        items: growthRanking.slice(0, 10).map((territory) => ({
          label: territory.label,
          value: territory.growth.current,
          digits: 2,
          unit: '‰',
          metaPrimary: `Veget. ${formatNumber(territory.natural.current, 2)}‰`,
          metaSecondary: `Migr. ${formatNumber(territory.migration.current, 2)}‰`,
          metaTertiary: Number.isFinite(getComparisonDelta(territory.growth, 5)) ? `5a ${formatSigned(getComparisonDelta(territory.growth, 5), 2)}‰` : '5a n/d',
          metaQuaternary: Number.isFinite(territory.growthDelta15) ? `15a ${formatSigned(territory.growthDelta15, 2)}‰` : '15a n/d'
        }))
      }
    },
    axisSection: {
      ranking: {
        items: bufferRanking
          .filter((territory) => territory.migrationBuffer > 0)
          .slice(0, 10)
          .map((territory) => ({
            label: territory.label,
            value: territory.migrationBuffer,
            digits: 2,
            unit: '‰',
            metaPrimary: `Migr. ${formatNumber(territory.migration.current, 2)}‰`,
            metaSecondary: `Veget. ${formatNumber(territory.natural.current, 2)}‰`
          }))
      },
      cards: [
        {
          title: 'Media del top 3 crecimiento',
          value: average(growthRanking.slice(0, 3).map((territory) => territory.growth.current)),
          digits: 2,
          unit: ' ‰',
          delta: average(growthRanking.slice(0, 3).map((territory) => territory.growth.current - national.growth.current)),
          deltaText: `${formatSigned(average(growthRanking.slice(0, 3).map((territory) => territory.growth.current - national.growth.current)), 2)} ‰ vs España`,
          note: `Promedio de ${growthRanking.slice(0, 3).map((territory) => territory.label).join(', ')}.`
        },
        {
          title: 'Media del bottom 3 crecimiento',
          value: average(growthRanking.slice(-3).map((territory) => territory.growth.current)),
          digits: 2,
          unit: ' ‰',
          delta: average(growthRanking.slice(-3).map((territory) => territory.growth.current - national.growth.current)),
          deltaText: `${formatSigned(average(growthRanking.slice(-3).map((territory) => territory.growth.current - national.growth.current)), 2)} ‰ vs España`,
          note: `Promedio de ${growthRanking.slice(-3).map((territory) => territory.label).join(', ')}.`
        },
        {
          title: 'Más cerca del equilibrio natural',
          value: getBottomBy(territories, (territory) => Math.abs(territory.natural.current)).natural.current,
          digits: 2,
          unit: ' ‰',
          delta: getBottomBy(territories, (territory) => Math.abs(territory.natural.current)).natural.current - national.natural.current,
          deltaText: `${formatSigned(getBottomBy(territories, (territory) => Math.abs(territory.natural.current)).natural.current - national.natural.current, 2)} ‰`,
          note: `${getBottomBy(territories, (territory) => Math.abs(territory.natural.current)).label} es quien más se acerca hoy al equilibrio vegetativo.`
        },
        {
          title: 'Mayor rebote migratorio 15a',
          value: strongestRecovery15?.migrationDelta15 ?? NaN,
          digits: 2,
          unit: ' ‰',
          delta: strongestRecovery15?.growthDelta15 ?? 0,
          deltaText: strongestRecovery15 ? `${formatSigned(strongestRecovery15.growthDelta15, 2)} ‰ en crecimiento` : '15a n/d',
          note: strongestRecovery15
            ? `${strongestRecovery15.label} combina la mayor mejora del crecimiento con un fuerte cambio del saldo migratorio exterior.`
            : 'No hay suficiente histórico para medir el rebote migratorio a 15 años.'
        }
      ]
    },
    methodCards: buildDemographicMethodCards(national.growth)
  };
}
