import { deltaArrow, formatNumber, formatPeriod, formatSigned, last, normalizeText, parsePoint } from '../../utils/format.js';

const NATIONAL_LABEL = 'Total Nacional';
const COLORS = {
  income: '#1c6a42',
  poverty: '#c43b2b',
  arope: '#a65e2e',
  deprivation: '#8d6c16',
  inequality: '#5d6975'
};

function cleanTerritory(name) {
  return String(name).split('.')[0].trim();
}

function sortPoints(points) {
  return points
    .map(parsePoint)
    .filter((point) => Number.isFinite(point.value) && Number.isFinite(point.year))
    .sort((left, right) => left.year - right.year);
}

function createSeriesMap(raw, matcher) {
  const map = new Map();

  raw.forEach((item) => {
    const label = normalizeText(item.Nombre);
    if (!matcher(label)) return;

    const territory = cleanTerritory(item.Nombre);
    const points = sortPoints(item.Data ?? []);
    if (points.length) {
      map.set(territory, points);
    }
  });

  return map;
}

function getLatest(points) {
  return last(points ?? []) ?? null;
}

function getPointForYear(points, year) {
  return (points ?? []).find((point) => point.year === year) ?? null;
}

function getChange(points, yearsBack) {
  const latest = getLatest(points);
  if (!latest) return NaN;

  const reference = getPointForYear(points, latest.year - yearsBack);
  if (!reference) return NaN;

  return latest.value - reference.value;
}

function getDeltaText(value, digits, unit = '') {
  if (!Number.isFinite(value)) return 'n/d';
  const unitSuffix = unit ? ` ${unit}` : '';
  return `${deltaArrow(value)} ${formatSigned(value, digits)}${unitSuffix}`;
}

function buildComparisonSteps(points, digits, unit = '') {
  const latest = getLatest(points);
  if (!latest) return [];

  const currentYear = latest.year;

  return [
    { label: 'Actual', value: latest.value, digits, unit, period: String(currentYear), current: true },
    ...[5, 10, 15].map((offset) => {
      const reference = getPointForYear(points, currentYear - offset);
      if (!reference) {
        return {
          label: `Hace ${offset} años`,
          valueDisplay: 'n/d',
          period: String(currentYear - offset),
          unavailable: true
        };
      }

      return {
        label: `Hace ${offset} años`,
        value: reference.value,
        digits,
        unit,
        period: String(reference.year)
      };
    })
  ];
}

function buildComparisonNote(points, digits, unit = '', direction = 'neutral') {
  const latest = getLatest(points);
  if (!latest) return 'No hay histórico suficiente para comparar esta serie.';

  const change10 = getChange(points, 10);
  if (!Number.isFinite(change10)) {
    return `La comparación a 10 años no está disponible en esta serie; se muestra solo el tramo oficial comparable hasta ${latest.year}.`;
  }

  const changeText = `${formatSigned(change10, digits)}${unit ? ` ${unit}` : ''}`;
  const verb = direction === 'negative-good'
    ? (change10 <= 0 ? 'cae' : 'sube')
    : (change10 >= 0 ? 'sube' : 'baja');

  return `La serie ${verb} ${changeText} frente a ${latest.year - 10} y conserva una lectura homogénea en todo el histórico mostrado.`;
}

function buildTrendChart(points) {
  return {
    ariaLabel: 'Evolución anual del indicador AROPE en España',
    digits: 1,
    xLabel: 'Año',
    yLabel: 'Población en AROPE (%)',
    labels: points.map((point) => String(point.year)),
    series: [
      {
        label: 'AROPE',
        color: COLORS.arope,
        values: points.map((point) => point.value)
      }
    ]
  };
}

function buildRow(label, metricMaps) {
  const incomeSeries = metricMaps.income.get(label) ?? [];
  const householdSeries = metricMaps.household.get(label) ?? [];
  const povertySeries = metricMaps.poverty.get(label) ?? [];
  const giniSeries = metricMaps.gini.get(label) ?? [];
  const aropeSeries = metricMaps.arope.get(label) ?? [];
  const deprivationSeries = metricMaps.deprivation.get(label) ?? [];
  const lowWorkSeries = metricMaps.lowWork.get(label) ?? [];

  return {
    label,
    incomeSeries,
    householdSeries,
    povertySeries,
    giniSeries,
    aropeSeries,
    deprivationSeries,
    lowWorkSeries,
    incomeCurrent: getLatest(incomeSeries)?.value ?? NaN,
    householdCurrent: getLatest(householdSeries)?.value ?? NaN,
    povertyCurrent: getLatest(povertySeries)?.value ?? NaN,
    giniCurrent: getLatest(giniSeries)?.value ?? NaN,
    aropeCurrent: getLatest(aropeSeries)?.value ?? NaN,
    deprivationCurrent: getLatest(deprivationSeries)?.value ?? NaN,
    lowWorkCurrent: getLatest(lowWorkSeries)?.value ?? NaN,
    incomeDelta5: getChange(incomeSeries, 5),
    incomeDelta10: getChange(incomeSeries, 10),
    povertyDelta5: getChange(povertySeries, 5),
    povertyDelta10: getChange(povertySeries, 10),
    aropeDelta5: getChange(aropeSeries, 5),
    aropeDelta10: getChange(aropeSeries, 10),
    giniDelta5: getChange(giniSeries, 5)
  };
}

function filterTerritories(rows) {
  return rows.filter((row) => row.label !== NATIONAL_LABEL);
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

function getYearsLabel(points) {
  const latest = getLatest(points);
  const first = points?.[0];
  if (!first || !latest) return 'sin histórico';
  return `${first.year}-${latest.year}`;
}

function buildSignalCards(spain) {
  const latestYear = getLatest(spain.incomeSeries)?.year ?? '';

  return [
    {
      label: 'Renta media UC',
      value: spain.incomeCurrent,
      unit: '€',
      digits: 0,
      delta: spain.incomeDelta5,
      deltaText: `${getDeltaText(spain.incomeDelta5, 0, '€')} vs ${latestYear - 5}`,
      note: `Renta media por unidad de consumo en España en ${latestYear}.`,
      period: getYearsLabel(spain.incomeSeries),
      sparklineValues: spain.incomeSeries.map((point) => point.value),
      sparklineColor: COLORS.income
    },
    {
      label: 'Pobreza',
      value: spain.povertyCurrent,
      unit: '%',
      digits: 1,
      delta: spain.povertyDelta5,
      deltaText: `${getDeltaText(spain.povertyDelta5, 1, 'pts')} vs ${latestYear - 5}`,
      note: 'Tasa nacional de riesgo de pobreza con renta del año anterior a la entrevista.',
      period: getYearsLabel(spain.povertySeries),
      sparklineValues: spain.povertySeries.map((point) => point.value),
      sparklineColor: COLORS.poverty
    },
    {
      label: 'AROPE',
      value: spain.aropeCurrent,
      unit: '%',
      digits: 1,
      delta: spain.aropeDelta5,
      deltaText: `${getDeltaText(spain.aropeDelta5, 1, 'pts')} vs ${latestYear - 5}`,
      note: 'Riesgo de pobreza o exclusión social según el objetivo Europa 2030.',
      period: getYearsLabel(spain.aropeSeries),
      sparklineValues: spain.aropeSeries.map((point) => point.value),
      sparklineColor: COLORS.arope
    },
    {
      label: 'Gini',
      value: spain.giniCurrent,
      digits: 1,
      delta: spain.giniDelta5,
      deltaText: `${getDeltaText(spain.giniDelta5, 1, 'pts')} vs ${latestYear - 5}`,
      note: 'Coeficiente de Gini sin alquiler imputado en el último corte oficial.',
      period: getYearsLabel(spain.giniSeries),
      sparklineValues: spain.giniSeries.map((point) => point.value),
      sparklineColor: COLORS.inequality
    }
  ];
}

function buildPatternCards(territories) {
  const highestIncome = pickExtreme(territories, 'incomeCurrent');
  const strongestIncomeGain = pickExtreme(territories, 'incomeDelta10');
  const biggestPovertyDrop = pickExtreme(territories, 'povertyDelta10', 'min');
  const lowestArope = pickExtreme(territories, 'aropeCurrent', 'min');

  return [
    {
      title: 'Renta líder',
      value: highestIncome?.incomeCurrent,
      unit: '€',
      digits: 0,
      delta: highestIncome?.incomeDelta10,
      deltaText: `${getDeltaText(highestIncome?.incomeDelta10, 0, '€')} a 10 años`,
      note: `${highestIncome?.label ?? 'n/d'} lidera la renta media por unidad de consumo en el último dato.`
    },
    {
      title: 'Mayor mejora de renta',
      value: strongestIncomeGain?.incomeDelta10,
      unit: '€',
      digits: 0,
      delta: strongestIncomeGain?.incomeDelta10,
      deltaText: `${getDeltaText(strongestIncomeGain?.incomeDelta10, 0, '€')} a 10 años`,
      note: `${strongestIncomeGain?.label ?? 'n/d'} es el territorio que más eleva la renta ajustada frente a hace una década.`
    },
    {
      title: 'Mayor caída de pobreza',
      value: biggestPovertyDrop?.povertyDelta10,
      unit: 'pts',
      digits: 1,
      delta: biggestPovertyDrop?.povertyDelta10,
      deltaText: `${getDeltaText(biggestPovertyDrop?.povertyDelta10, 1, 'pts')} a 10 años`,
      note: `${biggestPovertyDrop?.label ?? 'n/d'} reduce más la tasa de pobreza frente al mismo corte de hace diez años.`
    },
    {
      title: 'AROPE más bajo',
      value: lowestArope?.aropeCurrent,
      unit: '%',
      digits: 1,
      delta: lowestArope?.aropeDelta5,
      deltaText: `${getDeltaText(lowestArope?.aropeDelta5, 1, 'pts')} a 5 años`,
      note: `${lowestArope?.label ?? 'n/d'} registra hoy la menor presión agregada de exclusión social.`
    }
  ];
}

function buildComparisonDecks(spain) {
  return [
    {
      eyebrow: 'España',
      title: 'Renta media por unidad de consumo',
      pill: getYearsLabel(spain.incomeSeries),
      steps: buildComparisonSteps(spain.incomeSeries, 0, '€'),
      note: buildComparisonNote(spain.incomeSeries, 0, '€', 'positive-good')
    },
    {
      eyebrow: 'España',
      title: 'Tasa de riesgo de pobreza',
      pill: getYearsLabel(spain.povertySeries),
      steps: buildComparisonSteps(spain.povertySeries, 1, '%'),
      note: buildComparisonNote(spain.povertySeries, 1, 'pts', 'negative-good')
    },
    {
      eyebrow: 'España',
      title: 'AROPE objetivo 2030',
      pill: getYearsLabel(spain.aropeSeries),
      steps: buildComparisonSteps(spain.aropeSeries, 1, '%'),
      note: buildComparisonNote(spain.aropeSeries, 1, 'pts', 'negative-good')
    }
  ];
}

function buildExtremesCards(territories) {
  const highestPoverty = pickExtreme(territories, 'povertyCurrent');
  const highestArope = pickExtreme(territories, 'aropeCurrent');
  const highestGini = pickExtreme(territories, 'giniCurrent');
  const highestDeprivation = pickExtreme(territories, 'deprivationCurrent');

  return [
    {
      title: 'Mayor pobreza actual',
      value: highestPoverty?.povertyCurrent,
      unit: '%',
      digits: 1,
      delta: highestPoverty?.povertyDelta5,
      deltaText: `${getDeltaText(highestPoverty?.povertyDelta5, 1, 'pts')} a 5 años`,
      note: `${highestPoverty?.label ?? 'n/d'} concentra la tasa de pobreza más alta en el último dato.`
    },
    {
      title: 'Mayor AROPE actual',
      value: highestArope?.aropeCurrent,
      unit: '%',
      digits: 1,
      delta: highestArope?.aropeDelta5,
      deltaText: `${getDeltaText(highestArope?.aropeDelta5, 1, 'pts')} a 5 años`,
      note: `${highestArope?.label ?? 'n/d'} lidera el indicador agregado de exclusión social.`
    },
    {
      title: 'Mayor desigualdad',
      value: highestGini?.giniCurrent,
      digits: 1,
      delta: highestGini?.giniDelta5,
      deltaText: `${getDeltaText(highestGini?.giniDelta5, 1, 'pts')} a 5 años`,
      note: `${highestGini?.label ?? 'n/d'} muestra la distribución de renta más desigual según el Gini oficial.`
    },
    {
      title: 'Mayor carencia severa',
      value: highestDeprivation?.deprivationCurrent,
      unit: '%',
      digits: 1,
      delta: NaN,
      deltaText: 'Lectura actual',
      note: `${highestDeprivation?.label ?? 'n/d'} es el territorio donde más pesa hoy la carencia material y social severa.`
    }
  ];
}

function buildDetailSection(territories) {
  return {
    matrix: {
      labelColumn: 'Territorio',
      columns: [
        { key: 'incomeCurrent', label: 'Renta UC', digits: 0 },
        { key: 'householdCurrent', label: 'Renta hogar', digits: 0 },
        { key: 'povertyCurrent', label: 'Pobreza', digits: 1 },
        { key: 'aropeCurrent', label: 'AROPE', digits: 1 },
        { key: 'giniCurrent', label: 'Gini', digits: 1 }
      ],
      rows: territories
        .slice()
        .sort((left, right) => right.incomeCurrent - left.incomeCurrent)
        .map((row) => ({
          label: row.label,
          incomeCurrent: row.incomeCurrent,
          householdCurrent: row.householdCurrent,
          povertyCurrent: row.povertyCurrent,
          aropeCurrent: row.aropeCurrent,
          giniCurrent: row.giniCurrent
        })),
      note: 'La matriz usa el último corte oficial disponible para comparar renta ajustada, renta por hogar, pobreza, AROPE y desigualdad territorial.'
    },
    ranking: {
      items: territories
        .slice()
        .sort((left, right) => right.incomeCurrent - left.incomeCurrent)
        .slice(0, 10)
        .map((row) => ({
          label: row.label,
          value: row.incomeCurrent,
          unit: '€',
          digits: 0,
          metaPrimary: `Pobreza ${formatNumber(row.povertyCurrent, 1)}%`,
          metaSecondary: `AROPE ${formatNumber(row.aropeCurrent, 1)}%`,
          metaTertiary: `Gini ${formatNumber(row.giniCurrent, 1)}`,
          metaQuaternary: `Carencia severa ${formatNumber(row.deprivationCurrent, 1)}%`
        }))
    }
  };
}

function buildAxisSection(territories) {
  const highestDeprivation = pickExtreme(territories, 'deprivationCurrent');
  const highestLowWork = pickExtreme(territories, 'lowWorkCurrent');
  const highestGini = pickExtreme(territories, 'giniCurrent');
  const lowestPoverty = pickExtreme(territories, 'povertyCurrent', 'min');

  return {
    ranking: {
      items: territories
        .slice()
        .sort((left, right) => right.aropeCurrent - left.aropeCurrent)
        .slice(0, 10)
        .map((row) => ({
          label: row.label,
          value: row.aropeCurrent,
          unit: '%',
          digits: 1,
          metaPrimary: `Carencia severa ${formatNumber(row.deprivationCurrent, 1)}%`,
          metaSecondary: `Baja intensidad ${formatNumber(row.lowWorkCurrent, 1)}%`,
          metaTertiary: `Pobreza ${formatNumber(row.povertyCurrent, 1)}%`,
          metaQuaternary: `Renta UC ${formatNumber(row.incomeCurrent, 0)} €`
        }))
    },
    cards: [
      {
        title: 'Mayor carencia severa',
        value: highestDeprivation?.deprivationCurrent,
        unit: '%',
        digits: 1,
        delta: NaN,
        deltaText: 'Lectura actual',
        note: `${highestDeprivation?.label ?? 'n/d'} lidera la privación material y social severa.`
      },
      {
        title: 'Mayor baja intensidad laboral',
        value: highestLowWork?.lowWorkCurrent,
        unit: '%',
        digits: 1,
        delta: NaN,
        deltaText: 'Lectura actual',
        note: `${highestLowWork?.label ?? 'n/d'} registra la mayor proporción de hogares con baja intensidad en el trabajo.`
      },
      {
        title: 'Mayor Gini',
        value: highestGini?.giniCurrent,
        digits: 1,
        delta: highestGini?.giniDelta5,
        deltaText: `${getDeltaText(highestGini?.giniDelta5, 1, 'pts')} a 5 años`,
        note: `${highestGini?.label ?? 'n/d'} muestra la distribución de ingresos más desigual.`
      },
      {
        title: 'Menor pobreza',
        value: lowestPoverty?.povertyCurrent,
        unit: '%',
        digits: 1,
        delta: lowestPoverty?.povertyDelta5,
        deltaText: `${getDeltaText(lowestPoverty?.povertyDelta5, 1, 'pts')} a 5 años`,
        note: `${lowestPoverty?.label ?? 'n/d'} conserva hoy la tasa de pobreza más contenida.`
      }
    ]
  };
}

function buildMethodCards(latestYear, incomeStartYear, aropeStartYear) {
  return [
    {
      title: 'Cobertura',
      items: [
        '19 territorios autonómicos más total nacional',
        `Renta, pobreza y desigualdad: ${incomeStartYear}-${latestYear}`,
        `AROPE objetivo 2030 y componentes: ${aropeStartYear}-${latestYear}`
      ]
    },
    {
      title: 'Indicadores usados',
      items: [
        'Renta media por unidad de consumo y renta neta media por hogar',
        'Tasa de riesgo de pobreza sin alquiler imputado',
        'AROPE, carencia material y social severa, baja intensidad laboral y coeficiente de Gini'
      ]
    },
    {
      title: 'Límites',
      items: [
        'La pieza describe patrones territoriales, no causalidad',
        'Se prioriza la versión sin alquiler imputado para mantener comparabilidad entre tablas',
        'Las comparaciones a 15 años se muestran como n/d cuando el histórico oficial no llega'
      ]
    }
  ];
}

export function buildLivingConditionsAnalysis({
  profile,
  incomeConsumptionRaw,
  incomeHouseholdRaw,
  povertyRaw,
  inequalityRaw,
  aropeRaw
}) {
  const metricMaps = {
    income: createSeriesMap(
      incomeConsumptionRaw,
      (label) => label.includes('renta media por unidad de consumo') && label.includes('todas las edades') && !label.includes('alquiler imputado')
    ),
    household: createSeriesMap(
      incomeHouseholdRaw,
      (label) => label.includes('renta neta media por hogar') && !label.includes('alquiler imputado')
    ),
    poverty: createSeriesMap(
      povertyRaw,
      (label) => label.includes('tasa de riesgo de pobreza') && label.includes('todas las edades') && !label.includes('alquiler imputado')
    ),
    gini: createSeriesMap(
      inequalityRaw,
      (label) => label.includes('gini') && label.includes('todas las edades') && !label.includes('alquiler imputado')
    ),
    arope: createSeriesMap(
      aropeRaw,
      (label) => label.includes('tasa de riesgo de pobreza o exclusion social')
    ),
    deprivation: createSeriesMap(
      aropeRaw,
      (label) => label.includes('carencia material y social severa')
    ),
    lowWork: createSeriesMap(
      aropeRaw,
      (label) => label.includes('baja intensidad en el trabajo')
    )
  };

  const labels = [...metricMaps.income.keys()].filter((label) => (
    metricMaps.household.has(label)
    && metricMaps.poverty.has(label)
    && metricMaps.gini.has(label)
    && metricMaps.arope.has(label)
    && metricMaps.deprivation.has(label)
    && metricMaps.lowWork.has(label)
  ));

  const rows = labels.map((label) => buildRow(label, metricMaps));
  const spain = rows.find((row) => row.label === NATIONAL_LABEL);
  const territories = filterTerritories(rows);

  if (!spain || !territories.length) {
    throw new Error('No hay datos suficientes para construir Condiciones de vida.');
  }

  const latestIncome = getLatest(spain.incomeSeries);
  const latestArope = getLatest(spain.aropeSeries);
  const highestIncome = pickExtreme(territories, 'incomeCurrent');
  const lowestPoverty = pickExtreme(territories, 'povertyCurrent', 'min');
  const highestArope = pickExtreme(territories, 'aropeCurrent');
  const highestGini = pickExtreme(territories, 'giniCurrent');
  const highestDeprivation = pickExtreme(territories, 'deprivationCurrent');

  const incomeStartYear = spain.incomeSeries[0]?.year ?? latestIncome?.year ?? '';
  const aropeStartYear = spain.aropeSeries[0]?.year ?? latestArope?.year ?? '';
  const latestYear = latestIncome?.year ?? latestArope?.year ?? '';

  return {
    profile,
    latestPeriod: formatPeriod(latestIncome),
    coverageCopy: `${territories.length} territorios y series anuales ${incomeStartYear}-${latestYear} de renta, pobreza y desigualdad, con AROPE ${aropeStartYear}-${latestYear}.`,
    resolutionCopy: 'La página cruza renta media ajustada al hogar, pobreza, AROPE, carencia severa y Gini para comparar presión material, mejora histórica y brecha territorial dentro de la ECV del INE.',
    readyStatus: `Lectura lista · último dato disponible: ${formatPeriod(latestIncome)}`,
    signalCards: buildSignalCards(spain),
    insights: [
      `España cierra ${latestYear} con una renta media por unidad de consumo de ${formatNumber(spain.incomeCurrent, 0)} €; son ${formatSigned(getChange(spain.incomeSeries, 10), 0)} € frente a ${latestYear - 10}. En ese mismo tramo la pobreza cambia ${formatSigned(getChange(spain.povertySeries, 10), 1)} puntos y el AROPE ${formatSigned(getChange(spain.aropeSeries, 10), 1)} puntos.`,
      `${highestIncome?.label ?? 'n/d'} lidera hoy la renta ajustada con ${formatNumber(highestIncome?.incomeCurrent ?? NaN, 0)} €, mientras ${lowestPoverty?.label ?? 'n/d'} presenta la tasa de pobreza más baja con ${formatNumber(lowestPoverty?.povertyCurrent ?? NaN, 1)}%. En el extremo opuesto, ${highestArope?.label ?? 'n/d'} concentra el mayor AROPE con ${formatNumber(highestArope?.aropeCurrent ?? NaN, 1)}%.`,
      `${highestGini?.label ?? 'n/d'} muestra la desigualdad más alta según el Gini (${formatNumber(highestGini?.giniCurrent ?? NaN, 1)}), y ${highestDeprivation?.label ?? 'n/d'} encabeza la carencia material y social severa con ${formatNumber(highestDeprivation?.deprivationCurrent ?? NaN, 1)}%. Eso indica que la mejora media de renta no elimina por sí sola los focos de privación intensa.`
    ],
    patternCards: buildPatternCards(territories),
    comparisonDecks: buildComparisonDecks(spain),
    trendChart: buildTrendChart(spain.aropeSeries),
    extremesCards: buildExtremesCards(territories),
    detailSection: buildDetailSection(territories),
    axisSection: buildAxisSection(territories),
    methodCards: buildMethodCards(latestYear, incomeStartYear, aropeStartYear)
  };
}
