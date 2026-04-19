import { deltaArrow, formatNumber, formatPeriod, formatSigned, normalizeText, parsePoint } from '../../utils/format.js';

const COMPARISON_YEARS = [5, 10, 15];
const NATIONAL_LABEL = 'Total Nacional';
const COMMERCE_ACTIVITY = 'comercio al por menor, excepto de vehiculos de motor y motocicletas';
const COLORS = {
  turnover: '#c43b2b',
  employment: '#1c6a42'
};
const TOURISM_COLORS = {
  travelers: '#c43b2b',
  overnights: '#1c6a42',
  adr: '#0d63a5',
  revpar: '#b0721d'
};
const TRANSPORT_COLORS = {
  total: '#c43b2b',
  bus: '#1c6a42',
  metro: '#0d63a5',
  air: '#b0721d'
};
const TRANSPORT_NATIONAL_CATEGORIES = {
  total: 'Total de viajeros',
  urban: 'Transporte urbano',
  bus: 'Transporte urbano regular por autobús',
  metro: 'Urbano por metro',
  air: 'Interurbano Aéreo (interior)'
};

const ANALYSIS_PROFILES = {
  'services-global-dashboard': {
    turnoverAnnualLabel: 'Negocio anual',
    employmentAnnualLabel: 'Empleo anual',
    turnoverIndexLabel: 'Índice de negocio',
    employmentIndexLabel: 'Índice de empleo',
    turnoverAnnualNote: (latestPeriod) => `Variación anual de la cifra de negocio de España en ${latestPeriod}.`,
    employmentAnnualNote: (latestPeriod) => `Variación anual del personal ocupado en servicios en ${latestPeriod}.`,
    turnoverIndexNote: 'Nivel actual del índice general de cifra de negocio a precios corrientes.',
    employmentIndexNote: 'Nivel actual del índice general de personal ocupado en servicios.',
    strongestTurnoverTitle: 'Mayor crecimiento de negocio',
    weakestTurnoverTitle: 'Mayor enfriamiento de negocio',
    strongestEmploymentTitle: 'Mayor crecimiento de empleo',
    positiveGapTitle: 'Mayor desacople positivo',
    strongestTurnoverNote: (row) => `${row?.label ?? 'n/d'} lidera hoy la variación anual de la cifra de negocio.`,
    weakestTurnoverNote: (row) => `${row?.label ?? 'n/d'} muestra el pulso más débil del negocio en el último dato.`,
    strongestEmploymentNote: (row) => `${row?.label ?? 'n/d'} lidera la variación anual del empleo en servicios.`,
    positiveGapNote: (row) => `${row?.label ?? 'n/d'} combina ventas creciendo más rápido que el empleo.`,
    comparisonTurnoverTitle: 'Variación anual de la cifra de negocio',
    comparisonEmploymentTitle: 'Variación anual del personal ocupado',
    comparisonTurnoverIndexTitle: 'Índice general de cifra de negocio',
    trendAriaLabel: 'Evolución mensual de la variación anual del negocio y del empleo en el sector servicios',
    turnoverSeriesLabel: 'Negocio',
    employmentSeriesLabel: 'Empleo',
    strongestTurnoverCurrentTitle: 'Mayor negocio actual',
    weakestTurnoverCurrentTitle: 'Menor negocio actual',
    strongestEmploymentCurrentTitle: 'Mayor empleo actual',
    weakestEmploymentCurrentTitle: 'Menor empleo actual',
    strongestTurnoverCurrentNote: (row) => `${row?.label ?? 'n/d'} lidera el crecimiento anual de la facturación.`,
    weakestTurnoverCurrentNote: (row) => `${row?.label ?? 'n/d'} es el territorio con menor variación anual de negocio.`,
    strongestEmploymentCurrentNote: (row) => `${row?.label ?? 'n/d'} lidera el crecimiento anual del empleo.`,
    weakestEmploymentCurrentNote: (row) => `${row?.label ?? 'n/d'} muestra la señal de empleo más débil en el último corte.`,
    detailTurnoverAnnualLabel: 'Negocio anual',
    detailEmploymentAnnualLabel: 'Empleo anual',
    detailTurnoverYtdLabel: 'Negocio YTD',
    detailEmploymentYtdLabel: 'Empleo YTD',
    detailMatrixNote: 'La matriz compara el último corte oficial del INE entre negocio, empleo, variación acumulada y desacople actual del sector servicios.',
    detailEmploymentPrefix: 'Empleo',
    detailTurnoverYtdPrefix: 'Negocio YTD',
    detailEmploymentYtdPrefix: 'Empleo YTD',
    axisTurnoverPrefix: 'Negocio',
    axisTurnoverIndexPrefix: 'Índice negocio',
    axisEmploymentIndexPrefix: 'Índice empleo',
    axisPositiveGapNote: (row) => `${row?.label ?? 'n/d'} crece más en ventas que en empleo en el último corte.`,
    axisNegativeGapNote: (row) => `${row?.label ?? 'n/d'} muestra empleo relativamente más resistente que la facturación.`,
    axisTurnoverIndexTitle: 'Mayor índice de negocio',
    axisTurnoverIndexNote: (row) => `${row?.label ?? 'n/d'} presenta hoy el nivel más alto del índice de negocio.`,
    axisEmploymentIndexTitle: 'Mayor índice de empleo',
    axisEmploymentIndexNote: (row) => `${row?.label ?? 'n/d'} registra el nivel más alto del índice de ocupación.`,
    methodCoverageItem: 'Cifra de negocio a precios corrientes y personal ocupado en total servicios',
    methodTerritorialLimit: 'La lectura territorial se limita al total servicios disponible por CCAA en la API',
    coverageCopy: (territories, firstPoint, latestPoint) => `${territories.length} territorios autonómicos y serie mensual ${firstPoint.year}-${latestPoint.year} de negocio y empleo en total servicios.`,
    resolutionCopy: 'La página compara el mismo mes frente a 5, 10 y 15 años y cruza facturación con ocupación para medir si el pulso de servicios se reparte de forma equilibrada o se desacopla territorialmente.',
    insights: ({ latestPoint, spain, strongestTurnover, weakestTurnover, strongestEmployment, widestGap }) => [
      `España llega a ${formatPeriod(latestPoint)} con ${formatNumber(spain.turnoverAnnualCurrent, 1)}% de variación anual en cifra de negocio y ${formatNumber(spain.employmentAnnualCurrent, 1)}% en personal ocupado. Frente al mismo mes de hace 10 años, el índice general del negocio cambia ${formatSigned(spain.turnoverIndexDelta10, 1)} puntos y el del empleo ${formatSigned(spain.employmentIndexDelta10, 1)}.`,
      `${strongestTurnover?.label ?? 'n/d'} lidera el crecimiento anual de la facturación con ${formatNumber(strongestTurnover?.turnoverAnnualCurrent ?? NaN, 1)}%, mientras ${weakestTurnover?.label ?? 'n/d'} muestra la señal más fría con ${formatNumber(weakestTurnover?.turnoverAnnualCurrent ?? NaN, 1)}%. En empleo destaca ${strongestEmployment?.label ?? 'n/d'} con ${formatNumber(strongestEmployment?.employmentAnnualCurrent ?? NaN, 1)}%.`,
      `${widestGap?.label ?? 'n/d'} es hoy el caso más desacoplado porque la distancia entre ventas y empleo alcanza ${formatSigned(widestGap?.gapAnnual ?? NaN, 1)} puntos. Eso ayuda a separar rebotes apoyados en demanda de aquellos en los que el empleo acompaña de forma más proporcional.`
    ]
  },
  'services-commerce-dashboard': {
    turnoverAnnualLabel: 'Ventas anuales',
    employmentAnnualLabel: 'Empleo anual',
    turnoverIndexLabel: 'Índice de ventas',
    employmentIndexLabel: 'Índice de empleo',
    turnoverAnnualNote: (latestPeriod) => `Variación anual de las ventas minoristas de España en ${latestPeriod}.`,
    employmentAnnualNote: (latestPeriod) => `Variación anual del empleo comercial en ${latestPeriod}.`,
    turnoverIndexNote: 'Nivel actual del índice general de ventas minoristas a precios corrientes.',
    employmentIndexNote: 'Nivel actual del índice general de empleo en el comercio minorista.',
    strongestTurnoverTitle: 'Mayor crecimiento de ventas',
    weakestTurnoverTitle: 'Mayor enfriamiento de ventas',
    strongestEmploymentTitle: 'Mayor crecimiento de empleo',
    positiveGapTitle: 'Mayor desacople positivo',
    strongestTurnoverNote: (row) => `${row?.label ?? 'n/d'} lidera hoy la variación anual de las ventas minoristas.`,
    weakestTurnoverNote: (row) => `${row?.label ?? 'n/d'} muestra el pulso más débil de ventas en el último dato.`,
    strongestEmploymentNote: (row) => `${row?.label ?? 'n/d'} lidera la variación anual del empleo comercial.`,
    positiveGapNote: (row) => `${row?.label ?? 'n/d'} combina ventas creciendo más rápido que el empleo comercial.`,
    comparisonTurnoverTitle: 'Variación anual de las ventas minoristas',
    comparisonEmploymentTitle: 'Variación anual del empleo comercial',
    comparisonTurnoverIndexTitle: 'Índice general de ventas minoristas',
    trendAriaLabel: 'Evolución mensual de la variación anual de ventas y empleo en el comercio minorista',
    turnoverSeriesLabel: 'Ventas',
    employmentSeriesLabel: 'Empleo',
    strongestTurnoverCurrentTitle: 'Mayor pulso de ventas',
    weakestTurnoverCurrentTitle: 'Menor pulso de ventas',
    strongestEmploymentCurrentTitle: 'Mayor pulso de empleo',
    weakestEmploymentCurrentTitle: 'Menor pulso de empleo',
    strongestTurnoverCurrentNote: (row) => `${row?.label ?? 'n/d'} lidera el crecimiento anual de las ventas minoristas.`,
    weakestTurnoverCurrentNote: (row) => `${row?.label ?? 'n/d'} es el territorio con menor variación anual de ventas.`,
    strongestEmploymentCurrentNote: (row) => `${row?.label ?? 'n/d'} lidera el crecimiento anual del empleo comercial.`,
    weakestEmploymentCurrentNote: (row) => `${row?.label ?? 'n/d'} muestra la señal de empleo más débil en el último corte.`,
    detailTurnoverAnnualLabel: 'Ventas anuales',
    detailEmploymentAnnualLabel: 'Empleo anual',
    detailTurnoverYtdLabel: 'Ventas YTD',
    detailEmploymentYtdLabel: 'Empleo YTD',
    detailMatrixNote: 'La matriz compara el último corte oficial del INE entre ventas, empleo, variación acumulada y desacople actual del comercio minorista.',
    detailEmploymentPrefix: 'Empleo',
    detailTurnoverYtdPrefix: 'Ventas YTD',
    detailEmploymentYtdPrefix: 'Empleo YTD',
    axisTurnoverPrefix: 'Ventas',
    axisTurnoverIndexPrefix: 'Índice ventas',
    axisEmploymentIndexPrefix: 'Índice empleo',
    axisPositiveGapNote: (row) => `${row?.label ?? 'n/d'} crece más en ventas que en empleo comercial en el último corte.`,
    axisNegativeGapNote: (row) => `${row?.label ?? 'n/d'} muestra empleo relativamente más resistente que las ventas.`,
    axisTurnoverIndexTitle: 'Mayor índice de ventas',
    axisTurnoverIndexNote: (row) => `${row?.label ?? 'n/d'} presenta hoy el nivel más alto del índice de ventas minoristas.`,
    axisEmploymentIndexTitle: 'Mayor índice de empleo',
    axisEmploymentIndexNote: (row) => `${row?.label ?? 'n/d'} registra el nivel más alto del índice de ocupación comercial.`,
    methodCoverageItem: 'Cifra de negocio a precios corrientes y personal ocupado en comercio al por menor',
    methodTerritorialLimit: 'La lectura territorial se limita al índice general del comercio minorista disponible por CCAA en la API',
    coverageCopy: (territories, firstPoint, latestPoint) => `${territories.length} territorios entre comunidades y ciudades autónomas y serie mensual ${firstPoint.year}-${latestPoint.year} de ventas y empleo en comercio minorista.`,
    resolutionCopy: 'La página compara el mismo mes frente a 5, 10 y 15 años y cruza ventas minoristas con empleo comercial para medir si el consumo se extiende de forma equilibrada o si la ocupación reacciona con retraso.',
    insights: ({ latestPoint, spain, strongestTurnover, weakestTurnover, strongestEmployment, widestGap }) => [
      `España llega a ${formatPeriod(latestPoint)} con ${formatNumber(spain.turnoverAnnualCurrent, 1)}% de variación anual en ventas minoristas y ${formatNumber(spain.employmentAnnualCurrent, 1)}% en empleo comercial. Frente al mismo mes de hace 10 años, el índice general de ventas cambia ${formatSigned(spain.turnoverIndexDelta10, 1)} puntos y el del empleo ${formatSigned(spain.employmentIndexDelta10, 1)}.`,
      `${strongestTurnover?.label ?? 'n/d'} lidera el crecimiento anual de las ventas con ${formatNumber(strongestTurnover?.turnoverAnnualCurrent ?? NaN, 1)}%, mientras ${weakestTurnover?.label ?? 'n/d'} muestra el pulso más frío con ${formatNumber(weakestTurnover?.turnoverAnnualCurrent ?? NaN, 1)}%. En empleo destaca ${strongestEmployment?.label ?? 'n/d'} con ${formatNumber(strongestEmployment?.employmentAnnualCurrent ?? NaN, 1)}%.`,
      `${widestGap?.label ?? 'n/d'} es hoy el caso más desacoplado porque la distancia entre ventas y empleo alcanza ${formatSigned(widestGap?.gapAnnual ?? NaN, 1)} puntos. Eso ayuda a separar territorios donde el consumo acelera sin que la ocupación acompañe al mismo ritmo.`
    ]
  }
};

const TOURISM_ANALYSIS_COPY = {
  travelersSignalNote: (latestPeriod, latestYoY) => `Viajeros alojados en establecimientos hoteleros de España en ${latestPeriod}. Variación interanual: ${Number.isFinite(latestYoY) ? `${formatSigned(latestYoY, 1)}%` : 'n/d'}.`,
  overnightsSignalNote: (latestPeriod, latestYoY) => `Pernoctaciones hoteleras de España en ${latestPeriod}. Variación interanual: ${Number.isFinite(latestYoY) ? `${formatSigned(latestYoY, 1)}%` : 'n/d'}.`,
  adrSignalNote: (latestPeriod, latestYoY) => `Tarifa media diaria hotelera (ADR) nacional en ${latestPeriod}. Variación interanual: ${Number.isFinite(latestYoY) ? `${formatSigned(latestYoY, 1)}%` : 'n/d'}.`,
  revparSignalNote: (latestPeriod, latestYoY) => `Ingreso por habitación disponible (RevPAR) nacional en ${latestPeriod}. Variación interanual: ${Number.isFinite(latestYoY) ? `${formatSigned(latestYoY, 1)}%` : 'n/d'}.`,
  travelersGrowthNote: (row) => `${row?.label ?? 'n/d'} lidera la variación anual de viajeros hoteleros.`,
  overnightsGrowthNote: (row) => `${row?.label ?? 'n/d'} lidera hoy la variación anual de pernoctaciones.`,
  foreignShareNote: (row) => `${row?.label ?? 'n/d'} concentra hoy el mayor peso relativo de pernoctación extranjera.`,
  avgStayNote: (row) => `${row?.label ?? 'n/d'} registra la estancia media más larga del último corte.`,
  highestAdrNote: (row) => `${row?.label ?? 'n/d'} presenta hoy el ADR más alto entre los territorios comparables.`,
  highestRevparNote: (row) => `${row?.label ?? 'n/d'} presenta hoy el RevPAR más alto del panel territorial.`,
  weakestAdrYoYNote: (row) => `${row?.label ?? 'n/d'} muestra la señal más débil de ADR en tasa interanual.`,
  weakestRevparYoYNote: (row) => `${row?.label ?? 'n/d'} muestra la señal más débil de RevPAR en tasa interanual.`,
  occupancyProxyNote: (row) => `${row?.label ?? 'n/d'} convierte una mayor parte del ADR en RevPAR, una proxy útil de ocupación relativa.`,
  comparisonNote: (points, label) => {
    const latest = getLatest(points);
    const delta10 = getSeriesRelativeChange(points, 10);
    if (!latest) {
      return `No hay histórico suficiente para comparar ${label}.`;
    }

    if (!Number.isFinite(delta10)) {
      return `La comparación homogénea a 10 años no está disponible; se muestra solo el tramo oficial comparable hasta ${formatPeriod(latest)}.`;
    }

    return `${label} ${delta10 >= 0 ? 'sube' : 'baja'} ${formatSigned(delta10, 1)}% frente al mismo mes de ${latest.year - 10}.`;
  }
};

function getAnalysisProfile(profileId) {
  return ANALYSIS_PROFILES[profileId] ?? ANALYSIS_PROFILES['services-global-dashboard'];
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

function buildServicesSeriesMap(raw, metricPattern, typePattern) {
  const map = new Map();

  (raw ?? []).forEach((item) => {
    const [metric, second, third, type] = splitLabel(item.Nombre);
    const secondNormalized = normalizeText(second);
    const scope = secondNormalized === 'total servicios' ? second : third;
    const territory = secondNormalized === 'total servicios' ? third : second;

    if (!territory || !scope || !type) return;
    if (!normalizeText(metric).includes(metricPattern)) return;
    if (normalizeText(scope) !== 'total servicios') return;
    if (normalizeText(type) !== typePattern) return;

    const points = sortPoints(item.Data);
    if (points.length) {
      map.set(territory, points);
    }
  });

  return map;
}

function buildCommerceSeriesMap(raw, metricPattern, typePattern) {
  const map = new Map();

  (raw ?? []).forEach((item) => {
    const [territory, metric, third, fourth, type] = splitLabel(item.Nombre);
    const thirdNormalized = normalizeText(third);
    const scope = thirdNormalized === 'general' ? third : fourth;
    const activity = thirdNormalized === 'general' ? fourth : third;

    if (!territory || !metric || !activity || !scope || !type) return;
    if (!normalizeText(metric).includes(metricPattern)) return;
    if (normalizeText(activity) !== COMMERCE_ACTIVITY) return;
    if (normalizeText(scope) !== 'general') return;
    if (normalizeText(type) !== typePattern) return;

    const points = sortPoints(item.Data);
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
  return (points ?? []).find((point) => (
    point.year === latest.year - yearsBack && point.month === latest.month
  )) ?? null;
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

function getTerritoryKey(label) {
  const raw = normalizeText(label)
    .replace(/,/g, ' ')
    .replace(/[()]/g, ' ')
    .replace(/\s+-\s+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!raw || raw === 'total nacional' || raw === 'nacional') return 'nacional';
  if (raw === 'balears illes' || raw === 'baleares illes') return 'baleares';
  if (raw === 'asturias principado de') return 'asturias';
  if (raw === 'madrid comunidad de') return 'madrid';
  if (raw === 'murcia region de') return 'murcia';
  if (raw === 'navarra comunidad foral de') return 'navarra';
  if (raw === 'rioja la') return 'la rioja';
  return raw;
}

function storeSeries(map, label, points) {
  const key = getTerritoryKey(label);
  if (!key || !points.length || map.has(key)) return;
  map.set(key, { key, label, points });
}

function buildHotelVolumeMaps(raw) {
  const totalTravelers = new Map();
  const totalOvernights = new Map();
  const foreignOvernights = new Map();

  (raw ?? []).forEach((item) => {
    const parts = splitLabel(item.Nombre);
    if (parts.length < 3) return;

    const territory = parts[0];
    const metric = normalizeText(parts[1]);
    const residence = normalizeText(parts[parts.length - 1]);
    const points = sortPoints(item.Data);
    if (!points.length) return;

    if (metric === 'viajeros' && residence === 'total') {
      storeSeries(totalTravelers, territory, points);
      return;
    }

    if (metric === 'pernoctaciones' && residence === 'total') {
      storeSeries(totalOvernights, territory, points);
      return;
    }

    if (metric === 'pernoctaciones' && residence === 'residentes en el extranjero') {
      storeSeries(foreignOvernights, territory, points);
    }
  });

  return {
    totalTravelers,
    totalOvernights,
    foreignOvernights
  };
}

function buildHotelRateMaps(raw, metricKey) {
  const current = new Map();
  const annual = new Map();

  (raw ?? []).forEach((item) => {
    const parts = splitLabel(item.Nombre);
    if (parts.length !== 3) return;

    const [metric, territory, type] = parts;
    const normalizedMetric = normalizeText(metric);
    const normalizedType = normalizeText(type);
    const points = sortPoints(item.Data);

    if (!points.length || normalizedMetric !== metricKey) return;

    if (normalizedType === 'dato') {
      storeSeries(current, territory, points);
      return;
    }

    if (normalizedType === 'tasa de variacion interanual') {
      storeSeries(annual, territory, points);
    }
  });

  return { current, annual };
}

function buildPointLookup(points) {
  return new Map((points ?? []).map((point) => [point.key, point.value]));
}

function buildAnnualChangeSeries(points) {
  const lookup = buildPointLookup(points);

  return (points ?? []).map((point) => {
    const previous = lookup.get(`${point.year - 1}-${String(point.month).padStart(2, '0')}`);
    if (!Number.isFinite(previous) || previous === 0) {
      return null;
    }

    return {
      ...point,
      value: ((point.value - previous) / previous) * 100
    };
  }).filter(Boolean);
}

function buildRatioSeries(numeratorPoints, denominatorPoints, multiplier = 1) {
  const denominatorLookup = buildPointLookup(denominatorPoints);

  return (numeratorPoints ?? []).map((point) => {
    const denominator = denominatorLookup.get(point.key);
    if (!Number.isFinite(denominator) || denominator === 0) {
      return null;
    }

    return {
      ...point,
      value: (point.value / denominator) * multiplier
    };
  }).filter(Boolean);
}

function getSeriesRelativeChange(points, yearsBack) {
  const latest = getLatest(points);
  if (!latest) return NaN;

  const reference = getComparisonPoint(points, latest, yearsBack);
  if (!reference || reference.value === 0) return NaN;

  return ((latest.value - reference.value) / reference.value) * 100;
}

function formatCompactValue(value, digits = 1) {
  if (!Number.isFinite(value)) return 'n/d';

  const absolute = Math.abs(value);
  if (absolute >= 1_000_000) {
    return `${formatNumber(value / 1_000_000, digits)} M`;
  }

  if (absolute >= 1_000) {
    return `${formatNumber(value / 1_000, digits)} mil`;
  }

  return formatNumber(value, digits);
}

function formatNumberOrNd(value, digits = 1, suffix = '') {
  if (!Number.isFinite(value)) return 'n/d';
  return `${formatNumber(value, digits)}${suffix}`;
}

function buildTourismComparisonSteps(points, formatter, unit = '') {
  const latest = getLatest(points);
  if (!latest) return [];

  return [
    {
      label: 'Actual',
      value: latest.value,
      valueDisplay: formatter(latest.value),
      unit,
      period: formatPeriod(latest),
      current: true
    },
    ...COMPARISON_YEARS.map((yearsBack) => {
      const point = getComparisonPoint(points, latest, yearsBack);
      if (!point) {
        return {
          label: `Hace ${yearsBack} años`,
          valueDisplay: 'n/d',
          period: `${latest.year - yearsBack}`,
          unavailable: true
        };
      }

      return {
        label: `Hace ${yearsBack} años`,
        value: point.value,
        valueDisplay: formatter(point.value),
        unit,
        period: formatPeriod(point)
      };
    })
  ];
}

function buildTourismRow(key, maps) {
  const travelersSeries = maps.volumes.totalTravelers.get(key)?.points ?? [];
  const overnightsSeries = maps.volumes.totalOvernights.get(key)?.points ?? [];
  const foreignOvernightsSeries = maps.volumes.foreignOvernights.get(key)?.points ?? [];
  const adrSeries = maps.adr.current.get(key)?.points ?? [];
  const adrAnnualSeries = maps.adr.annual.get(key)?.points ?? [];
  const revparSeries = maps.revpar.current.get(key)?.points ?? [];
  const revparAnnualSeries = maps.revpar.annual.get(key)?.points ?? [];

  const avgStaySeries = buildRatioSeries(overnightsSeries, travelersSeries);
  const foreignOvernightsShareSeries = buildRatioSeries(foreignOvernightsSeries, overnightsSeries, 100);
  const occupancyProxySeries = buildRatioSeries(revparSeries, adrSeries, 100);
  const travelersAnnualSeries = buildAnnualChangeSeries(travelersSeries);
  const overnightsAnnualSeries = buildAnnualChangeSeries(overnightsSeries);

  return {
    key,
    label: maps.adr.current.get(key)?.label
      ?? maps.revpar.current.get(key)?.label
      ?? maps.volumes.totalOvernights.get(key)?.label
      ?? maps.volumes.totalTravelers.get(key)?.label
      ?? key,
    travelersSeries,
    overnightsSeries,
    foreignOvernightsSeries,
    adrSeries,
    adrAnnualSeries,
    revparSeries,
    revparAnnualSeries,
    avgStaySeries,
    foreignOvernightsShareSeries,
    occupancyProxySeries,
    travelersAnnualSeries,
    overnightsAnnualSeries,
    travelersCurrent: getLatest(travelersSeries)?.value ?? NaN,
    overnightsCurrent: getLatest(overnightsSeries)?.value ?? NaN,
    adrCurrent: getLatest(adrSeries)?.value ?? NaN,
    revparCurrent: getLatest(revparSeries)?.value ?? NaN,
    travelersYoYCurrent: getLatest(travelersAnnualSeries)?.value ?? NaN,
    overnightsYoYCurrent: getLatest(overnightsAnnualSeries)?.value ?? NaN,
    adrYoYCurrent: getLatest(adrAnnualSeries)?.value ?? NaN,
    revparYoYCurrent: getLatest(revparAnnualSeries)?.value ?? NaN,
    avgStayCurrent: getLatest(avgStaySeries)?.value ?? NaN,
    foreignOvernightsShareCurrent: getLatest(foreignOvernightsShareSeries)?.value ?? NaN,
    occupancyProxyCurrent: getLatest(occupancyProxySeries)?.value ?? NaN,
    travelersDelta5: getSeriesRelativeChange(travelersSeries, 5),
    travelersDelta10: getSeriesRelativeChange(travelersSeries, 10),
    overnightsDelta5: getSeriesRelativeChange(overnightsSeries, 5),
    overnightsDelta10: getSeriesRelativeChange(overnightsSeries, 10),
    adrDelta5: getSeriesRelativeChange(adrSeries, 5),
    adrDelta10: getSeriesRelativeChange(adrSeries, 10),
    revparDelta5: getSeriesRelativeChange(revparSeries, 5),
    revparDelta10: getSeriesRelativeChange(revparSeries, 10)
  };
}

function buildTourismSignalCards(spain) {
  const latestPeriod = formatPeriod(getLatest(spain.travelersSeries));

  return [
    {
      label: 'Viajeros hoteleros',
      value: spain.travelersCurrent,
      valueDisplay: formatCompactValue(spain.travelersCurrent, 1),
      delta: spain.travelersDelta5,
      deltaText: `${getDeltaText(spain.travelersDelta5, 1, '%')} a 5 años`,
      note: TOURISM_ANALYSIS_COPY.travelersSignalNote(latestPeriod, spain.travelersYoYCurrent),
      period: getHistoryLabel(spain.travelersSeries),
      sparklineValues: spain.travelersSeries.slice(-24).map((point) => point.value),
      sparklineColor: TOURISM_COLORS.travelers
    },
    {
      label: 'Pernoctaciones',
      value: spain.overnightsCurrent,
      valueDisplay: formatCompactValue(spain.overnightsCurrent, 1),
      delta: spain.overnightsDelta5,
      deltaText: `${getDeltaText(spain.overnightsDelta5, 1, '%')} a 5 años`,
      note: TOURISM_ANALYSIS_COPY.overnightsSignalNote(latestPeriod, spain.overnightsYoYCurrent),
      period: getHistoryLabel(spain.overnightsSeries),
      sparklineValues: spain.overnightsSeries.slice(-24).map((point) => point.value),
      sparklineColor: TOURISM_COLORS.overnights
    },
    {
      label: 'ADR',
      value: spain.adrCurrent,
      unit: ' €',
      digits: 1,
      delta: spain.adrDelta5,
      deltaText: `${getDeltaText(spain.adrDelta5, 1, '%')} a 5 años`,
      note: TOURISM_ANALYSIS_COPY.adrSignalNote(latestPeriod, spain.adrYoYCurrent),
      period: getHistoryLabel(spain.adrSeries),
      sparklineValues: spain.adrSeries.slice(-24).map((point) => point.value),
      sparklineColor: TOURISM_COLORS.adr
    },
    {
      label: 'RevPAR',
      value: spain.revparCurrent,
      unit: ' €',
      digits: 1,
      delta: spain.revparDelta5,
      deltaText: `${getDeltaText(spain.revparDelta5, 1, '%')} a 5 años`,
      note: TOURISM_ANALYSIS_COPY.revparSignalNote(latestPeriod, spain.revparYoYCurrent),
      period: getHistoryLabel(spain.revparSeries),
      sparklineValues: spain.revparSeries.slice(-24).map((point) => point.value),
      sparklineColor: TOURISM_COLORS.revpar
    }
  ];
}

function buildTourismPatternCards(territories) {
  const strongestTravelers = pickExtreme(territories, 'travelersYoYCurrent');
  const strongestOvernights = pickExtreme(territories, 'overnightsYoYCurrent');
  const strongestForeignShare = pickExtreme(territories, 'foreignOvernightsShareCurrent');
  const longestStay = pickExtreme(territories, 'avgStayCurrent');

  return [
    {
      title: 'Mayor crecimiento de viajeros',
      value: strongestTravelers?.travelersYoYCurrent,
      unit: '%',
      digits: 1,
      delta: strongestTravelers?.travelersDelta10,
      deltaText: `${getDeltaText(strongestTravelers?.travelersDelta10, 1, '%')} a 10 años`,
      note: TOURISM_ANALYSIS_COPY.travelersGrowthNote(strongestTravelers)
    },
    {
      title: 'Mayor crecimiento de pernoctaciones',
      value: strongestOvernights?.overnightsYoYCurrent,
      unit: '%',
      digits: 1,
      delta: strongestOvernights?.overnightsDelta10,
      deltaText: `${getDeltaText(strongestOvernights?.overnightsDelta10, 1, '%')} a 10 años`,
      note: TOURISM_ANALYSIS_COPY.overnightsGrowthNote(strongestOvernights)
    },
    {
      title: 'Mayor peso exterior',
      value: strongestForeignShare?.foreignOvernightsShareCurrent,
      unit: '%',
      digits: 1,
      delta: strongestForeignShare?.foreignOvernightsShareCurrent,
      deltaText: `${getDeltaText(strongestForeignShare?.foreignOvernightsShareCurrent, 1, '%')} actual`,
      note: TOURISM_ANALYSIS_COPY.foreignShareNote(strongestForeignShare)
    },
    {
      title: 'Estancia media más larga',
      value: longestStay?.avgStayCurrent,
      unit: ' noches',
      digits: 1,
      delta: longestStay?.avgStayCurrent,
      deltaText: `${getDeltaText(longestStay?.avgStayCurrent, 1, 'noches')} actual`,
      note: TOURISM_ANALYSIS_COPY.avgStayNote(longestStay)
    }
  ];
}

function buildTourismComparisonDecks(spain) {
  return [
    {
      eyebrow: 'España',
      title: 'Viajeros hoteleros',
      pill: getHistoryLabel(spain.travelersSeries),
      steps: buildTourismComparisonSteps(spain.travelersSeries, (value) => formatCompactValue(value, 1)),
      note: TOURISM_ANALYSIS_COPY.comparisonNote(spain.travelersSeries, 'La serie de viajeros')
    },
    {
      eyebrow: 'España',
      title: 'Pernoctaciones hoteleras',
      pill: getHistoryLabel(spain.overnightsSeries),
      steps: buildTourismComparisonSteps(spain.overnightsSeries, (value) => formatCompactValue(value, 1)),
      note: TOURISM_ANALYSIS_COPY.comparisonNote(spain.overnightsSeries, 'La serie de pernoctaciones')
    },
    {
      eyebrow: 'España',
      title: 'ADR nacional',
      pill: getHistoryLabel(spain.adrSeries),
      steps: buildTourismComparisonSteps(spain.adrSeries, (value) => formatNumber(value, 1), '€'),
      note: TOURISM_ANALYSIS_COPY.comparisonNote(spain.adrSeries, 'El ADR')
    },
    {
      eyebrow: 'España',
      title: 'RevPAR nacional',
      pill: getHistoryLabel(spain.revparSeries),
      steps: buildTourismComparisonSteps(spain.revparSeries, (value) => formatNumber(value, 1), '€'),
      note: TOURISM_ANALYSIS_COPY.comparisonNote(spain.revparSeries, 'El RevPAR')
    }
  ];
}

function buildTourismTrendChart(spain) {
  const travelers = spain.travelersAnnualSeries.slice(-60);
  const overnights = spain.overnightsAnnualSeries.slice(-60);
  const adr = spain.adrAnnualSeries.slice(-60);
  const revpar = spain.revparAnnualSeries.slice(-60);

  return {
    ariaLabel: 'Variación anual mensual de viajeros, pernoctaciones, ADR y RevPAR hotelero en España',
    digits: 1,
    xLabel: 'Mes',
    yLabel: 'Variación anual (%)',
    labels: travelers.map((point) => `${String(point.month).padStart(2, '0')}/${String(point.year).slice(-2)}`),
    series: [
      {
        label: 'Viajeros',
        color: TOURISM_COLORS.travelers,
        values: travelers.map((point) => point.value)
      },
      {
        label: 'Pernoctaciones',
        color: TOURISM_COLORS.overnights,
        values: overnights.map((point) => point.value)
      },
      {
        label: 'ADR',
        color: TOURISM_COLORS.adr,
        values: adr.map((point) => point.value)
      },
      {
        label: 'RevPAR',
        color: TOURISM_COLORS.revpar,
        values: revpar.map((point) => point.value)
      }
    ]
  };
}

function buildTourismExtremesCards(territories) {
  const highestAdr = pickExtreme(territories, 'adrCurrent');
  const highestRevpar = pickExtreme(territories, 'revparCurrent');
  const weakestAdrYoY = pickExtreme(territories, 'adrYoYCurrent', 'min');
  const weakestRevparYoY = pickExtreme(territories, 'revparYoYCurrent', 'min');

  return [
    {
      title: 'ADR más alto',
      value: highestAdr?.adrCurrent,
      unit: ' €',
      digits: 1,
      delta: highestAdr?.adrYoYCurrent,
      deltaText: `${getDeltaText(highestAdr?.adrYoYCurrent, 1, '%')} interanual`,
      note: TOURISM_ANALYSIS_COPY.highestAdrNote(highestAdr)
    },
    {
      title: 'RevPAR más alto',
      value: highestRevpar?.revparCurrent,
      unit: ' €',
      digits: 1,
      delta: highestRevpar?.revparYoYCurrent,
      deltaText: `${getDeltaText(highestRevpar?.revparYoYCurrent, 1, '%')} interanual`,
      note: TOURISM_ANALYSIS_COPY.highestRevparNote(highestRevpar)
    },
    {
      title: 'ADR interanual más débil',
      value: weakestAdrYoY?.adrYoYCurrent,
      unit: '%',
      digits: 1,
      delta: weakestAdrYoY?.adrYoYCurrent,
      deltaText: `${getDeltaText(weakestAdrYoY?.adrYoYCurrent, 1, '%')} actual`,
      note: TOURISM_ANALYSIS_COPY.weakestAdrYoYNote(weakestAdrYoY)
    },
    {
      title: 'RevPAR interanual más débil',
      value: weakestRevparYoY?.revparYoYCurrent,
      unit: '%',
      digits: 1,
      delta: weakestRevparYoY?.revparYoYCurrent,
      deltaText: `${getDeltaText(weakestRevparYoY?.revparYoYCurrent, 1, '%')} actual`,
      note: TOURISM_ANALYSIS_COPY.weakestRevparYoYNote(weakestRevparYoY)
    }
  ];
}

function buildTourismDetailSection(territories) {
  return {
    matrix: {
      labelColumn: 'Territorio',
      columns: [
        { key: 'travelersYoYCurrent', label: 'Viajeros anual', digits: 1 },
        { key: 'overnightsYoYCurrent', label: 'Pernoctaciones anual', digits: 1 },
        { key: 'adrCurrent', label: 'ADR', digits: 1 },
        { key: 'revparCurrent', label: 'RevPAR', digits: 1 },
        { key: 'avgStayCurrent', label: 'Estancia media', digits: 1 }
      ],
      rows: territories
        .slice()
        .sort((left, right) => right.overnightsCurrent - left.overnightsCurrent)
        .map((row) => ({
          label: row.label,
          travelersYoYCurrent: row.travelersYoYCurrent,
          overnightsYoYCurrent: row.overnightsYoYCurrent,
          adrCurrent: row.adrCurrent,
          revparCurrent: row.revparCurrent,
          avgStayCurrent: row.avgStayCurrent
        })),
      note: 'La matriz compara tracción interanual de volumen y monetización hotelera en el último corte oficial del INE.'
    },
    ranking: {
      items: territories
        .slice()
        .sort((left, right) => right.overnightsCurrent - left.overnightsCurrent)
        .slice(0, 10)
        .map((row) => ({
          label: row.label,
          value: row.overnightsCurrent,
          valueDisplay: formatCompactValue(row.overnightsCurrent, 1),
          fillMode: 'neutral',
          metaPrimary: `Viajeros ${formatCompactValue(row.travelersCurrent, 1)}`,
          metaSecondary: `ADR ${formatNumber(row.adrCurrent, 1)} €`,
          metaTertiary: `RevPAR ${formatNumber(row.revparCurrent, 1)} €`,
          metaQuaternary: `Estancia ${formatNumber(row.avgStayCurrent, 1)} noches`
        }))
    }
  };
}

function buildTourismAxisSection(territories) {
  const mostForeign = pickExtreme(territories, 'foreignOvernightsShareCurrent');
  const longestStay = pickExtreme(territories, 'avgStayCurrent');
  const bestOccupancyProxy = pickExtreme(territories, 'occupancyProxyCurrent');
  const highestAdr = pickExtreme(territories, 'adrCurrent');
  const foreignRanking = territories
    .filter((row) => Number.isFinite(row.foreignOvernightsShareCurrent))
    .slice()
    .sort((left, right) => right.foreignOvernightsShareCurrent - left.foreignOvernightsShareCurrent);

  return {
    ranking: {
      items: foreignRanking.slice(0, 10).map((row) => ({
        label: row.label,
        value: row.foreignOvernightsShareCurrent,
        unit: '%',
        digits: 1,
        metaPrimary: `Estancia ${formatNumber(row.avgStayCurrent, 1)} noches`,
        metaSecondary: `Proxy ocupación ${formatNumber(row.occupancyProxyCurrent, 1)}%`,
        metaTertiary: `ADR ${formatNumber(row.adrCurrent, 1)} €`,
        metaQuaternary: `RevPAR ${formatNumber(row.revparCurrent, 1)} €`
      }))
    },
    cards: [
      {
        title: 'Mayor peso exterior',
        value: mostForeign?.foreignOvernightsShareCurrent,
        unit: '%',
        digits: 1,
        delta: mostForeign?.foreignOvernightsShareCurrent,
        deltaText: `${getDeltaText(mostForeign?.foreignOvernightsShareCurrent, 1, '%')} actual`,
        note: TOURISM_ANALYSIS_COPY.foreignShareNote(mostForeign)
      },
      {
        title: 'Estancia media más larga',
        value: longestStay?.avgStayCurrent,
        unit: ' noches',
        digits: 1,
        delta: longestStay?.avgStayCurrent,
        deltaText: `${getDeltaText(longestStay?.avgStayCurrent, 1, 'noches')} actual`,
        note: TOURISM_ANALYSIS_COPY.avgStayNote(longestStay)
      },
      {
        title: 'Mayor conversión ADR-RevPAR',
        value: bestOccupancyProxy?.occupancyProxyCurrent,
        unit: '%',
        digits: 1,
        delta: bestOccupancyProxy?.occupancyProxyCurrent,
        deltaText: `${getDeltaText(bestOccupancyProxy?.occupancyProxyCurrent, 1, '%')} actual`,
        note: TOURISM_ANALYSIS_COPY.occupancyProxyNote(bestOccupancyProxy)
      },
      {
        title: 'ADR más alto',
        value: highestAdr?.adrCurrent,
        unit: ' €',
        digits: 1,
        delta: highestAdr?.adrYoYCurrent,
        deltaText: `${getDeltaText(highestAdr?.adrYoYCurrent, 1, '%')} interanual`,
        note: TOURISM_ANALYSIS_COPY.highestAdrNote(highestAdr)
      }
    ]
  };
}

function buildTourismMethodCards(latestPoint, firstPoint, territoryCount) {
  return [
    {
      title: 'Cobertura',
      items: [
        `${territoryCount} territorios y total nacional`,
        `Serie mensual ${formatPeriod(firstPoint)}-${formatPeriod(latestPoint)}`,
        'Viajeros, pernoctaciones, ADR y RevPAR hotelero'
      ]
    },
    {
      title: 'Indicadores usados',
      items: [
        'Viajeros hoteleros y pernoctaciones totales',
        'Tarifa media diaria (ADR) y RevPAR',
        'Estancia media, peso exterior y proxy RevPAR/ADR'
      ]
    },
    {
      title: 'Límites',
      items: [
        'La pieza describe volumen y monetización, no causalidad',
        'El peso exterior usa pernoctaciones de residentes en el extranjero, no gasto turístico',
        'La proxy RevPAR/ADR aproxima ocupación relativa, pero no sustituye a una tasa oficial de ocupación'
      ]
    }
  ];
}

function getTransportTypeKey(type) {
  const normalizedType = normalizeText(type);
  if (normalizedType === 'viajeros transportados') return 'current';
  if (normalizedType === 'variacion anual') return 'annual';
  if (normalizedType === 'variacion de la media en lo que va de ano') return 'ytd';
  return null;
}

function ensureTransportBucket(map, key, label) {
  if (!map.has(key)) {
    map.set(key, {
      label,
      current: [],
      annual: [],
      ytd: []
    });
  }

  return map.get(key);
}

function buildNationalTransportMaps(raw) {
  const map = new Map();

  (raw ?? []).forEach((item) => {
    const [category, type, scope] = splitLabel(item.Nombre);
    if (!category || !type || normalizeText(scope) !== 'total nacional') return;

    const typeKey = getTransportTypeKey(type);
    if (!typeKey) return;

    const points = sortPoints(item.Data);
    if (!points.length) return;

    ensureTransportBucket(map, normalizeText(category), category)[typeKey] = points;
  });

  return map;
}

function buildTerritorialBusMaps(raw) {
  const current = new Map();
  const annual = new Map();
  const ytd = new Map();

  (raw ?? []).forEach((item) => {
    const [metric, second, third] = splitLabel(item.Nombre);
    if (!metric || !second || !third) return;
    if (normalizeText(metric) !== normalizeText(TRANSPORT_NATIONAL_CATEGORIES.bus)) return;

    const secondType = getTransportTypeKey(second);
    const territory = secondType ? third : second;
    const typeKey = secondType ?? getTransportTypeKey(third);
    if (!territory || !typeKey) return;

    const points = sortPoints(item.Data);
    if (!points.length) return;

    if (typeKey === 'current') {
      storeSeries(current, territory, points);
      return;
    }

    if (typeKey === 'annual') {
      storeSeries(annual, territory, points);
      return;
    }

    storeSeries(ytd, territory, points);
  });

  return { current, annual, ytd };
}

function getNationalTransportEntry(map, label) {
  return map.get(normalizeText(label)) ?? {
    label,
    current: [],
    annual: [],
    ytd: []
  };
}

function formatTransportPassengers(value) {
  if (!Number.isFinite(value)) return 'n/d';
  if (Math.abs(value) >= 1000) {
    return `${formatNumber(value / 1000, 1)} M`;
  }

  return `${formatNumber(value, 1)} mil`;
}

function buildAlignedValues(basePoints, points) {
  const lookup = buildPointLookup(points);
  return basePoints.map((point) => lookup.get(point.key) ?? NaN);
}

function buildTransportCurrentNote(label, latestPeriod, annualCurrent) {
  return `${label} en ${latestPeriod}. La tabla oficial del INE publica el volumen en miles de viajeros y la variación anual actual es ${formatNumberOrNd(annualCurrent, 1, '%')}.`;
}

function buildTransportComparisonNote(points, label) {
  const latest = getLatest(points);
  const delta10 = getSeriesRelativeChange(points, 10);

  if (!latest) {
    return `No hay histórico suficiente para comparar ${label}.`;
  }

  if (!Number.isFinite(delta10)) {
    return `La comparación homogénea a 10 años no está disponible; se muestra solo el tramo oficial comparable hasta ${formatPeriod(latest)}.`;
  }

  return `${label} ${delta10 >= 0 ? 'sube' : 'baja'} ${formatSigned(delta10, 1)}% frente al mismo mes de ${latest.year - 10}.`;
}

function buildTransportComparisonSteps(points) {
  return buildTourismComparisonSteps(points, (value) => formatTransportPassengers(value));
}

function buildTransportRow(key, maps) {
  const currentSeries = maps.current.get(key)?.points ?? [];
  const annualSeries = maps.annual.get(key)?.points ?? [];
  const ytdSeries = maps.ytd.get(key)?.points ?? [];

  return {
    key,
    label: maps.current.get(key)?.label ?? maps.annual.get(key)?.label ?? maps.ytd.get(key)?.label ?? key,
    currentSeries,
    annualSeries,
    ytdSeries,
    current: getLatest(currentSeries)?.value ?? NaN,
    annualCurrent: getLatest(annualSeries)?.value ?? NaN,
    ytdCurrent: getLatest(ytdSeries)?.value ?? NaN,
    delta5: getSeriesRelativeChange(currentSeries, 5),
    delta10: getSeriesRelativeChange(currentSeries, 10)
  };
}

function buildTransportSignalCards(national, spain) {
  const total = getNationalTransportEntry(national, TRANSPORT_NATIONAL_CATEGORIES.total);
  const metro = getNationalTransportEntry(national, TRANSPORT_NATIONAL_CATEGORIES.metro);
  const air = getNationalTransportEntry(national, TRANSPORT_NATIONAL_CATEGORIES.air);
  const latestPeriod = formatPeriod(getLatest(total.current) ?? getLatest(spain.currentSeries));

  return [
    {
      label: 'Total viajeros',
      value: getLatest(total.current)?.value ?? NaN,
      valueDisplay: formatTransportPassengers(getLatest(total.current)?.value ?? NaN),
      delta: getSeriesRelativeChange(total.current, 5),
      deltaText: `${getDeltaText(getSeriesRelativeChange(total.current, 5), 1, '%')} a 5 años`,
      note: buildTransportCurrentNote('Total nacional de viajeros', latestPeriod, getLatest(total.annual)?.value ?? NaN),
      period: getHistoryLabel(total.current),
      sparklineValues: total.current.slice(-24).map((point) => point.value),
      sparklineColor: TRANSPORT_COLORS.total
    },
    {
      label: 'Autobús urbano',
      value: spain.current,
      valueDisplay: formatTransportPassengers(spain.current),
      delta: spain.delta5,
      deltaText: `${getDeltaText(spain.delta5, 1, '%')} a 5 años`,
      note: buildTransportCurrentNote('Autobús urbano nacional', latestPeriod, spain.annualCurrent),
      period: getHistoryLabel(spain.currentSeries),
      sparklineValues: spain.currentSeries.slice(-24).map((point) => point.value),
      sparklineColor: TRANSPORT_COLORS.bus
    },
    {
      label: 'Metro',
      value: getLatest(metro.current)?.value ?? NaN,
      valueDisplay: formatTransportPassengers(getLatest(metro.current)?.value ?? NaN),
      delta: getSeriesRelativeChange(metro.current, 5),
      deltaText: `${getDeltaText(getSeriesRelativeChange(metro.current, 5), 1, '%')} a 5 años`,
      note: buildTransportCurrentNote('Metro nacional', latestPeriod, getLatest(metro.annual)?.value ?? NaN),
      period: getHistoryLabel(metro.current),
      sparklineValues: metro.current.slice(-24).map((point) => point.value),
      sparklineColor: TRANSPORT_COLORS.metro
    },
    {
      label: 'Aéreo interior',
      value: getLatest(air.current)?.value ?? NaN,
      valueDisplay: formatTransportPassengers(getLatest(air.current)?.value ?? NaN),
      delta: getSeriesRelativeChange(air.current, 5),
      deltaText: `${getDeltaText(getSeriesRelativeChange(air.current, 5), 1, '%')} a 5 años`,
      note: buildTransportCurrentNote('Aéreo interior nacional', latestPeriod, getLatest(air.annual)?.value ?? NaN),
      period: getHistoryLabel(air.current),
      sparklineValues: air.current.slice(-24).map((point) => point.value),
      sparklineColor: TRANSPORT_COLORS.air
    }
  ];
}

function buildTransportPatternCards(territories) {
  const strongestAnnual = pickExtreme(territories, 'annualCurrent');
  const weakestAnnual = pickExtreme(territories, 'annualCurrent', 'min');
  const highestShare = pickExtreme(territories, 'shareCurrent');
  const strongestDelta10 = pickExtreme(territories, 'delta10');

  return [
    {
      title: 'Mayor crecimiento anual',
      value: strongestAnnual?.annualCurrent,
      unit: '%',
      digits: 1,
      delta: strongestAnnual?.delta10,
      deltaText: `${getDeltaText(strongestAnnual?.delta10, 1, '%')} a 10 años`,
      note: `${strongestAnnual?.label ?? 'n/d'} lidera hoy la variación anual del autobús urbano.`
    },
    {
      title: 'Mayor enfriamiento anual',
      value: weakestAnnual?.annualCurrent,
      unit: '%',
      digits: 1,
      delta: weakestAnnual?.delta10,
      deltaText: `${getDeltaText(weakestAnnual?.delta10, 1, '%')} a 10 años`,
      note: `${weakestAnnual?.label ?? 'n/d'} marca la señal más débil en el último corte territorial.`
    },
    {
      title: 'Mayor cuota sobre España',
      value: highestShare?.shareCurrent,
      unit: '%',
      digits: 1,
      delta: highestShare?.shareCurrent,
      deltaText: `${getDeltaText(highestShare?.shareCurrent, 1, '%')} actual`,
      note: `${highestShare?.label ?? 'n/d'} concentra hoy la mayor parte del volumen nacional de autobús urbano.`
    },
    {
      title: 'Mayor avance frente a 10 años',
      value: strongestDelta10?.delta10,
      unit: '%',
      digits: 1,
      delta: strongestDelta10?.delta10,
      deltaText: `${getDeltaText(strongestDelta10?.delta10, 1, '%')} a 10 años`,
      note: `${strongestDelta10?.label ?? 'n/d'} es el territorio que más amplía su volumen frente al mismo mes de hace 10 años.`
    }
  ];
}

function buildTransportComparisonDecks(national, spain) {
  const total = getNationalTransportEntry(national, TRANSPORT_NATIONAL_CATEGORIES.total);
  const metro = getNationalTransportEntry(national, TRANSPORT_NATIONAL_CATEGORIES.metro);
  const air = getNationalTransportEntry(national, TRANSPORT_NATIONAL_CATEGORIES.air);

  return [
    {
      eyebrow: 'España',
      title: 'Total viajeros',
      pill: getHistoryLabel(total.current),
      steps: buildTransportComparisonSteps(total.current),
      note: buildTransportComparisonNote(total.current, 'El total de viajeros')
    },
    {
      eyebrow: 'España',
      title: 'Autobús urbano',
      pill: getHistoryLabel(spain.currentSeries),
      steps: buildTransportComparisonSteps(spain.currentSeries),
      note: buildTransportComparisonNote(spain.currentSeries, 'El autobús urbano')
    },
    {
      eyebrow: 'España',
      title: 'Metro',
      pill: getHistoryLabel(metro.current),
      steps: buildTransportComparisonSteps(metro.current),
      note: buildTransportComparisonNote(metro.current, 'El metro')
    },
    {
      eyebrow: 'España',
      title: 'Aéreo interior',
      pill: getHistoryLabel(air.current),
      steps: buildTransportComparisonSteps(air.current),
      note: buildTransportComparisonNote(air.current, 'El aéreo interior')
    }
  ];
}

function buildTransportTrendChart(national, spain) {
  const total = getNationalTransportEntry(national, TRANSPORT_NATIONAL_CATEGORIES.total);
  const metro = getNationalTransportEntry(national, TRANSPORT_NATIONAL_CATEGORIES.metro);
  const air = getNationalTransportEntry(national, TRANSPORT_NATIONAL_CATEGORIES.air);
  const base = total.annual.slice(-60);

  return {
    ariaLabel: 'Variación anual mensual del transporte de viajeros por modo en España',
    digits: 1,
    xLabel: 'Mes',
    yLabel: 'Variación anual (%)',
    labels: base.map((point) => `${String(point.month).padStart(2, '0')}/${String(point.year).slice(-2)}`),
    series: [
      {
        label: 'Total',
        color: TRANSPORT_COLORS.total,
        values: base.map((point) => point.value)
      },
      {
        label: 'Autobús urbano',
        color: TRANSPORT_COLORS.bus,
        values: buildAlignedValues(base, spain.annualSeries)
      },
      {
        label: 'Metro',
        color: TRANSPORT_COLORS.metro,
        values: buildAlignedValues(base, metro.annual)
      },
      {
        label: 'Aéreo interior',
        color: TRANSPORT_COLORS.air,
        values: buildAlignedValues(base, air.annual)
      }
    ]
  };
}

function buildTransportExtremesCards(territories) {
  const highestCurrent = pickExtreme(territories, 'current');
  const strongestAnnual = pickExtreme(territories, 'annualCurrent');
  const strongestPositiveGap = pickExtreme(territories, 'annualGapCurrent');
  const strongestNegativeGap = pickExtreme(territories, 'annualGapCurrent', 'min');

  return [
    {
      title: 'Mayor volumen actual',
      value: highestCurrent?.current,
      valueDisplay: formatTransportPassengers(highestCurrent?.current ?? NaN),
      delta: highestCurrent?.delta10,
      deltaText: `${getDeltaText(highestCurrent?.delta10, 1, '%')} a 10 años`,
      note: `${highestCurrent?.label ?? 'n/d'} lidera hoy el volumen territorial publicado por el INE.`
    },
    {
      title: 'Mayor crecimiento anual',
      value: strongestAnnual?.annualCurrent,
      unit: '%',
      digits: 1,
      delta: strongestAnnual?.ytdCurrent,
      deltaText: `${getDeltaText(strongestAnnual?.ytdCurrent, 1, '%')} YTD`,
      note: `${strongestAnnual?.label ?? 'n/d'} marca la tasa anual más alta del último dato.`
    },
    {
      title: 'Mayor gap positivo vs España',
      value: strongestPositiveGap?.annualGapCurrent,
      unit: 'pts',
      digits: 1,
      delta: strongestPositiveGap?.annualGapCurrent,
      deltaText: `${getDeltaText(strongestPositiveGap?.annualGapCurrent, 1, 'pts')} actual`,
      note: `${strongestPositiveGap?.label ?? 'n/d'} acelera más que España en autobús urbano.`
    },
    {
      title: 'Mayor gap negativo vs España',
      value: strongestNegativeGap?.annualGapCurrent,
      unit: 'pts',
      digits: 1,
      delta: strongestNegativeGap?.annualGapCurrent,
      deltaText: `${getDeltaText(strongestNegativeGap?.annualGapCurrent, 1, 'pts')} actual`,
      note: `${strongestNegativeGap?.label ?? 'n/d'} queda más rezagado que el promedio nacional.`
    }
  ];
}

function buildTransportDetailSection(territories) {
  return {
    matrix: {
      labelColumn: 'Territorio',
      columns: [
        { key: 'current', label: 'Viajeros (miles)', digits: 0 },
        { key: 'annualCurrent', label: 'Anual', digits: 1 },
        { key: 'ytdCurrent', label: 'Media YTD', digits: 1 },
        { key: 'shareCurrent', label: 'Cuota España', digits: 1 },
        { key: 'delta10', label: 'Vs 10 años', digits: 1, signed: true }
      ],
      rows: territories
        .slice()
        .sort((left, right) => right.current - left.current)
        .map((row) => ({
          label: row.label,
          current: row.current,
          annualCurrent: row.annualCurrent,
          ytdCurrent: row.ytdCurrent,
          shareCurrent: row.shareCurrent,
          delta10: row.delta10
        })),
      note: 'La matriz trabaja con la escala oficial de la tabla territorial del INE, publicada en miles de viajeros.'
    },
    ranking: {
      items: territories
        .slice()
        .sort((left, right) => right.current - left.current)
        .slice(0, 10)
        .map((row) => ({
          label: row.label,
          value: row.current,
          valueDisplay: formatTransportPassengers(row.current),
          fillMode: 'neutral',
          metaPrimary: `Anual ${formatNumberOrNd(row.annualCurrent, 1, '%')}`,
          metaSecondary: `Cuota ${formatNumberOrNd(row.shareCurrent, 1, '%')}`,
          metaTertiary: `Media YTD ${formatNumberOrNd(row.ytdCurrent, 1, '%')}`,
          metaQuaternary: `Vs 10 años ${formatNumberOrNd(row.delta10, 1, '%')}`
        }))
    }
  };
}

function buildTransportAxisSection(territories) {
  const gapRanking = territories
    .filter((row) => Number.isFinite(row.annualGapCurrent))
    .slice()
    .sort((left, right) => Math.abs(right.annualGapCurrent) - Math.abs(left.annualGapCurrent));
  const highestShare = pickExtreme(territories, 'shareCurrent');
  const strongestDelta10 = pickExtreme(territories, 'delta10');
  const strongestPositiveGap = pickExtreme(territories, 'annualGapCurrent');
  const strongestNegativeGap = pickExtreme(territories, 'annualGapCurrent', 'min');

  return {
    ranking: {
      items: gapRanking.slice(0, 10).map((row) => ({
        label: row.label,
        value: Math.abs(row.annualGapCurrent),
        unit: 'pts',
        digits: 1,
        metaPrimary: `Gap firmado ${formatSigned(row.annualGapCurrent, 1)} pts`,
        metaSecondary: `Anual ${formatNumberOrNd(row.annualCurrent, 1, '%')} · Cuota ${formatNumberOrNd(row.shareCurrent, 1, '%')}`,
        metaTertiary: `Media YTD ${formatNumberOrNd(row.ytdCurrent, 1, '%')}`,
        metaQuaternary: `Vs 10 años ${formatNumberOrNd(row.delta10, 1, '%')}`
      }))
    },
    cards: [
      {
        title: 'Mayor gap positivo',
        value: strongestPositiveGap?.annualGapCurrent,
        unit: 'pts',
        digits: 1,
        delta: strongestPositiveGap?.annualGapCurrent,
        deltaText: `${getDeltaText(strongestPositiveGap?.annualGapCurrent, 1, 'pts')} actual`,
        note: `${strongestPositiveGap?.label ?? 'n/d'} acelera más que España en el último corte.`
      },
      {
        title: 'Mayor gap negativo',
        value: strongestNegativeGap?.annualGapCurrent,
        unit: 'pts',
        digits: 1,
        delta: strongestNegativeGap?.annualGapCurrent,
        deltaText: `${getDeltaText(strongestNegativeGap?.annualGapCurrent, 1, 'pts')} actual`,
        note: `${strongestNegativeGap?.label ?? 'n/d'} queda más rezagado que el promedio nacional.`
      },
      {
        title: 'Mayor cuota territorial',
        value: highestShare?.shareCurrent,
        unit: '%',
        digits: 1,
        delta: highestShare?.shareCurrent,
        deltaText: `${getDeltaText(highestShare?.shareCurrent, 1, '%')} actual`,
        note: `${highestShare?.label ?? 'n/d'} concentra hoy la mayor cuota del autobús urbano nacional.`
      },
      {
        title: 'Mayor avance 10 años',
        value: strongestDelta10?.delta10,
        unit: '%',
        digits: 1,
        delta: strongestDelta10?.delta10,
        deltaText: `${getDeltaText(strongestDelta10?.delta10, 1, '%')} a 10 años`,
        note: `${strongestDelta10?.label ?? 'n/d'} es el territorio que más crece frente al mismo mes de hace 10 años.`
      }
    ]
  };
}

function buildTransportMethodCards(latestPoint, firstPoint, territoryCount) {
  return [
    {
      title: 'Cobertura',
      items: [
        `${territoryCount} territorios y total nacional`,
        `Serie mensual ${formatPeriod(firstPoint)}-${formatPeriod(latestPoint)}`,
        'Autobús urbano territorial y contexto nacional por modos'
      ]
    },
    {
      title: 'Indicadores usados',
      items: [
        'Viajeros transportados',
        'Variación anual',
        'Variación de la media en lo que va de año'
      ]
    },
    {
      title: 'Límites',
      items: [
        'La tabla territorial del INE publica el volumen en miles de viajeros',
        'El detalle territorial disponible en la API se limita al autobús urbano por CCAA',
        'Metro y aéreo interior se usan solo como contexto nacional, no como comparación territorial directa'
      ]
    }
  ];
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
    ...COMPARISON_YEARS.map((yearsBack) => {
      const point = getComparisonPoint(points, latest, yearsBack);
      if (!point) {
        return {
          label: `Hace ${yearsBack} años`,
          valueDisplay: 'n/d',
          period: `${latest.year - yearsBack}`,
          unavailable: true
        };
      }

      return {
        label: `Hace ${yearsBack} años`,
        value: point.value,
        digits,
        unit,
        period: formatPeriod(point)
      };
    })
  ];
}

function buildComparisonNote(points, digits, unit = '', direction = 'positive-good') {
  const latest = getLatest(points);
  if (!latest) return 'No hay histórico suficiente para comparar esta serie.';

  const delta10 = getSeriesDelta(points, 10);
  if (!Number.isFinite(delta10)) {
    return `La comparación homogénea a 10 años no está disponible; se muestra solo el tramo oficial comparable hasta ${formatPeriod(latest)}.`;
  }

  const movement = direction === 'negative-good'
    ? (delta10 <= 0 ? 'cae' : 'sube')
    : (delta10 >= 0 ? 'sube' : 'baja');

  return `La serie ${movement} ${formatSigned(delta10, digits)}${unit ? ` ${unit}` : ''} frente al mismo mes de ${latest.year - 10}.`;
}

function buildRow(label, maps) {
  const turnoverIndexSeries = maps.turnoverIndex.get(label) ?? [];
  const turnoverAnnualSeries = maps.turnoverAnnual.get(label) ?? [];
  const turnoverYtdSeries = maps.turnoverYtd.get(label) ?? [];
  const employmentIndexSeries = maps.employmentIndex.get(label) ?? [];
  const employmentAnnualSeries = maps.employmentAnnual.get(label) ?? [];
  const employmentYtdSeries = maps.employmentYtd.get(label) ?? [];

  const turnoverAnnualCurrent = getLatest(turnoverAnnualSeries)?.value ?? NaN;
  const employmentAnnualCurrent = getLatest(employmentAnnualSeries)?.value ?? NaN;

  return {
    label,
    turnoverIndexSeries,
    turnoverAnnualSeries,
    turnoverYtdSeries,
    employmentIndexSeries,
    employmentAnnualSeries,
    employmentYtdSeries,
    turnoverIndexCurrent: getLatest(turnoverIndexSeries)?.value ?? NaN,
    turnoverAnnualCurrent,
    turnoverYtdCurrent: getLatest(turnoverYtdSeries)?.value ?? NaN,
    employmentIndexCurrent: getLatest(employmentIndexSeries)?.value ?? NaN,
    employmentAnnualCurrent,
    employmentYtdCurrent: getLatest(employmentYtdSeries)?.value ?? NaN,
    turnoverAnnualDelta5: getSeriesDelta(turnoverAnnualSeries, 5),
    turnoverAnnualDelta10: getSeriesDelta(turnoverAnnualSeries, 10),
    employmentAnnualDelta5: getSeriesDelta(employmentAnnualSeries, 5),
    employmentAnnualDelta10: getSeriesDelta(employmentAnnualSeries, 10),
    turnoverIndexDelta10: getSeriesDelta(turnoverIndexSeries, 10),
    employmentIndexDelta10: getSeriesDelta(employmentIndexSeries, 10),
    gapAnnual: turnoverAnnualCurrent - employmentAnnualCurrent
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

function pickAbsoluteGap(rows) {
  const filtered = rows.filter((row) => Number.isFinite(row.gapAnnual));
  if (!filtered.length) return [];

  return filtered
    .slice()
    .sort((left, right) => Math.abs(right.gapAnnual) - Math.abs(left.gapAnnual));
}

function buildSignalCards(spain, copy) {
  const latestPeriod = formatPeriod(getLatest(spain.turnoverAnnualSeries));

  return [
    {
      label: copy.turnoverAnnualLabel,
      value: spain.turnoverAnnualCurrent,
      unit: '%',
      digits: 1,
      delta: spain.turnoverAnnualDelta5,
      deltaText: `${getDeltaText(spain.turnoverAnnualDelta5, 1, 'pts')} a 5 años`,
      note: copy.turnoverAnnualNote(latestPeriod),
      period: getHistoryLabel(spain.turnoverAnnualSeries),
      sparklineValues: spain.turnoverAnnualSeries.slice(-24).map((point) => point.value),
      sparklineColor: COLORS.turnover
    },
    {
      label: copy.employmentAnnualLabel,
      value: spain.employmentAnnualCurrent,
      unit: '%',
      digits: 1,
      delta: spain.employmentAnnualDelta5,
      deltaText: `${getDeltaText(spain.employmentAnnualDelta5, 1, 'pts')} a 5 años`,
      note: copy.employmentAnnualNote(latestPeriod),
      period: getHistoryLabel(spain.employmentAnnualSeries),
      sparklineValues: spain.employmentAnnualSeries.slice(-24).map((point) => point.value),
      sparklineColor: COLORS.employment
    },
    {
      label: copy.turnoverIndexLabel,
      value: spain.turnoverIndexCurrent,
      digits: 1,
      delta: spain.turnoverIndexDelta10,
      deltaText: `${getDeltaText(spain.turnoverIndexDelta10, 1, 'pts')} a 10 años`,
      note: copy.turnoverIndexNote,
      period: getHistoryLabel(spain.turnoverIndexSeries),
      sparklineValues: spain.turnoverIndexSeries.slice(-24).map((point) => point.value),
      sparklineColor: COLORS.turnover
    },
    {
      label: copy.employmentIndexLabel,
      value: spain.employmentIndexCurrent,
      digits: 1,
      delta: spain.employmentIndexDelta10,
      deltaText: `${getDeltaText(spain.employmentIndexDelta10, 1, 'pts')} a 10 años`,
      note: copy.employmentIndexNote,
      period: getHistoryLabel(spain.employmentIndexSeries),
      sparklineValues: spain.employmentIndexSeries.slice(-24).map((point) => point.value),
      sparklineColor: COLORS.employment
    }
  ];
}

function buildPatternCards(territories, copy) {
  const strongestTurnover = pickExtreme(territories, 'turnoverAnnualCurrent');
  const weakestTurnover = pickExtreme(territories, 'turnoverAnnualCurrent', 'min');
  const strongestEmployment = pickExtreme(territories, 'employmentAnnualCurrent');
  const widestPositiveGap = pickExtreme(territories, 'gapAnnual');

  return [
    {
      title: copy.strongestTurnoverTitle,
      value: strongestTurnover?.turnoverAnnualCurrent,
      unit: '%',
      digits: 1,
      delta: strongestTurnover?.turnoverAnnualDelta10,
      deltaText: `${getDeltaText(strongestTurnover?.turnoverAnnualDelta10, 1, 'pts')} a 10 años`,
      note: copy.strongestTurnoverNote(strongestTurnover)
    },
    {
      title: copy.weakestTurnoverTitle,
      value: weakestTurnover?.turnoverAnnualCurrent,
      unit: '%',
      digits: 1,
      delta: weakestTurnover?.turnoverAnnualDelta10,
      deltaText: `${getDeltaText(weakestTurnover?.turnoverAnnualDelta10, 1, 'pts')} a 10 años`,
      note: copy.weakestTurnoverNote(weakestTurnover)
    },
    {
      title: copy.strongestEmploymentTitle,
      value: strongestEmployment?.employmentAnnualCurrent,
      unit: '%',
      digits: 1,
      delta: strongestEmployment?.employmentAnnualDelta10,
      deltaText: `${getDeltaText(strongestEmployment?.employmentAnnualDelta10, 1, 'pts')} a 10 años`,
      note: copy.strongestEmploymentNote(strongestEmployment)
    },
    {
      title: copy.positiveGapTitle,
      value: widestPositiveGap?.gapAnnual,
      unit: 'pts',
      digits: 1,
      delta: widestPositiveGap?.gapAnnual,
      deltaText: `${getDeltaText(widestPositiveGap?.gapAnnual, 1, 'pts')} actual`,
      note: copy.positiveGapNote(widestPositiveGap)
    }
  ];
}

function buildComparisonDecks(spain, copy) {
  return [
    {
      eyebrow: 'España',
      title: copy.comparisonTurnoverTitle,
      pill: getHistoryLabel(spain.turnoverAnnualSeries),
      steps: buildComparisonSteps(spain.turnoverAnnualSeries, 1, '%'),
      note: buildComparisonNote(spain.turnoverAnnualSeries, 1, 'pts', 'positive-good')
    },
    {
      eyebrow: 'España',
      title: copy.comparisonEmploymentTitle,
      pill: getHistoryLabel(spain.employmentAnnualSeries),
      steps: buildComparisonSteps(spain.employmentAnnualSeries, 1, '%'),
      note: buildComparisonNote(spain.employmentAnnualSeries, 1, 'pts', 'positive-good')
    },
    {
      eyebrow: 'España',
      title: copy.comparisonTurnoverIndexTitle,
      pill: getHistoryLabel(spain.turnoverIndexSeries),
      steps: buildComparisonSteps(spain.turnoverIndexSeries, 1),
      note: buildComparisonNote(spain.turnoverIndexSeries, 1, 'pts', 'positive-good')
    }
  ];
}

function buildTrendChart(spain, copy) {
  const turnover = spain.turnoverAnnualSeries.slice(-60);
  const employment = spain.employmentAnnualSeries.slice(-60);

  return {
    ariaLabel: copy.trendAriaLabel,
    digits: 1,
    xLabel: 'Mes',
    yLabel: 'Variación anual (%)',
    labels: turnover.map((point) => `${String(point.month).padStart(2, '0')}/${String(point.year).slice(-2)}`),
    series: [
      {
        label: copy.turnoverSeriesLabel,
        color: COLORS.turnover,
        values: turnover.map((point) => point.value)
      },
      {
        label: copy.employmentSeriesLabel,
        color: COLORS.employment,
        values: employment.map((point) => point.value)
      }
    ]
  };
}

function buildExtremesCards(territories, copy) {
  const strongestTurnover = pickExtreme(territories, 'turnoverAnnualCurrent');
  const weakestTurnover = pickExtreme(territories, 'turnoverAnnualCurrent', 'min');
  const strongestEmployment = pickExtreme(territories, 'employmentAnnualCurrent');
  const weakestEmployment = pickExtreme(territories, 'employmentAnnualCurrent', 'min');

  return [
    {
      title: copy.strongestTurnoverCurrentTitle,
      value: strongestTurnover?.turnoverAnnualCurrent,
      unit: '%',
      digits: 1,
      delta: strongestTurnover?.turnoverAnnualDelta5,
      deltaText: `${getDeltaText(strongestTurnover?.turnoverAnnualDelta5, 1, 'pts')} a 5 años`,
      note: copy.strongestTurnoverCurrentNote(strongestTurnover)
    },
    {
      title: copy.weakestTurnoverCurrentTitle,
      value: weakestTurnover?.turnoverAnnualCurrent,
      unit: '%',
      digits: 1,
      delta: weakestTurnover?.turnoverAnnualDelta5,
      deltaText: `${getDeltaText(weakestTurnover?.turnoverAnnualDelta5, 1, 'pts')} a 5 años`,
      note: copy.weakestTurnoverCurrentNote(weakestTurnover)
    },
    {
      title: copy.strongestEmploymentCurrentTitle,
      value: strongestEmployment?.employmentAnnualCurrent,
      unit: '%',
      digits: 1,
      delta: strongestEmployment?.employmentAnnualDelta5,
      deltaText: `${getDeltaText(strongestEmployment?.employmentAnnualDelta5, 1, 'pts')} a 5 años`,
      note: copy.strongestEmploymentCurrentNote(strongestEmployment)
    },
    {
      title: copy.weakestEmploymentCurrentTitle,
      value: weakestEmployment?.employmentAnnualCurrent,
      unit: '%',
      digits: 1,
      delta: weakestEmployment?.employmentAnnualDelta5,
      deltaText: `${getDeltaText(weakestEmployment?.employmentAnnualDelta5, 1, 'pts')} a 5 años`,
      note: copy.weakestEmploymentCurrentNote(weakestEmployment)
    }
  ];
}

function buildDetailSection(territories, copy) {
  return {
    matrix: {
      labelColumn: 'Territorio',
      columns: [
        { key: 'turnoverAnnualCurrent', label: copy.detailTurnoverAnnualLabel, digits: 1 },
        { key: 'employmentAnnualCurrent', label: copy.detailEmploymentAnnualLabel, digits: 1 },
        { key: 'turnoverYtdCurrent', label: copy.detailTurnoverYtdLabel, digits: 1 },
        { key: 'employmentYtdCurrent', label: copy.detailEmploymentYtdLabel, digits: 1 },
        { key: 'gapAnnual', label: 'Gap actual', digits: 1, signed: true }
      ],
      rows: territories
        .slice()
        .sort((left, right) => right.turnoverAnnualCurrent - left.turnoverAnnualCurrent)
        .map((row) => ({
          label: row.label,
          turnoverAnnualCurrent: row.turnoverAnnualCurrent,
          employmentAnnualCurrent: row.employmentAnnualCurrent,
          turnoverYtdCurrent: row.turnoverYtdCurrent,
          employmentYtdCurrent: row.employmentYtdCurrent,
          gapAnnual: row.gapAnnual
        })),
      note: copy.detailMatrixNote
    },
    ranking: {
      items: territories
        .slice()
        .sort((left, right) => right.turnoverAnnualCurrent - left.turnoverAnnualCurrent)
        .slice(0, 10)
        .map((row) => ({
          label: row.label,
          value: row.turnoverAnnualCurrent,
          unit: '%',
          digits: 1,
          metaPrimary: `${copy.detailEmploymentPrefix} ${formatNumber(row.employmentAnnualCurrent, 1)}%`,
          metaSecondary: `Gap ${formatSigned(row.gapAnnual, 1)} pts`,
          metaTertiary: `${copy.detailTurnoverYtdPrefix} ${formatNumber(row.turnoverYtdCurrent, 1)}%`,
          metaQuaternary: `${copy.detailEmploymentYtdPrefix} ${formatNumber(row.employmentYtdCurrent, 1)}%`
        }))
    }
  };
}

function buildAxisSection(territories, copy) {
  const gapRanking = pickAbsoluteGap(territories);
  const widestPositiveGap = pickExtreme(territories, 'gapAnnual');
  const widestNegativeGap = pickExtreme(territories, 'gapAnnual', 'min');
  const highestTurnoverIndex = pickExtreme(territories, 'turnoverIndexCurrent');
  const highestEmploymentIndex = pickExtreme(territories, 'employmentIndexCurrent');

  return {
    ranking: {
      items: gapRanking.slice(0, 10).map((row) => ({
        label: row.label,
        value: Math.abs(row.gapAnnual),
        unit: 'pts',
        digits: 1,
        metaPrimary: `Gap firmado ${formatSigned(row.gapAnnual, 1)} pts`,
        metaSecondary: `${copy.axisTurnoverPrefix} ${formatNumber(row.turnoverAnnualCurrent, 1)}% · Empleo ${formatNumber(row.employmentAnnualCurrent, 1)}%`,
        metaTertiary: `${copy.axisTurnoverIndexPrefix} ${formatNumber(row.turnoverIndexCurrent, 1)}`,
        metaQuaternary: `${copy.axisEmploymentIndexPrefix} ${formatNumber(row.employmentIndexCurrent, 1)}`
      }))
    },
    cards: [
      {
        title: 'Mayor gap positivo',
        value: widestPositiveGap?.gapAnnual,
        unit: 'pts',
        digits: 1,
        delta: widestPositiveGap?.gapAnnual,
        deltaText: `${getDeltaText(widestPositiveGap?.gapAnnual, 1, 'pts')} actual`,
        note: copy.axisPositiveGapNote(widestPositiveGap)
      },
      {
        title: 'Mayor gap negativo',
        value: widestNegativeGap?.gapAnnual,
        unit: 'pts',
        digits: 1,
        delta: widestNegativeGap?.gapAnnual,
        deltaText: `${getDeltaText(widestNegativeGap?.gapAnnual, 1, 'pts')} actual`,
        note: copy.axisNegativeGapNote(widestNegativeGap)
      },
      {
        title: copy.axisTurnoverIndexTitle,
        value: highestTurnoverIndex?.turnoverIndexCurrent,
        digits: 1,
        delta: highestTurnoverIndex?.turnoverIndexDelta10,
        deltaText: `${getDeltaText(highestTurnoverIndex?.turnoverIndexDelta10, 1, 'pts')} a 10 años`,
        note: copy.axisTurnoverIndexNote(highestTurnoverIndex)
      },
      {
        title: copy.axisEmploymentIndexTitle,
        value: highestEmploymentIndex?.employmentIndexCurrent,
        digits: 1,
        delta: highestEmploymentIndex?.employmentIndexDelta10,
        deltaText: `${getDeltaText(highestEmploymentIndex?.employmentIndexDelta10, 1, 'pts')} a 10 años`,
        note: copy.axisEmploymentIndexNote(highestEmploymentIndex)
      }
    ]
  };
}

function buildMethodCards(latestPoint, firstPoint, territoryCount, copy) {
  return [
    {
      title: 'Cobertura',
      items: [
        `${territoryCount} territorios y total nacional`,
        `Serie mensual ${formatPeriod(firstPoint)}-${formatPeriod(latestPoint)}`,
        copy.methodCoverageItem
      ]
    },
    {
      title: 'Indicadores usados',
      items: [
        'Índice general',
        'Variación anual del índice',
        'Variación de la media en lo que va de año'
      ]
    },
    {
      title: 'Límites',
      items: [
        'La pieza describe pulso y desacople, no causalidad',
        copy.methodTerritorialLimit,
        'El ranking de desacople usa distancia absoluta entre negocio y empleo para no ocultar gaps negativos'
      ]
    }
  ];
}

function buildIndexEmploymentAnalysis({ profile, turnoverRaw, employmentRaw, seriesBuilder, errorMessage }) {
  const copy = getAnalysisProfile(profile.id);
  const maps = {
    turnoverIndex: seriesBuilder(turnoverRaw, 'cifra de negocio', 'indice'),
    turnoverAnnual: seriesBuilder(turnoverRaw, 'cifra de negocio', 'variacion anual'),
    turnoverYtd: seriesBuilder(turnoverRaw, 'cifra de negocio', 'variacion de la media en lo que va de ano'),
    employmentIndex: seriesBuilder(employmentRaw, 'personal ocupado', 'indice'),
    employmentAnnual: seriesBuilder(employmentRaw, 'personal ocupado', 'variacion anual'),
    employmentYtd: seriesBuilder(employmentRaw, 'personal ocupado', 'variacion de la media en lo que va de ano')
  };

  const labels = [...maps.turnoverIndex.keys()].filter((label) => (
    maps.turnoverAnnual.has(label)
    && maps.turnoverYtd.has(label)
    && maps.employmentIndex.has(label)
    && maps.employmentAnnual.has(label)
    && maps.employmentYtd.has(label)
  ));

  const rows = labels.map((label) => buildRow(label, maps));
  const spain = rows.find((row) => row.label === NATIONAL_LABEL);
  const territories = rows.filter((row) => row.label !== NATIONAL_LABEL);

  if (!spain || !territories.length) {
    throw new Error(errorMessage);
  }

  const latestPoint = getLatest(spain.turnoverIndexSeries);
  const firstPoint = spain.turnoverIndexSeries[0];
  if (!latestPoint || !firstPoint) {
    throw new Error(errorMessage);
  }

  const strongestTurnover = pickExtreme(territories, 'turnoverAnnualCurrent');
  const weakestTurnover = pickExtreme(territories, 'turnoverAnnualCurrent', 'min');
  const strongestEmployment = pickExtreme(territories, 'employmentAnnualCurrent');
  const widestGap = pickExtreme(territories, 'gapAnnual');

  return {
    profile,
    latestPeriod: formatPeriod(latestPoint),
    coverageCopy: copy.coverageCopy(territories, firstPoint, latestPoint),
    resolutionCopy: copy.resolutionCopy,
    readyStatus: `Lectura lista · último dato disponible: ${formatPeriod(latestPoint)}`,
    signalCards: buildSignalCards(spain, copy),
    insights: copy.insights({
      latestPoint,
      spain,
      strongestTurnover,
      weakestTurnover,
      strongestEmployment,
      widestGap
    }),
    patternCards: buildPatternCards(territories, copy),
    comparisonDecks: buildComparisonDecks(spain, copy),
    trendChart: buildTrendChart(spain, copy),
    extremesCards: buildExtremesCards(territories, copy),
    detailSection: buildDetailSection(territories, copy),
    axisSection: buildAxisSection(territories, copy),
    methodCards: buildMethodCards(latestPoint, firstPoint, territories.length, copy)
  };
}

export function buildServicesGlobalAnalysis({ profile, turnoverRaw, employmentRaw }) {
  return buildIndexEmploymentAnalysis({
    profile,
    turnoverRaw,
    employmentRaw,
    seriesBuilder: buildServicesSeriesMap,
    errorMessage: 'No hay datos suficientes para construir Encuestas globales del sector servicios.'
  });
}

export function buildServicesCommerceAnalysis({ profile, turnoverRaw, employmentRaw }) {
  return buildIndexEmploymentAnalysis({
    profile,
    turnoverRaw,
    employmentRaw,
    seriesBuilder: buildCommerceSeriesMap,
    errorMessage: 'No hay datos suficientes para construir Comercio.'
  });
}

export function buildServicesTourismAnalysis({ profile, travelersOvernightsRaw, adrRaw, revparRaw }) {
  const maps = {
    volumes: buildHotelVolumeMaps(travelersOvernightsRaw),
    adr: buildHotelRateMaps(adrRaw, 'adr'),
    revpar: buildHotelRateMaps(revparRaw, 'revpar')
  };

  const keys = [...maps.volumes.totalTravelers.keys()].filter((key) => (
    maps.volumes.totalOvernights.has(key)
    && maps.adr.current.has(key)
    && maps.adr.annual.has(key)
    && maps.revpar.current.has(key)
    && maps.revpar.annual.has(key)
  ));

  const rows = keys.map((key) => buildTourismRow(key, maps));
  const spain = rows.find((row) => row.key === 'nacional');
  const territories = rows.filter((row) => row.key !== 'nacional');

  if (!spain || !territories.length) {
    throw new Error('No hay datos suficientes para construir Hostelería y turismo.');
  }

  const latestPoint = getLatest(spain.travelersSeries);
  const firstPoint = spain.travelersSeries[0];
  if (!latestPoint || !firstPoint) {
    throw new Error('No hay histórico suficiente para construir Hostelería y turismo.');
  }

  const strongestTravelers = pickExtreme(territories, 'travelersYoYCurrent');
  const strongestOvernights = pickExtreme(territories, 'overnightsYoYCurrent');
  const strongestForeignShare = pickExtreme(territories, 'foreignOvernightsShareCurrent');

  return {
    profile,
    latestPeriod: formatPeriod(latestPoint),
    coverageCopy: `${territories.length} territorios entre comunidades y ciudades autónomas y serie mensual ${firstPoint.year}-${latestPoint.year} de viajeros, pernoctaciones, ADR y RevPAR hotelero.`,
    resolutionCopy: 'La página cruza demanda hotelera, dependencia exterior y monetización por habitación para separar volumen, precio y rentabilidad territorial sin salir de las tablas oficiales del INE.',
    readyStatus: `Lectura lista · último dato disponible: ${formatPeriod(latestPoint)}`,
    signalCards: buildTourismSignalCards(spain),
    insights: [
      `España llega a ${formatPeriod(latestPoint)} con ${formatCompactValue(spain.travelersCurrent, 1)} viajeros hoteleros y ${formatCompactValue(spain.overnightsCurrent, 1)} pernoctaciones. Frente al mismo mes de hace 10 años, los viajeros cambian ${formatSigned(spain.travelersDelta10, 1)}% y las pernoctaciones ${formatSigned(spain.overnightsDelta10, 1)}%.`,
      `${strongestTravelers?.label ?? 'n/d'} lidera el crecimiento anual de viajeros con ${formatNumberOrNd(strongestTravelers?.travelersYoYCurrent, 1, '%')}, mientras ${strongestOvernights?.label ?? 'n/d'} encabeza las pernoctaciones con ${formatNumberOrNd(strongestOvernights?.overnightsYoYCurrent, 1, '%')}. Eso separa territorios donde entra más gente de aquellos donde además se alarga la estancia.`,
      `${strongestForeignShare?.label ?? 'n/d'} es hoy el territorio con mayor peso relativo de pernoctación extranjera (${formatNumberOrNd(strongestForeignShare?.foreignOvernightsShareCurrent, 1, '%')}). A escala nacional, el ADR alcanza ${formatNumberOrNd(spain.adrCurrent, 1, ' €')} y el RevPAR ${formatNumberOrNd(spain.revparCurrent, 1, ' €')}, lo que ayuda a medir no solo afluencia sino conversión real del flujo turístico en ingresos hoteleros.`
    ],
    patternCards: buildTourismPatternCards(territories),
    comparisonDecks: buildTourismComparisonDecks(spain),
    trendChart: buildTourismTrendChart(spain),
    extremesCards: buildTourismExtremesCards(territories),
    detailSection: buildTourismDetailSection(territories),
    axisSection: buildTourismAxisSection(territories),
    methodCards: buildTourismMethodCards(latestPoint, firstPoint, territories.length)
  };
}

export function buildServicesTransportAnalysis({ profile, territorialBusRaw, nationalTransportRaw }) {
  const national = buildNationalTransportMaps(nationalTransportRaw);
  const maps = buildTerritorialBusMaps(territorialBusRaw);
  const keys = [...maps.current.keys()].filter((key) => maps.annual.has(key) && maps.ytd.has(key));
  const baseRows = keys.map((key) => buildTransportRow(key, maps));
  const baseSpain = baseRows.find((row) => row.key === 'nacional');

  if (!baseSpain) {
    throw new Error('No hay datos suficientes para construir Transporte.');
  }

  const rows = baseRows.map((row) => ({
    ...row,
    shareCurrent: row.key === 'nacional' || !Number.isFinite(baseSpain.current) || baseSpain.current === 0
      ? 100
      : (row.current / baseSpain.current) * 100,
    annualGapCurrent: row.key === 'nacional'
      ? 0
      : row.annualCurrent - baseSpain.annualCurrent
  }));

  const spain = rows.find((row) => row.key === 'nacional');
  const territories = rows.filter((row) => row.key !== 'nacional');

  if (!spain || !territories.length) {
    throw new Error('No hay datos suficientes para construir Transporte.');
  }

  const total = getNationalTransportEntry(national, TRANSPORT_NATIONAL_CATEGORIES.total);
  const urban = getNationalTransportEntry(national, TRANSPORT_NATIONAL_CATEGORIES.urban);
  const metro = getNationalTransportEntry(national, TRANSPORT_NATIONAL_CATEGORIES.metro);
  const air = getNationalTransportEntry(national, TRANSPORT_NATIONAL_CATEGORIES.air);
  const latestPoint = getLatest(spain.currentSeries);
  const firstPoint = spain.currentSeries[0];

  if (!latestPoint || !firstPoint) {
    throw new Error('No hay histórico suficiente para construir Transporte.');
  }

  const strongestAnnual = pickExtreme(territories, 'annualCurrent');
  const weakestAnnual = pickExtreme(territories, 'annualCurrent', 'min');
  const highestShare = pickExtreme(territories, 'shareCurrent');
  const busShareUrban = Number.isFinite(spain.current) && Number.isFinite(getLatest(urban.current)?.value) && getLatest(urban.current)?.value
    ? (spain.current / getLatest(urban.current).value) * 100
    : NaN;
  const metroShareUrban = Number.isFinite(getLatest(metro.current)?.value) && Number.isFinite(getLatest(urban.current)?.value) && getLatest(urban.current)?.value
    ? (getLatest(metro.current).value / getLatest(urban.current).value) * 100
    : NaN;

  return {
    profile,
    latestPeriod: formatPeriod(latestPoint),
    coverageCopy: `${territories.length} territorios entre comunidades y ciudades autónomas y serie mensual ${firstPoint.year}-${latestPoint.year} de autobús urbano territorial con contexto nacional por modo.`,
    resolutionCopy: 'La página separa el detalle territorial del autobús urbano del contexto nacional por modos para no mezclar escalas que la API del INE publica en niveles distintos.',
    readyStatus: `Lectura lista · último dato disponible: ${formatPeriod(latestPoint)}`,
    signalCards: buildTransportSignalCards(national, spain),
    insights: [
      `España llega a ${formatPeriod(latestPoint)} con ${formatTransportPassengers(getLatest(total.current)?.value ?? NaN)} en el total de viajeros y ${formatTransportPassengers(spain.current)} en autobús urbano. Dentro del bloque urbano nacional, el autobús pesa ${formatNumberOrNd(busShareUrban, 1, '%')} y el metro ${formatNumberOrNd(metroShareUrban, 1, '%')}.`,
      `El transporte aéreo interior marca ${formatNumberOrNd(getLatest(air.annual)?.value, 1, '%')} anual y el metro ${formatNumberOrNd(getLatest(metro.annual)?.value, 1, '%')}, mientras el autobús urbano nacional cambia ${formatNumberOrNd(spain.annualCurrent, 1, '%')}. Eso ayuda a ver si el tirón del sistema se concentra en movilidad urbana o en trayectos interurbanos.`,
      `${strongestAnnual?.label ?? 'n/d'} lidera hoy el crecimiento territorial del autobús urbano con ${formatNumberOrNd(strongestAnnual?.annualCurrent, 1, '%')}, mientras ${weakestAnnual?.label ?? 'n/d'} muestra la señal más débil con ${formatNumberOrNd(weakestAnnual?.annualCurrent, 1, '%')}. En escala, ${highestShare?.label ?? 'n/d'} concentra la mayor cuota territorial (${formatNumberOrNd(highestShare?.shareCurrent, 1, '%')}) del volumen nacional publicado por el INE.`
    ],
    patternCards: buildTransportPatternCards(territories),
    comparisonDecks: buildTransportComparisonDecks(national, spain),
    trendChart: buildTransportTrendChart(national, spain),
    extremesCards: buildTransportExtremesCards(territories),
    detailSection: buildTransportDetailSection(territories),
    axisSection: buildTransportAxisSection(territories),
    methodCards: buildTransportMethodCards(latestPoint, firstPoint, territories.length)
  };
}
