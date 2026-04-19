import { average, last, normalizeText, parsePoint } from '../../utils/format.js';

const COMPARISON_YEARS = [15, 10, 5];
const LARGE_OFFENSE_MIN = 1500;
const LARGE_TERRITORY_MIN = 10000;
const GENDER_TERRITORY_MIN = 500;
const DOMESTIC_TERRITORY_MIN = 150;

const AGE_ORDER = new Map([
  ['menos de 18 anos', 0],
  ['de 18 a 24 anos', 1],
  ['de 25 a 44 anos', 2],
  ['de 45 a 64 anos', 3],
  ['65 y mas anos', 4],
  ['todas las edades', 5]
]);

function trimSeriesName(value) {
  return String(value || '')
    .trim()
    .replace(/\.\s*$/u, '');
}

function toAscendingPoints(series) {
  return [...series.Data].reverse().map(parsePoint);
}

function createPointIndex(points) {
  return Object.fromEntries(points.map((point) => [point.key, point]));
}

function getHistoricalKey(latestPoint, yearsBack) {
  return `${latestPoint.year - yearsBack}-${String(latestPoint.month).padStart(2, '0')}`;
}

function standardDeviation(values) {
  const filtered = values.filter((value) => Number.isFinite(value));
  if (filtered.length < 2) return 0;

  const mean = average(filtered);
  const variance = filtered.reduce((sum, value) => sum + (value - mean) ** 2, 0) / filtered.length;
  return Math.sqrt(variance);
}

function buildHistoricalBenchmark(points, latestPoint) {
  const pointIndex = createPointIndex(points);
  const comparisons = COMPARISON_YEARS
    .map((yearsBack) => {
      const point = pointIndex[getHistoricalKey(latestPoint, yearsBack)];
      if (!point) return null;

      return {
        yearsBack,
        point,
        delta: latestPoint.value - point.value,
        pctChange: point.value ? ((latestPoint.value - point.value) / point.value) * 100 : 0
      };
    })
    .filter(Boolean);

  const historyOnly = points.filter((point) => point.year < latestPoint.year);
  const historyValues = historyOnly.map((point) => point.value);
  const mean = average(historyValues);
  const std = standardDeviation(historyValues);
  const deltaVsMean = latestPoint.value - mean;
  const rank = 1 + historyOnly.filter((point) => point.value > latestPoint.value).length;
  const percentile = historyOnly.length
    ? (historyOnly.filter((point) => point.value <= latestPoint.value).length / historyOnly.length) * 100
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
    total: historyOnly.length + 1,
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
    deltaYoY: latest.value - previous.value,
    pctYoY: previous.value ? ((latest.value - previous.value) / previous.value) * 100 : 0,
    historical: buildHistoricalBenchmark(points, latest),
    sparklineValues: points.slice(-Math.min(points.length, 8)).map((point) => point.value)
  };
}

function getComparison(stat, yearsBack) {
  return stat.historical.comparisons.find((comparison) => comparison.yearsBack === yearsBack) ?? null;
}

function getAgeOrder(label) {
  return AGE_ORDER.get(normalizeText(label)) ?? 99;
}

function sortByAge(left, right) {
  return getAgeOrder(left.ageLabel ?? left.label) - getAgeOrder(right.ageLabel ?? right.label);
}

function findStat(collection, label, sexLabel = null) {
  return collection.find((item) => {
    if (normalizeText(item.label) !== normalizeText(label)) return false;
    if (sexLabel == null) return true;
    return normalizeText(item.sexLabel) === normalizeText(sexLabel);
  }) ?? null;
}

function pickMostPositive(collection, accessor, minimum = 0) {
  return collection
    .filter((item) => Math.max(item.current, item.historical.mean) >= minimum)
    .reduce((best, item) => {
      if (!best) return item;

      const nextValue = accessor(item);
      const bestValue = accessor(best);

      if (nextValue > bestValue) return item;
      if (nextValue === bestValue && item.current > best.current) return item;
      return best;
    }, null);
}

function pickMostExtreme(collection, accessor, minimum = 0) {
  return collection
    .filter((item) => Math.max(item.current, item.historical.mean) >= minimum)
    .reduce((best, item) => {
      if (!best) return item;
      return Math.abs(accessor(item)) > Math.abs(accessor(best)) ? item : best;
    }, null);
}

function parseCrimeDataset(raw) {
  const nationalStats = [];
  const territoryTotals = [];

  raw.forEach((item) => {
    const name = trimSeriesName(item.Nombre);
    const points = toAscendingPoints(item);
    if (points.length < 2) return;

    const nationalMatch = name.match(/^(.*?)\.\sTotal Nacional\.\sDato base$/u);
    if (nationalMatch) {
      nationalStats.push(buildSeriesStats({
        label: trimSeriesName(nationalMatch[1]),
        points
      }));
      return;
    }

    const territoryMatch = name.match(/^Delitos\.\s(.*?)\.\sDato base$/u);
    if (territoryMatch && normalizeText(territoryMatch[1]) !== 'total nacional') {
      territoryTotals.push(buildSeriesStats({
        label: territoryMatch[1].trim(),
        points
      }));
    }
  });

  const adultTotal = nationalStats.find((item) => normalizeText(item.label) === 'delitos');
  if (!adultTotal) {
    throw new Error('No se ha encontrado la serie nacional de delitos.');
  }

  return {
    adultTotal,
    offenseStats: nationalStats.filter((item) => normalizeText(item.label) !== 'delitos'),
    territoryTotals
  };
}

function parseGenderDetailDataset(raw) {
  const nationalAgeStats = [];
  const territoryTotals = [];

  raw.forEach((item) => {
    const name = trimSeriesName(item.Nombre);
    const points = toAscendingPoints(item);
    if (points.length < 2) return;

    const nationalMatch = name.match(/^Total Nacional\. Violencia de genero\. Víctimas\. Dato base\. Incoados\. (.+)$/u);
    if (nationalMatch) {
      nationalAgeStats.push(buildSeriesStats({
        label: trimSeriesName(nationalMatch[1]),
        ageLabel: trimSeriesName(nationalMatch[1]),
        points
      }));
      return;
    }

    const territoryMatch = name.match(/^(.*?)\. Violencia de genero\. Víctimas\. Dato base\. Incoados\. Todas las edades$/u);
    if (territoryMatch && normalizeText(territoryMatch[1]) !== 'total nacional') {
      territoryTotals.push(buildSeriesStats({
        label: territoryMatch[1].trim(),
        points
      }));
    }
  });

  const total = nationalAgeStats.find((item) => normalizeText(item.label) === 'todas las edades');
  if (!total) {
    throw new Error('No se ha encontrado la serie nacional de violencia de género.');
  }

  return {
    total,
    ageStats: nationalAgeStats
      .filter((item) => normalizeText(item.label) !== 'todas las edades')
      .sort(sortByAge),
    territoryTotals
  };
}

function parseDomesticDetailDataset(raw) {
  const nationalAgeSexStats = [];
  const territoryTotals = [];

  raw.forEach((item) => {
    const name = trimSeriesName(item.Nombre);
    const points = toAscendingPoints(item);
    if (points.length < 2) return;

    const nationalMatch = name.match(/^Total Nacional\. Violencia doméstica\. Víctimas\. Dato base\. Incoados\. (.*?)\. (Total|Hombres|Mujeres)$/u);
    if (nationalMatch) {
      nationalAgeSexStats.push(buildSeriesStats({
        label: trimSeriesName(nationalMatch[1]),
        ageLabel: trimSeriesName(nationalMatch[1]),
        sexLabel: trimSeriesName(nationalMatch[2]),
        points
      }));
      return;
    }

    const territoryMatch = name.match(/^(.*?)\. Violencia doméstica\. Víctimas\. Dato base\. Incoados\. Todas las edades\. Total$/u);
    if (territoryMatch && normalizeText(territoryMatch[1]) !== 'total nacional') {
      territoryTotals.push(buildSeriesStats({
        label: territoryMatch[1].trim(),
        points
      }));
    }
  });

  const total = nationalAgeSexStats.find((item) => {
    return normalizeText(item.ageLabel) === 'todas las edades' && normalizeText(item.sexLabel) === 'total';
  });

  if (!total) {
    throw new Error('No se ha encontrado la serie nacional de violencia doméstica.');
  }

  return {
    total,
    ageTotals: nationalAgeSexStats
      .filter((item) => normalizeText(item.ageLabel) !== 'todas las edades' && normalizeText(item.sexLabel) === 'total')
      .sort(sortByAge),
    sexTotals: nationalAgeSexStats.filter((item) => {
      return normalizeText(item.ageLabel) === 'todas las edades' && normalizeText(item.sexLabel) !== 'total';
    }),
    territoryTotals
  };
}

function parseGenderSummaryDataset(raw) {
  return raw
    .filter((item) => item.Nombre.includes('. Dato base.'))
    .map((item) => {
      const name = trimSeriesName(item.Nombre);
      const match = name.match(/^Total Nacional\. Violencia de genero\. (.*?)\. Dato base\. Incoados$/u);
      if (!match) return null;

      const points = toAscendingPoints(item);
      if (points.length < 2) return null;

      return buildSeriesStats({
        label: trimSeriesName(match[1]),
        points
      });
    })
    .filter(Boolean);
}

function parseDomesticSummaryDataset(raw) {
  return raw
    .filter((item) => item.Nombre.includes('. Dato base.'))
    .map((item) => {
      const name = trimSeriesName(item.Nombre);
      const match = name.match(/^Total Nacional\. Violencia doméstica\. (.*?)\. Dato base\. Incoados\. (Total|Hombres|Mujeres)$/u);
      if (!match) return null;

      const points = toAscendingPoints(item);
      if (points.length < 2) return null;

      return buildSeriesStats({
        label: trimSeriesName(match[1]),
        sexLabel: trimSeriesName(match[2]),
        points
      });
    })
    .filter(Boolean);
}

function buildIndexedTrendSeries(metrics) {
  const startYear = Math.max(...metrics.map((metric) => metric.historical.availableFrom));

  return {
    startYear,
    series: metrics.map((metric) => {
      const basePoint = metric.points.find((point) => point.year === startYear) ?? metric.points[0];
      const points = metric.points
        .filter((point) => point.year >= startYear)
        .map((point) => ({
          ...point,
          value: basePoint.value ? (point.value / basePoint.value) * 100 : 100
        }));

      return {
        label: metric.displayLabel,
        color: metric.color,
        points
      };
    })
  };
}

function buildMetricRows(collection) {
  return collection.map((item) => ({
    label: item.label,
    current: item.current,
    delta5: getComparison(item, 5)?.delta ?? null,
    delta10: getComparison(item, 10)?.delta ?? null,
    deltaMean: item.historical.deltaVsMean
  }));
}

export function buildAnalysis({
  crimeRaw,
  genderDetailRaw,
  domesticDetailRaw,
  genderSummaryRaw,
  domesticSummaryRaw
}) {
  const crimes = parseCrimeDataset(crimeRaw);
  const genderDetail = parseGenderDetailDataset(genderDetailRaw);
  const domesticDetail = parseDomesticDetailDataset(domesticDetailRaw);
  const genderSummary = parseGenderSummaryDataset(genderSummaryRaw);
  const domesticSummary = parseDomesticSummaryDataset(domesticSummaryRaw);

  const adultTotal = crimes.adultTotal;
  const genderVictims = findStat(genderSummary, 'Víctimas') ?? genderDetail.total;
  const domesticVictims = findStat(domesticSummary, 'Víctimas', 'Total') ?? domesticDetail.total;
  const genderDenounced = findStat(genderSummary, 'Denunciados');
  const genderMinorVictims = findStat(genderSummary, 'Víctimas menores') ?? genderDetail.ageStats[0];
  const domesticDenounced = findStat(domesticSummary, 'Denunciados', 'Total');
  const domesticWomen = findStat(domesticSummary, 'Víctimas', 'Mujeres')
    ?? domesticDetail.sexTotals.find((item) => normalizeText(item.sexLabel) === 'mujeres')
    ?? null;
  const domesticMen = findStat(domesticSummary, 'Víctimas', 'Hombres')
    ?? domesticDetail.sexTotals.find((item) => normalizeText(item.sexLabel) === 'hombres')
    ?? null;

  if (!genderVictims || !domesticVictims || !genderDenounced || !genderMinorVictims || !domesticDenounced || !domesticWomen || !domesticMen) {
    throw new Error('Faltan series resumen necesarias para Seguridad y justicia.');
  }

  const offenseCandidates = crimes.offenseStats.filter((item) => item.current >= LARGE_OFFENSE_MIN);
  const offenseCurrentRanking = [...offenseCandidates].sort((left, right) => right.current - left.current).slice(0, 8);
  const offenseOutliers = [...offenseCandidates]
    .sort((left, right) => Math.abs(right.historical.zScore) - Math.abs(left.historical.zScore))
    .slice(0, 4);
  const offenseOutlier = offenseOutliers[0] ?? offenseCurrentRanking[0] ?? crimes.offenseStats[0];

  const sizableCrimeTerritories = crimes.territoryTotals.filter((item) => Math.max(item.current, item.historical.mean) >= LARGE_TERRITORY_MIN);
  const crimeTerritoryRanking = [...sizableCrimeTerritories]
    .sort((left, right) => right.historical.zScore - left.historical.zScore)
    .slice(0, 8);
  const crimeTerritoryPositiveOutlier = crimeTerritoryRanking[0] ?? crimes.territoryTotals[0];
  const crimeTerritoryLongRise = [...sizableCrimeTerritories]
    .filter((item) => getComparison(item, 10))
    .sort((left, right) => getComparison(right, 10).delta - getComparison(left, 10).delta)[0] ?? crimeTerritoryPositiveOutlier;

  const genderTerritoryPositiveOutlier = pickMostPositive(
    genderDetail.territoryTotals,
    (item) => item.historical.zScore,
    GENDER_TERRITORY_MIN
  ) ?? genderDetail.territoryTotals[0];
  const domesticTerritoryPositiveOutlier = pickMostPositive(
    domesticDetail.territoryTotals,
    (item) => item.historical.zScore,
    DOMESTIC_TERRITORY_MIN
  ) ?? domesticDetail.territoryTotals[0];

  const genderLeadAge = [...genderDetail.ageStats].sort((left, right) => right.current - left.current)[0];
  const genderAgeOutlier = pickMostPositive(genderDetail.ageStats, (item) => item.historical.zScore, 200) ?? genderLeadAge;
  const domesticLeadAge = [...domesticDetail.ageTotals].sort((left, right) => right.current - left.current)[0];
  const domesticAgeOutlier = pickMostExtreme(domesticDetail.ageTotals, (item) => item.historical.zScore, 120) ?? domesticLeadAge;
  const domesticMinor = domesticDetail.ageTotals.find((item) => normalizeText(item.ageLabel) === 'menos de 18 anos') ?? domesticDetail.ageTotals[0];
  const genderCoreAge = genderDetail.ageStats.find((item) => normalizeText(item.ageLabel) === 'de 25 a 44 anos') ?? genderLeadAge;

  const domesticWomenShare = domesticVictims.current ? (domesticWomen.current / domesticVictims.current) * 100 : 0;
  const domesticMenShare = domesticVictims.current ? (domesticMen.current / domesticVictims.current) * 100 : 0;
  const domesticMinorShare = domesticVictims.current ? (domesticMinor.current / domesticVictims.current) * 100 : 0;
  const genderCoreShare = genderVictims.current ? (genderCoreAge.current / genderVictims.current) * 100 : 0;

  const indexedTrend = buildIndexedTrendSeries([
    {
      ...adultTotal,
      displayLabel: 'Delitos de adultos',
      color: '#11110f'
    },
    {
      ...genderVictims,
      displayLabel: 'Violencia de género',
      color: '#c43b2b'
    },
    {
      ...domesticVictims,
      displayLabel: 'Violencia doméstica',
      color: '#1c6a42'
    }
  ]);

  return {
    latestYear: adultTotal.latest.year,
    adultTotal,
    crimeTerritories: crimes.territoryTotals,
    genderTerritories: genderDetail.territoryTotals,
    domesticTerritories: domesticDetail.territoryTotals,
    genderVictims,
    domesticVictims,
    genderDenounced,
    genderMinorVictims,
    domesticDenounced,
    domesticWomen,
    domesticMen,
    domesticWomenShare,
    domesticMenShare,
    domesticMinor,
    domesticMinorShare,
    genderCoreAge,
    genderCoreShare,
    genderLeadAge,
    genderAgeOutlier,
    domesticLeadAge,
    domesticAgeOutlier,
    indexedTrendStartYear: indexedTrend.startYear,
    indexedTrendSeries: indexedTrend.series,
    offenseCurrentRanking,
    offenseOutliers,
    offenseOutlier,
    crimeTerritoryMatrix: buildMetricRows([...crimes.territoryTotals].sort((left, right) => right.current - left.current)),
    crimeTerritoryRanking,
    crimeTerritoryPositiveOutlier,
    crimeTerritoryLongRise,
    genderTerritoryPositiveOutlier,
    domesticTerritoryPositiveOutlier,
    genderAgeMatrix: buildMetricRows(genderDetail.ageStats),
    domesticAgeMatrix: buildMetricRows(domesticDetail.ageTotals),
    seriesRanges: {
      crimesFrom: adultTotal.historical.availableFrom,
      genderFrom: genderVictims.historical.availableFrom,
      domesticFrom: domesticVictims.historical.availableFrom
    }
  };
}
