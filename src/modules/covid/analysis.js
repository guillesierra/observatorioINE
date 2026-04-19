import { deltaArrow, formatNumber, formatSigned } from '../../utils/format.js';

const NATIONAL_LABEL = 'Total Nacional';
const COLORS = {
  spain: '#114b5f',
  leader: '#c43b2b',
  laggard: '#1c6a42',
  recovery: '#bf6f1f'
};

const LONG_DATE = new Intl.DateTimeFormat('es-ES', {
  timeZone: 'UTC',
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});

const SHORT_DATE = new Intl.DateTimeFormat('es-ES', {
  timeZone: 'UTC',
  day: '2-digit',
  month: 'short',
  year: '2-digit'
});

function splitLabel(name) {
  return String(name)
    .split('.')
    .map((part) => part.trim())
    .filter(Boolean);
}

function parseDailyPoint(point) {
  const date = new Date(point.Fecha);
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();

  return {
    timestamp: Number(point.Fecha),
    year,
    month,
    day,
    value: Number(point.Valor),
    key: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  };
}

function sortDailyPoints(data) {
  return (data ?? [])
    .map(parseDailyPoint)
    .filter((point) => Number.isFinite(point.value) && Number.isFinite(point.timestamp))
    .sort((left, right) => left.timestamp - right.timestamp);
}

function buildMobilityMap(raw) {
  const map = new Map();

  (raw ?? []).forEach((item) => {
    const [territory] = splitLabel(item.Nombre);
    if (!territory) return;

    const points = sortDailyPoints(item.Data);
    if (points.length) {
      map.set(territory, points);
    }
  });

  return map;
}

function buildPopulationMap(raw) {
  const map = new Map();

  (raw ?? []).forEach((item) => {
    const [territory] = splitLabel(item.Nombre);
    if (!territory) return;

    const points = sortDailyPoints(item.Data);
    const latest = points.at(-1);
    if (latest) {
      map.set(territory, latest.value);
    }
  });

  return map;
}

function formatDate(point) {
  if (!point) return 'n/d';
  return LONG_DATE.format(new Date(Date.UTC(point.year, point.month - 1, point.day)));
}

function formatShortDate(point) {
  if (!point) return '';
  return SHORT_DATE.format(new Date(Date.UTC(point.year, point.month - 1, point.day)));
}

function formatPopulation(value) {
  if (!Number.isFinite(value)) return 'n/d';
  if (value >= 1_000_000) {
    return `${formatNumber(value / 1_000_000, 2)} M`;
  }

  return `${formatNumber(value / 1_000, 0)} mil`;
}

function formatPopulationSigned(value) {
  if (!Number.isFinite(value)) return 'n/d';

  const abs = Math.abs(value);
  const formatted = abs >= 1_000_000
    ? `${formatNumber(abs / 1_000_000, 2)} M`
    : `${formatNumber(abs / 1_000, 0)} mil`;

  return `${value >= 0 ? '+' : '-'}${formatted}`;
}

function getLatest(points) {
  return points?.at(-1) ?? null;
}

function getFirst(points) {
  return points?.[0] ?? null;
}

function getMinimum(points) {
  if (!points?.length) return null;
  return points.reduce((best, current) => (current.value < best.value ? current : best));
}

function getDeltaText(value, digits, unit = '') {
  if (!Number.isFinite(value)) return 'n/d';
  const suffix = unit ? ` ${unit}` : '';
  return `${deltaArrow(value)} ${formatSigned(value, digits)}${suffix}`;
}

function getPopulationDeltaText(value) {
  if (!Number.isFinite(value)) return 'n/d';
  return `${deltaArrow(value)} ${formatPopulationSigned(value)}`;
}

function getHistoryLabel(points) {
  const first = getFirst(points);
  const latest = getLatest(points);
  if (!first || !latest) return 'sin histórico';
  return `${formatDate(first)}-${formatDate(latest)}`;
}

function buildRow(label, mobilityMap, populationMap) {
  const mobilitySeries = mobilityMap.get(label) ?? [];
  const latest = getLatest(mobilitySeries);
  const first = getFirst(mobilitySeries);
  const minimum = getMinimum(mobilitySeries);

  return {
    label,
    mobilitySeries,
    latest,
    first,
    minimum,
    latestCurrent: latest?.value ?? NaN,
    baselineCurrent: first?.value ?? NaN,
    minimumCurrent: minimum?.value ?? NaN,
    dropFromBaseline: Number.isFinite(first?.value) && Number.isFinite(minimum?.value) ? first.value - minimum.value : NaN,
    recoveryFromMinimum: Number.isFinite(latest?.value) && Number.isFinite(minimum?.value) ? latest.value - minimum.value : NaN,
    gapVsBaseline: Number.isFinite(latest?.value) && Number.isFinite(first?.value) ? latest.value - first.value : NaN,
    recoveryRate: Number.isFinite(first?.value) && Number.isFinite(minimum?.value) && Number.isFinite(latest?.value) && first.value !== minimum.value
      ? ((latest.value - minimum.value) / (first.value - minimum.value)) * 100
      : NaN,
    population2020: populationMap.get(label) ?? NaN,
    baselinePeopleOutsideArea: Number.isFinite(first?.value) && Number.isFinite(populationMap.get(label))
      ? (populationMap.get(label) * first.value) / 100
      : NaN,
    minimumPeopleOutsideArea: Number.isFinite(minimum?.value) && Number.isFinite(populationMap.get(label))
      ? (populationMap.get(label) * minimum.value) / 100
      : NaN,
    latestPeopleOutsideArea: Number.isFinite(latest?.value) && Number.isFinite(populationMap.get(label))
      ? (populationMap.get(label) * latest.value) / 100
      : NaN,
    peopleGapVsBaseline: Number.isFinite(latest?.value) && Number.isFinite(first?.value) && Number.isFinite(populationMap.get(label))
      ? (populationMap.get(label) * (latest.value - first.value)) / 100
      : NaN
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
      label: 'Salida final',
      value: spain.latestCurrent,
      unit: '%',
      digits: 2,
      delta: spain.gapVsBaseline,
      deltaText: `${getDeltaText(spain.gapVsBaseline, 2, 'p.p.')} vs 18/11/2019`,
      note: `Porcentaje de población que sale del área en España el ${formatDate(spain.latest)}.`,
      period: getHistoryLabel(spain.mobilitySeries),
      sparklineValues: spain.mobilitySeries.map((point) => point.value),
      sparklineColor: COLORS.spain
    },
    {
      label: 'Personas fuera del área',
      valueDisplay: formatPopulation(spain.latestPeopleOutsideArea),
      delta: spain.peopleGapVsBaseline,
      deltaText: `${getPopulationDeltaText(spain.peopleGapVsBaseline)} vs prepandemia`,
      note: `Estimación de personas que salen del área en España el ${formatDate(spain.latest)} usando la población de referencia 2020.`,
      period: `${formatDate(spain.first)}-${formatDate(spain.latest)}`,
      sparklineValues: [
        spain.baselinePeopleOutsideArea,
        spain.minimumPeopleOutsideArea,
        spain.latestPeopleOutsideArea
      ],
      sparklineColor: COLORS.recovery
    },
    {
      label: 'Mínimo pandémico',
      value: spain.minimumCurrent,
      unit: '%',
      digits: 2,
      delta: spain.recoveryFromMinimum,
      deltaText: `${getDeltaText(spain.recoveryFromMinimum, 2, 'p.p.')} hasta 28/12/2021`,
      note: `Mínimo observado durante la pandemia el ${formatDate(spain.minimum)}.`,
      period: formatDate(spain.minimum),
      sparklineValues: spain.mobilitySeries.map((point) => point.value),
      sparklineColor: COLORS.leader
    },
    {
      label: 'Shock recuperado',
      value: spain.recoveryRate,
      unit: '%',
      digits: 1,
      delta: spain.recoveryRate,
      deltaText: `${formatNumber(spain.recoveryRate, 1)}% del desplome recuperado`,
      note: `Parte del shock inicial recuperada entre el mínimo del ${formatDate(spain.minimum)} y el cierre del ${formatDate(spain.latest)}.`,
      period: `${formatDate(spain.minimum)}-${formatDate(spain.latest)}`,
      sparklineValues: [0, spain.recoveryRate],
      sparklineColor: COLORS.recovery
    }
  ];
}

function buildPatternCards(territories) {
  const highestLatest = pickExtreme(territories, 'latestCurrent');
  const bestRecoveryRate = pickExtreme(territories, 'recoveryRate');
  const deepestCollapse = pickExtreme(territories, 'dropFromBaseline');
  const biggestPeopleGap = pickExtreme(territories, 'peopleGapVsBaseline', 'min');

  return [
    {
      title: 'Mayor movilidad final',
      value: highestLatest?.latestCurrent,
      unit: '%',
      digits: 2,
      delta: highestLatest?.gapVsBaseline,
      deltaText: `${getDeltaText(highestLatest?.gapVsBaseline, 2, 'p.p.')} vs prepandemia`,
      note: `${highestLatest?.label ?? 'n/d'} cerró el 28 de diciembre de 2021 con la mayor salida de población fuera del área.`
    },
    {
      title: 'Mayor recuperación del shock',
      value: bestRecoveryRate?.recoveryRate,
      unit: '%',
      digits: 1,
      delta: bestRecoveryRate?.gapVsBaseline,
      deltaText: `${getDeltaText(bestRecoveryRate?.gapVsBaseline, 2, 'p.p.')} vs prepandemia`,
      note: `${bestRecoveryRate?.label ?? 'n/d'} es el territorio que más parte del desplome consiguió recuperar al cierre de 2021.`
    },
    {
      title: 'Mayor desplome inicial',
      value: deepestCollapse?.dropFromBaseline,
      unit: ' p.p.',
      digits: 2,
      delta: deepestCollapse?.gapVsBaseline,
      deltaText: `${getDeltaText(deepestCollapse?.gapVsBaseline, 2, 'p.p.')} al cierre`,
      note: `${deepestCollapse?.label ?? 'n/d'} sufrió la mayor caída desde el punto prepandemia hasta su mínimo observado.`
    },
    {
      title: 'Mayor déficit absoluto',
      valueDisplay: formatPopulation(Math.abs(biggestPeopleGap?.peopleGapVsBaseline ?? NaN)),
      delta: biggestPeopleGap?.peopleGapVsBaseline,
      deltaText: `${getPopulationDeltaText(biggestPeopleGap?.peopleGapVsBaseline)} vs prepandemia`,
      note: `${biggestPeopleGap?.label ?? 'n/d'} concentra el mayor déficit absoluto de personas que salen del área frente al nivel prepandemia.`
    }
  ];
}

function buildComparisonDeck(row) {
  return {
    eyebrow: row.label === NATIONAL_LABEL ? 'España' : 'Territorio',
    title: row.label === NATIONAL_LABEL ? 'Movilidad fuera del área' : row.label,
    pill: getHistoryLabel(row.mobilitySeries),
    steps: [
      {
        label: 'Prepandemia',
        value: row.baselineCurrent,
        unit: '%',
        digits: 2,
        period: formatDate(row.first)
      },
      {
        label: 'Mínimo',
        value: row.minimumCurrent,
        unit: '%',
        digits: 2,
        period: formatDate(row.minimum)
      },
      {
        label: 'Último dato',
        value: row.latestCurrent,
        unit: '%',
        digits: 2,
        period: formatDate(row.latest),
        current: true
      }
    ],
    note: `Desde el mínimo del ${formatDate(row.minimum)} la movilidad cambia ${formatSigned(row.recoveryFromMinimum, 2)} puntos, recupera ${formatNumber(row.recoveryRate, 1)}% del shock y frente al ${formatDate(row.first)} aún marca ${formatSigned(row.gapVsBaseline, 2)} puntos.`
  };
}

function buildDistinctComparisonDecks(spain, territories) {
  const highestLatest = pickExtreme(territories, 'latestCurrent');
  const lowestLatest = pickExtreme(territories, 'latestCurrent', 'min');
  const strongestRecovery = pickExtreme(territories, 'recoveryFromMinimum');
  const widestGap = pickExtreme(territories, 'gapVsBaseline', 'min');

  const rows = [spain, highestLatest, lowestLatest, strongestRecovery, widestGap]
    .filter(Boolean)
    .filter((row, index, all) => all.findIndex((item) => item.label === row.label) === index)
    .slice(0, 4);

  return rows.map(buildComparisonDeck);
}

function buildLookup(points) {
  return new Map((points ?? []).map((point) => [point.key, point.value]));
}

function buildTrendChart(spain, territories) {
  const highestLatest = pickExtreme(territories, 'latestCurrent');
  const lowestLatest = pickExtreme(territories, 'latestCurrent', 'min');
  const base = spain.mobilitySeries;
  const keys = base.map((point) => point.key);

  return {
    ariaLabel: 'Evolución diaria del porcentaje de población que sale del área en España y en los territorios con mayor y menor movilidad final',
    digits: 2,
    xLabel: 'Fecha',
    yLabel: 'Población que sale del área (%)',
    labels: base.map(formatShortDate),
    series: [
      {
        label: 'España',
        color: COLORS.spain,
        values: base.map((point) => point.value)
      },
      ...(highestLatest ? [{
        label: highestLatest.label,
        color: COLORS.leader,
        values: keys.map((key) => buildLookup(highestLatest.mobilitySeries).get(key) ?? NaN)
      }] : []),
      ...(lowestLatest ? [{
        label: lowestLatest.label,
        color: COLORS.laggard,
        values: keys.map((key) => buildLookup(lowestLatest.mobilitySeries).get(key) ?? NaN)
      }] : [])
    ]
  };
}

function buildExtremesCards(territories) {
  const highestLatest = pickExtreme(territories, 'latestCurrent');
  const lowestLatest = pickExtreme(territories, 'latestCurrent', 'min');
  const strongestRecoveryRate = pickExtreme(territories, 'recoveryRate');
  const widestGap = pickExtreme(territories, 'gapVsBaseline', 'min');

  return [
    {
      title: 'Mayor movilidad final',
      value: highestLatest?.latestCurrent,
      unit: '%',
      digits: 2,
      delta: highestLatest?.gapVsBaseline,
      deltaText: `${getDeltaText(highestLatest?.gapVsBaseline, 2, 'p.p.')} vs prepandemia`,
      note: `${highestLatest?.label ?? 'n/d'} registra el nivel final más alto al cierre del 28 de diciembre de 2021.`
    },
    {
      title: 'Menor movilidad final',
      value: lowestLatest?.latestCurrent,
      unit: '%',
      digits: 2,
      delta: lowestLatest?.gapVsBaseline,
      deltaText: `${getDeltaText(lowestLatest?.gapVsBaseline, 2, 'p.p.')} vs prepandemia`,
      note: `${lowestLatest?.label ?? 'n/d'} registra el nivel final más bajo al cierre del 28 de diciembre de 2021.`
    },
    {
      title: 'Mayor recuperación del shock',
      value: strongestRecoveryRate?.recoveryRate,
      unit: '%',
      digits: 1,
      delta: strongestRecoveryRate?.gapVsBaseline,
      deltaText: `${getDeltaText(strongestRecoveryRate?.gapVsBaseline, 2, 'p.p.')} vs prepandemia`,
      note: `${strongestRecoveryRate?.label ?? 'n/d'} es el territorio que más parte del shock inicial consigue recuperar.`
    },
    {
      title: 'Mayor brecha prepandemia',
      value: widestGap?.gapVsBaseline,
      unit: ' p.p.',
      digits: 2,
      delta: widestGap?.gapVsBaseline,
      deltaText: `${getDeltaText(widestGap?.gapVsBaseline, 2, 'p.p.')}`,
      note: `${widestGap?.label ?? 'n/d'} mantiene la distancia final más amplia frente al nivel prepandemia.`
    }
  ];
}

function buildDetailSection(territories) {
  return {
    matrix: {
      labelColumn: 'Territorio',
      columns: [
        { key: 'latestCurrent', label: '28/12/2021', digits: 2 },
        { key: 'minimumCurrent', label: 'Mínimo', digits: 2 },
        { key: 'recoveryFromMinimum', label: 'Recuperación', digits: 2, signed: true },
        { key: 'recoveryRate', label: '% shock recup.', digits: 1 },
        { key: 'gapVsBaseline', label: 'Brecha vs 18/11/2019', digits: 2, signed: true },
        { key: 'latestPeopleOutsideArea', label: 'Personas fuera', digits: 0 }
      ],
      rows: territories
        .slice()
        .sort((left, right) => right.latestCurrent - left.latestCurrent)
        .map((row) => ({
          label: row.label,
          latestCurrent: row.latestCurrent,
          minimumCurrent: row.minimumCurrent,
          recoveryFromMinimum: row.recoveryFromMinimum,
          recoveryRate: row.recoveryRate,
          gapVsBaseline: row.gapVsBaseline,
          latestPeopleOutsideArea: row.latestPeopleOutsideArea
        })),
      note: 'La matriz compara nivel final, mínimo, rebote acumulado, porcentaje del shock recuperado, brecha frente al prepandemia y estimación de personas que salen del área.'
    },
    ranking: {
      items: territories
        .slice()
        .sort((left, right) => right.latestCurrent - left.latestCurrent)
        .slice(0, 10)
        .map((row) => ({
          label: row.label,
          value: row.latestCurrent,
          unit: '%',
          digits: 2,
          metaPrimary: `Prepandemia ${formatNumber(row.baselineCurrent, 2)}%`,
          metaSecondary: `Mínimo ${formatNumber(row.minimumCurrent, 2)}%`,
          metaTertiary: `Shock recup. ${formatNumber(row.recoveryRate, 1)}%`,
          metaQuaternary: `Fuera área ${formatPopulation(row.latestPeopleOutsideArea)}`
        }))
    }
  };
}

function buildAxisSection(territories) {
  const strongestRecoveryRate = pickExtreme(territories, 'recoveryRate');
  const weakestRecoveryRate = pickExtreme(territories, 'recoveryRate', 'min');
  const closestToBaseline = pickExtreme(territories, 'gapVsBaseline');
  const biggestPeopleGap = pickExtreme(territories, 'peopleGapVsBaseline', 'min');

  return {
    ranking: {
      items: territories
        .slice()
        .sort((left, right) => right.recoveryRate - left.recoveryRate)
        .slice(0, 10)
        .map((row) => ({
          label: row.label,
          value: row.recoveryRate,
          unit: '%',
          digits: 1,
          metaPrimary: `28/12/2021 ${formatNumber(row.latestCurrent, 2)}%`,
          metaSecondary: `Mínimo ${formatNumber(row.minimumCurrent, 2)}%`,
          metaTertiary: `Brecha prepandemia ${formatSigned(row.gapVsBaseline, 2)} p.p.`,
          metaQuaternary: `Déficit ${formatPopulationSigned(row.peopleGapVsBaseline)}`
        }))
    },
    cards: [
      {
        title: 'Mayor recuperación del shock',
        value: strongestRecoveryRate?.recoveryRate,
        unit: '%',
        digits: 1,
        delta: strongestRecoveryRate?.gapVsBaseline,
        deltaText: `${getDeltaText(strongestRecoveryRate?.gapVsBaseline, 2, 'p.p.')} vs prepandemia`,
        note: `${strongestRecoveryRate?.label ?? 'n/d'} recupera la mayor parte del desplome inicial entre el mínimo y el cierre de 2021.`
      },
      {
        title: 'Menor recuperación del shock',
        value: weakestRecoveryRate?.recoveryRate,
        unit: '%',
        digits: 1,
        delta: weakestRecoveryRate?.gapVsBaseline,
        deltaText: `${getDeltaText(weakestRecoveryRate?.gapVsBaseline, 2, 'p.p.')} vs prepandemia`,
        note: `${weakestRecoveryRate?.label ?? 'n/d'} es el territorio que menos parte del shock consigue recuperar al cierre.`
      },
      {
        title: 'Más cerca del prepandemia',
        value: closestToBaseline?.gapVsBaseline,
        unit: ' p.p.',
        digits: 2,
        delta: closestToBaseline?.gapVsBaseline,
        deltaText: `${getDeltaText(closestToBaseline?.gapVsBaseline, 2, 'p.p.')}`,
        note: `${closestToBaseline?.label ?? 'n/d'} termina 2021 más cerca del punto prepandemia del 18 de noviembre de 2019.`
      },
      {
        title: 'Mayor déficit absoluto',
        valueDisplay: formatPopulation(Math.abs(biggestPeopleGap?.peopleGapVsBaseline ?? NaN)),
        delta: biggestPeopleGap?.peopleGapVsBaseline,
        deltaText: `${getPopulationDeltaText(biggestPeopleGap?.peopleGapVsBaseline)} vs prepandemia`,
        note: `${biggestPeopleGap?.label ?? 'n/d'} concentra la mayor pérdida absoluta de personas que salen del área frente al nivel prepandemia.`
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
        `Serie diaria ${formatDate(firstPoint)}-${formatDate(latestPoint)}`,
        'Porcentaje de población que sale del área y población de referencia 2020'
      ]
    },
    {
      title: 'Indicadores usados',
      items: [
        'Porcentaje de población que sale del área',
        'Mínimo observado durante la pandemia y recuperación posterior',
        'Brecha final frente al punto prepandemia del 18 de noviembre de 2019',
        'Porcentaje del shock recuperado y estimación de personas que salen del área'
      ]
    },
    {
      title: 'Límites',
      items: [
        'La operación es experimental y el propio INE la cerró con publicación EM-4 2021',
        'La serie diaria no representa toda la pandemia desde enero de 2020, sino el calendario publicado por el INE',
        'El módulo no mide contagios, hospitalización, mortalidad ni causalidad de las restricciones'
      ]
    }
  ];
}

export function buildCovidAnalysis({ profile, mobilityRaw, populationRaw }) {
  const mobilityMap = buildMobilityMap(mobilityRaw);
  const populationMap = buildPopulationMap(populationRaw);

  const labels = [...mobilityMap.keys()].filter((label) => populationMap.has(label));
  const rows = labels.map((label) => buildRow(label, mobilityMap, populationMap));
  const spain = rows.find((row) => row.label === NATIONAL_LABEL);
  const territories = rows.filter((row) => row.label !== NATIONAL_LABEL);

  if (!spain || !territories.length) {
    throw new Error('No hay datos suficientes para construir Movilidad COVID19.');
  }

  const highestLatest = pickExtreme(territories, 'latestCurrent');
  const lowestLatest = pickExtreme(territories, 'latestCurrent', 'min');
  const strongestRecovery = pickExtreme(territories, 'recoveryFromMinimum');
  const strongestRecoveryRate = pickExtreme(territories, 'recoveryRate');
  const closestToBaseline = pickExtreme(territories, 'gapVsBaseline');
  const widestGap = pickExtreme(territories, 'gapVsBaseline', 'min');
  const biggestPeopleGap = pickExtreme(territories, 'peopleGapVsBaseline', 'min');
  const recoveredAtOrAboveBaseline = territories.filter((row) => row.gapVsBaseline >= 0);

  return {
    profile,
    latestPeriod: formatDate(spain.latest),
    coverageCopy: `${territories.length} territorios entre comunidades y ciudades autónomas y serie diaria ${formatDate(spain.first)}-${formatDate(spain.latest)} del porcentaje de población que sale del área, con población de referencia 2020.`,
    resolutionCopy: 'La página cruza el punto prepandemia del 18 de noviembre de 2019, el mínimo pandémico y el cierre del 28 de diciembre de 2021 para medir recuperación, rezago territorial y déficit absoluto de movilidad.',
    readyStatus: `Lectura lista · último dato disponible: ${formatDate(spain.latest)}`,
    signalCards: buildSignalCards(spain),
    insights: [
      `España pasa del ${formatNumber(spain.baselineCurrent, 2)}% de población que salía del área el ${formatDate(spain.first)} al mínimo del ${formatNumber(spain.minimumCurrent, 2)}% el ${formatDate(spain.minimum)}. El 28 de diciembre de 2021 cierra en ${formatNumber(spain.latestCurrent, 2)}%, recupera ${formatNumber(spain.recoveryRate, 1)}% del shock y todavía marca ${formatSigned(spain.gapVsBaseline, 2)} puntos frente al prepandemia.`,
      `${highestLatest?.label ?? 'n/d'} termina 2021 con la movilidad final más alta (${formatNumber(highestLatest?.latestCurrent ?? NaN, 2)}%), mientras ${lowestLatest?.label ?? 'n/d'} cierra con la más baja (${formatNumber(lowestLatest?.latestCurrent ?? NaN, 2)}%). La mayor recuperación normalizada aparece en ${strongestRecoveryRate?.label ?? 'n/d'} con ${formatNumber(strongestRecoveryRate?.recoveryRate ?? NaN, 1)}% del shock recuperado, y la mayor recuperación en puntos se observa en ${strongestRecovery?.label ?? 'n/d'} con ${formatSigned(strongestRecovery?.recoveryFromMinimum ?? NaN, 2)} puntos.`,
      `${closestToBaseline?.label ?? 'n/d'} es el territorio más próximo a su nivel prepandemia, con una brecha de ${formatSigned(closestToBaseline?.gapVsBaseline ?? NaN, 2)} puntos, mientras ${widestGap?.label ?? 'n/d'} registra la distancia final más amplia con ${formatSigned(widestGap?.gapVsBaseline ?? NaN, 2)} puntos. ${biggestPeopleGap?.label ?? 'n/d'} concentra el mayor déficit absoluto con ${formatPopulationSigned(biggestPeopleGap?.peopleGapVsBaseline ?? NaN)} personas respecto al punto prepandemia. ${recoveredAtOrAboveBaseline.length ? `${recoveredAtOrAboveBaseline.length} territorios igualan o superan el nivel prepandemia.` : 'Ningún territorio recupera del todo el nivel prepandemia al cierre de 2021.'}`
    ],
    patternCards: buildPatternCards(territories),
    comparisonDecks: buildDistinctComparisonDecks(spain, territories),
    trendChart: buildTrendChart(spain, territories),
    extremesCards: buildExtremesCards(territories),
    detailSection: buildDetailSection(territories),
    axisSection: buildAxisSection(territories),
    methodCards: buildMethodCards(spain.first, spain.latest, territories.length)
  };
}
