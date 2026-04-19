import {
  deltaArrow,
  formatNumber,
  formatPeriod,
  formatShortPeriod,
  formatSigned,
  normalizeText,
  parsePoint
} from '../../utils/format.js';

const COMPARISON_MONTHS = [12, 24, 36];
const NATIONAL_LABEL = 'Total Nacional';
const COLORS = {
  homes: '#c43b2b',
  places: '#bf6f1f',
  share: '#8a3d91',
  ratio: '#1d6f6d',
  spain: '#8a3d91',
  leaderA: '#c43b2b',
  leaderB: '#1d6f6d'
};

function average(values) {
  const filtered = values.filter((value) => Number.isFinite(value));
  if (!filtered.length) return NaN;
  return filtered.reduce((sum, value) => sum + value, 0) / filtered.length;
}

function standardDeviation(values) {
  const filtered = values.filter((value) => Number.isFinite(value));
  if (filtered.length < 2) return 0;

  const mean = average(filtered);
  const variance = filtered.reduce((sum, value) => sum + (value - mean) ** 2, 0) / filtered.length;
  return Math.sqrt(variance);
}

function splitLabel(name) {
  return String(name)
    .split('.')
    .map((part) => part.trim())
    .filter(Boolean);
}

function sortPoints(data) {
  return (data ?? [])
    .map(parsePoint)
    .filter((point) => Number.isFinite(point.value) && Number.isFinite(point.year) && Number.isFinite(point.month))
    .sort((left, right) => {
      if (left.year !== right.year) return left.year - right.year;
      return left.month - right.month;
    });
}

function getMetricKey(metricLabel) {
  const metric = normalizeText(metricLabel);

  if (metric === 'viviendas turisticas') return 'homes';
  if (metric === 'plazas') return 'places';
  if (metric === 'plazas por vivienda turistica') return 'ratio';
  if (metric.startsWith('porcentaje de viviendas turisticas sobre el total de viviendas censadas')) return 'share';

  return null;
}

function buildSeriesMaps(raw) {
  const maps = {
    homes: new Map(),
    places: new Map(),
    ratio: new Map(),
    share: new Map()
  };

  (raw ?? []).forEach((item) => {
    const [territory, metricLabel] = splitLabel(item.Nombre);
    const metricKey = getMetricKey(metricLabel);
    if (!territory || !metricKey) return;

    const points = sortPoints(item.Data);
    if (points.length) {
      maps[metricKey].set(territory, points);
    }
  });

  return maps;
}

function getLatest(points) {
  return points?.at(-1) ?? null;
}

function getShiftedMonth(point, monthsBack) {
  const totalMonths = (point.year * 12) + (point.month - 1) - monthsBack;
  return {
    year: Math.floor(totalMonths / 12),
    month: (totalMonths % 12) + 1
  };
}

function getComparisonPoint(points, latest, monthsBack) {
  const target = getShiftedMonth(latest, monthsBack);
  return (points ?? []).find((point) => (
    point.year === target.year && point.month === target.month
  )) ?? null;
}

function getSeriesDelta(points, monthsBack) {
  const latest = getLatest(points);
  if (!latest) return NaN;

  const reference = getComparisonPoint(points, latest, monthsBack);
  if (!reference) return NaN;

  return latest.value - reference.value;
}

function buildHistoricalBenchmark(points) {
  const latest = getLatest(points);
  if (!latest) {
    return {
      mean: NaN,
      std: 0,
      deltaVsMean: NaN,
      zScore: NaN
    };
  }

  const sameMonthWindow = (points ?? []).filter((point) => point.month === latest.month);
  const historyOnly = sameMonthWindow.filter((point) => point.key !== latest.key);
  const values = historyOnly.map((point) => point.value);
  const mean = average(values);
  const std = standardDeviation(values);
  const deltaVsMean = latest.value - mean;

  return {
    mean,
    std,
    deltaVsMean,
    zScore: std ? deltaVsMean / std : 0
  };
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
      period: formatPeriod(latest),
      current: true
    },
    ...COMPARISON_MONTHS.map((monthsBack) => {
      const point = getComparisonPoint(points, latest, monthsBack);
      if (!point) {
        return {
          label: `Hace ${monthsBack} meses`,
          valueDisplay: 'n/d',
          period: '',
          unavailable: true
        };
      }

      return {
        label: `Hace ${monthsBack} meses`,
        value: point.value,
        digits,
        unit,
        period: formatPeriod(point)
      };
    })
  ];
}

function buildComparisonNote(points, digits, deltaUnit = '') {
  const latest = getLatest(points);
  if (!latest) return 'No hay histórico suficiente para comparar esta serie.';

  const comparisons = COMPARISON_MONTHS.map((monthsBack) => {
    const delta = getSeriesDelta(points, monthsBack);
    if (!Number.isFinite(delta)) {
      return `${monthsBack}m n/d`;
    }

    return `${monthsBack}m ${formatSigned(delta, digits)}${deltaUnit ? ` ${deltaUnit}` : ''}`;
  }).join(' · ');

  return `Comparativas homogéneas del mismo mes: ${comparisons}.`;
}

function buildLookup(points) {
  return new Map((points ?? []).map((point) => [point.key, point]));
}

function buildRow(label, maps) {
  const homesSeries = maps.homes.get(label) ?? [];
  const placesSeries = maps.places.get(label) ?? [];
  const ratioSeries = maps.ratio.get(label) ?? [];
  const shareSeries = maps.share.get(label) ?? [];

  return {
    label,
    homesSeries,
    placesSeries,
    ratioSeries,
    shareSeries,
    homesCurrent: getLatest(homesSeries)?.value ?? NaN,
    placesCurrent: getLatest(placesSeries)?.value ?? NaN,
    ratioCurrent: getLatest(ratioSeries)?.value ?? NaN,
    shareCurrent: getLatest(shareSeries)?.value ?? NaN,
    homesDelta12: getSeriesDelta(homesSeries, 12),
    homesDelta36: getSeriesDelta(homesSeries, 36),
    placesDelta12: getSeriesDelta(placesSeries, 12),
    ratioDelta12: getSeriesDelta(ratioSeries, 12),
    shareDelta12: getSeriesDelta(shareSeries, 12),
    shareDelta36: getSeriesDelta(shareSeries, 36),
    homesHistorical: buildHistoricalBenchmark(homesSeries),
    shareHistorical: buildHistoricalBenchmark(shareSeries),
    ratioHistorical: buildHistoricalBenchmark(ratioSeries)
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

function buildRankMap(rows, key) {
  return new Map(
    rows
      .slice()
      .sort((left, right) => right[key] - left[key])
      .map((row, index) => [row.label, index + 1])
  );
}

function buildConcentration(rows, key, total, topCount = 3) {
  const leaders = rows
    .slice()
    .sort((left, right) => right[key] - left[key])
    .slice(0, topCount);

  const sum = leaders.reduce((acc, row) => acc + row[key], 0);
  return {
    leaders,
    value: total ? (sum / total) * 100 : NaN
  };
}

function buildSignalCards(spain) {
  return [
    {
      label: 'Viviendas turísticas',
      value: spain.homesCurrent,
      digits: 0,
      delta: spain.homesDelta12,
      deltaText: `${getDeltaText(spain.homesDelta12, 0)} a 12 meses`,
      note: `Stock estimado de viviendas turísticas de España en ${formatPeriod(getLatest(spain.homesSeries))}.`,
      period: getHistoryLabel(spain.homesSeries),
      sparklineValues: spain.homesSeries.slice(-18).map((point) => point.value),
      sparklineColor: COLORS.homes
    },
    {
      label: 'Plazas',
      value: spain.placesCurrent,
      digits: 0,
      delta: spain.placesDelta12,
      deltaText: `${getDeltaText(spain.placesDelta12, 0)} a 12 meses`,
      note: 'Capacidad total estimada en plazas ofertadas por vivienda turística.',
      period: getHistoryLabel(spain.placesSeries),
      sparklineValues: spain.placesSeries.slice(-18).map((point) => point.value),
      sparklineColor: COLORS.places
    },
    {
      label: 'Peso sobre viviendas',
      value: spain.shareCurrent,
      unit: '%',
      digits: 2,
      delta: spain.shareDelta12,
      deltaText: `${getDeltaText(spain.shareDelta12, 2, 'p.p.')} a 12 meses`,
      note: 'Porcentaje de viviendas turísticas sobre el parque de viviendas censadas.',
      period: getHistoryLabel(spain.shareSeries),
      sparklineValues: spain.shareSeries.slice(-18).map((point) => point.value),
      sparklineColor: COLORS.share
    },
    {
      label: 'Plazas por vivienda',
      value: spain.ratioCurrent,
      digits: 2,
      delta: spain.ratioDelta12,
      deltaText: `${getDeltaText(spain.ratioDelta12, 2)} a 12 meses`,
      note: 'Densidad media de plazas en cada vivienda turística registrada experimentalmente.',
      period: getHistoryLabel(spain.ratioSeries),
      sparklineValues: spain.ratioSeries.slice(-18).map((point) => point.value),
      sparklineColor: COLORS.ratio
    }
  ];
}

function buildPatternCards(territories, extras) {
  const highestShare = pickExtreme(territories, 'shareCurrent');

  return [
    {
      title: 'Mayor peso residencial',
      value: highestShare?.shareCurrent,
      unit: '%',
      digits: 2,
      delta: highestShare?.shareDelta12,
      deltaText: `${getDeltaText(highestShare?.shareDelta12, 2, 'p.p.')} a 12 meses`,
      note: `${highestShare?.label ?? 'n/d'} concentra hoy la mayor cuota de vivienda turística sobre su parque residencial.`
    },
    {
      title: 'Concentración top 3',
      value: extras.top3HomesConcentration?.value,
      unit: '%',
      digits: 1,
      delta: (extras.top3PlacesConcentration?.value ?? 0) - (extras.top3HomesConcentration?.value ?? 0),
      deltaText: Number.isFinite(extras.top3PlacesConcentration?.value)
        ? `${formatSigned((extras.top3PlacesConcentration?.value ?? 0) - (extras.top3HomesConcentration?.value ?? 0), 1)} p.p. plazas vs viviendas`
        : 'n/d',
      note: `Las tres comunidades con mayor stock concentran ${formatNumber(extras.top3HomesConcentration?.value ?? NaN, 1)}% de las viviendas turísticas de España.`
    },
    {
      title: 'Más sobre su patrón',
      value: extras.aboveOwnPattern?.shareCurrent,
      unit: '%',
      digits: 2,
      delta: extras.aboveOwnPattern?.shareHistorical?.deltaVsMean,
      deltaText: `${getDeltaText(extras.aboveOwnPattern?.shareHistorical?.deltaVsMean, 2, 'p.p.')} vs media propia`,
      note: `${extras.aboveOwnPattern?.label ?? 'n/d'} es el territorio más por encima de su media histórica para este mismo mes.`
    },
    {
      title: 'Densidad fuera de escala',
      value: extras.hiddenDensity?.ratioCurrent,
      digits: 2,
      delta: extras.hiddenDensity?.ratioRankGap,
      deltaText: Number.isFinite(extras.hiddenDensity?.ratioRankGap)
        ? `Gap ranking ${formatSigned(extras.hiddenDensity?.ratioRankGap, 0)}`
        : 'n/d',
      note: `${extras.hiddenDensity?.label ?? 'n/d'} destaca más por plazas por vivienda que por volumen relativo sobre el parque residencial.`
    }
  ];
}

function buildComparisonDecks(spain) {
  return [
    {
      eyebrow: 'España',
      title: 'Viviendas turísticas',
      pill: getHistoryLabel(spain.homesSeries),
      steps: buildComparisonSteps(spain.homesSeries, 0),
      note: buildComparisonNote(spain.homesSeries, 0)
    },
    {
      eyebrow: 'España',
      title: 'Plazas',
      pill: getHistoryLabel(spain.placesSeries),
      steps: buildComparisonSteps(spain.placesSeries, 0),
      note: buildComparisonNote(spain.placesSeries, 0)
    },
    {
      eyebrow: 'España',
      title: 'Peso sobre el parque residencial',
      pill: getHistoryLabel(spain.shareSeries),
      steps: buildComparisonSteps(spain.shareSeries, 2, '%'),
      note: buildComparisonNote(spain.shareSeries, 2, 'p.p.')
    },
    {
      eyebrow: 'España',
      title: 'Plazas por vivienda turística',
      pill: getHistoryLabel(spain.ratioSeries),
      steps: buildComparisonSteps(spain.ratioSeries, 2),
      note: buildComparisonNote(spain.ratioSeries, 2)
    }
  ];
}

function buildTrendChart(spain, territories) {
  const leaders = territories
    .slice()
    .sort((left, right) => right.shareCurrent - left.shareCurrent)
    .slice(0, 2);

  const base = spain.shareSeries.slice(-24);
  const keys = base.map((point) => point.key);

  return {
    ariaLabel: 'Evolución mensual del peso de la vivienda turística sobre el parque residencial en España y en los territorios con mayor cuota actual',
    digits: 2,
    xLabel: 'Mes',
    yLabel: 'Vivienda turística sobre parque residencial (%)',
    labels: base.map(formatShortPeriod),
    series: [
      {
        label: 'España',
        color: COLORS.spain,
        values: base.map((point) => point.value)
      },
      ...leaders.map((row, index) => {
        const lookup = buildLookup(row.shareSeries);
        return {
          label: row.label,
          color: index === 0 ? COLORS.leaderA : COLORS.leaderB,
          values: keys.map((key) => lookup.get(key)?.value ?? NaN)
        };
      })
    ]
  };
}

function buildExtremesCards(territories) {
  const highestShare = pickExtreme(territories, 'shareCurrent');
  const strongestGrowth = pickExtreme(territories, 'homesDelta12');
  const strongestGrowth36 = pickExtreme(territories, 'homesDelta36');
  const highestHistoricalShare = territories
    .filter((row) => Number.isFinite(row.shareHistorical?.zScore))
    .reduce((best, row) => (!best || row.shareHistorical.zScore > best.shareHistorical.zScore ? row : best), null);

  return [
    {
      title: 'Mayor cuota actual',
      value: highestShare?.shareCurrent,
      unit: '%',
      digits: 2,
      delta: highestShare?.shareDelta12,
      deltaText: `${getDeltaText(highestShare?.shareDelta12, 2, 'p.p.')} a 12 meses`,
      note: `${highestShare?.label ?? 'n/d'} lidera la presión residencial relativa de la vivienda turística.`
    },
    {
      title: 'Más sobre su media',
      value: highestHistoricalShare?.shareCurrent,
      unit: '%',
      digits: 2,
      delta: highestHistoricalShare?.shareHistorical?.deltaVsMean,
      deltaText: `${getDeltaText(highestHistoricalShare?.shareHistorical?.deltaVsMean, 2, 'p.p.')} vs media`,
      note: `${highestHistoricalShare?.label ?? 'n/d'} es el territorio más recalentado respecto a su propio patrón mensual.`
    },
    {
      title: 'Cambio a 12 meses más alto',
      value: strongestGrowth?.homesCurrent,
      digits: 0,
      delta: strongestGrowth?.homesDelta12,
      deltaText: `${getDeltaText(strongestGrowth?.homesDelta12, 0)} a 12 meses`,
      note: `${strongestGrowth?.label ?? 'n/d'} registra la variación más alta de viviendas turísticas frente al mismo mes de hace un año.`
    },
    {
      title: 'Cambio a 36 meses más alto',
      value: strongestGrowth36?.homesCurrent,
      digits: 0,
      delta: strongestGrowth36?.homesDelta36,
      deltaText: `${getDeltaText(strongestGrowth36?.homesDelta36, 0)} a 36 meses`,
      note: `${strongestGrowth36?.label ?? 'n/d'} es el territorio con mayor expansión acumulada del stock en tres años.`
    }
  ];
}

function buildDetailSection(territories) {
  return {
    matrix: {
      labelColumn: 'Territorio',
      columns: [
        { key: 'homesCurrent', label: 'Viviendas', digits: 0 },
        { key: 'placesCurrent', label: 'Plazas', digits: 0 },
        { key: 'shareCurrent', label: '% parque', digits: 2 },
        { key: 'ratioCurrent', label: 'Plazas/viv.', digits: 2 },
        { key: 'homesDelta12', label: 'Cambio 12m', digits: 0, signed: true },
        { key: 'homesDelta36', label: 'Cambio 36m', digits: 0, signed: true }
      ],
      rows: territories
        .slice()
        .sort((left, right) => right.shareCurrent - left.shareCurrent)
        .map((row) => ({
          label: row.label,
          homesCurrent: row.homesCurrent,
          placesCurrent: row.placesCurrent,
          shareCurrent: row.shareCurrent,
          ratioCurrent: row.ratioCurrent,
          homesDelta12: row.homesDelta12,
          homesDelta36: row.homesDelta36
        })),
      note: 'La matriz compara volumen, capacidad, densidad y variación reciente del stock experimental en el último corte oficial del INE.'
    },
    ranking: {
      items: territories
        .slice()
        .sort((left, right) => right.shareCurrent - left.shareCurrent)
        .slice(0, 10)
        .map((row) => ({
          label: row.label,
          value: row.shareCurrent,
          unit: '%',
          digits: 2,
          metaPrimary: `Viviendas ${formatNumber(row.homesCurrent, 0)}`,
          metaSecondary: `Plazas/viv. ${formatNumber(row.ratioCurrent, 2)}`,
          metaTertiary: `Cambio 12m ${formatSigned(row.homesDelta12, 0)}`,
          metaQuaternary: `Cambio 36m ${formatSigned(row.homesDelta36, 0)}`
        }))
    }
  };
}

function buildAxisSection(territories, extras) {
  const highestRatio = pickExtreme(territories, 'ratioCurrent');
  const lowestRatio = pickExtreme(territories, 'ratioCurrent', 'min');

  return {
    ranking: {
      items: territories
        .slice()
        .sort((left, right) => right.ratioCurrent - left.ratioCurrent)
        .slice(0, 10)
        .map((row) => ({
          label: row.label,
          value: row.ratioCurrent,
          digits: 2,
          metaPrimary: `% parque ${formatNumber(row.shareCurrent, 2)}`,
          metaSecondary: `Viviendas ${formatNumber(row.homesCurrent, 0)}`,
          metaTertiary: `Cambio 12m ${formatSigned(row.homesDelta12, 0)}`,
          metaQuaternary: `Cambio 36m ${formatSigned(row.homesDelta36, 0)}`
        }))
    },
    cards: [
      {
        title: 'Mayor densidad de plazas',
        value: highestRatio?.ratioCurrent,
        digits: 2,
        delta: highestRatio?.ratioDelta12,
        deltaText: `${getDeltaText(highestRatio?.ratioDelta12, 2)} a 12 meses`,
        note: `${highestRatio?.label ?? 'n/d'} concentra más plazas por vivienda turística en el último corte.`
      },
      {
        title: 'Menor densidad de plazas',
        value: lowestRatio?.ratioCurrent,
        digits: 2,
        delta: lowestRatio?.ratioDelta12,
        deltaText: `${getDeltaText(lowestRatio?.ratioDelta12, 2)} a 12 meses`,
        note: `${lowestRatio?.label ?? 'n/d'} muestra la menor densidad de plazas por vivienda.`
      },
      {
        title: 'Presión por escala',
        value: extras.broadPressure?.shareCurrent,
        unit: '%',
        digits: 2,
        delta: extras.broadPressure?.ratioRankGap,
        deltaText: Number.isFinite(extras.broadPressure?.ratioRankGap)
          ? `Gap ranking ${formatSigned(extras.broadPressure?.ratioRankGap, 0)}`
          : 'n/d',
        note: `${extras.broadPressure?.label ?? 'n/d'} pesa más por volumen relativo de viviendas que por densidad de plazas en cada unidad.`
      },
      {
        title: 'Concentración top 3 plazas',
        value: extras.top3PlacesConcentration?.value,
        unit: '%',
        digits: 1,
        delta: (extras.top3PlacesConcentration?.value ?? 0) - (extras.top3HomesConcentration?.value ?? 0),
        deltaText: Number.isFinite(extras.top3HomesConcentration?.value)
          ? `${formatSigned((extras.top3PlacesConcentration?.value ?? 0) - (extras.top3HomesConcentration?.value ?? 0), 1)} p.p. vs viviendas`
          : 'n/d',
        note: `Las tres comunidades con mayor capacidad concentran ${formatNumber(extras.top3PlacesConcentration?.value ?? NaN, 1)}% de las plazas de España.`
      }
    ]
  };
}

function buildMethodCards(firstPoint, latestPoint, territoryCount) {
  return [
    {
      title: 'Cobertura',
      items: [
        `${territoryCount} territorios y total nacional`,
        `Serie mensual ${formatPeriod(firstPoint)}-${formatPeriod(latestPoint)}`,
        'Viviendas, plazas, plazas por vivienda y porcentaje sobre viviendas censadas'
      ]
    },
    {
      title: 'Indicadores usados',
      items: [
        'Viviendas turísticas estimadas',
        'Plazas ofertadas y plazas por vivienda turística',
        'Porcentaje sobre el total de viviendas censadas',
        'Comparativas 12, 24 y 36 meses más benchmark por mismo mes'
      ]
    },
    {
      title: 'Límites',
      items: [
        'La serie es experimental y puede revisarse metodológicamente',
        'El porcentaje usa como referencia el parque de viviendas censadas de 2011',
        'El módulo no mide ocupación efectiva, rentabilidad ni precios del alojamiento'
      ]
    }
  ];
}

export function buildExperimentalAnalysis({ profile, raw }) {
  const maps = buildSeriesMaps(raw);
  const labels = [...maps.homes.keys()].filter((label) => (
    maps.places.has(label)
    && maps.ratio.has(label)
    && maps.share.has(label)
  ));

  const rows = labels.map((label) => buildRow(label, maps));
  const spain = rows.find((row) => row.label === NATIONAL_LABEL);
  const territories = rows.filter((row) => row.label !== NATIONAL_LABEL);

  if (!spain || !territories.length) {
    throw new Error('No hay datos suficientes para construir Viviendas turísticas en España.');
  }

  const latestPoint = getLatest(spain.homesSeries);
  const firstPoint = spain.homesSeries[0];
  if (!latestPoint || !firstPoint) {
    throw new Error('No hay histórico suficiente para construir Viviendas turísticas en España.');
  }

  const highestShare = pickExtreme(territories, 'shareCurrent');
  const highestPlaces = pickExtreme(territories, 'placesCurrent');
  const highestRatio = pickExtreme(territories, 'ratioCurrent');
  const strongestGrowth = pickExtreme(territories, 'homesDelta12');
  const weakestGrowth = pickExtreme(territories, 'homesDelta12', 'min');
  const top3HomesConcentration = buildConcentration(territories, 'homesCurrent', spain.homesCurrent);
  const top3PlacesConcentration = buildConcentration(territories, 'placesCurrent', spain.placesCurrent);

  const shareRankMap = buildRankMap(territories, 'shareCurrent');
  const ratioRankMap = buildRankMap(territories, 'ratioCurrent');
  territories.forEach((row) => {
    row.ratioRankGap = (shareRankMap.get(row.label) ?? 0) - (ratioRankMap.get(row.label) ?? 0);
  });

  const aboveOwnPattern = territories
    .filter((row) => Number.isFinite(row.shareHistorical?.zScore))
    .reduce((best, row) => (!best || row.shareHistorical.zScore > best.shareHistorical.zScore ? row : best), null);
  const hiddenDensity = pickExtreme(territories, 'ratioRankGap');
  const broadPressure = pickExtreme(territories, 'ratioRankGap', 'min');

  const extras = {
    top3HomesConcentration,
    top3PlacesConcentration,
    aboveOwnPattern,
    hiddenDensity,
    broadPressure
  };

  return {
    profile,
    latestPeriod: formatPeriod(latestPoint),
    coverageCopy: `${territories.length} territorios entre comunidades y ciudades autónomas y serie mensual ${formatPeriod(firstPoint)}-${formatPeriod(latestPoint)} de viviendas turísticas, plazas y cuota sobre el parque residencial.`,
    resolutionCopy: 'La página cruza volumen, capacidad, densidad y porcentaje sobre viviendas censadas para medir dónde la oferta turística residencial pesa más y dónde cambia con mayor intensidad.',
    readyStatus: `Lectura lista · último dato disponible: ${formatPeriod(latestPoint)}`,
    signalCards: buildSignalCards(spain),
    insights: [
      `España llega a ${formatPeriod(latestPoint)} con ${formatNumber(spain.homesCurrent, 0)} viviendas turísticas estimadas y ${formatNumber(spain.placesCurrent, 0)} plazas. Frente al mismo mes del año anterior, el stock cambia ${formatSigned(spain.homesDelta12, 0)} viviendas y la cuota sobre el parque residencial se mueve ${formatSigned(spain.shareDelta12, 2)} puntos.`,
      `${highestShare?.label ?? 'n/d'} lidera la presión relativa con ${formatNumber(highestShare?.shareCurrent ?? NaN, 2)}% del parque residencial, mientras ${highestPlaces?.label ?? 'n/d'} concentra la mayor capacidad absoluta con ${formatNumber(highestPlaces?.placesCurrent ?? NaN, 0)} plazas. Las tres comunidades con mayor stock agrupan ${formatNumber(top3HomesConcentration.value, 1)}% de las viviendas turísticas y ${formatNumber(top3PlacesConcentration.value, 1)}% de las plazas de España.`,
      `${aboveOwnPattern?.label ?? 'n/d'} es hoy el territorio más por encima de su patrón histórico para este mismo mes, y ${hiddenDensity?.label ?? 'n/d'} sobresale más por densidad de plazas que por peso relativo sobre el parque residencial. A 12 meses, el mayor aumento del stock se observa en ${strongestGrowth?.label ?? 'n/d'} con ${formatSigned(strongestGrowth?.homesDelta12 ?? NaN, 0)} viviendas, mientras ${weakestGrowth?.label ?? 'n/d'} registra el ajuste más intenso con ${formatSigned(weakestGrowth?.homesDelta12 ?? NaN, 0)}.`
    ],
    patternCards: buildPatternCards(territories, extras),
    comparisonDecks: buildComparisonDecks(spain),
    trendChart: buildTrendChart(spain, territories),
    extremesCards: buildExtremesCards(territories),
    detailSection: buildDetailSection(territories),
    axisSection: buildAxisSection(territories, extras),
    methodCards: buildMethodCards(firstPoint, latestPoint, territories.length)
  };
}
