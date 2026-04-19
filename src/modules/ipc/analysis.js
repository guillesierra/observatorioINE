import {
  average,
  cleanCategoryName,
  cleanRegionName,
  createLookup,
  last,
  normalizeText,
  parsePoint
} from '../../utils/format.js';

const COMPARISON_YEARS = [15, 10, 5];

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
        delta: latestPoint.value - point.value
      };
    })
    .filter(Boolean);

  const sameMonthWindow = points.filter((point) => {
    return point.month === latestPoint.month && point.year >= latestPoint.year - 15;
  });
  const historyOnly = sameMonthWindow.filter((point) => point.year < latestPoint.year);
  const historyValues = historyOnly.map((point) => point.value);
  const windowValues = sameMonthWindow.map((point) => point.value);
  const mean = average(historyValues);
  const std = standardDeviation(historyValues);
  const deltaVsMean = latestPoint.value - mean;
  const percentile = historyValues.length
    ? (historyValues.filter((value) => value <= latestPoint.value).length / historyValues.length) * 100
    : 50;
  const rank = 1 + historyValues.filter((value) => value > latestPoint.value).length;
  const lastHigherPoint = [...historyOnly].reverse().find((point) => point.value > latestPoint.value) ?? null;
  const lastLowerPoint = [...historyOnly].reverse().find((point) => point.value < latestPoint.value) ?? null;
  const maxPoint = sameMonthWindow.reduce((best, point) => (point.value > best.value ? point : best), sameMonthWindow[0]);
  const minPoint = sameMonthWindow.reduce((best, point) => (point.value < best.value ? point : best), sameMonthWindow[0]);
  const comparisonAverage = average(comparisons.map((comparison) => comparison.point.value));
  const higherCount = comparisons.filter((comparison) => latestPoint.value > comparison.point.value).length;
  const lowerCount = comparisons.filter((comparison) => latestPoint.value < comparison.point.value).length;

  let directionLabel = 'alineado con sus referencias históricas';
  if (higherCount === comparisons.length && comparisons.length) directionLabel = 'por encima de 5, 10 y 15 años';
  if (lowerCount === comparisons.length && comparisons.length) directionLabel = 'por debajo de 5, 10 y 15 años';

  return {
    comparisons,
    comparisonAverage,
    deltaVsComparisonAverage: latestPoint.value - comparisonAverage,
    sameMonthWindow,
    mean,
    std,
    deltaVsMean,
    zScore: std ? deltaVsMean / std : 0,
    percentile,
    rank,
    total: historyValues.length + 1,
    maxPoint,
    minPoint,
    lastHigherPoint,
    lastLowerPoint,
    directionLabel,
    windowRange: Math.max(...windowValues) - Math.min(...windowValues)
  };
}

function pickMostExtreme(collection, accessor) {
  return collection.reduce((best, item) => {
    if (!best) return item;
    return Math.abs(accessor(item)) > Math.abs(accessor(best)) ? item : best;
  }, null);
}

export function parseRegionalSeries(series) {
  return series
    .map((item) => ({
      label: cleanRegionName(item.Nombre),
      points: toAscendingPoints(item)
    }))
    .filter((item) => item.points.length >= 2)
    .filter((item) => {
      const label = normalizeText(item.label);
      return label !== 'nacional' && label !== 'total nacional';
    });
}

export function parseNationalSeries(series) {
  return series
    .map((item) => ({
      label: cleanCategoryName(item.Nombre),
      points: toAscendingPoints(item)
    }))
    .filter((item) => item.points.length >= 2);
}

export function buildAnalysis(regionalSeries, nationalSeries) {
  const national = nationalSeries.find((series) => normalizeText(series.label) === 'indice general');
  const categories = nationalSeries.filter((series) => normalizeText(series.label) !== 'indice general');

  if (!national) {
    throw new Error('No se ha encontrado la serie nacional del índice general.');
  }

  if (!regionalSeries.length) {
    throw new Error('No se han encontrado series territoriales suficientes.');
  }

  const nationalLookup = createLookup(national.points);
  const latestNational = last(national.points);
  const previousNational = national.points[national.points.length - 2];
  const timeline24 = national.points.slice(-24);
  const timeline12 = national.points.slice(-12);
  const nationalHistorical = buildHistoricalBenchmark(national.points, latestNational);

  const regions = regionalSeries.map((region) => {
    const lookup = createLookup(region.points);
    const pointIndex = createPointIndex(region.points);
    const currentPoint = pointIndex[latestNational.key];
    const previousPoint = pointIndex[previousNational.key];

    if (!currentPoint || !previousPoint) {
      return null;
    }

    const points12 = timeline12
      .map((point) => lookup[point.key])
      .filter((value) => Number.isFinite(value));

    const aboveCount = timeline12.reduce((count, point) => {
      const value = lookup[point.key];
      return count + (Number.isFinite(value) && value > nationalLookup[point.key] ? 1 : 0);
    }, 0);

    const avgGap = average(timeline12.map((point) => {
      const value = lookup[point.key];
      return Number.isFinite(value) ? value - nationalLookup[point.key] : NaN;
    }));

    return {
      ...region,
      lookup,
      current: currentPoint.value,
      previous: previousPoint.value,
      delta: currentPoint.value - previousPoint.value,
      points12,
      aboveCount,
      avgGap,
      historical: buildHistoricalBenchmark(region.points, latestNational)
    };
  }).filter(Boolean);

  if (!regions.length) {
    throw new Error('No se han podido alinear los datos territoriales con el último dato nacional.');
  }

  const ranking = [...regions].sort((left, right) => right.current - left.current);
  const leader = ranking[0];
  const laggard = ranking[ranking.length - 1];

  const biggestMove = regions.reduce((best, region) => {
    if (!best) return region;
    return Math.abs(region.delta) > Math.abs(best.delta) ? region : best;
  }, null);

  const persistentRegion = regions.reduce((best, region) => {
    if (!best) return region;
    if (region.aboveCount > best.aboveCount) return region;
    if (region.aboveCount === best.aboveCount && region.avgGap > best.avgGap) return region;
    return best;
  }, null);

  const spreadSeries = timeline24.map((point) => {
    const values = regions
      .map((region) => ({ region: region.label, value: region.lookup[point.key] }))
      .filter((item) => Number.isFinite(item.value));
    const sorted = [...values].sort((left, right) => left.value - right.value);

    return {
      ...point,
      spread: sorted[sorted.length - 1].value - sorted[0].value,
      high: sorted[sorted.length - 1],
      low: sorted[0]
    };
  });

  const categoryStats = categories.map((category) => {
    const currentPoint = last(category.points);
    const current = currentPoint.value;
    const avg6 = average(category.points.slice(-6).map((point) => point.value));
    const yearAgoPoint = category.points[category.points.length - 13] || category.points[0];
    const delta12 = current - yearAgoPoint.value;
    const points12 = category.points.slice(-12).map((point) => point.value);

    return {
      ...category,
      current,
      avg6,
      delta12,
      points12,
      historical: buildHistoricalBenchmark(category.points, latestNational)
    };
  });

  const stickyCategory = categoryStats.reduce((best, category) => {
    if (!best) return category;
    if (category.avg6 > best.avg6) return category;
    if (category.avg6 === best.avg6 && category.current > best.current) return category;
    return best;
  }, null);

  const coolingCategory = categoryStats.reduce((best, category) => {
    if (!best) return category;
    return category.delta12 < best.delta12 ? category : best;
  }, null);

  const territoryPositiveOutlier = regions.reduce((best, region) => {
    if (!best) return region;
    return region.historical.zScore > best.historical.zScore ? region : best;
  }, null);

  const territoryNegativeOutlier = regions.reduce((best, region) => {
    if (!best) return region;
    return region.historical.zScore < best.historical.zScore ? region : best;
  }, null);

  const territoryLongRise = regions.reduce((best, region) => {
    if (!best) return region;
    const currentDelta = region.historical.comparisons.find((comparison) => comparison.yearsBack === 15)?.delta ?? -Infinity;
    const bestDelta = best.historical.comparisons.find((comparison) => comparison.yearsBack === 15)?.delta ?? -Infinity;
    return currentDelta > bestDelta ? region : best;
  }, null);

  const categoryOutlier = pickMostExtreme(categoryStats, (category) => category.historical.zScore);

  return {
    latestNational,
    national,
    nationalLookup,
    nationalCurrent: latestNational.value,
    nationalPrevious: previousNational.value,
    nationalHistorical,
    regions,
    ranking,
    leader,
    laggard,
    biggestMove,
    persistentRegion,
    spreadSeries,
    categoryStats,
    stickyCategory,
    coolingCategory,
    categoryOutlier,
    territoryPositiveOutlier,
    territoryNegativeOutlier,
    territoryLongRise,
    heatmapTimeline: timeline12,
    spreadCurrent: last(spreadSeries).spread,
    spreadPrevYear: spreadSeries[spreadSeries.length - 13]?.spread ?? spreadSeries[0].spread
  };
}
