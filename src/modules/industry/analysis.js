import {
  average,
  formatNumber,
  formatSigned,
  normalizeText
} from '../../utils/format.js';

const COMPARISON_YEARS = [5, 10, 15];
const COLORS = {
  dark: '#11110f',
  red: '#c43b2b',
  green: '#1c6a42',
  amber: '#7d5f36'
};

const TERRITORY_DEFINITIONS = [
  { label: 'España', patterns: ['total nacional', 'nacional', 'espana'] },
  { label: 'Andalucía', patterns: ['andalucia'] },
  { label: 'Aragón', patterns: ['aragon'] },
  { label: 'Asturias, Principado de', patterns: ['asturias, principado de', 'asturias (principado de)', 'principado de asturias', 'asturias'] },
  { label: 'Balears, Illes', patterns: ['balears, illes', 'balears (illes)', 'illes balears'] },
  { label: 'Canarias', patterns: ['canarias'] },
  { label: 'Cantabria', patterns: ['cantabria'] },
  { label: 'Castilla y León', patterns: ['castilla y leon'] },
  { label: 'Castilla-La Mancha', patterns: ['castilla-la mancha', 'castilla la mancha', 'castilla - la mancha'] },
  { label: 'Cataluña', patterns: ['cataluna', 'catalunya'] },
  { label: 'Comunitat Valenciana', patterns: ['comunitat valenciana', 'valencia, comunidad', 'comunidad valenciana'] },
  { label: 'Extremadura', patterns: ['extremadura'] },
  { label: 'Galicia', patterns: ['galicia'] },
  { label: 'Madrid, Comunidad de', patterns: ['madrid, comunidad de', 'madrid (comunidad de)', 'comunidad de madrid', 'madrid'] },
  { label: 'Murcia, Región de', patterns: ['murcia, region de', 'region de murcia', 'murcia'] },
  { label: 'Navarra, Comunidad Foral de', patterns: ['navarra, comunidad foral de', 'comunidad foral de navarra', 'navarra'] },
  { label: 'País Vasco', patterns: ['pais vasco', 'euskadi'] },
  { label: 'Rioja, La', patterns: ['rioja, la', 'rioja (la)', 'la rioja'] },
  { label: 'Ceuta', patterns: ['ceuta, ciudad autonoma de', 'ceuta'] },
  { label: 'Melilla', patterns: ['melilla, ciudad autonoma de', 'melilla'] }
];

const INDUSTRY_CATEGORIES = {
  total: 'Total industria',
  totalNoEnergy: 'Total industria sin energia',
  energy: 'Energia',
  consumer: 'Bienes de consumo',
  equipment: 'Bienes de equipo',
  intermediate: 'Bienes intermedios'
};

const HOUSING_TYPES = {
  general: 'General',
  new: 'Vivienda nueva',
  used: 'Vivienda segunda mano'
};

function getNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : NaN;
}

function getYearFromLabel(label) {
  const match = String(label).match(/\b(19|20)\d{2}\b/u);
  return match ? Number(match[0]) : NaN;
}

function parseQuarterLabel(label) {
  const match = String(label).match(/\b(19|20)\d{2}T[1-4]\b/u);
  if (!match) {
    return null;
  }

  const [year, quarter] = match[0].split('T').map(Number);
  return {
    year,
    quarter,
    key: `${year}T${quarter}`,
    periodLabel: `${year}T${quarter}`,
    shortLabel: `T${quarter} ${String(year).slice(-2)}`
  };
}

function cleanNumericPrefix(value) {
  return String(value || '').replace(/^\d+\s+/u, '').trim();
}

function normalizeSeriesKey(value) {
  return normalizeText(cleanNumericPrefix(value)).replace(/\s+/g, ' ');
}

function getCanonicalTerritoryLabel(value) {
  const normalized = normalizeText(cleanNumericPrefix(value)).replace(/\s+/g, ' ');
  if (!normalized) {
    return null;
  }

  const exact = TERRITORY_DEFINITIONS.find((definition) => definition.patterns.some((pattern) => normalized === pattern));
  if (exact) {
    return exact.label;
  }

  const embedded = TERRITORY_DEFINITIONS.find((definition) => definition.patterns.some((pattern) => {
    return normalized.startsWith(`${pattern},`)
      || normalized.startsWith(`${pattern}.`)
      || normalized.startsWith(`${pattern} `)
      || normalized.endsWith(` ${pattern}`)
      || normalized.endsWith(`, ${pattern}`)
      || normalized.includes(` ${pattern},`)
      || normalized.includes(` ${pattern}.`)
      || normalized.includes(`${pattern},`)
      || normalized.includes(`${pattern}.`);
  }));

  return embedded?.label ?? null;
}

function dedupeAnnualPoints(data) {
  const seen = new Map();

  (data ?? []).forEach((item) => {
    const year = Number(item.Anyo) || getYearFromLabel(item.NombrePeriodo);
    const value = getNumber(item.Valor);
    if (!Number.isFinite(year) || !Number.isFinite(value)) {
      return;
    }

    seen.set(year, {
      year,
      value,
      key: String(year),
      periodLabel: String(year),
      shortLabel: String(year)
    });
  });

  return [...seen.values()].sort((left, right) => left.year - right.year);
}

function dedupeQuarterlyPoints(data) {
  const seen = new Map();

  (data ?? []).forEach((item) => {
    const parsed = parseQuarterLabel(item.NombrePeriodo);
    const value = getNumber(item.Valor);
    if (!parsed || !Number.isFinite(value)) {
      return;
    }

    seen.set(parsed.key, {
      ...parsed,
      value
    });
  });

  return [...seen.values()].sort((left, right) => {
    if (left.year !== right.year) {
      return left.year - right.year;
    }

    return left.quarter - right.quarter;
  });
}

function getComparison(stat, yearsBack) {
  return stat.comparisons.find((comparison) => comparison.yearsBack === yearsBack) ?? null;
}

function getHistoryWindowLabel(stat) {
  if (!stat?.points?.length) {
    return '';
  }

  const first = stat.points[0];
  return `Serie ${first.periodLabel}-${stat.latest.periodLabel}`;
}

function getComparisonStrip(stat, digits = 1, unit = 'pp') {
  return COMPARISON_YEARS.map((yearsBack) => {
    const comparison = getComparison(stat, yearsBack);
    if (!comparison) {
      return `${yearsBack}a n/d`;
    }

    return `${yearsBack}a ${formatSigned(comparison.delta, digits)} ${unit}`.trim();
  }).join(' · ');
}

function buildAnnualStat(points) {
  if (!points?.length) {
    throw new Error('No hay puntos anuales suficientes para construir la serie.');
  }

  const latest = points.at(-1);
  const previous = points.at(-2) ?? null;
  const values = points.map((point) => point.value);
  const mean = average(values);
  const variance = average(values.map((value) => (value - mean) ** 2));
  const stdDev = Math.sqrt(variance);

  return {
    frequency: 'annual',
    points,
    latest,
    previous,
    current: latest.value,
    deltaYoY: previous ? latest.value - previous.value : NaN,
    comparisons: COMPARISON_YEARS.map((yearsBack) => {
      const point = points.find((candidate) => candidate.year === latest.year - yearsBack);
      if (!point) {
        return null;
      }

      return {
        yearsBack,
        point,
        delta: latest.value - point.value
      };
    }).filter(Boolean),
    sparklineValues: points.slice(-12).map((point) => point.value),
    historical: {
      availableFrom: points[0].periodLabel,
      availableTo: latest.periodLabel,
      mean,
      stdDev,
      deltaVsMean: latest.value - mean,
      zScore: stdDev ? (latest.value - mean) / stdDev : 0
    }
  };
}

function buildQuarterlyStat(points) {
  if (!points?.length) {
    throw new Error('No hay puntos trimestrales suficientes para construir la serie.');
  }

  const latest = points.at(-1);
  const previous = points.at(-2) ?? null;
  const values = points.map((point) => point.value);
  const mean = average(values);
  const variance = average(values.map((value) => (value - mean) ** 2));
  const stdDev = Math.sqrt(variance);

  return {
    frequency: 'quarterly',
    points,
    latest,
    previous,
    current: latest.value,
    deltaYoY: previous ? latest.value - previous.value : NaN,
    comparisons: COMPARISON_YEARS.map((yearsBack) => {
      const point = points.find((candidate) => candidate.year === latest.year - yearsBack && candidate.quarter === latest.quarter);
      if (!point) {
        return null;
      }

      return {
        yearsBack,
        point,
        delta: latest.value - point.value
      };
    }).filter(Boolean),
    sparklineValues: points.slice(-12).map((point) => point.value),
    historical: {
      availableFrom: points[0].periodLabel,
      availableTo: latest.periodLabel,
      mean,
      stdDev,
      deltaVsMean: latest.value - mean,
      zScore: stdDev ? (latest.value - mean) / stdDev : 0
    }
  };
}

function buildAnnualRateStat(points) {
  const ratePoints = (points ?? [])
    .map((point, index, list) => {
      const previous = list[index - 1];
      if (!previous?.value) {
        return null;
      }

      return {
        year: point.year,
        value: ((point.value / previous.value) - 1) * 100,
        key: String(point.year),
        periodLabel: String(point.year),
        shortLabel: String(point.year)
      };
    })
    .filter(Boolean);

  return ratePoints.length ? buildAnnualStat(ratePoints) : null;
}

function buildRatioAnnualStat(numeratorPoints, denominatorPoints, factor = 100) {
  const denominatorMap = new Map((denominatorPoints ?? []).map((point) => [point.year, point.value]));

  const points = (numeratorPoints ?? [])
    .map((point) => {
      const denominator = denominatorMap.get(point.year);
      if (!Number.isFinite(point.value) || !Number.isFinite(denominator) || !denominator) {
        return null;
      }

      return {
        year: point.year,
        value: (point.value / denominator) * factor,
        key: String(point.year),
        periodLabel: String(point.year),
        shortLabel: String(point.year)
      };
    })
    .filter(Boolean);

  return points.length ? buildAnnualStat(points) : null;
}

function chooseSeries(currentPoints, nextPoints) {
  if (!currentPoints?.length) {
    return nextPoints;
  }

  if (!nextPoints?.length) {
    return currentPoints;
  }

  return nextPoints.length > currentPoints.length ? nextPoints : currentPoints;
}

function setDeepSeries(store, territory, category, measure, points) {
  if (!store.has(territory)) {
    store.set(territory, new Map());
  }

  const territoryStore = store.get(territory);
  if (!territoryStore.has(category)) {
    territoryStore.set(category, new Map());
  }

  const categoryStore = territoryStore.get(category);
  categoryStore.set(measure, chooseSeries(categoryStore.get(measure), points));
}

function pickMax(list, selector) {
  return [...(list ?? [])]
    .filter((item) => Number.isFinite(selector(item)))
    .sort((left, right) => selector(right) - selector(left))[0] ?? null;
}

function pickMin(list, selector) {
  return [...(list ?? [])]
    .filter((item) => Number.isFinite(selector(item)))
    .sort((left, right) => selector(left) - selector(right))[0] ?? null;
}

function buildComparisonDeck({ eyebrow, title, pill, note, stat, digits = 1, unit = '' }) {
  return {
    eyebrow,
    title,
    pill,
    steps: [
      {
        label: 'Actual',
        value: stat.current,
        digits,
        unit,
        period: stat.latest.periodLabel,
        current: true
      },
      ...COMPARISON_YEARS.map((yearsBack) => {
        const comparison = getComparison(stat, yearsBack);
        if (!comparison) {
          return {
            label: `Hace ${yearsBack} años`,
            valueDisplay: 'n/d',
            period: getHistoryWindowLabel(stat),
            unavailable: true
          };
        }

        return {
          label: `Hace ${yearsBack} años`,
          value: comparison.point.value,
          digits,
          unit,
          period: comparison.point.periodLabel
        };
      })
    ],
    note
  };
}

function buildLineChart({ ariaLabel, baseStat, series, digits = 1, maxPoints = 16, xLabel = 'Periodo', yLabel = 'Valor' }) {
  const basePoints = baseStat.points.slice(-maxPoints);
  const keys = basePoints.map((point) => point.key);
  const labels = basePoints.map((point) => point.shortLabel);

  return {
    ariaLabel,
    labels,
    digits,
    xLabel,
    yLabel,
    series: series.map((item) => {
      const pointMap = new Map(item.stat.points.map((point) => [point.key, point.value]));
      return {
        label: item.label,
        color: item.color,
        values: keys.map((key) => pointMap.get(key) ?? NaN)
      };
    })
  };
}

function buildBaseAnalysis(profile, latestPeriod) {
  return {
    profile,
    latestPeriod,
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy
  };
}

function parseIndustryDataset(raw) {
  const store = new Map();

  (raw ?? []).forEach((item) => {
    const segments = String(item.Nombre || '').split(',').map((segment) => segment.trim()).filter(Boolean);
    if (segments.length < 3) {
      return;
    }

    const territory = getCanonicalTerritoryLabel(segments.slice(0, -2).join(', '));
    if (!territory) {
      return;
    }

    const category = normalizeSeriesKey(segments.at(-2));
    const measure = normalizeSeriesKey(segments.at(-1));
    const points = dedupeAnnualPoints(item.Data);
    if (!points.length) {
      return;
    }

    setDeepSeries(store, territory, category, measure, points);
  });

  return [...store.entries()].map(([label, categories]) => {
    const getSeries = (category, measure) => {
      const points = categories.get(category)?.get(measure);
      return points?.length ? buildAnnualStat(points) : null;
    };

    return {
      label,
      totalIndex: getSeries(normalizeSeriesKey(INDUSTRY_CATEGORIES.total), 'media anual'),
      totalVariation: getSeries(normalizeSeriesKey(INDUSTRY_CATEGORIES.total), 'variacion anual'),
      totalNoEnergyIndex: getSeries(normalizeSeriesKey(INDUSTRY_CATEGORIES.totalNoEnergy), 'media anual'),
      totalNoEnergyVariation: getSeries(normalizeSeriesKey(INDUSTRY_CATEGORIES.totalNoEnergy), 'variacion anual'),
      energyIndex: getSeries(normalizeSeriesKey(INDUSTRY_CATEGORIES.energy), 'media anual'),
      energyVariation: getSeries(normalizeSeriesKey(INDUSTRY_CATEGORIES.energy), 'variacion anual'),
      goods: {
        consumerIndex: getSeries(normalizeSeriesKey(INDUSTRY_CATEGORIES.consumer), 'media anual'),
        consumerVariation: getSeries(normalizeSeriesKey(INDUSTRY_CATEGORIES.consumer), 'variacion anual'),
        equipmentIndex: getSeries(normalizeSeriesKey(INDUSTRY_CATEGORIES.equipment), 'media anual'),
        equipmentVariation: getSeries(normalizeSeriesKey(INDUSTRY_CATEGORIES.equipment), 'variacion anual'),
        intermediateIndex: getSeries(normalizeSeriesKey(INDUSTRY_CATEGORIES.intermediate), 'media anual'),
        intermediateVariation: getSeries(normalizeSeriesKey(INDUSTRY_CATEGORIES.intermediate), 'variacion anual')
      }
    };
  }).filter((entry) => entry.totalIndex && entry.totalVariation);
}

function parseHousingPriceDataset(raw) {
  const store = new Map();

  (raw ?? []).forEach((item) => {
    const segments = String(item.Nombre || '').split(',').map((segment) => segment.trim()).filter(Boolean);
    if (segments.length < 3) {
      return;
    }

    const territory = getCanonicalTerritoryLabel(segments.slice(0, -2).join(', '));
    if (!territory) {
      return;
    }

    const housingType = normalizeSeriesKey(segments.at(-2));
    const measure = normalizeSeriesKey(segments.at(-1));
    const points = dedupeQuarterlyPoints(item.Data);
    if (!points.length) {
      return;
    }

    setDeepSeries(store, territory, housingType, measure, points);
  });

  return [...store.entries()].map(([label, categories]) => {
    const getSeries = (housingType, measure) => {
      const points = categories.get(housingType)?.get(measure);
      return points?.length ? buildQuarterlyStat(points) : null;
    };

    return {
      label,
      priceIndex: getSeries(normalizeSeriesKey(HOUSING_TYPES.general), 'indice'),
      priceQuarterlyVariation: getSeries(normalizeSeriesKey(HOUSING_TYPES.general), 'variacion trimestral'),
      priceAnnualVariation: getSeries(normalizeSeriesKey(HOUSING_TYPES.general), 'variacion anual'),
      newIndex: getSeries(normalizeSeriesKey(HOUSING_TYPES.new), 'indice'),
      newAnnualVariation: getSeries(normalizeSeriesKey(HOUSING_TYPES.new), 'variacion anual'),
      usedIndex: getSeries(normalizeSeriesKey(HOUSING_TYPES.used), 'indice'),
      usedAnnualVariation: getSeries(normalizeSeriesKey(HOUSING_TYPES.used), 'variacion anual')
    };
  }).filter((entry) => entry.priceIndex && entry.priceAnnualVariation);
}

function parseHousingSalesDataset(raw) {
  const store = new Map();

  (raw ?? []).forEach((item) => {
    const segments = String(item.Nombre || '')
      .split('.')
      .map((segment) => segment.trim())
      .filter(Boolean);

    if (segments.length < 2) {
      return;
    }

    const territory = getCanonicalTerritoryLabel(segments[0]);
    if (!territory) {
      return;
    }

    const housingType = normalizeSeriesKey(segments[1]);
    if (!Object.values(HOUSING_TYPES).map(normalizeSeriesKey).includes(housingType)) {
      return;
    }

    const points = dedupeAnnualPoints(item.Data);
    if (!points.length) {
      return;
    }

    setDeepSeries(store, territory, housingType, 'numero', points);
  });

  return [...store.entries()].map(([label, categories]) => {
    const getLevel = (housingType) => {
      const points = categories.get(normalizeSeriesKey(housingType))?.get('numero');
      return points?.length ? buildAnnualStat(points) : null;
    };

    const general = getLevel(HOUSING_TYPES.general);
    const newHomes = getLevel(HOUSING_TYPES.new);
    const usedHomes = getLevel(HOUSING_TYPES.used);

    return {
      label,
      salesGeneral: general,
      salesGrowth: general ? buildAnnualRateStat(general.points) : null,
      salesNew: newHomes,
      salesUsed: usedHomes,
      newShare: general && newHomes ? buildRatioAnnualStat(newHomes.points, general.points, 100) : null
    };
  }).filter((entry) => entry.salesGeneral && entry.salesGrowth && entry.newShare);
}

function buildIndustryCategoryStats(nationalEntry) {
  const categories = [
    {
      label: 'Bienes de consumo',
      index: nationalEntry.goods.consumerIndex,
      variation: nationalEntry.goods.consumerVariation
    },
    {
      label: 'Bienes de equipo',
      index: nationalEntry.goods.equipmentIndex,
      variation: nationalEntry.goods.equipmentVariation
    },
    {
      label: 'Bienes intermedios',
      index: nationalEntry.goods.intermediateIndex,
      variation: nationalEntry.goods.intermediateVariation
    },
    {
      label: 'Energia',
      index: nationalEntry.energyIndex,
      variation: nationalEntry.energyVariation
    },
    {
      label: 'Total industria sin energia',
      index: nationalEntry.totalNoEnergyIndex,
      variation: nationalEntry.totalNoEnergyVariation
    }
  ];

  return categories.filter((category) => category.index && category.variation);
}

export function buildIndustryEnergyAnalysis({ profile, raw }) {
  const parsed = parseIndustryDataset(raw);
  const national = parsed.find((entry) => entry.label === 'España');
  const territories = parsed.filter((entry) => entry.label !== 'España');

  if (!national || territories.length < 8) {
    throw new Error('No se han encontrado suficientes series industriales para construir el módulo.');
  }

  const enriched = territories.map((entry) => {
    const delta15 = getComparison(entry.totalIndex, 15)?.delta ?? NaN;
    const delta10 = getComparison(entry.totalIndex, 10)?.delta ?? NaN;
    const delta5 = getComparison(entry.totalIndex, 5)?.delta ?? NaN;
    const gapVsSpainIndex = entry.totalIndex.current - national.totalIndex.current;
    const gapVsSpainVariation = entry.totalVariation.current - national.totalVariation.current;
    const energyGap = entry.totalNoEnergyVariation && entry.energyVariation
      ? entry.totalNoEnergyVariation.current - entry.energyVariation.current
      : NaN;

    return {
      ...entry,
      delta15,
      delta10,
      delta5,
      gapVsSpainIndex,
      gapVsSpainVariation,
      energyGap
    };
  });

  const latestPeriod = national.totalIndex.latest.periodLabel;
  const levelLeader = pickMax(enriched, (item) => item.totalIndex.current);
  const levelLaggard = pickMin(enriched, (item) => item.totalIndex.current);
  const strongestGain15 = pickMax(enriched, (item) => item.delta15);
  const biggestEnergyDrag = pickMax(enriched, (item) => item.energyGap);
  const biggestEnergySupport = pickMin(enriched, (item) => item.energyGap);
  const variationLeader = pickMax(enriched, (item) => item.totalVariation.current);
  const variationLaggard = pickMin(enriched, (item) => item.totalVariation.current);
  const categoryStats = buildIndustryCategoryStats(national);
  const categoryLeader = pickMax(categoryStats, (item) => item.variation.current);
  const categoryLaggard = pickMin(categoryStats, (item) => item.variation.current);
  const positiveTerritories = enriched.filter((item) => item.totalVariation.current > 0).length;
  const spread = variationLeader && variationLaggard
    ? variationLeader.totalVariation.current - variationLaggard.totalVariation.current
    : NaN;

  return {
    ...buildBaseAnalysis(profile, latestPeriod),
    readyStatus: `Lectura lista · industria ${latestPeriod}`,
    signalCards: [
      {
        label: 'España · índice total',
        value: national.totalIndex.current,
        digits: 1,
        delta: getComparison(national.totalIndex, 15)?.delta ?? 0,
        deltaText: getComparison(national.totalIndex, 15)
          ? `${formatSigned(getComparison(national.totalIndex, 15).delta, 1)} a 15a`
          : '15a n/d',
        note: `El nivel industrial nacional se mueve ${getComparisonStrip(national.totalIndex, 1, 'pts')} frente a su propia serie larga.`,
        period: getHistoryWindowLabel(national.totalIndex),
        sparklineValues: national.totalIndex.sparklineValues,
        sparklineColor: COLORS.dark
      },
      {
        label: 'España · variación anual',
        value: national.totalVariation.current,
        digits: 1,
        unit: '%',
        delta: national.totalVariation.current,
        deltaText: `${formatSigned(national.totalVariation.current, 1)}%`,
        note: national.totalNoEnergyVariation && national.energyVariation
          ? `La energia marca ${formatSigned(national.energyVariation.current, 1)}%, mientras la industria sin energia queda en ${formatSigned(national.totalNoEnergyVariation.current, 1)}%.`
          : 'La tabla no ofrece todas las capas energeticas necesarias para completar el desacople nacional.',
        period: getHistoryWindowLabel(national.totalVariation),
        sparklineValues: national.totalVariation.sparklineValues,
        sparklineColor: COLORS.red
      },
      {
        label: 'Mayor nivel territorial',
        value: levelLeader?.totalIndex.current ?? NaN,
        digits: 1,
        delta: levelLeader?.gapVsSpainIndex ?? 0,
        deltaText: levelLeader ? `${levelLeader.label}` : 'n/d',
        note: levelLeader
          ? `${levelLeader.label} supera a Espana en ${formatSigned(levelLeader.gapVsSpainIndex, 1)} puntos y acumula ${getComparisonStrip(levelLeader.totalIndex, 1, 'pts')}.`
          : 'No hay territorio lider suficiente para la lectura.',
        period: levelLeader ? getHistoryWindowLabel(levelLeader.totalIndex) : '',
        sparklineValues: levelLeader?.totalIndex.sparklineValues,
        sparklineColor: COLORS.green
      },
      {
        label: 'Mayor arrastre energético',
        value: biggestEnergyDrag?.energyGap ?? NaN,
        digits: 1,
        unit: ' pp',
        delta: biggestEnergyDrag?.energyGap ?? 0,
        deltaText: biggestEnergyDrag ? `${biggestEnergyDrag.label}` : 'n/d',
        note: biggestEnergyDrag
          ? `En ${biggestEnergyDrag.label}, la industria sin energia mejora en ${formatSigned(biggestEnergyDrag.energyGap, 1)} pp a la energia.`
          : 'No hay diferencia energia/resto suficiente para construir esta senal.',
        period: latestPeriod,
        sparklineValues: biggestEnergyDrag?.energyVariation?.sparklineValues,
        sparklineColor: COLORS.amber
      }
    ],
    insights: [
      `${positiveTerritories} de ${enriched.length} territorios cierran ${latestPeriod} con variacion anual positiva en el total industrial. El mapa no esta completamente parado, pero la dispersion sigue siendo alta: del ${formatSigned(variationLeader?.totalVariation.current ?? NaN, 1)}% del lider al ${formatSigned(variationLaggard?.totalVariation.current ?? NaN, 1)}% del rezagado.`,
      `${levelLeader?.label ?? 'El territorio lider'} conserva el mayor nivel industrial actual con ${formatNumber(levelLeader?.totalIndex.current ?? NaN, 1)}, mientras ${levelLaggard?.label ?? 'el territorio mas debil'} queda en ${formatNumber(levelLaggard?.totalIndex.current ?? NaN, 1)}. El contraste no depende solo del ultimo ano: ${strongestGain15?.label ?? 'ningun territorio'} es quien mas gana frente a hace 15 anos.`,
      categoryLeader && categoryLaggard
        ? `A escala nacional, el grupo que mejor aguanta hoy es ${categoryLeader.label.toLowerCase()} con ${formatSigned(categoryLeader.variation.current, 1)}% anual, mientras ${categoryLaggard.label.toLowerCase()} actua como principal freno con ${formatSigned(categoryLaggard.variation.current, 1)}%.`
        : 'La lectura por destino economico no esta suficientemente completa para separar motor y freno nacionales.'
    ],
    patternCards: [
      {
        title: 'Territorios en positivo',
        value: positiveTerritories,
        digits: 0,
        delta: positiveTerritories - (enriched.length / 2),
        deltaText: `${positiveTerritories}/${enriched.length}`,
        note: 'Numero de comunidades donde la variacion anual del total industrial sigue por encima de cero.'
      },
      {
        title: 'Brecha territorial',
        value: spread,
        digits: 1,
        unit: ' pp',
        delta: spread,
        deltaText: spread ? `${formatSigned(spread, 1)} pp` : 'n/d',
        note: 'Distancia entre la comunidad con mejor y peor variacion anual del total industrial.'
      },
      {
        title: 'Mayor avance a 15 años',
        value: strongestGain15?.delta15 ?? NaN,
        digits: 1,
        unit: ' pts',
        delta: strongestGain15?.delta15 ?? 0,
        deltaText: strongestGain15 ? `${strongestGain15.label}` : 'n/d',
        note: 'Territorio que mas eleva su indice frente al mismo corte de hace 15 anos.'
      },
      {
        title: 'Mayor soporte energetico',
        value: biggestEnergySupport?.energyGap ?? NaN,
        digits: 1,
        unit: ' pp',
        delta: biggestEnergySupport?.energyGap ?? 0,
        deltaText: biggestEnergySupport ? `${biggestEnergySupport.label}` : 'n/d',
        note: 'Los valores negativos indican que la energia cae menos o incluso sostiene mejor el pulso que el resto de la industria.'
      }
    ],
    comparisonDecks: [
      buildComparisonDeck({
        eyebrow: 'España · nivel',
        title: 'Indice total de industria',
        pill: latestPeriod,
        note: 'La referencia a 5, 10 y 15 anos se toma sobre la misma serie anual del IPRI para evitar saltos de base.',
        stat: national.totalIndex,
        digits: 1
      }),
      buildComparisonDeck({
        eyebrow: 'España · pulso',
        title: 'Variación anual del total industrial',
        pill: latestPeriod,
        note: 'Esta carta muestra el rebote o frenazo del ultimo corte y lo compara con el tono anual de hace 5, 10 y 15 anos.',
        stat: national.totalVariation,
        digits: 1,
        unit: '%'
      }),
      buildComparisonDeck({
        eyebrow: 'España · sin energía',
        title: 'Variación anual de la industria sin energía',
        pill: latestPeriod,
        note: 'Sirve para separar si el movimiento agregado esta dominado por la energia o si el resto de ramas tambien acompana.',
        stat: national.totalNoEnergyVariation ?? national.totalVariation,
        digits: 1,
        unit: '%'
      })
    ],
    trendChart: buildLineChart({
      ariaLabel: 'Trayectoria del indice industrial nacional y territorial',
      baseStat: national.totalIndex,
      digits: 1,
      xLabel: 'Año',
      yLabel: 'Índice industrial (media anual, puntos índice)',
      series: [
        { label: 'España', stat: national.totalIndex, color: COLORS.dark },
        { label: strongestGain15?.label ?? 'Mayor avance', stat: strongestGain15?.totalIndex ?? national.totalIndex, color: COLORS.red },
        { label: levelLaggard?.label ?? 'Menor nivel', stat: levelLaggard?.totalIndex ?? national.totalIndex, color: COLORS.green }
      ]
    }),
    extremesCards: [
      {
        title: 'Mayor nivel actual',
        value: levelLeader?.totalIndex.current ?? NaN,
        digits: 1,
        delta: levelLeader?.gapVsSpainIndex ?? 0,
        deltaText: levelLeader ? `${levelLeader.label}` : 'n/d',
        note: 'Territorio con el indice industrial mas alto en el ultimo corte.'
      },
      {
        title: 'Mayor frenazo anual',
        value: variationLaggard?.totalVariation.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: variationLaggard?.gapVsSpainVariation ?? 0,
        deltaText: variationLaggard ? `${variationLaggard.label}` : 'n/d',
        note: 'Territorio con la variacion anual mas debil del mapa actual.'
      },
      {
        title: 'Mayor arrastre energetico',
        value: biggestEnergyDrag?.energyGap ?? NaN,
        digits: 1,
        unit: ' pp',
        delta: biggestEnergyDrag?.energyGap ?? 0,
        deltaText: biggestEnergyDrag ? `${biggestEnergyDrag.label}` : 'n/d',
        note: 'La diferencia entre industria sin energia y energia es especialmente amplia.'
      },
      {
        title: 'Mayor avance a 15 años',
        value: strongestGain15?.delta15 ?? NaN,
        digits: 1,
        unit: ' pts',
        delta: strongestGain15?.delta15 ?? 0,
        deltaText: strongestGain15 ? `${strongestGain15.label}` : 'n/d',
        note: 'No siempre coincide con el territorio lider de hoy: mide resistencia o reconfiguracion a largo plazo.'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'indexCurrent', label: 'Indice', digits: 1 },
          { key: 'variationCurrent', label: 'Var anual', digits: 1, signed: true },
          { key: 'delta15', label: 'vs 15a', digits: 1, signed: true },
          { key: 'gapVsSpain', label: 'vs España', digits: 1, signed: true },
          { key: 'energyGap', label: 'Gap energía', digits: 1, signed: true }
        ],
        rows: [...enriched]
          .sort((left, right) => right.totalIndex.current - left.totalIndex.current)
          .map((item) => ({
            label: item.label,
            indexCurrent: item.totalIndex.current,
            variationCurrent: item.totalVariation.current,
            delta15: item.delta15,
            gapVsSpain: item.gapVsSpainIndex,
            energyGap: item.energyGap
          })),
        note: 'Rojo significa que el territorio queda por encima de la media del bloque en esa columna; verde, por debajo.'
      },
      ranking: {
        items: [...enriched]
          .sort((left, right) => right.totalIndex.current - left.totalIndex.current)
          .slice(0, 10)
          .map((item) => ({
            label: item.label,
            value: item.totalIndex.current,
            digits: 1,
            metaPrimary: `Var anual ${formatSigned(item.totalVariation.current, 1)}%`,
            metaSecondary: `vs Espana ${formatSigned(item.gapVsSpainIndex, 1)} pts`,
            metaTertiary: `5a ${Number.isFinite(item.delta5) ? formatSigned(item.delta5, 1) : 'n/d'} pts`,
            metaQuaternary: `15a ${Number.isFinite(item.delta15) ? formatSigned(item.delta15, 1) : 'n/d'} pts`
          }))
      }
    },
    axisSection: {
      ranking: {
        items: [...categoryStats]
          .sort((left, right) => right.index.current - left.index.current)
          .map((item) => ({
            label: item.label,
            value: item.index.current,
            digits: 1,
            metaPrimary: `Var anual ${formatSigned(item.variation.current, 1)}%`,
            metaSecondary: `${getComparisonStrip(item.index, 1, 'pts')}`,
            metaTertiary: `Media ${formatNumber(item.index.historical.mean, 1)}`,
            metaQuaternary: `Ultimo corte ${latestPeriod}`
          }))
      },
      cards: [
        {
          title: 'Motor nacional',
          value: categoryLeader?.variation.current ?? NaN,
          digits: 1,
          unit: '%',
          delta: categoryLeader?.variation.current ?? 0,
          deltaText: categoryLeader ? categoryLeader.label : 'n/d',
          note: 'Grupo con mejor variacion anual en el ultimo corte nacional.'
        },
        {
          title: 'Freno nacional',
          value: categoryLaggard?.variation.current ?? NaN,
          digits: 1,
          unit: '%',
          delta: categoryLaggard?.variation.current ?? 0,
          deltaText: categoryLaggard ? categoryLaggard.label : 'n/d',
          note: 'Grupo con peor variacion anual nacional en el ultimo corte.'
        },
        {
        title: 'Mayor gap energía/resto',
          value: biggestEnergyDrag?.energyGap ?? NaN,
          digits: 1,
          unit: ' pp',
          delta: biggestEnergyDrag?.energyGap ?? 0,
          deltaText: biggestEnergyDrag ? biggestEnergyDrag.label : 'n/d',
          note: 'Territorio donde la energia tira mas hacia abajo frente al total sin energia.'
        }
      ]
    },
    methodCards: [
      {
        title: 'Cobertura',
        items: [
          '19 territorios autononmicos y Espana cuando la tabla los ofrece',
          `Ultimo corte visible: ${latestPeriod}`,
          'Capas usadas: total industria, energia, total sin energia y bienes por destino economico'
        ]
      },
      {
        title: 'Patrones calculados',
        items: [
          'Comparativas del indice frente a 5, 10 y 15 anos',
          'Brecha frente a Espana y dispersion territorial del ultimo corte',
          'Gap entre energia y total sin energia como proxy de arrastre energetico'
        ]
      },
      {
        title: 'Lectura',
        items: [
          'Descriptiva y territorial, sin inferir causalidad',
          'Priorizacion de diferencias persistentes y rarezas del ultimo corte',
          'Mismo layout comun para facilitar cruces futuros con otros modulos'
        ]
      }
    ]
  };
}

function mergeHousingDatasets(priceData, salesData) {
  const salesByLabel = new Map(salesData.map((item) => [item.label, item]));

  return priceData
    .map((priceItem) => {
      const salesItem = salesByLabel.get(priceItem.label);
      if (!salesItem || !priceItem.priceIndex || !priceItem.priceAnnualVariation) {
        return null;
      }

      const price15 = getComparison(priceItem.priceIndex, 15)?.delta ?? NaN;
      const price10 = getComparison(priceItem.priceIndex, 10)?.delta ?? NaN;
      const price5 = getComparison(priceItem.priceIndex, 5)?.delta ?? NaN;
      const priceVsSalesGap = priceItem.priceAnnualVariation.current - salesItem.salesGrowth.current;
      const newVsUsedGap = priceItem.newAnnualVariation && priceItem.usedAnnualVariation
        ? priceItem.newAnnualVariation.current - priceItem.usedAnnualVariation.current
        : NaN;

      return {
        ...priceItem,
        ...salesItem,
        price15,
        price10,
        price5,
        priceVsSalesGap,
        newVsUsedGap
      };
    })
    .filter(Boolean);
}

export function buildConstructionHousingAnalysis({ profile, priceRaw, salesRaw }) {
  const priceData = parseHousingPriceDataset(priceRaw);
  const salesData = parseHousingSalesDataset(salesRaw);
  const merged = mergeHousingDatasets(priceData, salesData);
  const national = merged.find((entry) => entry.label === 'España');
  const territories = merged.filter((entry) => entry.label !== 'España');

  if (!national || territories.length < 8) {
    throw new Error('No se han encontrado suficientes series de construcción y vivienda para construir el módulo.');
  }

  const latestPeriod = `${national.priceIndex.latest.periodLabel} / ${national.salesGeneral.latest.periodLabel}`;
  const priceLeader = pickMax(territories, (item) => item.priceAnnualVariation.current);
  const priceLaggard = pickMin(territories, (item) => item.priceAnnualVariation.current);
  const volumeLeader = pickMax(territories, (item) => item.salesGrowth.current);
  const volumeLaggard = pickMin(territories, (item) => item.salesGrowth.current);
  const strongestPrice15 = pickMax(territories, (item) => item.price15);
  const newShareLeader = pickMax(territories, (item) => item.newShare.current);
  const biggestPositiveGap = pickMax(territories, (item) => item.priceVsSalesGap);
  const biggestNegativeGap = pickMin(territories, (item) => item.priceVsSalesGap);
  const priceSpread = priceLeader && priceLaggard
    ? priceLeader.priceAnnualVariation.current - priceLaggard.priceAnnualVariation.current
    : NaN;

  return {
    ...buildBaseAnalysis(profile, latestPeriod),
    readyStatus: `Lectura lista · vivienda ${latestPeriod}`,
    signalCards: [
      {
        label: 'España · índice de vivienda',
        value: national.priceIndex.current,
        digits: 1,
        delta: getComparison(national.priceIndex, 15)?.delta ?? 0,
        deltaText: getComparison(national.priceIndex, 15)
          ? `${formatSigned(getComparison(national.priceIndex, 15).delta, 1)} a 15a`
          : '15a n/d',
        note: `El IPV general nacional se mueve ${getComparisonStrip(national.priceIndex, 1, 'pts')} frente al mismo trimestre de hace 5, 10 y 15 anos.`,
        period: getHistoryWindowLabel(national.priceIndex),
        sparklineValues: national.priceIndex.sparklineValues,
        sparklineColor: COLORS.dark
      },
      {
        label: 'España · compraventas',
        value: national.salesGeneral.current,
        digits: 0,
        delta: national.salesGrowth.current,
        deltaText: `${formatSigned(national.salesGrowth.current, 1)}% anual`,
        note: `El mercado nacional mueve ${formatNumber(national.salesGeneral.current, 0)} operaciones y la vivienda nueva pesa ${formatNumber(national.newShare.current, 1)}%.`,
        period: getHistoryWindowLabel(national.salesGeneral),
        sparklineValues: national.salesGeneral.sparklineValues,
        sparklineColor: COLORS.red
      },
      {
        label: 'Mayor tension de precios',
        value: priceLeader?.priceAnnualVariation.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: priceLeader?.priceAnnualVariation.current ?? 0,
        deltaText: priceLeader ? `${priceLeader.label}` : 'n/d',
        note: priceLeader
          ? `${priceLeader.label} lidera el encarecimiento actual y suma ${Number.isFinite(priceLeader.price15) ? formatSigned(priceLeader.price15, 1) : 'n/d'} puntos frente a hace 15 anos.`
          : 'No hay territorio lider suficiente para construir la senal.',
        period: priceLeader ? getHistoryWindowLabel(priceLeader.priceIndex) : '',
        sparklineValues: priceLeader?.priceIndex.sparklineValues,
        sparklineColor: COLORS.green
      },
      {
        label: 'Mayor desacople precio-volumen',
        value: biggestPositiveGap?.priceVsSalesGap ?? NaN,
        digits: 1,
        unit: ' pp',
        delta: biggestPositiveGap?.priceVsSalesGap ?? 0,
        deltaText: biggestPositiveGap ? `${biggestPositiveGap.label}` : 'n/d',
        note: biggestPositiveGap
          ? `En ${biggestPositiveGap.label}, el crecimiento del precio supera en ${formatSigned(biggestPositiveGap.priceVsSalesGap, 1)} pp al ritmo anual de compraventas.`
          : 'No hay divergencia suficiente para construir la senal.',
        period: latestPeriod,
        sparklineValues: biggestPositiveGap?.salesGeneral.sparklineValues,
        sparklineColor: COLORS.amber
      }
    ],
    insights: [
      `${priceLeader?.label ?? 'El territorio lider'} encabeza el crecimiento interanual del precio con ${formatSigned(priceLeader?.priceAnnualVariation.current ?? NaN, 1)}%, mientras ${priceLaggard?.label ?? 'el territorio mas frio'} queda en ${formatSigned(priceLaggard?.priceAnnualVariation.current ?? NaN, 1)}%. La brecha territorial alcanza ${formatNumber(priceSpread, 1)} puntos.`,
      `${volumeLeader?.label ?? 'El mercado mas dinamico'} lidera el volumen con ${formatSigned(volumeLeader?.salesGrowth.current ?? NaN, 1)}% anual en compraventas, pero no siempre coincide con la zona donde mas suben los precios. Ese desacople es la senal clave para distinguir tension de oferta frente a simple activacion del mercado.`,
      strongestPrice15
        ? `${strongestPrice15.label} es el territorio que mas avanza frente al mismo trimestre de hace 15 anos, con ${formatSigned(strongestPrice15.price15, 1)} puntos de indice adicionales. A la vez, ${newShareLeader?.label ?? 'otro territorio'} concentra la mayor cuota de vivienda nueva sobre ventas totales con ${formatNumber(newShareLeader?.newShare.current ?? NaN, 1)}%.`
        : 'La serie disponible no permite identificar un rebote completo a 15 anos en el bloque territorial.'
    ],
    patternCards: [
      {
        title: 'Nueva sobre total · España',
        value: national.newShare.current,
        digits: 1,
        unit: '%',
        delta: getComparison(national.newShare, 15)?.delta ?? 0,
        deltaText: getComparison(national.newShare, 15)
          ? `${formatSigned(getComparison(national.newShare, 15).delta, 1)} pp a 15a`
          : '15a n/d',
        note: 'Peso de la vivienda nueva dentro de las compraventas nacionales observadas.'
      },
      {
        title: 'Mayor rebote de ventas',
        value: volumeLeader?.salesGrowth.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: volumeLeader?.salesGrowth.current ?? 0,
        deltaText: volumeLeader ? `${volumeLeader.label}` : 'n/d',
        note: 'Territorio con la mayor aceleracion anual de compraventas.'
      },
      {
        title: 'Mayor precio sin volumen',
        value: biggestPositiveGap?.priceVsSalesGap ?? NaN,
        digits: 1,
        unit: ' pp',
        delta: biggestPositiveGap?.priceVsSalesGap ?? 0,
        deltaText: biggestPositiveGap ? `${biggestPositiveGap.label}` : 'n/d',
        note: 'El precio corre mas que el numero de operaciones.'
      },
      {
        title: 'Mayor volumen sin precio',
        value: biggestNegativeGap?.priceVsSalesGap ?? NaN,
        digits: 1,
        unit: ' pp',
        delta: biggestNegativeGap?.priceVsSalesGap ?? 0,
        deltaText: biggestNegativeGap ? `${biggestNegativeGap.label}` : 'n/d',
        note: 'Las compraventas crecen mas deprisa que el precio.'
      }
    ],
    comparisonDecks: [
      buildComparisonDeck({
        eyebrow: 'España · precio',
        title: 'Indice general de vivienda',
        pill: national.priceIndex.latest.periodLabel,
        note: 'La referencia usa siempre el mismo trimestre del indice de precios de vivienda.',
        stat: national.priceIndex,
        digits: 1
      }),
      buildComparisonDeck({
        eyebrow: 'España · mercado',
        title: 'Compraventas de vivienda',
        pill: national.salesGeneral.latest.periodLabel,
        note: 'Aqui la comparacion es anual, porque la tabla oficial de compraventas utilizada para el modulo es la anual por comunidades autonomas.',
        stat: national.salesGeneral,
        digits: 0
      }),
      buildComparisonDeck({
        eyebrow: 'España · composición',
        title: 'Peso de vivienda nueva',
        pill: national.salesGeneral.latest.periodLabel,
        note: 'La cuota de vivienda nueva se calcula sobre las compraventas totales del mismo ano y el mismo territorio.',
        stat: national.newShare,
        digits: 1,
        unit: '%'
      })
    ],
    trendChart: buildLineChart({
      ariaLabel: 'Trayectoria del indice de precios de vivienda nacional y territorial',
      baseStat: national.priceIndex,
      digits: 1,
      xLabel: 'Trimestre',
      yLabel: 'Índice de precios de vivienda (puntos índice)',
      series: [
        { label: 'España', stat: national.priceIndex, color: COLORS.dark },
        { label: priceLeader?.label ?? 'Mayor tension', stat: priceLeader?.priceIndex ?? national.priceIndex, color: COLORS.red },
        { label: priceLaggard?.label ?? 'Menor tension', stat: priceLaggard?.priceIndex ?? national.priceIndex, color: COLORS.green }
      ]
    }),
    extremesCards: [
      {
        title: 'Mayor encarecimiento',
        value: priceLeader?.priceAnnualVariation.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: priceLeader?.priceAnnualVariation.current ?? 0,
        deltaText: priceLeader ? `${priceLeader.label}` : 'n/d',
        note: 'Territorio con mayor crecimiento interanual del indice general de vivienda.'
      },
      {
        title: 'Mayor pulso de ventas',
        value: volumeLeader?.salesGrowth.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: volumeLeader?.salesGrowth.current ?? 0,
        deltaText: volumeLeader ? `${volumeLeader.label}` : 'n/d',
        note: 'Territorio con mayor crecimiento anual de compraventas.'
      },
      {
        title: 'Mayor divergencia',
        value: biggestPositiveGap?.priceVsSalesGap ?? NaN,
        digits: 1,
        unit: ' pp',
        delta: biggestPositiveGap?.priceVsSalesGap ?? 0,
        deltaText: biggestPositiveGap ? `${biggestPositiveGap.label}` : 'n/d',
        note: 'El precio avanza bastante mas que el volumen de mercado.'
      },
      {
        title: 'Mayor peso de vivienda nueva',
        value: newShareLeader?.newShare.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: newShareLeader?.newShare.current ?? 0,
        deltaText: newShareLeader ? `${newShareLeader.label}` : 'n/d',
        note: 'Territorio donde la vivienda nueva representa una fraccion mayor de las ventas.'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'priceIndex', label: 'Indice', digits: 1 },
          { key: 'priceYoY', label: 'Precio', digits: 1, signed: true },
          { key: 'salesCurrent', label: 'Ventas', digits: 0 },
          { key: 'salesYoY', label: 'Ventas %', digits: 1, signed: true },
          { key: 'newShare', label: 'Nueva %', digits: 1 }
        ],
        rows: [...territories]
          .sort((left, right) => right.priceIndex.current - left.priceIndex.current)
          .map((item) => ({
            label: item.label,
            priceIndex: item.priceIndex.current,
            priceYoY: item.priceAnnualVariation.current,
            salesCurrent: item.salesGeneral.current,
            salesYoY: item.salesGrowth.current,
            newShare: item.newShare.current
          })),
        note: 'Rojo significa que el territorio queda por encima de la media del bloque en esa columna; verde, por debajo.'
      },
      ranking: {
        items: [...territories]
          .sort((left, right) => right.priceIndex.current - left.priceIndex.current)
          .slice(0, 10)
          .map((item) => ({
            label: item.label,
            value: item.priceIndex.current,
            digits: 1,
            metaPrimary: `Precio ${formatSigned(item.priceAnnualVariation.current, 1)}%`,
            metaSecondary: `Ventas ${formatSigned(item.salesGrowth.current, 1)}%`,
            metaTertiary: `Nueva ${formatNumber(item.newShare.current, 1)}%`,
            metaQuaternary: `15a ${Number.isFinite(item.price15) ? formatSigned(item.price15, 1) : 'n/d'} pts`
          }))
      }
    },
    axisSection: {
      ranking: {
        items: [...territories]
          .sort((left, right) => right.newShare.current - left.newShare.current)
          .slice(0, 10)
          .map((item) => ({
            label: item.label,
            value: item.newShare.current,
            digits: 1,
            unit: '%',
            metaPrimary: `Ventas ${formatNumber(item.salesGeneral.current, 0)}`,
            metaSecondary: `Precio ${formatSigned(item.priceAnnualVariation.current, 1)}%`,
            metaTertiary: `Nueva-usada ${Number.isFinite(item.newVsUsedGap) ? formatSigned(item.newVsUsedGap, 1) : 'n/d'} pp`,
            metaQuaternary: `Gap precio-volumen ${formatSigned(item.priceVsSalesGap, 1)} pp`
          }))
      },
      cards: [
        {
          title: 'Mas peso de vivienda nueva',
          value: newShareLeader?.newShare.current ?? NaN,
          digits: 1,
          unit: '%',
          delta: newShareLeader?.newShare.current ?? 0,
          deltaText: newShareLeader ? `${newShareLeader.label}` : 'n/d',
          note: 'Territorio donde la oferta nueva tiene mas protagonismo en las ventas.'
        },
        {
          title: 'Precio muy por delante',
          value: biggestPositiveGap?.priceVsSalesGap ?? NaN,
          digits: 1,
          unit: ' pp',
          delta: biggestPositiveGap?.priceVsSalesGap ?? 0,
          deltaText: biggestPositiveGap ? `${biggestPositiveGap.label}` : 'n/d',
          note: 'Sube el precio mucho mas deprisa de lo que crece el numero de operaciones.'
        },
        {
          title: 'Volumen muy por delante',
          value: biggestNegativeGap?.priceVsSalesGap ?? NaN,
          digits: 1,
          unit: ' pp',
          delta: biggestNegativeGap?.priceVsSalesGap ?? 0,
          deltaText: biggestNegativeGap ? `${biggestNegativeGap.label}` : 'n/d',
          note: 'El mercado se activa en volumen mas rapido de lo que se recalienta el precio.'
        }
      ]
    },
    methodCards: [
      {
        title: 'Cobertura',
        items: [
          '19 territorios autononmicos y Espana cuando las tablas los ofrecen',
          `Ultimo corte de precios: ${national.priceIndex.latest.periodLabel}`,
          `Ultimo corte de compraventas: ${national.salesGeneral.latest.periodLabel}`
        ]
      },
      {
        title: 'Patrones calculados',
        items: [
          'Precio actual frente a 5, 10 y 15 anos usando el mismo trimestre',
          'Crecimiento anual de compraventas y cuota de vivienda nueva',
          'Gap entre crecimiento de precios y crecimiento del volumen de mercado'
        ]
      },
      {
        title: 'Lectura',
        items: [
          'Descriptiva y territorial, sin inferir causalidad',
          'Se combinan ritmos trimestrales de precio con ritmos anuales de ventas',
          'La divergencia sirve como senal exploratoria para modulos padre transversales'
        ]
      }
    ]
  };
}
