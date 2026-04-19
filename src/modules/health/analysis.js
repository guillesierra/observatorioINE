import { deltaArrow, formatNumber, formatPeriod, formatSigned, parsePoint } from '../../utils/format.js';

const COMPARISON_YEARS = [5, 10, 15];
const NATIONAL_LABEL = 'Total Nacional';
const COLORS = {
  total: '#114b5f',
  male: '#2a6f97',
  female: '#b14d79',
  infant: '#c43b2b'
};

function splitLabel(name) {
  return String(name)
    .split('.')
    .map((part) => part.trim())
    .filter(Boolean);
}

function buildSeriesMap(raw) {
  const map = new Map();

  (raw ?? []).forEach((item) => {
    const [territory] = splitLabel(item.Nombre);
    if (!territory) return;

    const points = (item.Data ?? [])
      .map(parsePoint)
      .filter((point) => Number.isFinite(point.value) && Number.isFinite(point.year))
      .sort((left, right) => left.year - right.year);

    if (points.length) {
      map.set(territory, points);
    }
  });

  return map;
}

function getLatest(points) {
  return points?.at(-1) ?? null;
}

function getComparisonPoint(points, latest, yearsBack) {
  return (points ?? []).find((point) => point.year === latest.year - yearsBack) ?? null;
}

function getSeriesDelta(points, yearsBack) {
  const latest = getLatest(points);
  if (!latest) return NaN;
  const reference = getComparisonPoint(points, latest, yearsBack);
  if (!reference) return NaN;
  return latest.value - reference.value;
}

function getDeltaText(value, digits, unit = '') {
  if (!Number.isFinite(value)) return 'n/d';
  const suffix = unit ? ` ${unit}` : '';
  return `${deltaArrow(value)} ${formatSigned(value, digits)}${suffix}`;
}

function getHistoryLabel(points) {
  const first = points?.[0];
  const latest = getLatest(points);
  if (!first || !latest) return 'sin histórico';
  return `${formatPeriod(first)}-${formatPeriod(latest)}`;
}

function buildComparisonSteps(points, digits, unit = '') {
  const latest = getLatest(points);
  if (!latest) return [];

  return [
    {
      label: 'Actual',
      value: latest.value,
      digits,
      unit,
      period: String(latest.year),
      current: true
    },
    ...COMPARISON_YEARS.map((yearsBack) => {
      const point = getComparisonPoint(points, latest, yearsBack);
      if (!point) {
        return {
          label: `Hace ${yearsBack} años`,
          valueDisplay: 'n/d',
          period: String(latest.year - yearsBack),
          unavailable: true
        };
      }

      return {
        label: `Hace ${yearsBack} años`,
        value: point.value,
        digits,
        unit,
        period: String(point.year)
      };
    })
  ];
}

function buildComparisonNote(points, digits, unit = '', direction = 'positive-good') {
  const latest = getLatest(points);
  if (!latest) return 'No hay histórico suficiente para comparar esta serie.';

  const delta10 = getSeriesDelta(points, 10);
  if (!Number.isFinite(delta10)) {
    return `La comparación homogénea a 10 años no está disponible; se muestra solo el tramo oficial comparable hasta ${latest.year}.`;
  }

  const movement = direction === 'negative-good'
    ? (delta10 <= 0 ? 'baja' : 'sube')
    : (delta10 >= 0 ? 'sube' : 'baja');

  return `La serie ${movement} ${formatSigned(delta10, digits)}${unit ? ` ${unit}` : ''} frente a ${latest.year - 10}.`;
}

function buildDerivedGapSeries(maleSeries, femaleSeries) {
  const maleByYear = new Map((maleSeries ?? []).map((point) => [point.year, point]));
  return (femaleSeries ?? [])
    .filter((point) => maleByYear.has(point.year))
    .map((point) => ({
      year: point.year,
      month: point.month,
      value: point.value - maleByYear.get(point.year).value,
      key: point.key
    }))
    .sort((left, right) => left.year - right.year);
}

function buildRow(label, maps) {
  const totalLifeSeries = maps.totalLife.get(label) ?? [];
  const maleLifeSeries = maps.maleLife.get(label) ?? [];
  const femaleLifeSeries = maps.femaleLife.get(label) ?? [];
  const infantRateSeries = maps.infantRate.get(label) ?? [];
  const gapSeries = buildDerivedGapSeries(maleLifeSeries, femaleLifeSeries);

  return {
    label,
    totalLifeSeries,
    maleLifeSeries,
    femaleLifeSeries,
    infantRateSeries,
    gapSeries,
    totalLifeCurrent: getLatest(totalLifeSeries)?.value ?? NaN,
    maleLifeCurrent: getLatest(maleLifeSeries)?.value ?? NaN,
    femaleLifeCurrent: getLatest(femaleLifeSeries)?.value ?? NaN,
    infantRateCurrent: getLatest(infantRateSeries)?.value ?? NaN,
    gapCurrent: getLatest(gapSeries)?.value ?? NaN,
    totalLifeDelta5: getSeriesDelta(totalLifeSeries, 5),
    totalLifeDelta10: getSeriesDelta(totalLifeSeries, 10),
    maleLifeDelta10: getSeriesDelta(maleLifeSeries, 10),
    femaleLifeDelta10: getSeriesDelta(femaleLifeSeries, 10),
    infantRateDelta10: getSeriesDelta(infantRateSeries, 10),
    gapDelta10: getSeriesDelta(gapSeries, 10)
  };
}

function pickExtreme(rows, key, mode = 'max') {
  const filtered = rows.filter((row) => Number.isFinite(row[key]));
  if (!filtered.length) return null;

  return filtered.reduce((best, current) => {
    if (!best) return current;
    if (mode === 'min') {
      return current[key] < best[key] ? current : best;
    }
    return current[key] > best[key] ? current : best;
  }, null);
}

function buildSignalCards(spain) {
  return [
    {
      label: 'Esperanza total',
      value: spain.totalLifeCurrent,
      unit: 'años',
      digits: 1,
      delta: spain.totalLifeDelta10,
      deltaText: `${getDeltaText(spain.totalLifeDelta10, 1, 'años')} a 10 años`,
      note: `Esperanza de vida al nacer de España en ${getLatest(spain.totalLifeSeries)?.year ?? 'n/d'}.`,
      period: getHistoryLabel(spain.totalLifeSeries),
      sparklineValues: spain.totalLifeSeries.slice(-20).map((point) => point.value),
      sparklineColor: COLORS.total
    },
    {
      label: 'Hombres',
      value: spain.maleLifeCurrent,
      unit: 'años',
      digits: 1,
      delta: spain.maleLifeDelta10,
      deltaText: `${getDeltaText(spain.maleLifeDelta10, 1, 'años')} a 10 años`,
      note: 'Esperanza de vida al nacer de los hombres en España.',
      period: getHistoryLabel(spain.maleLifeSeries),
      sparklineValues: spain.maleLifeSeries.slice(-20).map((point) => point.value),
      sparklineColor: COLORS.male
    },
    {
      label: 'Mujeres',
      value: spain.femaleLifeCurrent,
      unit: 'años',
      digits: 1,
      delta: spain.femaleLifeDelta10,
      deltaText: `${getDeltaText(spain.femaleLifeDelta10, 1, 'años')} a 10 años`,
      note: 'Esperanza de vida al nacer de las mujeres en España.',
      period: getHistoryLabel(spain.femaleLifeSeries),
      sparklineValues: spain.femaleLifeSeries.slice(-20).map((point) => point.value),
      sparklineColor: COLORS.female
    },
    {
      label: 'Mortalidad 0 años',
      value: spain.infantRateCurrent,
      digits: 2,
      delta: spain.infantRateDelta10,
      deltaText: `${getDeltaText(spain.infantRateDelta10, 2)} a 10 años`,
      note: 'Tasa de mortalidad en 0 años de España.',
      period: getHistoryLabel(spain.infantRateSeries),
      sparklineValues: spain.infantRateSeries.slice(-20).map((point) => point.value),
      sparklineColor: COLORS.infant
    }
  ];
}

function buildPatternCards(territories) {
  const highestLife = pickExtreme(territories, 'totalLifeCurrent');
  const lowestLife = pickExtreme(territories, 'totalLifeCurrent', 'min');
  const widestGap = pickExtreme(territories, 'gapCurrent');
  const highestInfantRate = pickExtreme(territories, 'infantRateCurrent');

  return [
    {
      title: 'Mayor esperanza de vida',
      value: highestLife?.totalLifeCurrent,
      unit: 'años',
      digits: 1,
      delta: highestLife?.totalLifeDelta10,
      deltaText: `${getDeltaText(highestLife?.totalLifeDelta10, 1, 'años')} a 10 años`,
      note: `${highestLife?.label ?? 'n/d'} lidera hoy la esperanza de vida al nacer.`
    },
    {
      title: 'Menor esperanza de vida',
      value: lowestLife?.totalLifeCurrent,
      unit: 'años',
      digits: 1,
      delta: lowestLife?.totalLifeDelta10,
      deltaText: `${getDeltaText(lowestLife?.totalLifeDelta10, 1, 'años')} a 10 años`,
      note: `${lowestLife?.label ?? 'n/d'} se sitúa hoy en la parte más baja de la longevidad observada.`
    },
    {
      title: 'Mayor brecha por sexo',
      value: widestGap?.gapCurrent,
      unit: 'años',
      digits: 1,
      delta: widestGap?.gapDelta10,
      deltaText: `${getDeltaText(widestGap?.gapDelta10, 1, 'años')} a 10 años`,
      note: `${widestGap?.label ?? 'n/d'} registra la distancia más alta entre mujeres y hombres.`
    },
    {
      title: 'Mayor mortalidad infantil',
      value: highestInfantRate?.infantRateCurrent,
      digits: 2,
      delta: highestInfantRate?.infantRateDelta10,
      deltaText: `${getDeltaText(highestInfantRate?.infantRateDelta10, 2)} a 10 años`,
      note: `${highestInfantRate?.label ?? 'n/d'} muestra la tasa más alta en 0 años en el último corte.`
    }
  ];
}

function buildComparisonDecks(spain) {
  return [
    {
      eyebrow: 'España',
      title: 'Esperanza de vida total',
      pill: getHistoryLabel(spain.totalLifeSeries),
      steps: buildComparisonSteps(spain.totalLifeSeries, 1, 'años'),
      note: buildComparisonNote(spain.totalLifeSeries, 1, 'años', 'positive-good')
    },
    {
      eyebrow: 'España',
      title: 'Esperanza de vida de los hombres',
      pill: getHistoryLabel(spain.maleLifeSeries),
      steps: buildComparisonSteps(spain.maleLifeSeries, 1, 'años'),
      note: buildComparisonNote(spain.maleLifeSeries, 1, 'años', 'positive-good')
    },
    {
      eyebrow: 'España',
      title: 'Esperanza de vida de las mujeres',
      pill: getHistoryLabel(spain.femaleLifeSeries),
      steps: buildComparisonSteps(spain.femaleLifeSeries, 1, 'años'),
      note: buildComparisonNote(spain.femaleLifeSeries, 1, 'años', 'positive-good')
    },
    {
      eyebrow: 'España',
      title: 'Mortalidad en 0 años',
      pill: getHistoryLabel(spain.infantRateSeries),
      steps: buildComparisonSteps(spain.infantRateSeries, 2),
      note: buildComparisonNote(spain.infantRateSeries, 2, '', 'negative-good')
    }
  ];
}

function buildTrendChart(spain) {
  const total = spain.totalLifeSeries.slice(-20);
  const male = spain.maleLifeSeries.slice(-20);
  const female = spain.femaleLifeSeries.slice(-20);

  return {
    ariaLabel: 'Evolución anual de la esperanza de vida al nacer por sexo en España',
    digits: 1,
    xLabel: 'Año',
    yLabel: 'Esperanza de vida (años)',
    labels: total.map((point) => String(point.year)),
    series: [
      {
        label: 'Total',
        color: COLORS.total,
        values: total.map((point) => point.value)
      },
      {
        label: 'Hombres',
        color: COLORS.male,
        values: male.map((point) => point.value)
      },
      {
        label: 'Mujeres',
        color: COLORS.female,
        values: female.map((point) => point.value)
      }
    ]
  };
}

function buildExtremesCards(territories) {
  const highestLife = pickExtreme(territories, 'totalLifeCurrent');
  const lowestLife = pickExtreme(territories, 'totalLifeCurrent', 'min');
  const highestInfantRate = pickExtreme(territories, 'infantRateCurrent');
  const lowestInfantRate = pickExtreme(territories, 'infantRateCurrent', 'min');

  return [
    {
      title: 'Mayor longevidad actual',
      value: highestLife?.totalLifeCurrent,
      unit: 'años',
      digits: 1,
      delta: highestLife?.totalLifeDelta10,
      deltaText: `${getDeltaText(highestLife?.totalLifeDelta10, 1, 'años')} a 10 años`,
      note: `${highestLife?.label ?? 'n/d'} lidera hoy la esperanza de vida total.`
    },
    {
      title: 'Menor longevidad actual',
      value: lowestLife?.totalLifeCurrent,
      unit: 'años',
      digits: 1,
      delta: lowestLife?.totalLifeDelta10,
      deltaText: `${getDeltaText(lowestLife?.totalLifeDelta10, 1, 'años')} a 10 años`,
      note: `${lowestLife?.label ?? 'n/d'} cierra hoy la clasificación de esperanza de vida.`
    },
    {
      title: 'Mayor mortalidad en 0 años',
      value: highestInfantRate?.infantRateCurrent,
      digits: 2,
      delta: highestInfantRate?.infantRateDelta10,
      deltaText: `${getDeltaText(highestInfantRate?.infantRateDelta10, 2)} a 10 años`,
      note: `${highestInfantRate?.label ?? 'n/d'} presenta la tasa más alta en 0 años.`
    },
    {
      title: 'Menor mortalidad en 0 años',
      value: lowestInfantRate?.infantRateCurrent,
      digits: 2,
      delta: lowestInfantRate?.infantRateDelta10,
      deltaText: `${getDeltaText(lowestInfantRate?.infantRateDelta10, 2)} a 10 años`,
      note: `${lowestInfantRate?.label ?? 'n/d'} muestra la tasa más baja en 0 años.`
    }
  ];
}

function buildDetailSection(territories) {
  return {
    matrix: {
      labelColumn: 'Territorio',
      columns: [
        { key: 'totalLifeCurrent', label: 'Esperanza total', digits: 1 },
        { key: 'maleLifeCurrent', label: 'Hombres', digits: 1 },
        { key: 'femaleLifeCurrent', label: 'Mujeres', digits: 1 },
        { key: 'gapCurrent', label: 'Brecha', digits: 1, signed: true },
        { key: 'infantRateCurrent', label: 'Mortalidad 0 años', digits: 2 }
      ],
      rows: territories
        .slice()
        .sort((left, right) => right.totalLifeCurrent - left.totalLifeCurrent)
        .map((row) => ({
          label: row.label,
          totalLifeCurrent: row.totalLifeCurrent,
          maleLifeCurrent: row.maleLifeCurrent,
          femaleLifeCurrent: row.femaleLifeCurrent,
          gapCurrent: row.gapCurrent,
          infantRateCurrent: row.infantRateCurrent
        })),
      note: 'La matriz compara longevidad total, diferencia por sexo y mortalidad en 0 años en el último corte oficial del INE.'
    },
    ranking: {
      items: territories
        .slice()
        .sort((left, right) => right.totalLifeCurrent - left.totalLifeCurrent)
        .slice(0, 10)
        .map((row) => ({
          label: row.label,
          value: row.totalLifeCurrent,
          unit: 'años',
          digits: 1,
          metaPrimary: `Brecha ${formatSigned(row.gapCurrent, 1)} años`,
          metaSecondary: `Mortalidad 0 años ${formatNumber(row.infantRateCurrent, 2)}`,
          metaTertiary: `Hombres ${formatNumber(row.maleLifeCurrent, 1)} años`,
          metaQuaternary: `Mujeres ${formatNumber(row.femaleLifeCurrent, 1)} años`
        }))
    }
  };
}

function buildAxisSection(territories) {
  const widestGap = pickExtreme(territories, 'gapCurrent');
  const narrowestGap = pickExtreme(territories, 'gapCurrent', 'min');
  const strongestImprovement = pickExtreme(territories, 'totalLifeDelta10');
  const highestInfantRate = pickExtreme(territories, 'infantRateCurrent');

  return {
    ranking: {
      items: territories
        .slice()
        .sort((left, right) => right.gapCurrent - left.gapCurrent)
        .slice(0, 10)
        .map((row) => ({
          label: row.label,
          value: row.gapCurrent,
          unit: 'años',
          digits: 1,
          metaPrimary: `Esperanza total ${formatNumber(row.totalLifeCurrent, 1)} años`,
          metaSecondary: `Hombres ${formatNumber(row.maleLifeCurrent, 1)} · Mujeres ${formatNumber(row.femaleLifeCurrent, 1)}`,
          metaTertiary: `Cambio 10 años ${formatSigned(row.totalLifeDelta10, 1)} años`,
          metaQuaternary: `Mortalidad 0 años ${formatNumber(row.infantRateCurrent, 2)}`
        }))
    },
    cards: [
      {
        title: 'Brecha más alta',
        value: widestGap?.gapCurrent,
        unit: 'años',
        digits: 1,
        delta: widestGap?.gapDelta10,
        deltaText: `${getDeltaText(widestGap?.gapDelta10, 1, 'años')} a 10 años`,
        note: `${widestGap?.label ?? 'n/d'} mantiene la mayor ventaja femenina en esperanza de vida.`
      },
      {
        title: 'Brecha más baja',
        value: narrowestGap?.gapCurrent,
        unit: 'años',
        digits: 1,
        delta: narrowestGap?.gapDelta10,
        deltaText: `${getDeltaText(narrowestGap?.gapDelta10, 1, 'años')} a 10 años`,
        note: `${narrowestGap?.label ?? 'n/d'} muestra hoy la menor distancia entre mujeres y hombres.`
      },
      {
        title: 'Mayor mejora a 10 años',
        value: strongestImprovement?.totalLifeDelta10,
        unit: 'años',
        digits: 1,
        delta: strongestImprovement?.totalLifeDelta10,
        deltaText: `${getDeltaText(strongestImprovement?.totalLifeDelta10, 1, 'años')} acumulados`,
        note: `${strongestImprovement?.label ?? 'n/d'} registra la mayor mejora de longevidad en la última década comparable.`
      },
      {
        title: 'Peor mortalidad infantil',
        value: highestInfantRate?.infantRateCurrent,
        digits: 2,
        delta: highestInfantRate?.infantRateDelta10,
        deltaText: `${getDeltaText(highestInfantRate?.infantRateDelta10, 2)} a 10 años`,
        note: `${highestInfantRate?.label ?? 'n/d'} presenta la señal más débil en mortalidad de 0 años.`
      }
    ]
  };
}

function buildMethodCards(latestPoint, firstPoint, territoryCount) {
  return [
    {
      title: 'Cobertura',
      items: [
        `${territoryCount} territorios y total nacional`,
        `Serie anual ${firstPoint.year}-${latestPoint.year}`,
        'Esperanza de vida al nacer por sexo y tasa de mortalidad en 0 años'
      ]
    },
    {
      title: 'Indicadores usados',
      items: [
        'Esperanza de vida total al nacer',
        'Esperanza de vida masculina y femenina al nacer',
        'Tasa de mortalidad en 0 años'
      ]
    },
    {
      title: 'Límites',
      items: [
        'La pieza describe diferencias observadas, no causas clínicas o asistenciales',
        'Ceuta y Melilla pueden mostrar más volatilidad por menor tamaño',
        'El módulo no incluye hospitalización, morbilidad o causas específicas de muerte'
      ]
    }
  ];
}

export function buildHealthAnalysis({
  profile,
  totalLifeRaw,
  maleLifeRaw,
  femaleLifeRaw,
  infantRateRaw
}) {
  const maps = {
    totalLife: buildSeriesMap(totalLifeRaw),
    maleLife: buildSeriesMap(maleLifeRaw),
    femaleLife: buildSeriesMap(femaleLifeRaw),
    infantRate: buildSeriesMap(infantRateRaw)
  };

  const labels = [...maps.totalLife.keys()].filter((label) => (
    maps.maleLife.has(label)
    && maps.femaleLife.has(label)
    && maps.infantRate.has(label)
  ));

  const rows = labels.map((label) => buildRow(label, maps));
  const spain = rows.find((row) => row.label === NATIONAL_LABEL);
  const territories = rows.filter((row) => row.label !== NATIONAL_LABEL);

  if (!spain || !territories.length) {
    throw new Error('No hay datos suficientes para construir Salud.');
  }

  const latestPoint = getLatest(spain.totalLifeSeries);
  const firstPoint = spain.totalLifeSeries[0];
  if (!latestPoint || !firstPoint) {
    throw new Error('No hay histórico suficiente para construir Salud.');
  }

  const highestLife = pickExtreme(territories, 'totalLifeCurrent');
  const lowestLife = pickExtreme(territories, 'totalLifeCurrent', 'min');
  const widestGap = pickExtreme(territories, 'gapCurrent');
  const highestInfantRate = pickExtreme(territories, 'infantRateCurrent');
  const strongestImprovement = pickExtreme(territories, 'totalLifeDelta10');

  return {
    profile,
    latestPeriod: String(latestPoint.year),
    coverageCopy: `${territories.length} territorios y serie anual ${firstPoint.year}-${latestPoint.year} de longevidad al nacer y mortalidad en 0 años.`,
    resolutionCopy: 'La página cruza esperanza de vida total, diferencia entre hombres y mujeres y mortalidad infantil para medir mejora sanitaria acumulada y brechas territoriales persistentes.',
    readyStatus: `Lectura lista · último dato disponible: ${latestPoint.year}`,
    signalCards: buildSignalCards(spain),
    insights: [
      `España llega a ${latestPoint.year} con ${formatNumber(spain.totalLifeCurrent, 1)} años de esperanza de vida al nacer. La cifra se reparte entre ${formatNumber(spain.maleLifeCurrent, 1)} años en hombres y ${formatNumber(spain.femaleLifeCurrent, 1)} en mujeres, una brecha de ${formatNumber(spain.gapCurrent, 1)} años.`,
      `${highestLife?.label ?? 'n/d'} lidera la longevidad con ${formatNumber(highestLife?.totalLifeCurrent ?? NaN, 1)} años, mientras ${lowestLife?.label ?? 'n/d'} queda en ${formatNumber(lowestLife?.totalLifeCurrent ?? NaN, 1)}. La mayor distancia entre mujeres y hombres aparece en ${widestGap?.label ?? 'n/d'} con ${formatNumber(widestGap?.gapCurrent ?? NaN, 1)} años.`,
      `${highestInfantRate?.label ?? 'n/d'} muestra hoy la tasa más alta de mortalidad en 0 años con ${formatNumber(highestInfantRate?.infantRateCurrent ?? NaN, 2)}, mientras la mayor mejora de esperanza de vida frente a hace 10 años se observa en ${strongestImprovement?.label ?? 'n/d'} con ${formatSigned(strongestImprovement?.totalLifeDelta10 ?? NaN, 1)} años.`
    ],
    patternCards: buildPatternCards(territories),
    comparisonDecks: buildComparisonDecks(spain),
    trendChart: buildTrendChart(spain),
    extremesCards: buildExtremesCards(territories),
    detailSection: buildDetailSection(territories),
    axisSection: buildAxisSection(territories),
    methodCards: buildMethodCards(latestPoint, firstPoint, territories.length)
  };
}
