import { average, formatNumber, formatSigned, last, normalizeText } from '../../utils/format.js';

const COMPARISON_YEARS = [15, 10, 5];
const HISTORY_TOLERANCE_YEARS = 1;

const COLOR_PRIMARY = '#c43b2b';
const COLOR_SECONDARY = '#1c6a42';
const COLOR_TERTIARY = '#7d5f36';
const COLOR_QUATERNARY = '#3f5f7f';

const TERRITORY_DEFINITIONS = [
  { label: 'Total Nacional', patterns: ['total nacional', 'espana'] },
  { label: 'Andalucía', patterns: ['andalucia'] },
  { label: 'Aragón', patterns: ['aragon'] },
  { label: 'Asturias, Principado de', patterns: ['asturias', 'principado de asturias'] },
  { label: 'Balears, Illes', patterns: ['balears', 'illes balears'] },
  { label: 'Canarias', patterns: ['canarias'] },
  { label: 'Cantabria', patterns: ['cantabria'] },
  { label: 'Castilla y León', patterns: ['castilla y leon', 'castilla leon'] },
  { label: 'Castilla-La Mancha', patterns: ['castilla-la mancha', 'castilla la mancha'] },
  { label: 'Cataluña', patterns: ['cataluna', 'catalunya'] },
  { label: 'Comunitat Valenciana', patterns: ['comunitat valenciana', 'valencia'] },
  { label: 'Extremadura', patterns: ['extremadura'] },
  { label: 'Galicia', patterns: ['galicia'] },
  { label: 'Madrid, Comunidad de', patterns: ['madrid, comunidad de', 'comunidad de madrid', 'madrid'] },
  { label: 'Murcia, Región de', patterns: ['murcia, region de', 'region de murcia', 'murcia'] },
  { label: 'Navarra, Comunidad Foral de', patterns: ['navarra, comunidad foral de', 'comunidad foral de navarra', 'navarra'] },
  { label: 'Rioja, La', patterns: ['rioja, la', 'la rioja', 'rioja'] },
  { label: 'País Vasco', patterns: ['pais vasco', 'euskadi'] },
  { label: 'Ceuta y Melilla', patterns: ['ceuta y melilla'] },
  { label: 'Ceuta', patterns: ['ceuta'] },
  { label: 'Melilla', patterns: ['melilla'] }
];

const WATER_METRICS = {
  supply: [
    'volumen de agua suministrada a la red de abastecimiento publico',
    'volumen de agua suministrada',
    'agua suministrada a la red de abastecimiento publico'
  ],
  households: [
    'volumen de agua registrada y distribuida a los hogares',
    'agua registrada y distribuida a los hogares',
    'distribuida a los hogares',
    'distribuida a hogares'
  ],
  nonRegistered: [
    'volumen de agua no registrada',
    'agua no registrada'
  ],
  losses: [
    'porcentaje de perdidas reales sobre el volumen de agua suministrada',
    'porcentaje de perdidas reales'
  ]
};

const WATER_METRIC_CODES = {
  '2volumendeaguasuministradaalareddeabastecimientopublico': 'supply',
  '211volumendeaguaregistradaydistribuidaaloshogares': 'households',
  '22volumendeaguanoregistrada': 'nonRegistered',
  '221perdidasreales': 'realLossesVolume',
  '3porcentajedeperdidasrealessobreelvolumendeaguasuministrada': 'losses'
};

const WASTE_PATTERNS = {
  totalComparable: [
    'total residuos (sin rcd ni otros)',
    'total residuos (sin rcd ni otros)'
  ],
  separatedComparable: [
    'total residuos de recogida separada (sin rcd ni otros)',
    'total residuos de recogida separada (sin rcd ni otros)'
  ],
  total: [
    'total residuos'
  ],
  separated: [
    'total residuos de recogida separada'
  ]
};

const ENVIRONMENTAL_ACCOUNT_FALLBACK_CLASSES = [
  'TOTAL IMPUESTOS',
  'IMPUESTOS SOBRE LA ENERGÍA',
  'IMPUESTOS SOBRE EL TRANSPORTE',
  'IMPUESTOS SOBRE LA CONTAMINACIÓN Y LOS RECURSOS'
];

const OTHER_ENVIRONMENT_FALLBACK_SCOPES = [
  'Total',
  'Protección del aire y el clima',
  'Gestión de las aguas residuales',
  'Gestión de residuos',
  'Protección y recuperación del suelo, de las aguas subterráneas y superficiales',
  'Reducción del ruido y las vibraciones',
  'Protección de la biodiversidad y los paisajes',
  'Protección contra las radiaciones',
  'Investigación y desarrollo',
  'Otras actividades de protección ambiental'
];

function cleanLabel(value) {
  return String(value || '')
    .trim()
    .replace(/\.\s*$/u, '');
}

function splitFirstSegment(value) {
  const source = cleanLabel(value);
  const divider = source.indexOf('. ');
  if (divider === -1) return null;

  return {
    left: cleanLabel(source.slice(0, divider)),
    right: cleanLabel(source.slice(divider + 2))
  };
}

function isSupportedTerritory(label) {
  return Boolean(extractTerritoryLabel(label));
}

function isNationalLabel(label) {
  return extractTerritoryLabel(label) === 'Total Nacional';
}

function extractTerritoryLabel(value) {
  const normalized = normalizeText(value).replace(/,/g, ' ');

  return TERRITORY_DEFINITIONS.find((territory) => {
    return territory.patterns.some((pattern) => normalized.includes(pattern));
  })?.label ?? null;
}

function splitByTerritory(value) {
  const source = cleanLabel(value);
  const segments = source.split('. ').map(cleanLabel).filter(Boolean);
  const segmentIndex = segments.findIndex((segment) => isSupportedTerritory(segment));

  if (segmentIndex !== -1) {
    const territoryLabel = extractTerritoryLabel(segments[segmentIndex]);
    return {
      territoryLabel,
      descriptor: segments.filter((_, index) => index !== segmentIndex).join('. ')
    };
  }

  const territoryLabel = extractTerritoryLabel(source);
  if (!territoryLabel) {
    return null;
  }

  return {
    territoryLabel,
    descriptor: source
  };
}

function getMetadataEntry(item, patterns) {
  return (item?.MetaData ?? []).find((entry) => {
    const variableName = normalizeText(entry?.T3_Variable);
    return patterns.some((pattern) => variableName.includes(pattern));
  }) ?? null;
}

function getTerritoryLabelFromItem(item) {
  const metadataTerritory = (item?.MetaData ?? []).find((entry) => {
    const variableName = normalizeText(entry?.T3_Variable);
    return variableName.includes('comunidades') || variableName.includes('total nacional');
  });

  return extractTerritoryLabel(metadataTerritory?.Nombre || item?.Nombre);
}

function parseAnnualPoint(point) {
  const periodLabel = cleanLabel(point.NombrePeriodo || point.Periodo || point.Anyo);
  const yearMatch = String(point.Anyo || periodLabel).match(/(19|20)\d{2}/u);
  const year = Number(point.Anyo ?? yearMatch?.[0]);
  const value = Number(String(point.Valor).replace(',', '.'));

  if (!Number.isFinite(year) || !Number.isFinite(value)) {
    return null;
  }

  return {
    year,
    month: 0,
    value,
    key: String(year),
    periodLabel
  };
}

function toAnnualPoints(series) {
  const pointMap = new Map();

  (series?.Data ?? []).forEach((rawPoint) => {
    const point = parseAnnualPoint(rawPoint);
    if (!point) return;
    pointMap.set(point.key, point);
  });

  return [...pointMap.values()].sort((left, right) => left.year - right.year);
}

function toCrossSectionPoints(series, { fallbackYear = 2020, fallbackLabel = String(fallbackYear) } = {}) {
  const rawPoints = Array.isArray(series?.Data) ? series.Data : [];
  const points = rawPoints
    .map((point, index) => {
      const parsed = parseAnnualPoint(point);
      if (parsed) return parsed;

      const value = Number(String(point?.Valor ?? '').replace(',', '.'));
      if (!Number.isFinite(value)) return null;

      return {
        year: fallbackYear,
        month: 0,
        value,
        key: `${fallbackYear}-${index}`,
        periodLabel: fallbackLabel
      };
    })
    .filter(Boolean);

  if (!points.length) {
    const directValue = Number(String(series?.Valor ?? '').replace(',', '.'));
    if (Number.isFinite(directValue)) {
      return [{
        year: fallbackYear,
        month: 0,
        value: directValue,
        key: String(fallbackYear),
        periodLabel: fallbackLabel
      }];
    }
  }

  const deduped = new Map();
  points.forEach((point, index) => {
    const baseKey = Number.isFinite(point.year) ? String(point.year) : `${fallbackYear}-${index}`;
    const key = deduped.has(baseKey) ? `${baseKey}-${index}` : baseKey;
    deduped.set(key, {
      ...point,
      key
    });
  });

  return [...deduped.values()].sort((left, right) => left.year - right.year);
}

function standardDeviation(values) {
  const filtered = values.filter((value) => Number.isFinite(value));
  if (filtered.length < 2) return 0;

  const mean = average(filtered);
  const variance = filtered.reduce((sum, value) => sum + (value - mean) ** 2, 0) / filtered.length;
  return Math.sqrt(variance);
}

function createPointIndex(points) {
  return Object.fromEntries(points.map((point) => [point.key, point]));
}

function findHistoricalPoint(points, latestPoint, yearsBack, tolerance = HISTORY_TOLERANCE_YEARS) {
  const targetYear = latestPoint.year - yearsBack;

  return points
    .filter((point) => point.year < latestPoint.year && Math.abs(point.year - targetYear) <= tolerance)
    .sort((left, right) => {
      const delta = Math.abs(left.year - targetYear) - Math.abs(right.year - targetYear);
      if (delta !== 0) return delta;
      return right.year - left.year;
    })[0] ?? null;
}

function buildAnnualBenchmark(points, latestPoint) {
  const comparisons = COMPARISON_YEARS
    .map((yearsBack) => {
      const point = findHistoricalPoint(points, latestPoint, yearsBack);
      if (!point) return null;

      return {
        yearsBack,
        point,
        approximate: point.year !== latestPoint.year - yearsBack,
        delta: latestPoint.value - point.value,
        pctChange: point.value ? ((latestPoint.value - point.value) / point.value) * 100 : NaN
      };
    })
    .filter(Boolean);

  const history = points.filter((point) => point.year < latestPoint.year);
  const historyValues = history.map((point) => point.value);
  const mean = historyValues.length ? average(historyValues) : latestPoint.value;
  const std = standardDeviation(historyValues);
  const deltaVsMean = latestPoint.value - mean;
  const rank = history.length ? 1 + history.filter((point) => point.value > latestPoint.value).length : 1;
  const percentile = history.length
    ? (history.filter((point) => point.value <= latestPoint.value).length / history.length) * 100
    : 50;
  const maxPoint = points.reduce((best, point) => (point.value > best.value ? point : best), points[0]);
  const minPoint = points.reduce((best, point) => (point.value < best.value ? point : best), points[0]);

  return {
    comparisons,
    mean,
    std,
    deltaVsMean,
    zScore: std ? deltaVsMean / std : 0,
    maxPoint,
    minPoint,
    rank,
    total: history.length + 1,
    percentile,
    availableFrom: points[0].year,
    availableTo: latestPoint.year,
    availableYears: points.length
  };
}

function buildSeriesStats({ label, points, ...extra }) {
  const latest = last(points);
  const previous = points[points.length - 2] ?? latest;

  return {
    ...extra,
    label,
    points,
    latest,
    previous,
    current: latest.value,
    deltaYoY: points.length > 1 ? latest.value - previous.value : 0,
    pctYoY: points.length > 1 && previous.value ? ((latest.value - previous.value) / previous.value) * 100 : NaN,
    historical: buildAnnualBenchmark(points, latest),
    sparklineValues: points.slice(-Math.min(points.length, 8)).map((point) => point.value)
  };
}

function buildDerivedSeriesStat({ label, numeratorStat, denominatorStat, multiplier = 1, ...extra }) {
  if (!numeratorStat || !denominatorStat) return null;

  const denominatorIndex = createPointIndex(denominatorStat.points);
  const points = numeratorStat.points
    .map((point) => {
      const denominatorPoint = denominatorIndex[point.key];
      if (!denominatorPoint || !denominatorPoint.value) return null;

      return {
        year: point.year,
        month: 0,
        key: point.key,
        periodLabel: point.periodLabel,
        value: (point.value / denominatorPoint.value) * multiplier
      };
    })
    .filter(Boolean);

  if (!points.length) return null;

  return buildSeriesStats({
    label,
    points,
    numeratorStat,
    denominatorStat,
    ...extra
  });
}

function aggregateSeriesStats(label, stats) {
  const pointMap = new Map();

  stats.forEach((stat) => {
    if (!stat) return;
    stat.points.forEach((point) => {
      const existing = pointMap.get(point.key);
      if (existing) {
        existing.value += point.value;
      } else {
        pointMap.set(point.key, {
          year: point.year,
          month: 0,
          key: point.key,
          periodLabel: point.periodLabel,
          value: point.value
        });
      }
    });
  });

  const points = [...pointMap.values()].sort((left, right) => left.year - right.year);
  return points.length ? buildSeriesStats({ label, points }) : null;
}

function getComparison(stat, yearsBack) {
  return stat?.historical?.comparisons?.find((comparison) => comparison.yearsBack === yearsBack) ?? null;
}

function getBestAvailableComparison(stat) {
  return COMPARISON_YEARS.map((yearsBack) => getComparison(stat, yearsBack)).find(Boolean) ?? null;
}

function getLatestPeriodLabel(stat) {
  return stat?.latest?.periodLabel ?? '';
}

function getAvailabilityLabel(stat) {
  if (!stat?.historical) return '';
  return `${stat.historical.availableFrom}-${stat.historical.availableTo}`;
}

function getComparisonPeriodLabel(comparison) {
  if (!comparison) return '';
  return comparison.approximate ? `≈ ${comparison.point.periodLabel}` : comparison.point.periodLabel;
}

function buildHistorySteps(stat, digits = 1, unit = '') {
  return [
    ...COMPARISON_YEARS.map((yearsBack) => {
      const comparison = getComparison(stat, yearsBack);
      if (!comparison) {
        return {
          label: `Hace ${yearsBack} años`,
          unavailable: true,
          valueDisplay: 'n/d',
          period: `${stat.latest.year - yearsBack} n/d`
        };
      }

      return {
        label: `Hace ${yearsBack} años`,
        value: comparison.point.value,
        digits,
        unit,
        period: getComparisonPeriodLabel(comparison)
      };
    }),
    {
      label: 'Actual',
      current: true,
      value: stat.current,
      digits,
      unit,
      period: getLatestPeriodLabel(stat)
    }
  ];
}

function buildComparisonDeck({ eyebrow, title, pill, note, stat, digits = 1, unit = '' }) {
  return {
    eyebrow,
    title,
    pill,
    note,
    steps: buildHistorySteps(stat, digits, unit)
  };
}

function buildLineChart({ series, digits = 1, ariaLabel, xLabel = 'Año', yLabel = 'Valor' }) {
  const years = [...new Set(series.flatMap((item) => item.points.map((point) => point.year)))].sort((left, right) => left - right);

  return {
    kind: 'line',
    digits,
    ariaLabel,
    xLabel,
    yLabel,
    labels: years.map(String),
    series: series.map((item) => {
      const pointIndex = createPointIndex(item.points);
      return {
        label: item.label,
        color: item.color,
        values: years.map((year) => pointIndex[String(year)]?.value ?? null)
      };
    })
  };
}

function getMetricMatch(name, definitions) {
  const normalized = normalizeText(name);

  return Object.entries(definitions).find(([, patterns]) => {
    return patterns.some((pattern) => normalized.includes(pattern));
  })?.[0] ?? null;
}

function getWaterMetricKey(indicatorEntry, fallbackName) {
  const code = normalizeText(indicatorEntry?.Codigo);
  if (code && WATER_METRIC_CODES[code]) {
    return WATER_METRIC_CODES[code];
  }

  const metricSource = indicatorEntry?.Nombre || fallbackName;
  const normalizedMetricSource = normalizeText(metricSource);

  if (
    normalizedMetricSource === 'perdidas reales'
    || normalizedMetricSource.includes('2.2.1. perdidas reales')
  ) {
    return 'realLossesVolume';
  }

  return getMetricMatch(metricSource, WATER_METRICS);
}

function getBestLabelMatch(name, labels) {
  const normalizedName = normalizeText(name);
  const candidates = labels
    .filter(Boolean)
    .map((label) => ({
      label,
      normalized: normalizeText(label)
    }))
    .filter((candidate) => candidate.normalized && normalizedName.includes(candidate.normalized))
    .sort((left, right) => right.normalized.length - left.normalized.length);

  return candidates[0]?.label ?? null;
}

function storeBestSeries(map, key, stat) {
  const existing = map.get(key);
  if (!existing || stat.points.length > existing.points.length) {
    map.set(key, stat);
  }
}

function scoreAgricultureSource(name, territoryLabel) {
  const normalizedSource = normalizeText(name);
  const normalizedTerritory = normalizeText(territoryLabel);
  const segments = cleanLabel(name).split('. ').filter(Boolean);
  const segmentPenalty = segments.length * 100;
  const lengthPenalty = normalizedSource.length;
  const repeatedTerritoryPenalty = normalizedSource.split(normalizedTerritory).length - 1;

  return segmentPenalty + lengthPenalty + repeatedTerritoryPenalty * 25;
}

function storeBestAgricultureMetric(bucket, metricKey, candidate) {
  const existing = bucket[metricKey];

  if (!existing || candidate.sourceScore < existing.sourceScore) {
    bucket[metricKey] = candidate;
  }
}

function pickMax(items, accessor, minimum = -Infinity) {
  return items
    .filter((item) => Number.isFinite(accessor(item)) && accessor(item) >= minimum)
    .reduce((best, item) => {
      if (!best) return item;
      return accessor(item) > accessor(best) ? item : best;
    }, null);
}

function pickMin(items, accessor) {
  return items
    .filter((item) => Number.isFinite(accessor(item)))
    .reduce((best, item) => {
      if (!best) return item;
      return accessor(item) < accessor(best) ? item : best;
    }, null);
}

function pickExtreme(items, accessor, minimum = -Infinity) {
  return items
    .filter((item) => Number.isFinite(accessor(item)) && Math.abs(accessor(item)) >= minimum)
    .reduce((best, item) => {
      if (!best) return item;
      return Math.abs(accessor(item)) > Math.abs(accessor(best)) ? item : best;
    }, null);
}

function formatChangeLabel(value, digits = 1, suffix = '') {
  if (!Number.isFinite(value)) return '→ sin referencia';
  if (Math.abs(value) < 0.05) return `→ ${formatSigned(value, digits)}${suffix}`;
  return `${value > 0 ? '↑' : '↓'} ${formatSigned(value, digits)}${suffix}`;
}

function getDeltaCopyFromComparison(stat, yearsBack = 5, digits = 1, suffix = '') {
  const comparison = getComparison(stat, yearsBack);
  if (!comparison) return '→ sin referencia';
  return `${formatChangeLabel(comparison.delta, digits, suffix)} vs ${comparison.point.year}`;
}

function getPctCopyFromComparison(stat, yearsBack = 5, digits = 1) {
  const comparison = getComparison(stat, yearsBack);
  if (!comparison || !Number.isFinite(comparison.pctChange)) return '5a n/d';
  return `${formatChangeLabel(comparison.pctChange, digits, '%')} vs ${comparison.point.year}`;
}

function getShare(value, total) {
  return total ? (value / total) * 100 : NaN;
}

function getSeriesShareStat(stat, totalStat) {
  return buildDerivedSeriesStat({
    label: stat.label,
    numeratorStat: stat,
    denominatorStat: totalStat,
    multiplier: 100
  });
}

function getLongRunDeltaPct(stat) {
  return getComparison(stat, 15)?.pctChange
    ?? getComparison(stat, 10)?.pctChange
    ?? getComparison(stat, 5)?.pctChange
    ?? NaN;
}

function getLongRunDelta(stat) {
  return getComparison(stat, 15)?.delta
    ?? getComparison(stat, 10)?.delta
    ?? getComparison(stat, 5)?.delta
    ?? NaN;
}

function buildBaseAnalysis(profile, latestPeriod) {
  return {
    profile,
    latestPeriod: latestPeriod || profile.latestPeriodLabel,
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy
  };
}

function buildMethodCards(items) {
  return items.map((card) => ({
    title: card.title,
    items: card.items.filter(Boolean)
  }));
}

function parseAgricultureDataset(raw) {
  const map = new Map();
  const fallbackPeriodLabel = 'Censo Agrario 2020';

  raw.forEach((item) => {
    const parsed = splitByTerritory(item.Nombre);
    if (!parsed?.territoryLabel) return;

    const points = toCrossSectionPoints(item, {
      fallbackYear: 2020,
      fallbackLabel: fallbackPeriodLabel
    });
    if (!points.length) return;

    const sourceLabel = cleanLabel(item.Nombre);
    const metricKey = getMetricMatch(parsed.descriptor || sourceLabel, {
      holdings: ['explotaciones'],
      surface: ['superficie']
    });
    if (!metricKey) return;

    const label = parsed.territoryLabel;
    const bucket = map.get(label) ?? { label };
    const stat = buildSeriesStats({
      label,
      metricLabel: parsed.descriptor || sourceLabel,
      sourceLabel,
      sourceScore: scoreAgricultureSource(sourceLabel, label),
      points
    });
    storeBestAgricultureMetric(bucket, metricKey, stat);
    map.set(label, bucket);
  });

  const entries = [...map.values()];
  const territoryEntries = entries
    .filter((item) => !isNationalLabel(item.label) && item.holdings && item.surface)
    .map((item) => ({
      ...item,
      averageSize: buildDerivedSeriesStat({
        label: item.label,
        numeratorStat: item.surface,
        denominatorStat: item.holdings
      })
    }))
    .filter((item) => item.averageSize && Number.isFinite(item.averageSize.current));

  const nationalEntry = entries.find((item) => isNationalLabel(item.label));
  const nationalHoldings = nationalEntry?.holdings ?? aggregateSeriesStats('Total Nacional', territoryEntries.map((item) => item.holdings));
  const nationalSurface = nationalEntry?.surface ?? aggregateSeriesStats('Total Nacional', territoryEntries.map((item) => item.surface));
  const nationalAverageSize = buildDerivedSeriesStat({
    label: 'Total Nacional',
    numeratorStat: nationalSurface,
    denominatorStat: nationalHoldings
  });

  const totalHoldings = territoryEntries.reduce((sum, item) => sum + item.holdings.current, 0);
  const totalSurface = territoryEntries.reduce((sum, item) => sum + item.surface.current, 0);

  const territories = territoryEntries.map((item) => {
    const holdingsShare = getShare(item.holdings.current, totalHoldings);
    const surfaceShare = getShare(item.surface.current, totalSurface);

    return {
      ...item,
      holdingsShare,
      surfaceShare,
      imbalance: surfaceShare - holdingsShare
    };
  });

  return {
    territories,
    nationalHoldings,
    nationalSurface,
    nationalAverageSize
  };
}

export function buildAgricultureAnalysis({ profile, raw }) {
  const agriculture = parseAgricultureDataset(raw);
  if (!agriculture.territories.length || !agriculture.nationalHoldings || !agriculture.nationalSurface || !agriculture.nationalAverageSize) {
    throw new Error('No se han encontrado suficientes series agrarias para construir el módulo.');
  }

  const latestPeriod = getLatestPeriodLabel(agriculture.nationalHoldings);
  const leaderByAverageSize = pickMax(agriculture.territories, (item) => item.averageSize?.current ?? NaN);
  const mostFragmented = pickMin(agriculture.territories, (item) => item.averageSize?.current ?? NaN);
  const mostSurfaceHeavy = pickMax(agriculture.territories, (item) => item.imbalance);
  const mostHoldingsHeavy = pickMin(agriculture.territories, (item) => item.imbalance);
  const surfaceLeader = pickMax(agriculture.territories, (item) => item.surfaceShare);
  const holdingsLeader = pickMax(agriculture.territories, (item) => item.holdingsShare);
  const topSurfaceShare = [...agriculture.territories]
    .sort((left, right) => right.surfaceShare - left.surfaceShare)
    .slice(0, 3)
    .reduce((sum, item) => sum + item.surfaceShare, 0);

  if (!leaderByAverageSize || !mostFragmented || !mostSurfaceHeavy || !mostHoldingsHeavy || !surfaceLeader || !holdingsLeader) {
    throw new Error('No se han encontrado suficientes agregados agrarios consistentes para construir el módulo.');
  }

  return {
    ...buildBaseAnalysis(profile, latestPeriod),
    readyStatus: `Lectura lista · fotografía agraria ${latestPeriod}`,
    signalCards: [
      {
        label: 'Explotaciones observadas',
        value: agriculture.nationalHoldings.current,
        digits: 0,
        delta: 0,
        deltaText: '→ foto estructural',
        note: `Corte nacional del INE disponible en ${latestPeriod}.`,
        period: getAvailabilityLabel(agriculture.nationalHoldings),
        sparklineValues: agriculture.nationalHoldings.sparklineValues
      },
      {
        label: 'Superficie agraria',
        value: agriculture.nationalSurface.current,
        digits: 0,
        unit: ' ha',
        delta: 0,
        deltaText: '→ foto estructural',
        note: 'Superficie publicada por el Censo Agrario en el corte disponible.',
        period: getAvailabilityLabel(agriculture.nationalSurface),
        sparklineValues: agriculture.nationalSurface.sparklineValues
      },
      {
        label: 'Mayor tamaño medio',
        value: leaderByAverageSize.averageSize.current,
        digits: 1,
        unit: ' ha/explot.',
        delta: leaderByAverageSize.imbalance,
        deltaText: `${formatChangeLabel(leaderByAverageSize.imbalance, 1, ' pp')} de desequilibrio`,
        note: `${leaderByAverageSize.label} combina más superficie por explotación que el promedio territorial.`,
        period: latestPeriod,
        sparklineValues: leaderByAverageSize.averageSize.sparklineValues
      },
      {
        label: 'Territorio más fragmentado',
        value: mostFragmented.averageSize.current,
        digits: 1,
        unit: ' ha/explot.',
        delta: -Math.abs(mostFragmented.imbalance),
        deltaText: `${formatChangeLabel(mostFragmented.imbalance, 1, ' pp')} de desequilibrio`,
        note: `${mostFragmented.label} concentra más peso en explotaciones que en superficie.`,
        period: latestPeriod,
        sparklineValues: mostFragmented.averageSize.sparklineValues
      }
    ],
    insights: [
      `La foto agraria disponible para ${latestPeriod} concentra ${formatNumber(topSurfaceShare, 1)}% de la superficie observada en los tres territorios con más peso: ${surfaceLeader.label}, ${agriculture.territories.filter((item) => item !== surfaceLeader).sort((left, right) => right.surfaceShare - left.surfaceShare).slice(0, 2).map((item) => item.label).join(' y ')}.`,
      `${leaderByAverageSize.label} lidera el tamaño medio con ${formatNumber(leaderByAverageSize.averageSize.current, 1)} ha por explotación, mientras ${mostFragmented.label} queda en ${formatNumber(mostFragmented.averageSize.current, 1)}. El contraste sugiere dos estructuras muy distintas: concentración frente a fragmentación.`,
      `${mostSurfaceHeavy.label} es el territorio donde el peso en superficie supera más claramente al peso en explotaciones (${formatSigned(mostSurfaceHeavy.imbalance, 1)} pp), y ${mostHoldingsHeavy.label} marca el sesgo opuesto (${formatSigned(mostHoldingsHeavy.imbalance, 1)} pp).`
    ],
    patternCards: [
      {
        title: 'Concentración superficial',
        value: topSurfaceShare,
        digits: 1,
        unit: '%',
        delta: topSurfaceShare - 50,
        deltaText: `${formatChangeLabel(topSurfaceShare - 50, 1, ' pp')} sobre el 50%`,
        note: 'Cuota conjunta de superficie agraria controlada por los tres territorios con más peso.'
      },
      {
        title: 'Territorio más concentrado',
        value: mostSurfaceHeavy.imbalance,
        digits: 1,
        unit: ' pp',
        delta: mostSurfaceHeavy.imbalance,
        deltaText: `${mostSurfaceHeavy.label}`,
        note: 'La cuota de superficie supera claramente a la cuota de explotaciones.'
      },
      {
        title: 'Territorio más fragmentado',
        value: mostHoldingsHeavy.imbalance,
        digits: 1,
        unit: ' pp',
        delta: mostHoldingsHeavy.imbalance,
        deltaText: `${mostHoldingsHeavy.label}`,
        note: 'Su peso en explotaciones excede al peso en superficie dentro del agregado observado.'
      },
      {
        title: 'Liderazgo por explotaciones',
        value: holdingsLeader.holdingsShare,
        digits: 1,
        unit: '%',
        delta: holdingsLeader.holdingsShare - surfaceLeader.surfaceShare,
        deltaText: `${holdingsLeader.label}`,
        note: 'Territorio con mayor cuota de explotaciones dentro del conjunto autonómico.'
      }
    ],
    comparisonDecks: [
      buildComparisonDeck({
        eyebrow: 'España · estructura',
        title: 'Explotaciones agrarias',
        pill: latestPeriod,
        note: 'Si el INE no ofrece un corte homogéneo a 5, 10 o 15 años, la comparación aparece como no disponible para no forzar una serie que no sea realmente comparable.',
        stat: agriculture.nationalHoldings,
        digits: 0
      }),
      buildComparisonDeck({
        eyebrow: 'España · dimensión media',
        title: 'Hectáreas por explotación',
        pill: latestPeriod,
        note: 'El tamaño medio nacional se obtiene dividiendo la superficie agraria entre el número de explotaciones del mismo corte.',
        stat: agriculture.nationalAverageSize,
        digits: 1,
        unit: ' ha/explot.'
      })
    ],
    trendChart: {
      kind: 'scatter',
      ariaLabel: 'Mapa estructural agrario por territorio',
      xLabel: 'Explotaciones agrarias (número)',
      yLabel: 'Hectáreas por explotación (ha)',
      xDigits: 0,
      yDigits: 1,
      points: agriculture.territories.map((item) => ({
        label: item.label,
        x: item.holdings.current,
        y: item.averageSize.current,
        r: 4 + Math.max(item.surfaceShare / 6, 0),
        color: item.imbalance >= 0 ? COLOR_PRIMARY : COLOR_SECONDARY
      }))
    },
    extremesCards: [
      {
        title: 'Mayor tamaño medio',
        value: leaderByAverageSize.averageSize.current,
        digits: 1,
        unit: ' ha/explot.',
        delta: leaderByAverageSize.averageSize.current - agriculture.nationalAverageSize.current,
        deltaText: `${leaderByAverageSize.label}`,
        note: 'Territorio con más hectáreas por explotación en la foto estructural.'
      },
      {
        title: 'Menor tamaño medio',
        value: mostFragmented.averageSize.current,
        digits: 1,
        unit: ' ha/explot.',
        delta: mostFragmented.averageSize.current - agriculture.nationalAverageSize.current,
        deltaText: `${mostFragmented.label}`,
        note: 'Territorio donde la explotación media resulta más pequeña.'
      },
      {
        title: 'Sesgo a superficie',
        value: mostSurfaceHeavy.imbalance,
        digits: 1,
        unit: ' pp',
        delta: mostSurfaceHeavy.imbalance,
        deltaText: `${mostSurfaceHeavy.label}`,
        note: 'La tierra pesa más que el número de explotaciones.'
      },
      {
        title: 'Sesgo a explotaciones',
        value: mostHoldingsHeavy.imbalance,
        digits: 1,
        unit: ' pp',
        delta: mostHoldingsHeavy.imbalance,
        deltaText: `${mostHoldingsHeavy.label}`,
        note: 'La fragmentación pesa más que la cuota de superficie.'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'holdingsCurrent', label: 'Explot.', digits: 0 },
          { key: 'surfaceCurrent', label: 'Superficie', digits: 0 },
          { key: 'averageSizeCurrent', label: 'Ha/explot.', digits: 1 },
          { key: 'imbalance', label: 'Desequilibrio', digits: 1, signed: true }
        ],
        rows: [...agriculture.territories]
          .sort((left, right) => right.averageSize.current - left.averageSize.current)
          .map((item) => ({
            label: item.label,
            holdingsCurrent: item.holdings.current,
            surfaceCurrent: item.surface.current,
            averageSizeCurrent: item.averageSize.current,
            imbalance: item.imbalance
          })),
        note: 'Rojo significa que el territorio queda por encima de la media del bloque en esa columna; verde, por debajo.'
      },
      ranking: {
        items: [...agriculture.territories]
          .sort((left, right) => right.averageSize.current - left.averageSize.current)
          .slice(0, 10)
          .map((item) => ({
            label: item.label,
            value: item.averageSize.current,
            digits: 1,
            unit: 'ha/explot.',
            metaPrimary: `${formatNumber(item.surfaceShare, 1)}% de la superficie`,
            metaSecondary: `${formatNumber(item.holdingsShare, 1)}% de las explotaciones`,
            metaTertiary: `Desequilibrio ${formatSigned(item.imbalance, 1)} pp`,
            metaQuaternary: `Corte ${latestPeriod}`
          }))
      }
    },
    axisSection: {
      ranking: {
        items: [...agriculture.territories]
          .sort((left, right) => right.surfaceShare - left.surfaceShare)
          .slice(0, 10)
          .map((item) => ({
            label: item.label,
            value: item.surfaceShare,
            digits: 1,
            unit: '%',
            metaPrimary: `${formatNumber(item.surface.current, 0)} ha`,
            metaSecondary: `${formatNumber(item.averageSize.current, 1)} ha/explot.`,
            metaTertiary: `${formatNumber(item.holdingsShare, 1)}% de explot.`,
            metaQuaternary: `Desequilibrio ${formatSigned(item.imbalance, 1)} pp`
          }))
      },
      cards: [
        {
          title: 'Superficie líder',
          value: surfaceLeader.surfaceShare,
          digits: 1,
          unit: '%',
          delta: surfaceLeader.imbalance,
          deltaText: `${surfaceLeader.label}`,
          note: 'Máxima cuota de superficie agraria dentro del agregado territorial observado.'
        },
        {
          title: 'Explotaciones líder',
          value: holdingsLeader.holdingsShare,
          digits: 1,
          unit: '%',
          delta: holdingsLeader.imbalance,
          deltaText: `${holdingsLeader.label}`,
          note: 'Territorio con mayor peso en número de explotaciones.'
        },
        {
          title: 'Top 3 en superficie',
          value: topSurfaceShare,
          digits: 1,
          unit: '%',
          delta: topSurfaceShare - 50,
          deltaText: `${formatChangeLabel(topSurfaceShare - 50, 1, ' pp')} sobre el 50%`,
          note: 'Cuota conjunta de los tres territorios con más superficie agraria observada.'
        }
      ]
    },
    methodCards: buildMethodCards([
      {
        title: 'Cobertura',
        items: [
          '19 territorios autonómicos y nacionales cuando la tabla los ofrece',
          `Último corte visible: ${latestPeriod}`,
          'Métricas principales: explotaciones y superficie agraria'
        ]
      },
      {
        title: 'Patrones calculados',
        items: [
          'Tamaño medio por explotación',
          'Cuota de superficie frente a cuota de explotaciones',
          'Mapa estructural de concentración y fragmentación'
        ]
      },
      {
        title: 'Límites',
        items: [
          'No se fuerza una serie larga si la operación no publica histórico homogéneo suficiente',
          'La lectura es estructural y descriptiva',
          'Los outliers se entienden como posiciones relativas dentro del bloque observado'
        ]
      }
    ])
  };
}

function parseWaterDataset(raw) {
  const map = new Map();

  raw.forEach((item) => {
    const territoryLabel = getTerritoryLabelFromItem(item);
    if (!territoryLabel) return;

    const indicatorEntry = getMetadataEntry(item, ['indicadores']);
    const metricSource = indicatorEntry?.Nombre || item.Nombre;
    const metricKey = getWaterMetricKey(indicatorEntry, item.Nombre);
    if (!metricKey) return;

    const points = toAnnualPoints(item);
    if (!points.length) return;

    const bucket = map.get(territoryLabel) ?? { label: territoryLabel };
    const stat = buildSeriesStats({
      label: territoryLabel,
      metricLabel: cleanLabel(metricSource),
      points
    });
    bucket[metricKey] = stat;
    map.set(territoryLabel, bucket);
  });

  const entries = [...map.values()].map((item) => {
    const losses = item.losses ?? buildDerivedSeriesStat({
      label: item.label,
      numeratorStat: item.realLossesVolume,
      denominatorStat: item.supply,
      multiplier: 100
    });

    return {
      ...item,
      losses,
      nonRegisteredShare: buildDerivedSeriesStat({
        label: item.label,
        numeratorStat: item.nonRegistered,
        denominatorStat: item.supply,
        multiplier: 100
      }),
      householdShare: buildDerivedSeriesStat({
        label: item.label,
        numeratorStat: item.households,
        denominatorStat: item.supply,
        multiplier: 100
      })
    };
  });

  const territories = entries.filter((item) => !isNationalLabel(item.label) && item.losses && item.supply);
  const nationalEntry = entries.find((item) => isNationalLabel(item.label));
  const national = {
    losses: nationalEntry?.losses
      ?? buildDerivedSeriesStat({
        label: 'Total Nacional',
        numeratorStat: nationalEntry?.realLossesVolume,
        denominatorStat: nationalEntry?.supply,
        multiplier: 100
      })
      ?? aggregateSeriesStats('Total Nacional', territories.map((item) => item.losses)),
    supply: nationalEntry?.supply ?? aggregateSeriesStats('Total Nacional', territories.map((item) => item.supply)),
    households: nationalEntry?.households ?? aggregateSeriesStats('Total Nacional', territories.map((item) => item.households)),
    nonRegistered: nationalEntry?.nonRegistered ?? aggregateSeriesStats('Total Nacional', territories.map((item) => item.nonRegistered))
  };

  national.nonRegisteredShare = buildDerivedSeriesStat({
    label: 'Total Nacional',
    numeratorStat: national.nonRegistered,
    denominatorStat: national.supply,
    multiplier: 100
  });
  national.householdShare = buildDerivedSeriesStat({
    label: 'Total Nacional',
    numeratorStat: national.households,
    denominatorStat: national.supply,
    multiplier: 100
  });

  return { territories, national };
}

export function buildWaterAnalysis({ profile, raw }) {
  const water = parseWaterDataset(raw);
  if (!water.territories.length || !water.national.losses || !water.national.supply) {
    throw new Error('No se han encontrado series de agua suficientes para construir el módulo.');
  }

  const latestPeriod = getLatestPeriodLabel(water.national.losses);
  const highestLosses = pickMax(water.territories, (item) => item.losses.current);
  const biggestImprovement = pickMin(water.territories, (item) => getLongRunDelta(item.losses));
  const biggestDeterioration = pickMax(water.territories, (item) => getLongRunDelta(item.losses));
  const highestNonRegistered = pickMax(water.territories, (item) => item.nonRegisteredShare?.current ?? NaN);
  const highestHouseholdShare = pickMax(water.territories, (item) => item.householdShare?.current ?? NaN);
  const biggestOutlier = pickExtreme(water.territories, (item) => item.losses.historical.zScore);

  return {
    ...buildBaseAnalysis(profile, latestPeriod),
    readyStatus: `Lectura lista · agua ${latestPeriod}`,
    signalCards: [
      {
        label: 'Pérdidas reales España',
        value: water.national.losses.current,
        digits: 1,
        unit: '%',
        delta: getComparison(water.national.losses, 5)?.delta ?? water.national.losses.deltaYoY,
        deltaText: getDeltaCopyFromComparison(water.national.losses, 5, 1, ' pp'),
        note: 'Porcentaje de pérdidas reales sobre el agua suministrada en el último año publicado por el INE.',
        period: getAvailabilityLabel(water.national.losses),
        sparklineValues: water.national.losses.sparklineValues
      },
      {
        label: 'Territorio con más pérdidas',
        value: highestLosses.losses.current,
        digits: 1,
        unit: '%',
        delta: highestLosses.losses.historical.deltaVsMean,
        deltaText: `${highestLosses.label}`,
        note: 'Máxima presión territorial en pérdidas reales dentro del último corte.',
        period: latestPeriod,
        sparklineValues: highestLosses.losses.sparklineValues
      },
      {
        label: 'Mayor agua no registrada',
        value: highestNonRegistered.nonRegisteredShare?.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: highestNonRegistered.nonRegisteredShare?.historical.deltaVsMean ?? 0,
        deltaText: `${highestNonRegistered.label}`,
        note: 'Territorio donde más parte del suministro no queda registrada respecto al total.',
        period: latestPeriod,
        sparklineValues: highestNonRegistered.nonRegisteredShare?.sparklineValues
      },
      {
        label: 'Mayor llegada a hogares',
        value: highestHouseholdShare.householdShare?.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: highestHouseholdShare.householdShare?.historical.deltaVsMean ?? 0,
        deltaText: `${highestHouseholdShare.label}`,
        note: 'Territorio con mayor proporción del suministro distribuida efectivamente a hogares.',
        period: latestPeriod,
        sparklineValues: highestHouseholdShare.householdShare?.sparklineValues
      }
    ],
    insights: [
      `En ${latestPeriod}, España marca ${formatNumber(water.national.losses.current, 1)}% de pérdidas reales. ${highestLosses.label} encabeza la presión territorial con ${formatNumber(highestLosses.losses.current, 1)}%, mientras ${highestHouseholdShare.label} presenta la mayor cuota de agua distribuida a hogares (${formatNumber(highestHouseholdShare.householdShare.current, 1)}%).`,
      `${biggestImprovement.label} es el territorio que más mejora frente a su referencia larga de pérdidas reales (${formatSigned(getLongRunDelta(biggestImprovement.losses), 1)} pp), mientras ${biggestDeterioration.label} es el que más empeora (${formatSigned(getLongRunDelta(biggestDeterioration.losses), 1)} pp).`,
      `${biggestOutlier.label} es hoy la mayor rareza del bloque del agua: su último dato queda ${formatSigned(biggestOutlier.losses.historical.zScore, 2)} sigmas respecto a su propia media histórica, lo que señala un desacople claro con su patrón habitual.`
    ],
    patternCards: [
      {
        title: 'Desvío nacional vs 5 años',
        value: getComparison(water.national.losses, 5)?.delta ?? NaN,
        digits: 1,
        unit: ' pp',
        delta: getComparison(water.national.losses, 5)?.delta ?? 0,
        deltaText: getDeltaCopyFromComparison(water.national.losses, 5, 1, ' pp'),
        note: 'Cambio del porcentaje de pérdidas reales frente a la referencia histórica más cercana a cinco años.'
      },
      {
        title: 'Mayor mejora estructural',
        value: getLongRunDelta(biggestImprovement.losses),
        digits: 1,
        unit: ' pp',
        delta: getLongRunDelta(biggestImprovement.losses),
        deltaText: `${biggestImprovement.label}`,
        note: 'Territorio donde más bajan las pérdidas frente a su referencia larga disponible.'
      },
      {
        title: 'Mayor deterioro estructural',
        value: getLongRunDelta(biggestDeterioration.losses),
        digits: 1,
        unit: ' pp',
        delta: getLongRunDelta(biggestDeterioration.losses),
        deltaText: `${biggestDeterioration.label}`,
        note: 'Territorio donde más suben las pérdidas frente a la referencia larga disponible.'
      },
      {
        title: 'Mayor agua no registrada',
        value: highestNonRegistered.nonRegisteredShare?.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: highestNonRegistered.nonRegisteredShare?.historical.deltaVsMean ?? 0,
        deltaText: `${highestNonRegistered.label}`,
        note: 'Señal de ineficiencia o tensión en el circuito de abastecimiento.'
      }
    ],
    comparisonDecks: [
      buildComparisonDeck({
        eyebrow: 'España · pérdidas reales',
        title: 'Porcentaje de pérdidas sobre el suministro',
        pill: latestPeriod,
        note: 'Cuando la serie es bienal, el módulo toma el corte más cercano a 5, 10 o 15 años y lo marca explícitamente si no coincide exactamente con el año objetivo.',
        stat: water.national.losses,
        digits: 1,
        unit: '%'
      }),
      buildComparisonDeck({
        eyebrow: 'España · agua no registrada',
        title: 'Agua no registrada sobre el suministro',
        pill: latestPeriod,
        note: 'Serie derivada dividiendo el agua no registrada entre el volumen total suministrado.',
        stat: water.national.nonRegisteredShare,
        digits: 1,
        unit: '%'
      })
    ],
    trendChart: buildLineChart({
      digits: 1,
      ariaLabel: 'Evolución de pérdidas reales del agua',
      xLabel: 'Año',
      yLabel: 'Pérdidas reales sobre el suministro (%)',
      series: [
        {
          label: 'España · pérdidas reales',
          color: COLOR_PRIMARY,
          points: water.national.losses.points
        },
        {
          label: `${highestLosses.label} · pérdidas reales`,
          color: COLOR_SECONDARY,
          points: highestLosses.losses.points
        }
      ]
    }),
    extremesCards: [
      {
        title: 'Mayor presión actual',
        value: highestLosses.losses.current,
        digits: 1,
        unit: '%',
        delta: highestLosses.losses.historical.zScore,
        deltaText: `${highestLosses.label}`,
        note: 'Territorio con mayor porcentaje actual de pérdidas reales.'
      },
      {
        title: 'Mayor rareza histórica',
        value: biggestOutlier.losses.historical.zScore,
        digits: 2,
        unit: ' σ',
        delta: biggestOutlier.losses.historical.zScore,
        deltaText: `${biggestOutlier.label}`,
        note: 'Mayor desviación respecto al patrón histórico propio.'
      },
      {
        title: 'Agua no registrada líder',
        value: highestNonRegistered.nonRegisteredShare?.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: highestNonRegistered.nonRegisteredShare?.historical.zScore ?? 0,
        deltaText: `${highestNonRegistered.label}`,
        note: 'Territorio con más peso relativo del agua no registrada.'
      },
      {
        title: 'Llegada a hogares líder',
        value: highestHouseholdShare.householdShare?.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: highestHouseholdShare.householdShare?.historical.zScore ?? 0,
        deltaText: `${highestHouseholdShare.label}`,
        note: 'Territorio con mayor proporción del suministro efectivamente distribuida a hogares.'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'lossesCurrent', label: 'Pérdidas %', digits: 1 },
          { key: 'nonRegisteredShare', label: 'No reg. %', digits: 1 },
          { key: 'householdShare', label: 'Hogares %', digits: 1 },
          { key: 'zScore', label: 'Rareza', digits: 2, signed: true }
        ],
        rows: [...water.territories]
          .sort((left, right) => right.losses.current - left.losses.current)
          .map((item) => ({
            label: item.label,
            lossesCurrent: item.losses.current,
            nonRegisteredShare: item.nonRegisteredShare?.current ?? NaN,
            householdShare: item.householdShare?.current ?? NaN,
            zScore: item.losses.historical.zScore
          })),
        note: 'Rojo señala más presión relativa en esa dimensión; verde, una posición más contenida.'
      },
      ranking: {
        items: [...water.territories]
          .sort((left, right) => right.losses.current - left.losses.current)
          .slice(0, 10)
          .map((item) => ({
            label: item.label,
            value: item.losses.current,
            digits: 1,
            unit: '%',
            metaPrimary: `${formatNumber(item.nonRegisteredShare?.current ?? 0, 1)}% no registrada`,
            metaSecondary: `${formatNumber(item.householdShare?.current ?? 0, 1)}% a hogares`,
            metaTertiary: getPctCopyFromComparison(item.losses, 5, 1),
            metaQuaternary: `Rareza ${formatSigned(item.losses.historical.zScore, 2)} σ`
          }))
      }
    },
    axisSection: {
      ranking: {
        items: [...water.territories]
          .sort((left, right) => (right.households?.current ?? 0) - (left.households?.current ?? 0))
          .slice(0, 10)
          .map((item) => ({
            label: item.label,
            value: item.households?.current ?? 0,
            digits: 0,
            metaPrimary: `${formatNumber(item.householdShare?.current ?? 0, 1)}% del suministro`,
            metaSecondary: `${formatNumber(item.losses.current, 1)}% de pérdidas`,
            metaTertiary: getPctCopyFromComparison(item.households, 5, 1),
            metaQuaternary: `${formatNumber(item.nonRegisteredShare?.current ?? 0, 1)}% no registrada`
          }))
      },
      cards: [
        {
          title: 'España · agua no registrada',
          value: water.national.nonRegisteredShare?.current ?? NaN,
          digits: 1,
          unit: '%',
          delta: getComparison(water.national.nonRegisteredShare, 5)?.delta ?? 0,
          deltaText: getDeltaCopyFromComparison(water.national.nonRegisteredShare, 5, 1, ' pp'),
          note: 'Peso del agua no registrada sobre el suministro total nacional.'
        },
        {
          title: 'España · reparto a hogares',
          value: water.national.householdShare?.current ?? NaN,
          digits: 1,
          unit: '%',
          delta: getComparison(water.national.householdShare, 5)?.delta ?? 0,
          deltaText: getDeltaCopyFromComparison(water.national.householdShare, 5, 1, ' pp'),
          note: 'Parte del suministro que llega a hogares en el último corte disponible.'
        },
        {
          title: 'Rareza más intensa',
          value: biggestOutlier.losses.historical.zScore,
          digits: 2,
          unit: ' σ',
          delta: biggestOutlier.losses.historical.zScore,
          deltaText: `${biggestOutlier.label}`,
          note: 'Máximo desvío frente al patrón histórico propio del territorio.'
        }
      ]
    },
    methodCards: buildMethodCards([
      {
        title: 'Cobertura',
        items: [
          '19 territorios y total nacional cuando la tabla lo ofrece',
          `Último corte visible: ${latestPeriod}`,
          'Indicadores principales: suministro, distribución a hogares, agua no registrada y pérdidas reales'
        ]
      },
      {
        title: 'Patrones calculados',
        items: [
          'Comparativas a 5, 10 y 15 años con tolerancia de un año cuando la serie es bienal',
          'Rareza histórica frente a la media propia del territorio',
          'Cruce entre pérdidas, agua no registrada y distribución a hogares'
        ]
      },
      {
        title: 'Límites',
        items: [
          'La lectura es descriptiva y no causal',
          'Los ratios derivados se construyen solo cuando numerador y denominador comparten corte',
          'Si una referencia larga no existe, se marca como no disponible'
        ]
      }
    ])
  };
}

function parseWasteDataset(raw) {
  const territoryMap = new Map();
  const nationalTypes = new Map();

  raw.forEach((item) => {
    const parsed = splitByTerritory(item.Nombre);
    if (!parsed?.territoryLabel) return;

    const points = toAnnualPoints(item);
    if (!points.length) return;

    const territoryLabel = parsed.territoryLabel;
    const wasteLabel = cleanLabel(parsed.descriptor || item.Nombre);
    const stat = buildSeriesStats({
      label: territoryLabel,
      wasteLabel,
      points
    });

    if (isNationalLabel(territoryLabel)) {
      storeBestSeries(nationalTypes, wasteLabel, stat);
      return;
    }

    const bucket = territoryMap.get(territoryLabel) ?? { label: territoryLabel, types: new Map() };
    storeBestSeries(bucket.types, wasteLabel, stat);
    territoryMap.set(territoryLabel, bucket);
  });

  const territories = [...territoryMap.values()].map((item) => {
    const typeList = [...item.types.values()];
    const total = typeList.find((stat) => WASTE_PATTERNS.totalComparable.some((pattern) => normalizeText(stat.wasteLabel).includes(pattern)))
      ?? typeList.find((stat) => WASTE_PATTERNS.total.some((pattern) => normalizeText(stat.wasteLabel).includes(pattern)));
    const separated = typeList.find((stat) => WASTE_PATTERNS.separatedComparable.some((pattern) => normalizeText(stat.wasteLabel).includes(pattern)))
      ?? typeList.find((stat) => WASTE_PATTERNS.separated.some((pattern) => normalizeText(stat.wasteLabel).includes(pattern)));

    return {
      ...item,
      total,
      separated,
      share: buildDerivedSeriesStat({
        label: item.label,
        numeratorStat: separated,
        denominatorStat: total,
        multiplier: 100
      })
    };
  }).filter((item) => item.total && item.separated && item.share);

  const nationalTypeList = [...nationalTypes.values()];
  const nationalTotal = nationalTypeList.find((stat) => WASTE_PATTERNS.totalComparable.some((pattern) => normalizeText(stat.wasteLabel).includes(pattern)))
    ?? nationalTypeList.find((stat) => WASTE_PATTERNS.total.some((pattern) => normalizeText(stat.wasteLabel).includes(pattern)))
    ?? aggregateSeriesStats('Total Nacional', territories.map((item) => item.total));
  const nationalSeparated = nationalTypeList.find((stat) => WASTE_PATTERNS.separatedComparable.some((pattern) => normalizeText(stat.wasteLabel).includes(pattern)))
    ?? nationalTypeList.find((stat) => WASTE_PATTERNS.separated.some((pattern) => normalizeText(stat.wasteLabel).includes(pattern)))
    ?? aggregateSeriesStats('Total Nacional', territories.map((item) => item.separated));
  const nationalShare = buildDerivedSeriesStat({
    label: 'Total Nacional',
    numeratorStat: nationalSeparated,
    denominatorStat: nationalTotal,
    multiplier: 100
  });

  const flowStats = nationalTypeList.filter((stat) => {
    const normalized = normalizeText(stat.wasteLabel);
    return !normalized.startsWith('total residuos');
  });

  return {
    territories,
    nationalTotal,
    nationalSeparated,
    nationalShare,
    flowStats
  };
}

export function buildWasteAnalysis({ profile, raw }) {
  const waste = parseWasteDataset(raw);
  if (!waste.territories.length || !waste.nationalTotal || !waste.nationalShare) {
    throw new Error('No se han encontrado suficientes series de residuos para construir el módulo.');
  }

  const latestPeriod = getLatestPeriodLabel(waste.nationalTotal);
  const bestShare = pickMax(waste.territories, (item) => item.share.current);
  const worstShare = pickMin(waste.territories, (item) => item.share.current);
  const biggestGain = pickMax(waste.territories, (item) => getLongRunDelta(item.share));
  const biggestDrop = pickMin(waste.territories, (item) => getLongRunDelta(item.share));
  const volumeLeader = pickMax(waste.territories, (item) => item.total.current);
  const dominantFlow = pickMax(waste.flowStats, (item) => item.current);
  const fastestGrowingFlow = pickMax(waste.flowStats, (item) => getLongRunDeltaPct(item));

  return {
    ...buildBaseAnalysis(profile, latestPeriod),
    readyStatus: `Lectura lista · residuos ${latestPeriod}`,
    signalCards: [
      {
        label: 'Residuos totales España',
        value: waste.nationalTotal.current,
        digits: 0,
        delta: getComparison(waste.nationalTotal, 5)?.pctChange ?? waste.nationalTotal.pctYoY,
        deltaText: getPctCopyFromComparison(waste.nationalTotal, 5, 1),
        note: 'Volumen total recogido en la serie nacional comparable del INE.',
        period: getAvailabilityLabel(waste.nationalTotal),
        sparklineValues: waste.nationalTotal.sparklineValues
      },
      {
        label: 'Cuota separada España',
        value: waste.nationalShare.current,
        digits: 1,
        unit: '%',
        delta: getComparison(waste.nationalShare, 5)?.delta ?? 0,
        deltaText: getDeltaCopyFromComparison(waste.nationalShare, 5, 1, ' pp'),
        note: 'Peso de la recogida separada comparable sobre el total nacional comparable.',
        period: getAvailabilityLabel(waste.nationalShare),
        sparklineValues: waste.nationalShare.sparklineValues
      },
      {
        label: 'Mejor cuota separada',
        value: bestShare.share.current,
        digits: 1,
        unit: '%',
        delta: getLongRunDelta(bestShare.share),
        deltaText: `${bestShare.label}`,
        note: 'Territorio con mayor peso de la recogida separada dentro del último corte.',
        period: latestPeriod,
        sparklineValues: bestShare.share.sparklineValues
      },
      {
        label: 'Peor cuota separada',
        value: worstShare.share.current,
        digits: 1,
        unit: '%',
        delta: getLongRunDelta(worstShare.share),
        deltaText: `${worstShare.label}`,
        note: 'Territorio con menor capacidad relativa de separación en el último corte.',
        period: latestPeriod,
        sparklineValues: worstShare.share.sparklineValues
      }
    ],
    insights: [
      `En ${latestPeriod}, España sitúa la recogida separada comparable en el ${formatNumber(waste.nationalShare.current, 1)}% del total. ${bestShare.label} lidera con ${formatNumber(bestShare.share.current, 1)}%, mientras ${worstShare.label} queda en ${formatNumber(worstShare.share.current, 1)}%.`,
      `${biggestGain.label} es el territorio que más mejora su cuota separada frente a la referencia larga disponible (${formatSigned(getLongRunDelta(biggestGain.share), 1)} pp), y ${biggestDrop.label} el que más retrocede (${formatSigned(getLongRunDelta(biggestDrop.share), 1)} pp).`,
      `${dominantFlow.wasteLabel} es hoy la corriente nacional con más peso dentro del detalle publicado por el INE, y ${fastestGrowingFlow.wasteLabel} es la que presenta el avance relativo más intenso frente a su referencia larga disponible.`
    ],
    patternCards: [
      {
        title: 'Mayor mejora en separación',
        value: getLongRunDelta(biggestGain.share),
        digits: 1,
        unit: ' pp',
        delta: getLongRunDelta(biggestGain.share),
        deltaText: `${biggestGain.label}`,
        note: 'Territorio que más eleva la cuota de recogida separada frente al pasado comparable.'
      },
      {
        title: 'Mayor retroceso en separación',
        value: getLongRunDelta(biggestDrop.share),
        digits: 1,
        unit: ' pp',
        delta: getLongRunDelta(biggestDrop.share),
        deltaText: `${biggestDrop.label}`,
        note: 'Territorio donde la cuota separada se debilita más frente a su referencia larga.'
      },
      {
        title: 'Mayor volumen total',
        value: volumeLeader.total.current,
        digits: 0,
        delta: getLongRunDeltaPct(volumeLeader.total),
        deltaText: `${volumeLeader.label}`,
        note: 'Territorio con más volumen total de residuos recogidos en el último corte.'
      },
      {
        title: 'Corriente dominante',
        value: dominantFlow.current,
        digits: 0,
        delta: getLongRunDeltaPct(dominantFlow),
        deltaText: dominantFlow.wasteLabel,
        note: 'Tipo de residuo con mayor peso nacional fuera de los agregados totales.'
      }
    ],
    comparisonDecks: [
      buildComparisonDeck({
        eyebrow: 'España · volumen',
        title: 'Residuos totales comparables',
        pill: latestPeriod,
        note: 'La lectura prioriza las series comparables sin RCD ni otros para no mezclar cambios de composición con simple volumen.',
        stat: waste.nationalTotal,
        digits: 0
      }),
      buildComparisonDeck({
        eyebrow: 'España · calidad de separación',
        title: 'Cuota de recogida separada',
        pill: latestPeriod,
        note: 'Serie derivada dividiendo la recogida separada comparable entre el total comparable.',
        stat: waste.nationalShare,
        digits: 1,
        unit: '%'
      })
    ],
    trendChart: buildLineChart({
      digits: 0,
      ariaLabel: 'Evolución del volumen nacional de residuos y de la recogida separada',
      xLabel: 'Año',
      yLabel: 'Residuos municipales recogidos (toneladas)',
      series: [
        {
          label: 'España · total comparable',
          color: COLOR_PRIMARY,
          points: waste.nationalTotal.points
        },
        {
          label: 'España · separada comparable',
          color: COLOR_SECONDARY,
          points: waste.nationalSeparated.points
        }
      ]
    }),
    extremesCards: [
      {
        title: 'Mejor separación actual',
        value: bestShare.share.current,
        digits: 1,
        unit: '%',
        delta: getLongRunDelta(bestShare.share),
        deltaText: `${bestShare.label}`,
        note: 'Territorio con mayor cuota separada en el último dato.'
      },
      {
        title: 'Peor separación actual',
        value: worstShare.share.current,
        digits: 1,
        unit: '%',
        delta: getLongRunDelta(worstShare.share),
        deltaText: `${worstShare.label}`,
        note: 'Territorio con menor cuota separada en el último dato.'
      },
      {
        title: 'Tipo más voluminoso',
        value: dominantFlow.current,
        digits: 0,
        delta: getLongRunDeltaPct(dominantFlow),
        deltaText: dominantFlow.wasteLabel,
        note: 'Corriente nacional de residuo con más peso fuera de los agregados.'
      },
      {
        title: 'Tipo de mayor avance',
        value: getLongRunDeltaPct(fastestGrowingFlow),
        digits: 1,
        unit: '%',
        delta: getLongRunDeltaPct(fastestGrowingFlow),
        deltaText: fastestGrowingFlow.wasteLabel,
        note: 'Corriente que más aumenta frente a su referencia larga disponible.'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'totalCurrent', label: 'Total', digits: 0 },
          { key: 'separatedCurrent', label: 'Separada', digits: 0 },
          { key: 'shareCurrent', label: 'Cuota %', digits: 1 },
          { key: 'shareDelta5', label: 'Delta 5a', digits: 1, signed: true }
        ],
        rows: [...waste.territories]
          .sort((left, right) => right.share.current - left.share.current)
          .map((item) => ({
            label: item.label,
            totalCurrent: item.total.current,
            separatedCurrent: item.separated.current,
            shareCurrent: item.share.current,
            shareDelta5: getComparison(item.share, 5)?.delta ?? NaN
          })),
        note: 'El mapa separa cantidad absoluta de calidad de separación: no todo territorio con mucho volumen tiene buena recogida separada.'
      },
      ranking: {
        items: [...waste.territories]
          .sort((left, right) => right.share.current - left.share.current)
          .slice(0, 10)
          .map((item) => ({
            label: item.label,
            value: item.share.current,
            digits: 1,
            unit: '%',
            metaPrimary: `Total ${formatNumber(item.total.current, 0)}`,
            metaSecondary: `Separada ${formatNumber(item.separated.current, 0)}`,
            metaTertiary: getPctCopyFromComparison(item.total, 5, 1),
            metaQuaternary: getDeltaCopyFromComparison(item.share, 5, 1, ' pp')
          }))
      }
    },
    axisSection: {
      ranking: {
        items: [...waste.flowStats]
          .sort((left, right) => right.current - left.current)
          .slice(0, 10)
          .map((item) => ({
            label: item.wasteLabel,
            value: item.current,
            digits: 0,
            metaPrimary: getPctCopyFromComparison(item, 5, 1),
            metaSecondary: `Serie ${getAvailabilityLabel(item)}`,
            metaTertiary: `Máximo ${formatNumber(item.historical.maxPoint.value, 0)}`,
            metaQuaternary: `Mínimo ${formatNumber(item.historical.minPoint.value, 0)}`
          }))
      },
      cards: [
        {
          title: 'España · cuota separada',
          value: waste.nationalShare.current,
          digits: 1,
          unit: '%',
          delta: getComparison(waste.nationalShare, 5)?.delta ?? 0,
          deltaText: getDeltaCopyFromComparison(waste.nationalShare, 5, 1, ' pp'),
          note: 'Cuota nacional de recogida separada comparable.'
        },
        {
          title: 'Territorio líder en volumen',
          value: volumeLeader.total.current,
          digits: 0,
          delta: getLongRunDeltaPct(volumeLeader.total),
          deltaText: `${volumeLeader.label}`,
          note: 'Máximo volumen territorial en el último corte.'
        },
        {
          title: 'Corriente más dinámica',
          value: getLongRunDeltaPct(fastestGrowingFlow),
          digits: 1,
          unit: '%',
          delta: getLongRunDeltaPct(fastestGrowingFlow),
          deltaText: fastestGrowingFlow.wasteLabel,
          note: 'Tipo de residuo con mayor crecimiento relativo frente a su referencia larga.'
        }
      ]
    },
    methodCards: buildMethodCards([
      {
        title: 'Cobertura',
        items: [
          '19 territorios y detalle por corrientes de residuo',
          `Último corte visible: ${latestPeriod}`,
          'Agregados comparables priorizados: total sin RCD ni otros y recogida separada sin RCD ni otros'
        ]
      },
      {
        title: 'Patrones calculados',
        items: [
          'Cuota separada territorial y nacional',
          'Comparativas a 5, 10 y 15 años sobre volumen y separación',
          'Ranking por corrientes de residuo fuera de los agregados totales'
        ]
      },
      {
        title: 'Límites',
        items: [
          'No se interpreta la separación como causalidad directa de políticas concretas',
          'Los agregados elegidos priorizan comparabilidad frente a exhaustividad total',
          'Cuando falta una referencia larga exacta, se marca como no disponible'
        ]
      }
    ])
  };
}

function parseLabeledDataset(raw, labels) {
  const map = new Map();

  raw.forEach((item) => {
    const points = toAnnualPoints(item);
    if (!points.length) return;

    const label = getBestLabelMatch(item.Nombre, labels);
    if (!label) return;

    const stat = buildSeriesStats({
      label: cleanLabel(label),
      rawLabel: cleanLabel(item.Nombre),
      points
    });
    storeBestSeries(map, cleanLabel(label), stat);
  });

  return [...map.values()];
}

function getEnvironmentalAccountKey(classLabel, sectorLabel) {
  return `${normalizeText(classLabel)}__${normalizeText(sectorLabel)}`;
}

function isEnvironmentalAccountTotalTaxesLabel(label) {
  return normalizeText(label) === 'total impuestos';
}

function isEnvironmentalAccountTotalSectorsLabel(label) {
  return normalizeText(label) === 'total ramas de actividad';
}

function isEnvironmentalAccountAggregateSectorLabel(label) {
  const source = cleanLabel(label);
  return /^[A-Za-zÁÉÍÓÚÜÑ]/u.test(source) && source.includes(':');
}

function parseEnvironmentalAccountsRows(raw) {
  const map = new Map();

  raw.forEach((item) => {
    const points = toAnnualPoints(item);
    if (!points.length) return;

    const classLabel = cleanLabel(getMetadataEntry(item, ['clase de impuesto'])?.Nombre);
    const sectorLabel = cleanLabel(getMetadataEntry(item, ['ramas de actividad'])?.Nombre);
    if (!classLabel || !sectorLabel) return;

    const stat = buildSeriesStats({
      label: classLabel,
      classLabel,
      sectorLabel,
      rawLabel: cleanLabel(item.Nombre),
      points
    });

    storeBestSeries(map, getEnvironmentalAccountKey(classLabel, sectorLabel), stat);
  });

  return [...map.values()];
}

export function buildEnvironmentalAccountsAnalysis({ profile, classRaw, sectorRaw, metadata }) {
  const accountRows = parseEnvironmentalAccountsRows([...(classRaw ?? []), ...(sectorRaw ?? [])]);

  const classStats = accountRows
    .filter((item) => isEnvironmentalAccountTotalTaxesLabel(item.sectorLabel))
    .map((item) => ({
      ...item,
      label: item.classLabel
    }));

  const fallbackClassStats = accountRows
    .filter((item) => isEnvironmentalAccountTotalSectorsLabel(item.sectorLabel))
    .map((item) => ({
      ...item,
      label: item.classLabel
    }));

  const selectedClassStats = classStats.length ? classStats : fallbackClassStats;
  const totalTaxes = selectedClassStats.find((item) => isEnvironmentalAccountTotalTaxesLabel(item.classLabel))
    ?? selectedClassStats.find((item) => normalizeText(item.classLabel).includes('total impuestos'))
    ?? null;
  const classComponents = selectedClassStats.filter((item) => !isEnvironmentalAccountTotalTaxesLabel(item.classLabel));

  const sectorTotal = accountRows.find((item) => {
    return isEnvironmentalAccountTotalTaxesLabel(item.classLabel) && isEnvironmentalAccountTotalSectorsLabel(item.sectorLabel);
  }) ?? totalTaxes;

  const sectorStats = accountRows
    .filter((item) => {
      return isEnvironmentalAccountTotalTaxesLabel(item.classLabel)
        && !isEnvironmentalAccountTotalTaxesLabel(item.sectorLabel)
        && !isEnvironmentalAccountTotalSectorsLabel(item.sectorLabel)
        && isEnvironmentalAccountAggregateSectorLabel(item.sectorLabel);
    })
    .map((item) => ({
      ...item,
      label: item.sectorLabel
    }));

  if (!classComponents.length || !sectorStats.length || !totalTaxes || !sectorTotal) {
    throw new Error('No se han encontrado suficientes series de cuentas ambientales para construir el módulo.');
  }

  const sectorRows = sectorStats.map((item) => ({
    ...item,
    shareCurrent: getShare(item.current, sectorTotal.current)
  }));
  const classShareRows = classComponents.map((item) => ({
    ...item,
    share: getSeriesShareStat(item, totalTaxes)
  }));

  const latestPeriod = getLatestPeriodLabel(totalTaxes);
  const dominantClass = pickMax(classShareRows, (item) => item.share?.current ?? NaN);
  const leaderSector = pickMax(sectorRows, (item) => item.current);
  const outlierSector = pickExtreme(sectorRows, (item) => item.historical.zScore);
  const longRunSector = pickMax(sectorRows, (item) => getLongRunDeltaPct(item));
  const energyClass = classShareRows.find((item) => normalizeText(item.label).includes('energia')) ?? null;
  const transportClass = classShareRows.find((item) => normalizeText(item.label).includes('transporte')) ?? null;
  const pollutionClass = classShareRows.find((item) => normalizeText(item.label).includes('contaminacion') || normalizeText(item.label).includes('recursos')) ?? null;
  const strongestShareShift = pickExtreme(classShareRows, (item) => getLongRunDelta(item.share));

  return {
    ...buildBaseAnalysis(profile, latestPeriod),
    readyStatus: `Lectura lista · cuentas ambientales ${latestPeriod}`,
    signalCards: [
      {
        label: 'Total impuestos ambientales',
        value: totalTaxes.current,
        digits: 0,
        delta: getLongRunDeltaPct(totalTaxes),
        deltaText: getPctCopyFromComparison(totalTaxes, 5, 1),
        note: 'Volumen total de la cuenta oficial de impuestos ambientales del INE.',
        period: getAvailabilityLabel(totalTaxes),
        sparklineValues: totalTaxes.sparklineValues
      },
      {
        label: 'Clase dominante',
        value: dominantClass.share.current,
        digits: 1,
        unit: '%',
        delta: getLongRunDelta(dominantClass.share),
        deltaText: dominantClass.label,
        note: 'Clase fiscal con más peso dentro del total ambiental en el último corte.',
        period: latestPeriod,
        sparklineValues: dominantClass.share.sparklineValues
      },
      {
        label: 'Sector con mayor carga',
        value: leaderSector.current,
        digits: 0,
        delta: getLongRunDeltaPct(leaderSector),
        deltaText: leaderSector.label,
        note: 'Rama de actividad con mayor volumen actual de impuestos ambientales.',
        period: latestPeriod,
        sparklineValues: leaderSector.sparklineValues
      },
      {
        label: 'Sector más fuera de patrón',
        value: outlierSector.historical.zScore,
        digits: 2,
        unit: ' σ',
        delta: outlierSector.historical.zScore,
        deltaText: outlierSector.label,
        note: 'Mayor desviación del último dato sectorial frente a la media histórica propia.',
        period: latestPeriod,
        sparklineValues: outlierSector.sparklineValues
      }
    ],
    insights: [
      `En ${latestPeriod}, ${dominantClass.label.toLowerCase()} concentra el ${formatNumber(dominantClass.share.current, 1)}% del total de impuestos ambientales. La composición fiscal ambiental no se reparte de forma plana: una clase domina claramente el agregado.`,
      `${leaderSector.label} soporta hoy la mayor carga sectorial, mientras ${outlierSector.label} es la mayor rareza del bloque con ${formatSigned(outlierSector.historical.zScore, 2)} sigmas frente a su patrón propio.`,
      `${strongestShareShift.label} es la clase cuya cuota cambia con más intensidad frente a la referencia larga disponible (${formatSigned(getLongRunDelta(strongestShareShift.share), 1)} pp), lo que sugiere una recomposición interna del total ambiental.`
    ],
    patternCards: [
      {
        title: 'Clase de mayor cuota',
        value: dominantClass.share.current,
        digits: 1,
        unit: '%',
        delta: getLongRunDelta(dominantClass.share),
        deltaText: dominantClass.label,
        note: 'Participación actual de la clase fiscal líder dentro del total.'
      },
      {
        title: 'Sector con más carga',
        value: leaderSector.current,
        digits: 0,
        delta: getLongRunDeltaPct(leaderSector),
        deltaText: leaderSector.label,
        note: 'Sector con mayor volumen actual de impuestos ambientales.'
      },
      {
        title: 'Sector más acelerado',
        value: getLongRunDeltaPct(longRunSector),
        digits: 1,
        unit: '%',
        delta: getLongRunDeltaPct(longRunSector),
        deltaText: longRunSector.label,
        note: 'Rama sectorial con mayor crecimiento relativo frente a la referencia larga.'
      },
      {
        title: 'Cambio más fuerte de composición',
        value: getLongRunDelta(strongestShareShift.share),
        digits: 1,
        unit: ' pp',
        delta: getLongRunDelta(strongestShareShift.share),
        deltaText: strongestShareShift.label,
        note: 'Clase cuyo peso cambia más frente al total de impuestos ambientales.'
      }
    ],
    comparisonDecks: [
      buildComparisonDeck({
        eyebrow: 'Cuenta ambiental · agregado',
        title: 'Total impuestos ambientales',
        pill: latestPeriod,
        note: 'Serie anual del total de impuestos ambientales según la cuenta oficial del INE.',
        stat: totalTaxes,
        digits: 0
      }),
      buildComparisonDeck({
        eyebrow: 'Cuenta ambiental · composición',
        title: dominantClass.label,
        pill: latestPeriod,
        note: 'La segunda tarjeta sigue la clase fiscal con mayor peso actual dentro del agregado total.',
        stat: dominantClass,
        digits: 0
      })
    ],
    trendChart: buildLineChart({
      digits: 0,
      ariaLabel: 'Evolución de las clases de impuestos ambientales',
      xLabel: 'Año',
      yLabel: 'Impuestos ambientales (millones de euros)',
      series: [
        { label: 'Total impuestos', color: COLOR_PRIMARY, points: totalTaxes.points },
        ...classComponents.slice(0, 3).map((item, index) => ({
          label: item.label,
          color: [COLOR_SECONDARY, COLOR_TERTIARY, COLOR_QUATERNARY][index] ?? COLOR_SECONDARY,
          points: item.points
        }))
      ]
    }),
    extremesCards: [
      {
        title: 'Mayor carga sectorial',
        value: leaderSector.current,
        digits: 0,
        delta: getLongRunDeltaPct(leaderSector),
        deltaText: leaderSector.label,
        note: 'Sector con mayor volumen actual de impuestos ambientales.'
      },
      {
        title: 'Mayor rareza sectorial',
        value: outlierSector.historical.zScore,
        digits: 2,
        unit: ' σ',
        delta: outlierSector.historical.zScore,
        deltaText: outlierSector.label,
        note: 'Máxima desviación frente a la media histórica propia.'
      },
      {
        title: 'Mayor giro de cuota',
        value: getLongRunDelta(strongestShareShift.share),
        digits: 1,
        unit: ' pp',
        delta: getLongRunDelta(strongestShareShift.share),
        deltaText: strongestShareShift.label,
        note: 'Clase con mayor cambio de composición frente al total.'
      },
      {
        title: 'Mayor avance sectorial',
        value: getLongRunDeltaPct(longRunSector),
        digits: 1,
        unit: '%',
        delta: getLongRunDeltaPct(longRunSector),
        deltaText: longRunSector.label,
        note: 'Sector con mayor crecimiento relativo frente a la referencia larga.'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Sector',
        columns: [
          { key: 'currentValue', label: 'Actual', digits: 0 },
          { key: 'shareCurrent', label: 'Cuota %', digits: 1 },
          { key: 'delta5Pct', label: '5a %', digits: 1, signed: true },
          { key: 'zScore', label: 'Rareza', digits: 2, signed: true }
        ],
        rows: [...sectorRows]
          .sort((left, right) => right.current - left.current)
          .map((item) => ({
            label: item.label,
            currentValue: item.current,
            shareCurrent: item.shareCurrent,
            delta5Pct: getComparison(item, 5)?.pctChange ?? NaN,
            zScore: item.historical.zScore
          })),
        note: 'La matriz resume tamaño actual, peso relativo sobre el total y rareza del último dato frente a la trayectoria sectorial propia.'
      },
      ranking: {
        items: [...sectorRows]
          .sort((left, right) => right.current - left.current)
          .slice(0, 10)
          .map((item) => ({
            label: item.label,
            value: item.current,
            digits: 0,
            metaPrimary: `${formatNumber(item.shareCurrent, 1)}% del total`,
            metaSecondary: `Rareza ${formatSigned(item.historical.zScore, 2)} σ`,
            metaTertiary: getPctCopyFromComparison(item, 5, 1),
            metaQuaternary: getPctCopyFromComparison(item, 15, 1)
          }))
      }
    },
    axisSection: {
      ranking: {
        items: [...classShareRows]
          .sort((left, right) => right.current - left.current)
          .map((item) => ({
            label: item.label,
            value: item.current,
            digits: 0,
            metaPrimary: `${formatNumber(item.share.current, 1)}% del total`,
            metaSecondary: getDeltaCopyFromComparison(item.share, 5, 1, ' pp'),
            metaTertiary: `Máximo ${formatNumber(item.historical.maxPoint.value, 0)}`,
            metaQuaternary: `Mínimo ${formatNumber(item.historical.minPoint.value, 0)}`
          }))
      },
      cards: [
        energyClass && {
          title: 'Peso de energía',
          value: energyClass.share.current,
          digits: 1,
          unit: '%',
          delta: getLongRunDelta(energyClass.share),
          deltaText: getDeltaCopyFromComparison(energyClass.share, 5, 1, ' pp'),
          note: 'Participación de los impuestos sobre la energía dentro del total.'
        },
        transportClass && {
          title: 'Peso de transporte',
          value: transportClass.share.current,
          digits: 1,
          unit: '%',
          delta: getLongRunDelta(transportClass.share),
          deltaText: getDeltaCopyFromComparison(transportClass.share, 5, 1, ' pp'),
          note: 'Participación de los impuestos sobre el transporte dentro del total.'
        },
        pollutionClass && {
          title: 'Peso de contaminación y recursos',
          value: pollutionClass.share.current,
          digits: 1,
          unit: '%',
          delta: getLongRunDelta(pollutionClass.share),
          deltaText: getDeltaCopyFromComparison(pollutionClass.share, 5, 1, ' pp'),
          note: 'Participación de la clase ligada a contaminación y recursos dentro del total.'
        }
      ].filter(Boolean)
    },
    methodCards: buildMethodCards([
      {
        title: 'Cobertura',
        items: [
          `Último corte visible: ${latestPeriod}`,
          'Clases de impuesto ambiental y ramas de actividad',
          'Lectura nacional y sectorial, no territorial'
        ]
      },
      {
        title: 'Patrones calculados',
        items: [
          'Cambio de composición por clase fiscal',
          'Rareza sectorial frente a la trayectoria propia',
          'Comparativas 5/10/15 para agregado, clases y sectores'
        ]
      },
      {
        title: 'Límites',
        items: [
          'La cuenta se interpreta como lectura descriptiva, no causal',
          'Los pesos sectoriales dependen del total del mismo corte',
          'Si una clase o sector no aparece con suficiente continuidad, no se fuerza su lectura'
        ]
      }
    ])
  };
}

function parseOtherEnvironmentDataset(raw, metadata) {
  const scopeLabels = metadata?.scopeLabels?.length ? metadata.scopeLabels : OTHER_ENVIRONMENT_FALLBACK_SCOPES;
  const territoryMap = new Map();
  const nationalMap = new Map();

  raw.forEach((item) => {
    const parsed = splitByTerritory(item.Nombre);
    if (!parsed?.territoryLabel) return;

    const points = toAnnualPoints(item);
    if (!points.length) return;

    const scopeLabel = getBestLabelMatch(parsed.descriptor || item.Nombre, scopeLabels) ?? cleanLabel(parsed.descriptor || item.Nombre);
    const stat = buildSeriesStats({
      label: parsed.territoryLabel,
      scopeLabel: cleanLabel(scopeLabel),
      points
    });

    if (isNationalLabel(parsed.territoryLabel)) {
      storeBestSeries(nationalMap, stat.scopeLabel, stat);
      return;
    }

    const bucket = territoryMap.get(parsed.territoryLabel) ?? { label: parsed.territoryLabel, scopes: new Map() };
    storeBestSeries(bucket.scopes, stat.scopeLabel, stat);
    territoryMap.set(bucket.label, bucket);
  });

  const totalScopeLabel = metadata?.totalScopeLabel ?? 'Total';
  const isTotalScope = (label) => normalizeText(label) === normalizeText(totalScopeLabel) || normalizeText(label) === 'total';

  const territories = [...territoryMap.values()].map((item) => {
    const scopeStats = [...item.scopes.values()];
    const total = scopeStats.find((stat) => isTotalScope(stat.scopeLabel));
    const components = scopeStats.filter((stat) => !isTotalScope(stat.scopeLabel));
    const dominantScope = pickMax(components, (stat) => stat.current);

    return {
      ...item,
      total,
      components,
      dominantScope,
      dominantScopeShare: dominantScope && total ? getShare(dominantScope.current, total.current) : NaN
    };
  }).filter((item) => item.total);

  const nationalScopeStats = [...nationalMap.values()];
  const nationalTotal = nationalScopeStats.find((stat) => isTotalScope(stat.scopeLabel))
    ?? aggregateSeriesStats('Total Nacional', territories.map((item) => item.total));
  const nationalComponents = nationalScopeStats.filter((stat) => !isTotalScope(stat.scopeLabel));

  return {
    territories,
    nationalTotal,
    nationalComponents
  };
}

export function buildOtherEnvironmentAnalysis({ profile, raw, metadata }) {
  const environmental = parseOtherEnvironmentDataset(raw, metadata);
  if (!environmental.territories.length || !environmental.nationalTotal || !environmental.nationalComponents.length) {
    throw new Error('No se han encontrado suficientes series de otras operaciones medioambientales para construir el módulo.');
  }

  const latestPeriod = getLatestPeriodLabel(environmental.nationalTotal);
  const leaderTerritory = pickMax(environmental.territories, (item) => item.total.current);
  const outlierTerritory = pickExtreme(environmental.territories, (item) => item.total.historical.zScore);
  const longRunLeader = pickMax(environmental.territories, (item) => getLongRunDeltaPct(item.total));
  const dominantScope = pickMax(environmental.nationalComponents, (item) => item.current);
  const dominantScopeShare = getSeriesShareStat(dominantScope, environmental.nationalTotal);
  const fastestScope = pickMax(environmental.nationalComponents, (item) => getLongRunDeltaPct(item));
  const mostConcentratedTerritory = pickMax(environmental.territories, (item) => item.dominantScopeShare);

  return {
    ...buildBaseAnalysis(profile, latestPeriod),
    readyStatus: `Lectura lista · inversión ambiental ${latestPeriod}`,
    signalCards: [
      {
        label: 'Inversión total nacional',
        value: environmental.nationalTotal.current,
        digits: 0,
        delta: getLongRunDeltaPct(environmental.nationalTotal),
        deltaText: getPctCopyFromComparison(environmental.nationalTotal, 5, 1),
        note: 'Inversión total en protección ambiental según la operación filtrada a inversión total y total de actividades.',
        period: getAvailabilityLabel(environmental.nationalTotal),
        sparklineValues: environmental.nationalTotal.sparklineValues
      },
      {
        label: 'Territorio líder',
        value: leaderTerritory.total.current,
        digits: 0,
        delta: getLongRunDeltaPct(leaderTerritory.total),
        deltaText: leaderTerritory.label,
        note: 'Máxima inversión territorial en el último corte disponible.',
        period: latestPeriod,
        sparklineValues: leaderTerritory.total.sparklineValues
      },
      {
        label: 'Ámbito dominante',
        value: dominantScopeShare?.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: getLongRunDelta(dominantScopeShare),
        deltaText: dominantScope.scopeLabel,
        note: 'Peso del ámbito medioambiental líder dentro de la inversión nacional total.',
        period: latestPeriod,
        sparklineValues: dominantScopeShare?.sparklineValues
      },
      {
        label: 'Territorio más raro',
        value: outlierTerritory.total.historical.zScore,
        digits: 2,
        unit: ' σ',
        delta: outlierTerritory.total.historical.zScore,
        deltaText: outlierTerritory.label,
        note: 'Mayor desvío del último dato territorial frente a la propia trayectoria histórica.',
        period: latestPeriod,
        sparklineValues: outlierTerritory.total.sparklineValues
      }
    ],
    insights: [
      `En ${latestPeriod}, ${leaderTerritory.label} concentra la mayor inversión territorial dentro del bloque, mientras ${dominantScope.scopeLabel.toLowerCase()} es el ámbito ambiental con más peso en el total nacional (${formatNumber(dominantScopeShare.current, 1)}%).`,
      `${outlierTerritory.label} es la mayor rareza territorial del módulo, con ${formatSigned(outlierTerritory.total.historical.zScore, 2)} sigmas sobre su patrón propio. No es solo un territorio grande: también está especialmente desacoplado respecto a su historia.`,
      `${fastestScope.scopeLabel} es el ámbito que más acelera frente a la referencia larga disponible (${formatSigned(getLongRunDeltaPct(fastestScope), 1)}%), y ${mostConcentratedTerritory.label} es el territorio donde una sola temática pesa más dentro de su inversión ambiental (${formatNumber(mostConcentratedTerritory.dominantScopeShare, 1)}%).`
    ],
    patternCards: [
      {
        title: 'Territorio más intenso',
        value: leaderTerritory.total.current,
        digits: 0,
        delta: getLongRunDeltaPct(leaderTerritory.total),
        deltaText: leaderTerritory.label,
        note: 'Mayor inversión total territorial en el último corte.'
      },
      {
        title: 'Territorio más raro',
        value: outlierTerritory.total.historical.zScore,
        digits: 2,
        unit: ' σ',
        delta: outlierTerritory.total.historical.zScore,
        deltaText: outlierTerritory.label,
        note: 'Mayor desvío del último dato respecto a la propia media histórica.'
      },
      {
        title: 'Ámbito dominante',
        value: dominantScopeShare.current,
        digits: 1,
        unit: '%',
        delta: getLongRunDelta(dominantScopeShare),
        deltaText: dominantScope.scopeLabel,
        note: 'Cuota del ámbito líder sobre la inversión nacional total.'
      },
      {
        title: 'Ámbito más dinámico',
        value: getLongRunDeltaPct(fastestScope),
        digits: 1,
        unit: '%',
        delta: getLongRunDeltaPct(fastestScope),
        deltaText: fastestScope.scopeLabel,
        note: 'Ámbito con mayor crecimiento relativo frente a la referencia larga disponible.'
      }
    ],
    comparisonDecks: [
      buildComparisonDeck({
        eyebrow: 'Inversión ambiental · total',
        title: 'Inversión total nacional',
        pill: latestPeriod,
        note: 'Serie filtrada a inversión total y total de actividades para evitar mezclar tipologías incompatibles de la operación.',
        stat: environmental.nationalTotal,
        digits: 0
      }),
      buildComparisonDeck({
        eyebrow: 'Inversión ambiental · ámbito líder',
        title: dominantScope.scopeLabel,
        pill: latestPeriod,
        note: 'Seguimiento del ámbito medioambiental con mayor peso dentro del total nacional en el último corte.',
        stat: dominantScope,
        digits: 0
      })
    ],
    trendChart: buildLineChart({
      digits: 0,
      ariaLabel: 'Evolución de la inversión ambiental total y del ámbito líder',
      xLabel: 'Año',
      yLabel: 'Inversión ambiental (euros)',
      series: [
        { label: 'Total nacional', color: COLOR_PRIMARY, points: environmental.nationalTotal.points },
        { label: dominantScope.scopeLabel, color: COLOR_SECONDARY, points: dominantScope.points }
      ]
    }),
    extremesCards: [
      {
        title: 'Mayor inversión territorial',
        value: leaderTerritory.total.current,
        digits: 0,
        delta: getLongRunDeltaPct(leaderTerritory.total),
        deltaText: leaderTerritory.label,
        note: 'Territorio con mayor inversión total observada.'
      },
      {
        title: 'Mayor rareza territorial',
        value: outlierTerritory.total.historical.zScore,
        digits: 2,
        unit: ' σ',
        delta: outlierTerritory.total.historical.zScore,
        deltaText: outlierTerritory.label,
        note: 'Desviación máxima frente a la media histórica propia.'
      },
      {
        title: 'Ámbito de mayor peso',
        value: dominantScopeShare.current,
        digits: 1,
        unit: '%',
        delta: getLongRunDelta(dominantScopeShare),
        deltaText: dominantScope.scopeLabel,
        note: 'Ámbito que más explica el total nacional actual.'
      },
      {
        title: 'Ámbito de mayor avance',
        value: getLongRunDeltaPct(fastestScope),
        digits: 1,
        unit: '%',
        delta: getLongRunDeltaPct(fastestScope),
        deltaText: fastestScope.scopeLabel,
        note: 'Ámbito que más acelera frente a la referencia larga disponible.'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'currentValue', label: 'Actual', digits: 0 },
          { key: 'delta5Pct', label: '5a %', digits: 1, signed: true },
          { key: 'delta15Pct', label: '15a %', digits: 1, signed: true },
          { key: 'dominantScopeShare', label: 'Ámbito líder %', digits: 1 }
        ],
        rows: [...environmental.territories]
          .sort((left, right) => right.total.current - left.total.current)
          .map((item) => ({
            label: item.label,
            currentValue: item.total.current,
            delta5Pct: getComparison(item.total, 5)?.pctChange ?? NaN,
            delta15Pct: getComparison(item.total, 15)?.pctChange ?? NaN,
            dominantScopeShare: item.dominantScopeShare
          })),
        note: 'La matriz separa tamaño absoluto, cambio de medio plazo y concentración en un solo ámbito ambiental.'
      },
      ranking: {
        items: [...environmental.territories]
          .sort((left, right) => right.total.current - left.total.current)
          .slice(0, 10)
          .map((item) => ({
            label: item.label,
            value: item.total.current,
            digits: 0,
            metaPrimary: `Rareza ${formatSigned(item.total.historical.zScore, 2)} σ`,
            metaSecondary: `${formatNumber(item.dominantScopeShare ?? 0, 1)}% en ${item.dominantScope?.scopeLabel ?? 'ámbito líder'}`,
            metaTertiary: getPctCopyFromComparison(item.total, 5, 1),
            metaQuaternary: getPctCopyFromComparison(item.total, 15, 1)
          }))
      }
    },
    axisSection: {
      ranking: {
        items: [...environmental.nationalComponents]
          .sort((left, right) => right.current - left.current)
          .slice(0, 10)
          .map((item) => ({
            label: item.scopeLabel,
            value: item.current,
            digits: 0,
            metaPrimary: `${formatNumber(getSeriesShareStat(item, environmental.nationalTotal)?.current ?? 0, 1)}% del total`,
            metaSecondary: getPctCopyFromComparison(item, 5, 1),
            metaTertiary: `Máximo ${formatNumber(item.historical.maxPoint.value, 0)}`,
            metaQuaternary: `Mínimo ${formatNumber(item.historical.minPoint.value, 0)}`
          }))
      },
      cards: [
        {
          title: 'Ámbito líder',
          value: dominantScopeShare.current,
          digits: 1,
          unit: '%',
          delta: getLongRunDelta(dominantScopeShare),
          deltaText: dominantScope.scopeLabel,
          note: 'Cuota actual del ámbito líder sobre la inversión total nacional.'
        },
        {
          title: 'Ámbito más dinámico',
          value: getLongRunDeltaPct(fastestScope),
          digits: 1,
          unit: '%',
          delta: getLongRunDeltaPct(fastestScope),
          deltaText: fastestScope.scopeLabel,
          note: 'Ámbito con mayor crecimiento relativo frente a la referencia larga.'
        },
        {
          title: 'Mayor concentración temática',
          value: mostConcentratedTerritory.dominantScopeShare,
          digits: 1,
          unit: '%',
          delta: mostConcentratedTerritory.total.historical.zScore,
          deltaText: `${mostConcentratedTerritory.label}`,
          note: 'Territorio donde un único ámbito pesa más dentro de su inversión ambiental total.'
        }
      ]
    },
    methodCards: buildMethodCards([
      {
        title: 'Cobertura',
        items: [
          '19 territorios y total nacional cuando la tabla los ofrece',
          `Último corte visible: ${latestPeriod}`,
          'Filtro aplicado: inversión total y total de actividades'
        ]
      },
      {
        title: 'Patrones calculados',
        items: [
          'Comparativas 5/10/15 sobre inversión total territorial',
          'Peso del ámbito líder dentro del total',
          'Rareza histórica territorial y avance relativo por ámbito'
        ]
      },
      {
        title: 'Límites',
        items: [
          'La operación se interpreta de forma descriptiva',
          'El filtrado evita mezclar sectores y tipos de inversión incompatibles',
          'Las diferencias territoriales no implican por sí solas mejor o peor política pública'
        ]
      }
    ])
  };
}
