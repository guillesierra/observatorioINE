import { average, formatNumber, formatSigned, normalizeText } from '../../utils/format.js';

const COMPARISON_YEARS = [5, 10, 15];
const COLORS = {
  dark: '#11110f',
  red: '#c43b2b',
  green: '#1c6a42'
};

const TERRITORY_DEFINITIONS = [
  { label: 'España', patterns: ['total nacional', 'nacional', 'espana'] },
  { label: 'Andalucía', patterns: ['andalucia'] },
  { label: 'Aragón', patterns: ['aragon'] },
  { label: 'Asturias, Principado de', patterns: ['asturias, principado de', 'principado de asturias', 'asturias (principado de)', 'asturias'] },
  { label: 'Balears, Illes', patterns: ['balears, illes', 'illes balears', 'balears (illes)', 'balears'] },
  { label: 'Canarias', patterns: ['canarias'] },
  { label: 'Cantabria', patterns: ['cantabria'] },
  { label: 'Castilla y León', patterns: ['castilla y leon'] },
  { label: 'Castilla-La Mancha', patterns: ['castilla-la mancha', 'castilla la mancha', 'castilla - la mancha'] },
  { label: 'Cataluña', patterns: ['cataluna', 'catalunya'] },
  { label: 'Comunitat Valenciana', patterns: ['comunitat valenciana', 'valencia, comunidad', 'comunidad valenciana'] },
  { label: 'Extremadura', patterns: ['extremadura'] },
  { label: 'Galicia', patterns: ['galicia'] },
  { label: 'Madrid, Comunidad de', patterns: ['madrid, comunidad de', 'comunidad de madrid', 'madrid (comunidad de)', 'madrid'] },
  { label: 'Murcia, Región de', patterns: ['murcia, region de', 'region de murcia', 'murcia (region de)', 'murcia'] },
  { label: 'Navarra, Comunidad Foral de', patterns: ['navarra, comunidad foral de', 'comunidad foral de navarra', 'navarra (comunidad foral de)', 'navarra'] },
  { label: 'País Vasco', patterns: ['pais vasco', 'euskadi'] },
  { label: 'Rioja, La', patterns: ['rioja, la', 'la rioja', 'rioja (la)', 'rioja'] },
  { label: 'Ceuta', patterns: ['ceuta, ciudad autonoma de', 'ceuta'] },
  { label: 'Melilla', patterns: ['melilla, ciudad autonoma de', 'melilla'] }
  ,
  { label: 'Ceuta y Melilla', patterns: ['ceuta y melilla'] }
];

const QUARTER_LABELS = {
  19: 'T1',
  20: 'T2',
  21: 'T3',
  22: 'T4',
  28: 'Año'
};

function getNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : NaN;
}

function getCanonicalTerritoryLabel(value) {
  const normalized = normalizeText(value).replace(/\s+/g, ' ');
  if (!normalized) {
    return null;
  }

  const exact = TERRITORY_DEFINITIONS.find((definition) => definition.patterns.some((pattern) => normalized === pattern));
  if (exact) {
    return exact.label;
  }

  const embedded = TERRITORY_DEFINITIONS.find((definition) => definition.patterns.some((pattern) => {
    return normalized.startsWith(`${pattern}.`)
      || normalized.startsWith(`${pattern},`)
      || normalized.startsWith(`${pattern} `)
      || normalized.includes(` ${pattern}.`)
      || normalized.includes(` ${pattern},`)
      || normalized.endsWith(` ${pattern}`);
  }));

  return embedded?.label ?? null;
}

function getQuarterOrder(slot) {
  if (slot === 28) return 5;
  return slot - 18;
}

function formatQuarterPeriod(point) {
  const quarter = QUARTER_LABELS[point.slot] ?? '';
  return quarter === 'Año' ? String(point.year) : `${point.year} ${quarter}`;
}

function formatQuarterShort(point) {
  const quarter = QUARTER_LABELS[point.slot] ?? '';
  return quarter === 'Año' ? String(point.year) : `${quarter} ${String(point.year).slice(-2)}`;
}

function parseQuarterlyPoints(data) {
  const seen = new Map();

  (data ?? []).forEach((item) => {
    const year = Number(item.Anyo);
    const slot = Number(item.FK_Periodo);
    const value = getNumber(item.Valor);
    if (!Number.isFinite(year) || !Number.isFinite(slot) || !Number.isFinite(value)) {
      return;
    }

    const key = `${year}-${slot}`;
    seen.set(key, { year, slot, key, value });
  });

  return [...seen.values()]
    .sort((left, right) => {
      if (left.year !== right.year) return left.year - right.year;
      return getQuarterOrder(left.slot) - getQuarterOrder(right.slot);
    })
    .map((point) => ({
      ...point,
      periodLabel: formatQuarterPeriod(point),
      shortLabel: formatQuarterShort(point)
    }));
}

function parseAnnualPoints(data) {
  const seen = new Map();

  (data ?? []).forEach((item) => {
    const yearMatch = String(item.NombrePeriodo ?? item.Anyo ?? '').match(/\b(19|20)\d{2}\b/u);
    const year = yearMatch ? Number(yearMatch[0]) : Number(item.Anyo);
    const value = getNumber(item.Valor);
    if (!Number.isFinite(year) || !Number.isFinite(value)) {
      return;
    }

    seen.set(year, { year, key: String(year), value });
  });

  return [...seen.values()]
    .sort((left, right) => left.year - right.year)
    .map((point) => ({
      ...point,
      periodLabel: String(point.year),
      shortLabel: String(point.year)
    }));
}

function last(array) {
  return array[array.length - 1] ?? null;
}

function getLookup(points, keyBuilder = (point) => point.key) {
  return new Map((points ?? []).map((point) => [keyBuilder(point), point]));
}

function getQuarterlySnapshot(points) {
  const latest = last(points);
  const lookup = getLookup(points);
  const current = latest?.value ?? NaN;

  return {
    latest,
    points,
    lookup,
    current,
    compare5: latest ? lookup.get(`${latest.year - 5}-${latest.slot}`)?.value ?? NaN : NaN,
    compare10: latest ? lookup.get(`${latest.year - 10}-${latest.slot}`)?.value ?? NaN : NaN,
    compare15: latest ? lookup.get(`${latest.year - 15}-${latest.slot}`)?.value ?? NaN : NaN,
    average: average((points ?? []).map((point) => point.value)),
    sparklineValues: (points ?? []).slice(-12).map((point) => point.value)
  };
}

function getAnnualSnapshot(points) {
  const latest = last(points);
  const lookup = getLookup(points, (point) => point.year);
  const current = latest?.value ?? NaN;

  return {
    latest,
    points,
    lookup,
    current,
    compare5: latest ? lookup.get(latest.year - 5)?.value ?? NaN : NaN,
    compare10: latest ? lookup.get(latest.year - 10)?.value ?? NaN : NaN,
    compare15: latest ? lookup.get(latest.year - 15)?.value ?? NaN : NaN,
    average: average((points ?? []).map((point) => point.value)),
    sparklineValues: (points ?? []).slice(-12).map((point) => point.value)
  };
}

function getComparisonStep(label, point, value, digits = 1, unit = '%') {
  return {
    label,
    value,
    digits,
    unit,
    period: point?.periodLabel ?? 'n/d',
    current: label === 'Actual',
    unavailable: !Number.isFinite(value)
  };
}

function getQuarterDeck(title, eyebrow, pill, snapshot, digits, note, unit = '%') {
  return {
    title,
    eyebrow,
    pill,
    note,
    steps: [
      getComparisonStep('Actual', snapshot.latest, snapshot.current, digits, unit),
      getComparisonStep('Hace 5 años', snapshot.lookup.get(`${snapshot.latest.year - 5}-${snapshot.latest.slot}`), snapshot.compare5, digits, unit),
      getComparisonStep('Hace 10 años', snapshot.lookup.get(`${snapshot.latest.year - 10}-${snapshot.latest.slot}`), snapshot.compare10, digits, unit),
      getComparisonStep('Hace 15 años', snapshot.lookup.get(`${snapshot.latest.year - 15}-${snapshot.latest.slot}`), snapshot.compare15, digits, unit)
    ]
  };
}

function getAnnualDeck(title, eyebrow, pill, snapshot, digits, note, unit = '%') {
  return {
    title,
    eyebrow,
    pill,
    note,
    steps: [
      getComparisonStep('Actual', snapshot.latest, snapshot.current, digits, unit),
      getComparisonStep('Hace 5 años', snapshot.lookup.get(snapshot.latest.year - 5), snapshot.compare5, digits, unit),
      getComparisonStep('Hace 10 años', snapshot.lookup.get(snapshot.latest.year - 10), snapshot.compare10, digits, unit),
      getComparisonStep('Hace 15 años', snapshot.lookup.get(snapshot.latest.year - 15), snapshot.compare15, digits, unit)
    ]
  };
}

function getShortHistoryDeck(title, eyebrow, pill, snapshot, digits, note, unit = '%') {
  const firstPoint = snapshot.points[0] ?? null;

  return {
    title,
    eyebrow,
    pill,
    note,
    steps: [
      getComparisonStep('Actual', snapshot.latest, snapshot.current, digits, unit),
      {
        label: 'Inicio de serie',
        value: firstPoint?.value ?? NaN,
        digits,
        unit,
        period: firstPoint?.periodLabel ?? 'n/d',
        current: false,
        unavailable: !Number.isFinite(firstPoint?.value)
      },
      getComparisonStep('Hace 5 años', null, NaN, digits, unit),
      getComparisonStep('Hace 10 años', null, NaN, digits, unit),
      getComparisonStep('Hace 15 años', null, NaN, digits, unit)
    ]
  };
}

function maxBy(items, selector) {
  return (items ?? []).reduce((best, item) => {
    if (!item) return best;
    const value = selector(item);
    if (!Number.isFinite(value)) return best;
    if (!best || value > selector(best)) return item;
    return best;
  }, null);
}

function minBy(items, selector) {
  return (items ?? []).reduce((best, item) => {
    if (!item) return best;
    const value = selector(item);
    if (!Number.isFinite(value)) return best;
    if (!best || value < selector(best)) return item;
    return best;
  }, null);
}

function unique(items) {
  return [...new Set(items.filter(Boolean))];
}

function indexSeries(points) {
  const base = points.find((point) => Number.isFinite(point.value))?.value;
  if (!Number.isFinite(base) || base === 0) {
    return points.map(() => NaN);
  }
  return points.map((point) => (Number.isFinite(point.value) ? (point.value / base) * 100 : NaN));
}

function buildQuarterTrendChart(ariaLabel, seriesDefinitions, options = {}) {
  const baseSeries = seriesDefinitions[0]?.points ?? [];
  return {
    ariaLabel,
    labels: baseSeries.map((point) => point.shortLabel),
    digits: 1,
    xLabel: options.xLabel ?? 'Trimestre',
    yLabel: options.yLabel ?? 'Valor',
    series: seriesDefinitions.map((series) => ({
      label: series.label,
      color: series.color,
      values: series.points.map((point) => point.value)
    }))
  };
}

function buildAnnualTrendChart(ariaLabel, seriesDefinitions, digits = 1, options = {}) {
  const baseSeries = seriesDefinitions[0]?.points ?? [];
  return {
    ariaLabel,
    labels: baseSeries.map((point) => point.shortLabel),
    digits,
    xLabel: options.xLabel ?? 'Año',
    yLabel: options.yLabel ?? 'Valor',
    series: seriesDefinitions.map((series) => ({
      label: series.label,
      color: series.color,
      values: series.points.map((point) => point.value)
    }))
  };
}

function parseEpaTerritorySeries(raw, metricPattern) {
  const map = new Map();

  (raw ?? []).forEach((item) => {
    const normalized = normalizeText(item.Nombre);
    if (!normalized.includes(metricPattern) || !normalized.includes('ambos sexos')) {
      return;
    }

    if (!(normalized.includes('16 y mas anos') || normalized.includes('todas las edades'))) {
      return;
    }

    const territory = getCanonicalTerritoryLabel(item.Nombre);
    if (!territory) {
      return;
    }

    const points = parseQuarterlyPoints(item.Data);
    if (points.length) {
      map.set(territory, points);
    }
  });

  return map;
}

function parseLaborCostSeries(raw, measurePattern) {
  const map = new Map();

  (raw ?? []).forEach((item) => {
    const normalized = normalizeText(item.Nombre);
    if (!normalized.includes('industria, construccion y servicios')) {
      return;
    }

    if (!normalized.includes(measurePattern)) {
      return;
    }

    const territory = getCanonicalTerritoryLabel(item.Nombre);
    if (!territory) {
      return;
    }

    const points = parseQuarterlyPoints(item.Data);
    if (points.length) {
      map.set(territory, points);
    }
  });

  return map;
}

function parseOvertimeSeries(raw) {
  const map = new Map();

  (raw ?? []).forEach((item) => {
    const territory = getCanonicalTerritoryLabel(item.Nombre);
    if (!territory) {
      return;
    }

    const points = parseQuarterlyPoints(item.Data);
    if (points.length) {
      map.set(territory, points);
    }
  });

  return map;
}

function parseDisabilityTerritory(prevalenceRaw, territoryRaw) {
  const map = new Map();

  function ensure(territory) {
    if (!map.has(territory)) {
      map.set(territory, {});
    }
    return map.get(territory);
  }

  (prevalenceRaw ?? []).forEach((item) => {
    const parts = String(item.Nombre).split(',').map((part) => part.trim());
    const territory = getCanonicalTerritoryLabel(parts.slice(0, -1).join(', '));
    const metric = normalizeText(parts.at(-1));
    if (!territory || !metric) {
      return;
    }

    const target = ensure(territory);
    const points = parseAnnualPoints(item.Data);
    if (!points.length) {
      return;
    }

    if (metric === 'personas con discapacidad') {
      target.disabledPopulation = points;
    } else if (metric === 'porcentaje horizontal: personas con discapacidad') {
      target.prevalenceShare = points;
    }
  });

  (territoryRaw ?? []).forEach((item) => {
    const parts = String(item.Nombre).split(',').map((part) => part.trim());
    const territory = getCanonicalTerritoryLabel(parts.slice(0, -2).join(', '));
    const category = normalizeText(parts.at(-2));
    const metric = normalizeText(parts.at(-1));
    if (!territory || !category || !metric) {
      return;
    }

    const target = ensure(territory);
    const points = parseAnnualPoints(item.Data);
    if (!points.length) {
      return;
    }

    if (category === 'activos' && metric === 'personas con discapacidad') {
      target.activeDisabledCount = points;
    } else if (category === 'activos' && metric === 'porcentaje vertical: personas con discapacidad') {
      target.activityRateDisabled = points;
    } else if (category === 'activos' && metric === 'porcentaje vertical: personas sin discapacidad') {
      target.activityRateNonDisabled = points;
    }
  });

  return map;
}

function parseDisabilityRates(raw) {
  const map = new Map();

  (raw ?? []).forEach((item) => {
    const parts = String(item.Nombre).split(',').map((part) => part.trim());
    if (parts.length < 3) {
      return;
    }

    const scope = parts[0];
    const metric = normalizeText(parts[1]);
    const group = normalizeText(parts[2].replace(/^Tasa:\s*/u, ''));
    const key = `${scope}|${metric}|${group}`;
    const points = parseAnnualPoints(item.Data);
    if (points.length) {
      map.set(key, points);
    }
  });

  return map;
}

function buildLaborActivityRows(activitySeries, employmentSeries, unemploymentSeries) {
  const territories = unique([
    ...activitySeries.keys(),
    ...employmentSeries.keys(),
    ...unemploymentSeries.keys()
  ]).filter((territory) => territory !== 'España');

  return territories.map((territory) => {
    const activity = getQuarterlySnapshot(activitySeries.get(territory) ?? []);
    const employment = getQuarterlySnapshot(employmentSeries.get(territory) ?? []);
    const unemployment = getQuarterlySnapshot(unemploymentSeries.get(territory) ?? []);

    return {
      label: territory,
      activity,
      employment,
      unemployment,
      activityCurrent: activity.current,
      employmentCurrent: employment.current,
      unemploymentCurrent: unemployment.current,
      employmentDelta5: employment.current - employment.compare5,
      employmentDelta15: employment.current - employment.compare15,
      unemploymentDelta5: unemployment.current - unemployment.compare5,
      unemploymentDelta15: unemployment.current - unemployment.compare15,
      tensionScore: unemployment.current + Math.max(activity.current - employment.current, 0),
      activationEfficiency: activity.current ? (employment.current / activity.current) * 100 : NaN
    };
  }).filter((row) => Number.isFinite(row.activityCurrent) && Number.isFinite(row.employmentCurrent) && Number.isFinite(row.unemploymentCurrent));
}

function buildLaborCostsRows(totalCostSeries, salaryCostSeries, hourCostSeries, otherCostSeries) {
  const territories = unique([
    ...totalCostSeries.keys(),
    ...salaryCostSeries.keys(),
    ...hourCostSeries.keys(),
    ...otherCostSeries.keys()
  ]).filter((territory) => territory !== 'España');

  return territories.map((territory) => {
    const total = getQuarterlySnapshot(totalCostSeries.get(territory) ?? []);
    const salary = getQuarterlySnapshot(salaryCostSeries.get(territory) ?? []);
    const hour = getQuarterlySnapshot(hourCostSeries.get(territory) ?? []);
    const other = getQuarterlySnapshot(otherCostSeries.get(territory) ?? []);

    return {
      label: territory,
      total,
      salary,
      hour,
      other,
      totalCurrent: total.current,
      hourCurrent: hour.current,
      salaryShareCurrent: total.current ? (salary.current / total.current) * 100 : NaN,
      otherShareCurrent: total.current ? (other.current / total.current) * 100 : NaN,
      totalDelta5: total.current - total.compare5,
      totalDelta15: total.current - total.compare15,
      hourDelta15: hour.current - hour.compare15
    };
  }).filter((row) => Number.isFinite(row.totalCurrent) && Number.isFinite(row.hourCurrent));
}

function buildDisabilityRows(territorySeries) {
  return [...territorySeries.entries()]
    .filter(([territory]) => territory !== 'España')
    .map(([territory, entry]) => {
      const prevalence = getAnnualSnapshot(entry.prevalenceShare ?? []);
      const population = getAnnualSnapshot(entry.disabledPopulation ?? []);
      const activityDisabled = getAnnualSnapshot(entry.activityRateDisabled ?? []);
      const activityNonDisabled = getAnnualSnapshot(entry.activityRateNonDisabled ?? []);

      return {
        label: territory,
        prevalence,
        population,
        activityDisabled,
        activityNonDisabled,
        prevalenceCurrent: prevalence.current,
        disabledPopulationCurrent: population.current,
        activityDisabledCurrent: activityDisabled.current,
        activityNonDisabledCurrent: activityNonDisabled.current,
        activityGapCurrent: activityNonDisabled.current - activityDisabled.current,
        prevalenceDeltaStart: prevalence.current - (entry.prevalenceShare?.[0]?.value ?? NaN)
      };
    })
    .filter((row) => Number.isFinite(row.prevalenceCurrent) && Number.isFinite(row.activityDisabledCurrent));
}

function buildOtherRows(seriesMap) {
  return [...seriesMap.entries()]
    .filter(([territory]) => territory !== 'España')
    .map(([territory, points]) => {
      const snapshot = getQuarterlySnapshot(points);
      return {
        label: territory,
        snapshot,
        current: snapshot.current,
        delta5: snapshot.current - snapshot.compare5,
        delta10: snapshot.current - snapshot.compare10,
        delta15: snapshot.current - snapshot.compare15,
        volatility: Math.max(...points.map((point) => point.value)) - Math.min(...points.map((point) => point.value))
      };
    })
    .filter((row) => Number.isFinite(row.current));
}

export function buildLaborActivityAnalysis({ profile, activityRaw, employmentRaw, unemploymentRaw }) {
  const activitySeries = parseEpaTerritorySeries(activityRaw, 'tasa de actividad');
  const employmentSeries = parseEpaTerritorySeries(employmentRaw, 'tasa de empleo de la poblacion');
  const unemploymentSeries = parseEpaTerritorySeries(unemploymentRaw, 'tasa de paro de la poblacion');

  const spainActivity = getQuarterlySnapshot(activitySeries.get('España') ?? []);
  const spainEmployment = getQuarterlySnapshot(employmentSeries.get('España') ?? []);
  const spainUnemployment = getQuarterlySnapshot(unemploymentSeries.get('España') ?? []);
  const rows = buildLaborActivityRows(activitySeries, employmentSeries, unemploymentSeries);

  if (!rows.length || !spainActivity.latest || !spainEmployment.latest || !spainUnemployment.latest) {
    throw new Error('No se han encontrado suficientes series EPA para construir el módulo.');
  }

  const highestEmployment = maxBy(rows, (row) => row.employmentCurrent);
  const lowestUnemployment = minBy(rows, (row) => row.unemploymentCurrent);
  const highestActivity = maxBy(rows, (row) => row.activityCurrent);
  const highestTension = maxBy(rows, (row) => row.tensionScore);
  const strongestEmploymentGain = maxBy(rows, (row) => row.employmentDelta15);
  const strongestUnemploymentDrop = minBy(rows, (row) => row.unemploymentDelta15);
  const unemploymentSpread = maxBy(rows, (row) => row.unemploymentCurrent).unemploymentCurrent - minBy(rows, (row) => row.unemploymentCurrent).unemploymentCurrent;
  const latestPeriod = spainActivity.latest.periodLabel;

  return {
    profile,
    latestPeriod,
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
    readyStatus: `Lectura lista · EPA ${latestPeriod}`,
    signalCards: [
      {
        label: 'Mayor empleo',
        value: highestEmployment.employmentCurrent,
        valueDisplay: highestEmployment.label,
        delta: highestEmployment.employmentCurrent - spainEmployment.current,
        deltaText: `${formatSigned(highestEmployment.employmentCurrent - spainEmployment.current)} pp vs España`,
        note: `${formatNumber(highestEmployment.employmentCurrent)}% de empleo con paro del ${formatNumber(highestEmployment.unemploymentCurrent)}%.`,
        period: latestPeriod,
        sparklineValues: highestEmployment.employment.sparklineValues,
        sparklineColor: COLORS.green
      },
      {
        label: 'Menor paro',
        value: lowestUnemployment.unemploymentCurrent,
        valueDisplay: lowestUnemployment.label,
        delta: spainUnemployment.current - lowestUnemployment.unemploymentCurrent,
        deltaText: `${formatSigned(spainUnemployment.current - lowestUnemployment.unemploymentCurrent)} pp mejor que España`,
        note: `${formatNumber(lowestUnemployment.unemploymentCurrent)}% de paro en el último trimestre.`,
        period: latestPeriod,
        sparklineValues: lowestUnemployment.unemployment.sparklineValues,
        sparklineColor: COLORS.red
      },
      {
        label: 'Mayor actividad',
        value: highestActivity.activityCurrent,
        valueDisplay: highestActivity.label,
        delta: highestActivity.activityCurrent - highestActivity.activity.compare15,
        deltaText: `${formatSigned(highestActivity.activityCurrent - highestActivity.activity.compare15)} pp vs 15 años`,
        note: `${formatNumber(highestActivity.activityCurrent)}% de actividad con eficiencia de empleo del ${formatNumber(highestActivity.activationEfficiency)}%.`,
        period: latestPeriod,
        sparklineValues: highestActivity.activity.sparklineValues,
        sparklineColor: COLORS.dark
      },
      {
        label: 'Brecha territorial',
        value: unemploymentSpread,
        delta: unemploymentSpread,
        deltaText: `${formatNumber(unemploymentSpread)} pp`,
        note: `Diferencia entre la comunidad con más paro y la comunidad con menos paro en ${latestPeriod}.`,
        period: latestPeriod,
        sparklineValues: unemploymentSeries.get('España')?.slice(-12).map((point) => point.value) ?? [],
        sparklineColor: COLORS.red
      }
    ],
    insights: [
      `España llega a ${latestPeriod} con ${formatNumber(spainEmployment.current)}% de empleo, ${formatNumber(spainActivity.current)}% de actividad y ${formatNumber(spainUnemployment.current)}% de paro. Frente al mismo trimestre de hace 15 años el empleo sube ${formatSigned(spainEmployment.current - spainEmployment.compare15)} puntos y el paro cae ${formatSigned(spainUnemployment.current - spainUnemployment.compare15)} puntos.`,
      `${highestEmployment.label} lidera la tasa de empleo y ${lowestUnemployment.label} presenta el paro más bajo. No siempre coinciden: ese desacople sirve para detectar territorios donde el mercado laboral es fuerte por nivel y otros donde lo es por menor tensión relativa.`,
      `${highestTension.label} sigue siendo el caso más tenso porque combina ${formatNumber(highestTension.activityCurrent)}% de actividad con ${formatNumber(highestTension.unemploymentCurrent)}% de paro. En el lado positivo, ${strongestEmploymentGain.label} es la comunidad que más mejora el empleo frente a hace 15 años.`
    ],
    patternCards: [
      {
        title: 'Tensión persistente',
        valueDisplay: highestTension.label,
        delta: highestTension.unemploymentCurrent - spainUnemployment.current,
        deltaText: `${formatSigned(highestTension.unemploymentCurrent - spainUnemployment.current)} pp de paro`,
        note: 'Actividad relativamente alta que no se traduce en un ajuste equivalente del paro.'
      },
      {
        title: 'Mayor mejora de empleo',
        value: strongestEmploymentGain.employmentDelta15,
        unit: '%',
        delta: strongestEmploymentGain.employmentDelta15,
        deltaText: `${formatSigned(strongestEmploymentGain.employmentDelta15)} pp`,
        note: `${strongestEmploymentGain.label} es la comunidad que más gana frente al mismo trimestre de hace 15 años.`
      },
      {
        title: 'Mayor caída del paro',
        value: strongestUnemploymentDrop.unemploymentDelta15,
        unit: '%',
        delta: -strongestUnemploymentDrop.unemploymentDelta15,
        deltaText: `${formatSigned(strongestUnemploymentDrop.unemploymentDelta15)} pp`,
        note: `${strongestUnemploymentDrop.label} es donde más cae el paro respecto a hace 15 años.`
      },
      {
        title: 'Conversión en empleo',
        value: maxBy(rows, (row) => row.activationEfficiency).activationEfficiency,
        unit: '%',
        delta: maxBy(rows, (row) => row.activationEfficiency).activationEfficiency - average(rows.map((row) => row.activationEfficiency)),
        deltaText: `${maxBy(rows, (row) => row.activationEfficiency).label}`,
        note: 'Porcentaje de la población activa que ya está ocupada en el último trimestre.'
      }
    ],
    comparisonDecks: [
      getQuarterDeck(
        'Actividad de España',
        'EPA · participación',
        latestPeriod,
        spainActivity,
        1,
        `La actividad actual cambia ${formatSigned(spainActivity.current - spainActivity.compare5)} puntos frente a hace 5 años y ${formatSigned(spainActivity.current - spainActivity.compare15)} frente a hace 15 años.`
      ),
      getQuarterDeck(
        'Empleo de España',
        'EPA · ocupación',
        latestPeriod,
        spainEmployment,
        1,
        `El empleo nacional gana ${formatSigned(spainEmployment.current - spainEmployment.compare10)} puntos respecto al mismo trimestre de hace 10 años.`
      ),
      getQuarterDeck(
        'Paro de España',
        'EPA · tensión',
        latestPeriod,
        spainUnemployment,
        1,
        `El paro cae ${formatSigned(spainUnemployment.current - spainUnemployment.compare15)} puntos frente al mismo trimestre de hace 15 años.`
      )
    ],
    trendChart: buildQuarterTrendChart('Evolución trimestral de actividad, empleo y paro en España', [
      { label: 'Actividad', color: COLORS.dark, points: activitySeries.get('España') ?? [] },
      { label: 'Empleo', color: COLORS.green, points: employmentSeries.get('España') ?? [] },
      { label: 'Paro', color: COLORS.red, points: unemploymentSeries.get('España') ?? [] }
    ], {
      yLabel: 'Tasa (%)'
    }),
    extremesCards: [
      {
        title: 'Mayor empleo actual',
        value: highestEmployment.employmentCurrent,
        unit: '%',
        delta: highestEmployment.employmentCurrent - spainEmployment.current,
        deltaText: highestEmployment.label,
        note: `Ventaja de ${formatNumber(highestEmployment.employmentCurrent - spainEmployment.current)} puntos sobre la media nacional.`
      },
      {
        title: 'Menor paro actual',
        value: lowestUnemployment.unemploymentCurrent,
        unit: '%',
        delta: spainUnemployment.current - lowestUnemployment.unemploymentCurrent,
        deltaText: lowestUnemployment.label,
        note: 'El nivel más bajo de paro del mapa autonómico en el último trimestre.'
      },
      {
        title: 'Mejor avance del empleo',
        value: strongestEmploymentGain.employmentDelta15,
        unit: '%',
        delta: strongestEmploymentGain.employmentDelta15,
        deltaText: strongestEmploymentGain.label,
        note: 'Ganancia frente al mismo trimestre de hace 15 años.'
      },
      {
        title: 'Caso más tensionado',
        value: highestTension.unemploymentCurrent,
        unit: '%',
        delta: highestTension.unemploymentCurrent - spainUnemployment.current,
        deltaText: highestTension.label,
        note: 'Alta participación con una tensión laboral todavía muy por encima del promedio.'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'employmentCurrent', label: 'Empleo', digits: 1 },
          { key: 'unemploymentCurrent', label: 'Paro', digits: 1 },
          { key: 'activityCurrent', label: 'Actividad', digits: 1 },
          { key: 'employmentDelta5', label: 'Empleo 5a', digits: 1, signed: true },
          { key: 'unemploymentDelta15', label: 'Paro 15a', digits: 1, signed: true }
        ],
        rows: rows
          .slice()
          .sort((left, right) => right.employmentCurrent - left.employmentCurrent),
        note: 'Valores en puntos porcentuales. Las columnas 5a y 15a comparan el mismo trimestre de la EPA.'
      },
      ranking: {
        items: rows
          .slice()
          .sort((left, right) => right.employmentCurrent - left.employmentCurrent)
          .slice(0, 12)
          .map((row) => ({
            label: row.label,
            value: row.employmentCurrent,
            digits: 1,
            unit: '%',
            metaPrimary: `Paro ${formatNumber(row.unemploymentCurrent)}%`,
            metaSecondary: `Actividad ${formatNumber(row.activityCurrent)}%`,
            metaTertiary: `5a ${formatSigned(row.employmentDelta5)} pp`,
            metaQuaternary: `15a ${formatSigned(row.employmentDelta15)} pp`
          }))
      }
    },
    axisSection: {
      ranking: {
        items: rows
          .slice()
          .sort((left, right) => right.employmentDelta15 - left.employmentDelta15)
          .slice(0, 12)
          .map((row) => ({
            label: row.label,
            value: Math.max(row.employmentDelta15, 0),
            valueDisplay: `${formatSigned(row.employmentDelta15)} pp`,
            metaPrimary: `Empleo ${formatNumber(row.employmentCurrent)}%`,
            metaSecondary: `Paro ${formatNumber(row.unemploymentCurrent)}%`,
            fillMode: 'neutral'
          }))
      },
      cards: [
        {
          title: 'Mayor mejora a 15 años',
          value: strongestEmploymentGain.employmentDelta15,
          unit: '%',
          delta: strongestEmploymentGain.employmentDelta15,
          deltaText: strongestEmploymentGain.label,
          note: 'Territorio con mayor avance de la tasa de empleo frente a 2010.'
        },
        {
          title: 'Menor mejora del paro',
          value: highestTension.unemploymentCurrent,
          unit: '%',
          delta: highestTension.unemploymentCurrent - spainUnemployment.current,
          deltaText: highestTension.label,
          note: 'La tensión laboral sigue elevada pese a la mejora agregada del ciclo.'
        },
        {
          title: 'Mayor eficiencia laboral',
          value: maxBy(rows, (row) => row.activationEfficiency).activationEfficiency,
          unit: '%',
          delta: maxBy(rows, (row) => row.activationEfficiency).activationEfficiency - average(rows.map((row) => row.activationEfficiency)),
          deltaText: maxBy(rows, (row) => row.activationEfficiency).label,
          note: 'Proporción de activos que ya están ocupados en el territorio líder.'
        },
        {
          title: 'Mayor actividad actual',
          value: highestActivity.activityCurrent,
          unit: '%',
          delta: highestActivity.activityCurrent - spainActivity.current,
          deltaText: highestActivity.label,
          note: 'La participación laboral más alta del mapa autonómico.'
        }
      ]
    },
    methodCards: [
      {
        title: 'Qué detecta',
        items: [
          'Territorios con mejor nivel actual de empleo y menor paro',
          'Casos de alta actividad con tensión laboral persistente',
          'Mejoras a 5, 10 y 15 años sin mezclar estacionalidad',
          'Convergencia y divergencia frente a España'
        ]
      },
      {
        title: 'Cómo se lee',
        items: [
          'La referencia histórica usa siempre el mismo trimestre',
          'Las tarjetas mezclan nivel actual y cambio acumulado',
          'La matriz territorial separa empleo, paro y actividad',
          'Los rankings priorizan patrón y no solo tamaño absoluto'
        ]
      }
    ]
  };
}

export function buildLaborCostsAnalysis({ profile, costRaw, hourRaw }) {
  const totalCostSeries = parseLaborCostSeries(costRaw, 'coste laboral total');
  const salaryCostSeries = parseLaborCostSeries(costRaw, 'coste salarial total');
  const otherCostSeries = parseLaborCostSeries(costRaw, 'otros costes');
  const hourCostSeries = parseLaborCostSeries(hourRaw, 'coste laboral total por hora');

  const spainTotal = getQuarterlySnapshot(totalCostSeries.get('España') ?? []);
  const spainSalary = getQuarterlySnapshot(salaryCostSeries.get('España') ?? []);
  const spainOther = getQuarterlySnapshot(otherCostSeries.get('España') ?? []);
  const spainHour = getQuarterlySnapshot(hourCostSeries.get('España') ?? []);
  const rows = buildLaborCostsRows(totalCostSeries, salaryCostSeries, hourCostSeries, otherCostSeries);

  if (!rows.length || !spainTotal.latest || !spainHour.latest) {
    throw new Error('No se han encontrado suficientes series de costes laborales para construir el módulo.');
  }

  const highestTotal = maxBy(rows, (row) => row.totalCurrent);
  const highestHour = maxBy(rows, (row) => row.hourCurrent);
  const highestSalaryShare = maxBy(rows, (row) => row.salaryShareCurrent);
  const highestOtherShare = maxBy(rows, (row) => row.otherShareCurrent);
  const strongestGrowth = maxBy(rows, (row) => row.totalDelta15);
  const spread = maxBy(rows, (row) => row.totalCurrent).totalCurrent - minBy(rows, (row) => row.totalCurrent).totalCurrent;
  const latestPeriod = spainTotal.latest.periodLabel;
  const spainSalaryShare = spainTotal.current ? (spainSalary.current / spainTotal.current) * 100 : NaN;

  return {
    profile,
    latestPeriod,
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
    readyStatus: `Lectura lista · costes ${latestPeriod}`,
    signalCards: [
      {
        label: 'Mayor coste total',
        valueDisplay: highestTotal.label,
        delta: highestTotal.totalCurrent - spainTotal.current,
        deltaText: `${formatSigned(highestTotal.totalCurrent - spainTotal.current)} € vs España`,
        note: `${formatNumber(highestTotal.totalCurrent, 2)} € por trabajador en el último trimestre.`,
        period: latestPeriod,
        sparklineValues: highestTotal.total.sparklineValues,
        sparklineColor: COLORS.dark
      },
      {
        label: 'Mayor coste por hora',
        valueDisplay: highestHour.label,
        delta: highestHour.hourCurrent - spainHour.current,
        deltaText: `${formatSigned(highestHour.hourCurrent - spainHour.current, 2)} € vs España`,
        note: `${formatNumber(highestHour.hourCurrent, 2)} € por hora efectiva.`,
        period: latestPeriod,
        sparklineValues: highestHour.hour.sparklineValues,
        sparklineColor: COLORS.red
      },
      {
        label: 'Mayor peso salarial',
        value: highestSalaryShare.salaryShareCurrent,
        valueDisplay: highestSalaryShare.label,
        delta: highestSalaryShare.salaryShareCurrent - spainSalaryShare,
        deltaText: `${formatSigned(highestSalaryShare.salaryShareCurrent - spainSalaryShare)} pp vs España`,
        note: `${formatNumber(highestSalaryShare.salaryShareCurrent)}% del coste total se concentra en salario.`,
        period: latestPeriod,
        sparklineValues: highestSalaryShare.salary.sparklineValues,
        sparklineColor: COLORS.green
      },
      {
        label: 'Brecha territorial',
        value: spread,
        delta: spread,
        deltaText: `${formatNumber(spread, 2)} €`,
        note: 'Diferencia entre la comunidad con mayor y menor coste laboral por trabajador.',
        period: latestPeriod,
        sparklineValues: totalCostSeries.get('España')?.slice(-12).map((point) => point.value) ?? [],
        sparklineColor: COLORS.dark
      }
    ],
    insights: [
      `España llega a ${latestPeriod} con ${formatNumber(spainTotal.current, 2)} € de coste laboral total por trabajador y ${formatNumber(spainHour.current, 2)} € por hora. Frente al mismo trimestre de hace 15 años el coste total sube ${formatSigned(spainTotal.current - spainTotal.compare15, 2)} €.`,
      `${highestTotal.label} encabeza el coste por trabajador y ${highestHour.label} lidera la intensidad por hora. Cuando ambas posiciones no coinciden, lo que aparece es una diferencia de estructura laboral, jornada o composición sectorial difícil de ver en un listado plano.`,
      `${strongestGrowth.label} es el territorio que más encarece su coste total frente a hace 15 años, mientras que ${highestOtherShare.label} destaca por el mayor peso relativo de costes no salariales.`
    ],
    patternCards: [
      {
        title: 'Mayor encarecimiento a 15 años',
        value: strongestGrowth.totalDelta15,
        unit: '€',
        delta: strongestGrowth.totalDelta15,
        deltaText: strongestGrowth.label,
        note: 'Aumento del coste laboral total por trabajador frente al mismo trimestre de hace 15 años.'
      },
      {
        title: 'Prima horaria máxima',
        value: highestHour.hourCurrent,
        unit: '€',
        delta: highestHour.hourCurrent - spainHour.current,
        deltaText: highestHour.label,
        note: 'Máxima intensidad del coste por hora efectiva en el mapa autonómico.'
      },
      {
        title: 'Mayor peso de otros costes',
        value: highestOtherShare.otherShareCurrent,
        unit: '%',
        delta: highestOtherShare.otherShareCurrent - average(rows.map((row) => row.otherShareCurrent)),
        deltaText: highestOtherShare.label,
        note: 'Señal de estructura no salarial relativamente más pesada.'
      },
      {
        title: 'Cuota salarial en España',
        value: spainSalaryShare,
        unit: '%',
        delta: spainSalaryShare - (spainTotal.compare15 ? (spainSalary.compare15 / spainTotal.compare15) * 100 : NaN),
        deltaText: `${formatSigned(spainSalaryShare - (spainTotal.compare15 ? (spainSalary.compare15 / spainTotal.compare15) * 100 : NaN))} pp`,
        note: 'Peso del salario total dentro del coste laboral total nacional.'
      }
    ],
    comparisonDecks: [
      getQuarterDeck(
        'Coste laboral total de España',
        'ETCL · por trabajador',
        latestPeriod,
        spainTotal,
        2,
        `El coste total actual supera en ${formatSigned(spainTotal.current - spainTotal.compare5, 2)} € al mismo trimestre de hace 5 años.`,
        '€'
      ),
      getQuarterDeck(
        'Coste por hora de España',
        'ETCL · por hora',
        latestPeriod,
        spainHour,
        2,
        `La intensidad horaria gana ${formatSigned(spainHour.current - spainHour.compare15, 2)} € frente a hace 15 años.`,
        '€'
      ),
      {
        title: 'Peso salarial en España',
        eyebrow: 'ETCL · composición',
        pill: latestPeriod,
        note: `La cuota salarial actual es del ${formatNumber(spainSalaryShare)}% del coste total.`,
        steps: [
          {
            label: 'Actual',
            value: spainSalaryShare,
            digits: 1,
            unit: '%',
            period: latestPeriod,
            current: true
          },
          {
            label: 'Hace 5 años',
            value: spainTotal.compare5 ? (spainSalary.compare5 / spainTotal.compare5) * 100 : NaN,
            digits: 1,
            unit: '%',
            period: `${spainTotal.latest.year - 5} ${QUARTER_LABELS[spainTotal.latest.slot]}`,
            unavailable: !Number.isFinite(spainTotal.compare5)
          },
          {
            label: 'Hace 10 años',
            value: spainTotal.compare10 ? (spainSalary.compare10 / spainTotal.compare10) * 100 : NaN,
            digits: 1,
            unit: '%',
            period: `${spainTotal.latest.year - 10} ${QUARTER_LABELS[spainTotal.latest.slot]}`,
            unavailable: !Number.isFinite(spainTotal.compare10)
          },
          {
            label: 'Hace 15 años',
            value: spainTotal.compare15 ? (spainSalary.compare15 / spainTotal.compare15) * 100 : NaN,
            digits: 1,
            unit: '%',
            period: `${spainTotal.latest.year - 15} ${QUARTER_LABELS[spainTotal.latest.slot]}`,
            unavailable: !Number.isFinite(spainTotal.compare15)
          }
        ]
      }
    ],
    trendChart: buildQuarterTrendChart('Trayectoria indexada del coste laboral en España', [
      { label: 'Coste total', color: COLORS.dark, points: (spainTotal.points ?? []).map((point, index) => ({ ...point, value: indexSeries(spainTotal.points)[index] })) },
      { label: 'Coste salarial', color: COLORS.green, points: (spainSalary.points ?? []).map((point, index) => ({ ...point, value: indexSeries(spainSalary.points)[index] })) },
      { label: 'Coste por hora', color: COLORS.red, points: (spainHour.points ?? []).map((point, index) => ({ ...point, value: indexSeries(spainHour.points)[index] })) }
    ], {
      yLabel: 'Índice (inicio de serie = 100)'
    }),
    extremesCards: [
      {
        title: 'Mayor coste total',
        value: highestTotal.totalCurrent,
        unit: '€',
        delta: highestTotal.totalCurrent - spainTotal.current,
        deltaText: highestTotal.label,
        note: 'Territorio con el coste laboral total por trabajador más alto.'
      },
      {
        title: 'Mayor coste por hora',
        value: highestHour.hourCurrent,
        unit: '€',
        delta: highestHour.hourCurrent - spainHour.current,
        deltaText: highestHour.label,
        note: 'Territorio con la prima más alta por hora efectiva.'
      },
      {
        title: 'Mayor cuota salarial',
        value: highestSalaryShare.salaryShareCurrent,
        unit: '%',
        delta: highestSalaryShare.salaryShareCurrent - spainSalaryShare,
        deltaText: highestSalaryShare.label,
        note: 'Mayor concentración del coste total en salarios.'
      },
      {
        title: 'Mayor avance a 15 años',
        value: strongestGrowth.totalDelta15,
        unit: '€',
        delta: strongestGrowth.totalDelta15,
        deltaText: strongestGrowth.label,
        note: 'Territorio donde más se ha encarecido el coste laboral por trabajador.'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'totalCurrent', label: 'Coste', digits: 2 },
          { key: 'hourCurrent', label: 'Hora', digits: 2 },
          { key: 'salaryShareCurrent', label: 'Peso salarial', digits: 1 },
          { key: 'totalDelta5', label: 'Coste 5a', digits: 2, signed: true },
          { key: 'totalDelta15', label: 'Coste 15a', digits: 2, signed: true }
        ],
        rows: rows
          .slice()
          .sort((left, right) => right.totalCurrent - left.totalCurrent),
        note: 'Costes expresados en euros. La cuota salarial muestra el peso del salario total dentro del coste laboral total.'
      },
      ranking: {
        items: rows
          .slice()
          .sort((left, right) => right.totalCurrent - left.totalCurrent)
          .slice(0, 12)
          .map((row) => ({
            label: row.label,
            value: row.totalCurrent,
            digits: 2,
            metaPrimary: `Hora ${formatNumber(row.hourCurrent, 2)} €`,
            metaSecondary: `Salarial ${formatNumber(row.salaryShareCurrent)}%`,
            metaTertiary: `5a ${formatSigned(row.totalDelta5, 2)} €`,
            metaQuaternary: `15a ${formatSigned(row.totalDelta15, 2)} €`
          }))
      }
    },
    axisSection: {
      ranking: {
        items: rows
          .slice()
          .sort((left, right) => right.hourCurrent - left.hourCurrent)
          .slice(0, 12)
          .map((row) => ({
            label: row.label,
            value: row.hourCurrent,
            digits: 2,
            metaPrimary: `Coste ${formatNumber(row.totalCurrent, 2)} €`,
            metaSecondary: `Otros ${formatNumber(row.otherShareCurrent)}%`
          }))
      },
      cards: [
        {
          title: 'Mayor peso salarial',
          value: highestSalaryShare.salaryShareCurrent,
          unit: '%',
          delta: highestSalaryShare.salaryShareCurrent - spainSalaryShare,
          deltaText: highestSalaryShare.label,
          note: 'La comunidad donde el salario explica una mayor parte del coste total.'
        },
        {
          title: 'Mayor peso no salarial',
          value: highestOtherShare.otherShareCurrent,
          unit: '%',
          delta: highestOtherShare.otherShareCurrent - average(rows.map((row) => row.otherShareCurrent)),
          deltaText: highestOtherShare.label,
          note: 'Territorio donde otros costes pesan más de lo habitual.'
        },
        {
          title: 'Mayor prima por hora',
          value: highestHour.hourCurrent,
          unit: '€',
          delta: highestHour.hourCurrent - spainHour.current,
          deltaText: highestHour.label,
          note: 'Desviación sobre la referencia nacional del coste por hora.'
        },
        {
          title: 'Mayor encarecimiento',
          value: strongestGrowth.totalDelta15,
          unit: '€',
          delta: strongestGrowth.totalDelta15,
          deltaText: strongestGrowth.label,
          note: 'Avance acumulado frente al mismo trimestre de hace 15 años.'
        }
      ]
    },
    methodCards: [
      {
        title: 'Qué detecta',
        items: [
          'Territorios más caros por trabajador y por hora',
          'Peso salarial frente a otros costes',
          'Cambios frente a 5, 10 y 15 años',
          'Primas territoriales difíciles de ver en el dato plano'
        ]
      },
      {
        title: 'Cómo se lee',
        items: [
          'La comparación usa siempre el mismo trimestre',
          'El gráfico principal indexa las series para hacerlas comparables',
          'La matriz separa nivel actual y cambio acumulado',
          'Los rankings distinguen estructura y aceleración'
        ]
      }
    ]
  };
}

export function buildLaborDisabilityAnalysis({ profile, territoryRaw, prevalenceRaw, rateRaw, densityRaw }) {
  const territorySeries = parseDisabilityTerritory(prevalenceRaw, territoryRaw);
  const nationalRates = parseDisabilityRates(rateRaw);
  const densityRates = parseDisabilityRates(densityRaw);
  const rows = buildDisabilityRows(territorySeries);

  const spainActivityDisabled = getAnnualSnapshot(nationalRates.get('Ambos sexos|actividad|personas con discapacidad') ?? []);
  const spainEmploymentDisabled = getAnnualSnapshot(nationalRates.get('Ambos sexos|empleo|personas con discapacidad') ?? []);
  const spainUnemploymentDisabled = getAnnualSnapshot(nationalRates.get('Ambos sexos|paro|personas con discapacidad') ?? []);
  const spainEmploymentNoDisabled = getAnnualSnapshot(nationalRates.get('Ambos sexos|empleo|personas sin discapacidad') ?? []);
  const menEmploymentDisabled = getAnnualSnapshot(nationalRates.get('Hombres|empleo|personas con discapacidad') ?? []);
  const womenEmploymentDisabled = getAnnualSnapshot(nationalRates.get('Mujeres|empleo|personas con discapacidad') ?? []);

  if (!rows.length || !spainEmploymentDisabled.latest) {
    throw new Error('No se han encontrado suficientes series de discapacidad y mercado laboral para construir el módulo.');
  }

  const highestPrevalence = maxBy(rows, (row) => row.prevalenceCurrent);
  const widestGap = maxBy(rows, (row) => row.activityGapCurrent);
  const lowestActivity = minBy(rows, (row) => row.activityDisabledCurrent);
  const employmentGapNational = spainEmploymentNoDisabled.current - spainEmploymentDisabled.current;
  const sexEmploymentGap = menEmploymentDisabled.current - womenEmploymentDisabled.current;
  const latestPeriod = spainEmploymentDisabled.latest.periodLabel;

  const densityItems = [
    'Área densamente poblada',
    'Área de densidad intermedia',
    'Área escasamente poblada'
  ].map((area) => {
    const snapshot = getAnnualSnapshot(densityRates.get(`${area}|empleo|personas con discapacidad`) ?? []);
    return {
      label: area,
      snapshot,
      current: snapshot.current
    };
  }).filter((item) => Number.isFinite(item.current));

  return {
    profile,
    latestPeriod,
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
    readyStatus: `Lectura lista · discapacidad ${latestPeriod}`,
    signalCards: [
      {
        label: 'Mayor prevalencia',
        valueDisplay: highestPrevalence.label,
        delta: highestPrevalence.prevalenceCurrent - average(rows.map((row) => row.prevalenceCurrent)),
        deltaText: `${formatSigned(highestPrevalence.prevalenceCurrent - average(rows.map((row) => row.prevalenceCurrent)))} pp`,
        note: `${formatNumber(highestPrevalence.prevalenceCurrent)}% de la población territorial con discapacidad.`,
        period: latestPeriod,
        sparklineValues: highestPrevalence.prevalence.sparklineValues,
        sparklineColor: COLORS.dark
      },
      {
        label: 'Mayor brecha de actividad',
        valueDisplay: widestGap.label,
        delta: widestGap.activityGapCurrent,
        deltaText: `${formatNumber(widestGap.activityGapCurrent)} pp`,
        note: 'Diferencia entre la tasa de actividad de personas con y sin discapacidad.',
        period: latestPeriod,
        sparklineValues: widestGap.activityDisabled.sparklineValues,
        sparklineColor: COLORS.red
      },
      {
        label: 'Empleo nacional',
        value: spainEmploymentDisabled.current,
        delta: spainEmploymentDisabled.current - spainEmploymentDisabled.points[0].value,
        deltaText: `${formatSigned(spainEmploymentDisabled.current - spainEmploymentDisabled.points[0].value)} pp desde 2021`,
        note: `${formatNumber(spainEmploymentDisabled.current)}% de empleo entre personas con discapacidad en España.`,
        period: latestPeriod,
        sparklineValues: spainEmploymentDisabled.sparklineValues,
        sparklineColor: COLORS.green
      },
      {
        label: 'Brecha nacional de empleo',
        value: employmentGapNational,
        delta: employmentGapNational,
        deltaText: `${formatNumber(employmentGapNational)} pp`,
        note: 'Diferencia entre la tasa de empleo de personas sin discapacidad y con discapacidad.',
        period: latestPeriod,
        sparklineValues: spainEmploymentNoDisabled.sparklineValues,
        sparklineColor: COLORS.dark
      }
    ],
    insights: [
      `España cierra ${latestPeriod} con ${formatNumber(spainEmploymentDisabled.current)}% de empleo, ${formatNumber(spainActivityDisabled.current)}% de actividad y ${formatNumber(spainUnemploymentDisabled.current)}% de paro entre las personas con discapacidad. El histórico oficial arranca en 2021 y desde entonces el empleo sube ${formatSigned(spainEmploymentDisabled.current - spainEmploymentDisabled.points[0].value)} puntos.`,
      `${highestPrevalence.label} es el territorio con mayor prevalencia relativa de discapacidad y ${widestGap.label} presenta la brecha de actividad más amplia frente a la población sin discapacidad. Esa combinación permite localizar dónde el reto laboral es potencialmente más duro.`,
      `La brecha nacional de empleo sigue siendo de ${formatNumber(employmentGapNational)} puntos y, por sexo, el empleo masculino entre personas con discapacidad supera al femenino en ${formatNumber(sexEmploymentGap)} puntos.`
    ],
    patternCards: [
      {
        title: 'Mayor prevalencia territorial',
        value: highestPrevalence.prevalenceCurrent,
        unit: '%',
        delta: highestPrevalence.prevalenceCurrent - average(rows.map((row) => row.prevalenceCurrent)),
        deltaText: highestPrevalence.label,
        note: 'Territorio con mayor peso relativo de población con discapacidad.'
      },
      {
        title: 'Mayor brecha de actividad',
        value: widestGap.activityGapCurrent,
        unit: '%',
        delta: widestGap.activityGapCurrent,
        deltaText: widestGap.label,
        note: 'Distancia entre la actividad de personas con y sin discapacidad.'
      },
      {
        title: 'Menor actividad en discapacidad',
        value: lowestActivity.activityDisabledCurrent,
        unit: '%',
        delta: lowestActivity.activityDisabledCurrent - spainActivityDisabled.current,
        deltaText: lowestActivity.label,
        note: 'Territorio donde la participación laboral es más baja.'
      },
      {
        title: 'Brecha nacional de empleo',
        value: employmentGapNational,
        unit: '%',
        delta: employmentGapNational,
        deltaText: `${formatNumber(employmentGapNational)} pp`,
        note: 'Diferencia actual entre empleo de personas sin discapacidad y con discapacidad.'
      }
    ],
    comparisonDecks: [
      getShortHistoryDeck(
        'Actividad en discapacidad',
        'Discapacidad · España',
        latestPeriod,
        spainActivityDisabled,
        1,
        'La serie oficial disponible arranca en 2021 y no permite comparativas a 5, 10 y 15 años.'
      ),
      getShortHistoryDeck(
        'Empleo en discapacidad',
        'Discapacidad · España',
        latestPeriod,
        spainEmploymentDisabled,
        1,
        'El empleo mejora desde 2021 pero el módulo marca como n/d toda referencia más larga.'
      ),
      getShortHistoryDeck(
        'Paro en discapacidad',
        'Discapacidad · España',
        latestPeriod,
        spainUnemploymentDisabled,
        1,
        'La reducción del paro se mide solo dentro del tramo 2021-2024 disponible.'
      )
    ],
    trendChart: buildAnnualTrendChart('Evolución anual de actividad, empleo y paro en discapacidad en España', [
      { label: 'Actividad', color: COLORS.dark, points: spainActivityDisabled.points },
      { label: 'Empleo', color: COLORS.green, points: spainEmploymentDisabled.points },
      { label: 'Paro', color: COLORS.red, points: spainUnemploymentDisabled.points }
    ], 1, {
      yLabel: 'Tasa (%)'
    }),
    extremesCards: [
      {
        title: 'Mayor prevalencia',
        value: highestPrevalence.prevalenceCurrent,
        unit: '%',
        delta: highestPrevalence.prevalenceCurrent,
        deltaText: highestPrevalence.label,
        note: 'Máxima prevalencia territorial de la discapacidad.'
      },
      {
        title: 'Mayor brecha de actividad',
        value: widestGap.activityGapCurrent,
        unit: '%',
        delta: widestGap.activityGapCurrent,
        deltaText: widestGap.label,
        note: 'La distancia más alta entre actividad de personas con y sin discapacidad.'
      },
      {
        title: 'Brecha nacional de empleo',
        value: employmentGapNational,
        unit: '%',
        delta: employmentGapNational,
        deltaText: 'España',
        note: 'Persistencia del diferencial de empleo en el último dato.'
      },
      {
        title: 'Brecha por sexo',
        value: sexEmploymentGap,
        unit: '%',
        delta: sexEmploymentGap,
        deltaText: 'Hombres vs mujeres',
        note: 'Diferencia de empleo entre hombres y mujeres con discapacidad.'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'prevalenceCurrent', label: 'Prevalencia', digits: 1 },
          { key: 'activityDisabledCurrent', label: 'Actividad disc.', digits: 1 },
          { key: 'activityGapCurrent', label: 'Brecha act.', digits: 1 },
          { key: 'disabledPopulationCurrent', label: 'Población disc.', digits: 1 },
          { key: 'prevalenceDeltaStart', label: 'Cambio serie', digits: 1, signed: true }
        ],
        rows: rows
          .slice()
          .sort((left, right) => right.prevalenceCurrent - left.prevalenceCurrent),
        note: 'La serie territorial va de 2021 a 2024. El cambio de serie compara el último dato con el inicio disponible.'
      },
      ranking: {
        items: rows
          .slice()
          .sort((left, right) => right.prevalenceCurrent - left.prevalenceCurrent)
          .slice(0, 12)
          .map((row) => ({
            label: row.label,
            value: row.prevalenceCurrent,
            digits: 1,
            unit: '%',
            metaPrimary: `Actividad disc. ${formatNumber(row.activityDisabledCurrent)}%`,
            metaSecondary: `Brecha ${formatNumber(row.activityGapCurrent)} pp`
          }))
      }
    },
    axisSection: {
      ranking: {
        items: densityItems.map((item) => ({
          label: item.label,
          value: item.current,
          digits: 1,
          unit: '%',
          metaPrimary: `Empleo ${formatNumber(item.current)}%`,
          metaSecondary: `Dato ${latestPeriod}`
        }))
      },
      cards: [
        {
          title: 'Brecha de empleo',
          value: employmentGapNational,
          unit: '%',
          delta: employmentGapNational,
          deltaText: 'España',
          note: 'Diferencia nacional entre empleo de personas sin y con discapacidad.'
        },
        {
          title: 'Brecha por sexo',
          value: sexEmploymentGap,
          unit: '%',
          delta: sexEmploymentGap,
          deltaText: 'Hombres vs mujeres',
          note: 'Diferencia de empleo entre hombres y mujeres con discapacidad.'
        },
        {
          title: 'Área con mayor empleo',
          value: maxBy(densityItems, (item) => item.current).current,
          unit: '%',
          delta: maxBy(densityItems, (item) => item.current).current - minBy(densityItems, (item) => item.current).current,
          deltaText: maxBy(densityItems, (item) => item.current).label,
          note: 'Tipo de área con mejor inserción laboral relativa.'
        },
        {
          title: 'Territorio más tensionado',
          value: widestGap.activityGapCurrent,
          unit: '%',
          delta: widestGap.activityGapCurrent,
          deltaText: widestGap.label,
          note: 'Caso territorial donde la brecha de actividad se hace más grande.'
        }
      ]
    },
    methodCards: [
      {
        title: 'Qué detecta',
        items: [
          'Territorios con más prevalencia y menor absorción laboral',
          'Brecha actual frente a población sin discapacidad',
          'Diferencias por sexo y por tipo de área',
          'Límites explícitos del histórico disponible'
        ]
      },
      {
        title: 'Cómo se lee',
        items: [
          'La serie territorial solo cubre 2021-2024',
          'Las comparativas a 5, 10 y 15 años se muestran como n/d',
          'La matriz territorial se centra en prevalencia y actividad',
          'El eje lateral añade empleo y paro nacionales por discapacidad'
        ]
      }
    ]
  };
}

export function buildLaborOtherAnalysis({ profile, raw }) {
  const seriesMap = parseOvertimeSeries(raw);
  const spain = getQuarterlySnapshot(seriesMap.get('España') ?? []);
  const rows = buildOtherRows(seriesMap);

  if (!rows.length || !spain.latest) {
    throw new Error('No se han encontrado suficientes series de otras operaciones de mercado laboral para construir el módulo.');
  }

  const highestCurrent = maxBy(rows, (row) => row.current);
  const lowestCurrent = minBy(rows, (row) => row.current);
  const highestGrowth = maxBy(rows, (row) => row.delta15);
  const mostVolatile = maxBy(rows, (row) => row.volatility);
  const latestPeriod = spain.latest.periodLabel;

  return {
    profile,
    latestPeriod,
    coverageCopy: profile.coverageCopy,
    resolutionCopy: profile.resolutionCopy,
    readyStatus: `Lectura lista · hora extra ${latestPeriod}`,
    signalCards: [
      {
        label: 'Hora extra más cara',
        valueDisplay: highestCurrent.label,
        delta: highestCurrent.current - spain.current,
        deltaText: `${formatSigned(highestCurrent.current - spain.current, 2)} € vs España`,
        note: `${formatNumber(highestCurrent.current, 2)} € por hora extraordinaria en el último trimestre.`,
        period: latestPeriod,
        sparklineValues: highestCurrent.snapshot.sparklineValues,
        sparklineColor: COLORS.red
      },
      {
        label: 'Hora extra más barata',
        valueDisplay: lowestCurrent.label,
        delta: lowestCurrent.current - spain.current,
        deltaText: `${formatSigned(lowestCurrent.current - spain.current, 2)} € vs España`,
        note: `${formatNumber(lowestCurrent.current, 2)} € por hora extraordinaria en el último trimestre.`,
        period: latestPeriod,
        sparklineValues: lowestCurrent.snapshot.sparklineValues,
        sparklineColor: COLORS.green
      },
      {
        label: 'Mayor rebote a 15 años',
        valueDisplay: highestGrowth.label,
        delta: highestGrowth.delta15,
        deltaText: `${formatSigned(highestGrowth.delta15, 2)} €`,
        note: 'Aumento frente al mismo trimestre de hace 15 años.',
        period: latestPeriod,
        sparklineValues: highestGrowth.snapshot.sparklineValues,
        sparklineColor: COLORS.dark
      },
      {
        label: 'Máxima volatilidad',
        valueDisplay: mostVolatile.label,
        delta: mostVolatile.volatility,
        deltaText: `${formatNumber(mostVolatile.volatility, 2)} € de rango`,
        note: 'Distancia entre máximo y mínimo de toda la serie disponible.',
        period: latestPeriod,
        sparklineValues: mostVolatile.snapshot.sparklineValues,
        sparklineColor: COLORS.red
      }
    ],
    insights: [
      `España sitúa el coste de la hora extraordinaria en ${formatNumber(spain.current, 2)} € en ${latestPeriod}. Frente al mismo trimestre de hace 15 años la prima sube ${formatSigned(spain.current - spain.compare15, 2)} €.`,
      `${highestCurrent.label} lidera el coste actual y ${lowestCurrent.label} se mantiene como referencia baja. La distancia entre ambas orillas ayuda a medir hasta qué punto la hora extra está territorialmente segmentada.`,
      `${highestGrowth.label} presenta el mayor rebote a 15 años, mientras que ${mostVolatile.label} es el territorio donde la serie se mueve con más amplitud.`
    ],
    patternCards: [
      {
        title: 'Mayor prima actual',
        value: highestCurrent.current,
        unit: '€',
        delta: highestCurrent.current - spain.current,
        deltaText: highestCurrent.label,
        note: 'Territorio con el coste por hora extraordinaria más alto.'
      },
      {
        title: 'Mayor rebote a 15 años',
        value: highestGrowth.delta15,
        unit: '€',
        delta: highestGrowth.delta15,
        deltaText: highestGrowth.label,
        note: 'Mayor incremento frente al mismo trimestre de 2010.'
      },
      {
        title: 'Mayor volatilidad',
        value: mostVolatile.volatility,
        unit: '€',
        delta: mostVolatile.volatility,
        deltaText: mostVolatile.label,
        note: 'El rango más amplio dentro de toda la serie observada.'
      },
      {
        title: 'Prima nacional',
        value: spain.current,
        unit: '€',
        delta: spain.current - spain.compare5,
        deltaText: `${formatSigned(spain.current - spain.compare5, 2)} € vs 5a`,
        note: 'Coste medio nacional de la hora extraordinaria.'
      }
    ],
    comparisonDecks: [
      getQuarterDeck(
        'Hora extraordinaria en España',
        'ETCL · otras operaciones',
        latestPeriod,
        spain,
        2,
        `La comparación mantiene el mismo trimestre para no mezclar estacionalidad con rebotes de la prima laboral.`,
        '€'
      )
    ],
    trendChart: buildQuarterTrendChart('Evolución trimestral del coste por hora extraordinaria', [
      { label: 'España', color: COLORS.dark, points: seriesMap.get('España') ?? [] },
      { label: highestCurrent.label, color: COLORS.red, points: highestCurrent.snapshot.points },
      { label: lowestCurrent.label, color: COLORS.green, points: lowestCurrent.snapshot.points }
    ], {
      yLabel: 'Coste por hora extraordinaria (€)'
    }),
    extremesCards: [
      {
        title: 'Más caro',
        value: highestCurrent.current,
        unit: '€',
        delta: highestCurrent.current - spain.current,
        deltaText: highestCurrent.label,
        note: 'Mayor coste actual por hora extraordinaria.'
      },
      {
        title: 'Más barato',
        value: lowestCurrent.current,
        unit: '€',
        delta: lowestCurrent.current - spain.current,
        deltaText: lowestCurrent.label,
        note: 'Menor coste actual por hora extraordinaria.'
      },
      {
        title: 'Mayor rebote',
        value: highestGrowth.delta15,
        unit: '€',
        delta: highestGrowth.delta15,
        deltaText: highestGrowth.label,
        note: 'Mayor diferencia frente a hace 15 años.'
      },
      {
        title: 'Más volátil',
        value: mostVolatile.volatility,
        unit: '€',
        delta: mostVolatile.volatility,
        deltaText: mostVolatile.label,
        note: 'Territorio con mayor rango histórico dentro de la serie.'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'current', label: 'Actual', digits: 2 },
          { key: 'delta5', label: '5a', digits: 2, signed: true },
          { key: 'delta10', label: '10a', digits: 2, signed: true },
          { key: 'delta15', label: '15a', digits: 2, signed: true },
          { key: 'volatility', label: 'Rango', digits: 2 }
        ],
        rows: rows
          .slice()
          .sort((left, right) => right.current - left.current),
        note: 'Valores en euros por hora extraordinaria. Las columnas históricas comparan el mismo trimestre.'
      },
      ranking: {
        items: rows
          .slice()
          .sort((left, right) => right.current - left.current)
          .slice(0, 12)
          .map((row) => ({
            label: row.label,
            value: row.current,
            digits: 2,
            metaPrimary: `5a ${formatSigned(row.delta5, 2)} €`,
            metaSecondary: `15a ${formatSigned(row.delta15, 2)} €`
          }))
      }
    },
    axisSection: {
      ranking: {
        items: rows
          .slice()
          .sort((left, right) => right.delta15 - left.delta15)
          .slice(0, 12)
          .map((row) => ({
            label: row.label,
            value: Math.max(row.delta15, 0),
            valueDisplay: `${formatSigned(row.delta15, 2)} €`,
            metaPrimary: `Actual ${formatNumber(row.current, 2)} €`,
            metaSecondary: `Rango ${formatNumber(row.volatility, 2)} €`,
            fillMode: 'neutral'
          }))
      },
      cards: [
        {
          title: 'Mayor prima actual',
          value: highestCurrent.current,
          unit: '€',
          delta: highestCurrent.current - spain.current,
          deltaText: highestCurrent.label,
          note: 'Territorio con la hora extraordinaria más cara del mapa.'
        },
        {
          title: 'Mayor rebote',
          value: highestGrowth.delta15,
          unit: '€',
          delta: highestGrowth.delta15,
          deltaText: highestGrowth.label,
          note: 'Avance frente al mismo trimestre de hace 15 años.'
        },
        {
          title: 'Mayor estabilidad relativa',
          value: minBy(rows, (row) => row.volatility).volatility,
          unit: '€',
          delta: -minBy(rows, (row) => row.volatility).volatility,
          deltaText: minBy(rows, (row) => row.volatility).label,
          note: 'El rango más estrecho dentro de la serie disponible.'
        },
        {
          title: 'Prima nacional',
          value: spain.current,
          unit: '€',
          delta: spain.current - average(rows.map((row) => row.current)),
          deltaText: 'España',
          note: 'Posición actual de la referencia nacional frente al mapa autonómico.'
        }
      ]
    },
    methodCards: [
      {
        title: 'Qué detecta',
        items: [
          'Territorios donde la hora extra es más cara o más barata',
          'Rebotes frente a 5, 10 y 15 años',
          'Primas territoriales persistentes',
          'Volatilidad y rarezas de la serie histórica'
        ]
      },
      {
        title: 'Cómo se lee',
        items: [
          'La comparación usa el mismo trimestre',
          'Los rankings separan nivel actual y rebote acumulado',
          'La matriz muestra también la amplitud histórica de la serie',
          'Los hallazgos son descriptivos y no causales'
        ]
      }
    ]
  };
}
