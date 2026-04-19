import { average, formatNumber, formatSigned, normalizeText } from '../../utils/format.js';

const COMPARISON_YEARS = [5, 10, 15];
const COLORS = {
  dark: '#11110f',
  red: '#c43b2b',
  green: '#1c6a42'
};

const TIC_INDICATORS = [
  { key: 'severalDaily', label: 'Han usado Internet varias veces al día' },
  { key: 'daily', label: 'Han usado Internet diariamente (al menos 5 días a la semana)' },
  { key: 'weekly', label: 'Han usado Internet semanalmente (al menos una vez a la semana)' },
  { key: 'last3', label: 'Han usado Internet en los últimos 3 meses' },
  { key: 'last12', label: 'Han usado Internet en los últimos 12 meses' },
  { key: 'ever', label: 'Han usado Internet alguna vez' },
  { key: 'population', label: 'Total' }
];

function getNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : NaN;
}

function getYearFromLabel(label) {
  const match = String(label).match(/\b(19|20)\d{2}\b/u);
  return match ? Number(match[0]) : NaN;
}

function normalizeTerritory(name) {
  return normalizeText(name) === 'total nacional' ? 'España' : String(name).trim();
}

function dedupeAnnualPoints(data) {
  const seen = new Map();

  (data ?? []).forEach((item) => {
    const year = getYearFromLabel(item.NombrePeriodo);
    const value = getNumber(item.Valor);

    if (!Number.isFinite(year) || !Number.isFinite(value) || seen.has(year)) {
      return;
    }

    seen.set(year, value);
  });

  return [...seen.entries()]
    .sort((left, right) => left[0] - right[0])
    .map(([year, value]) => ({ year, value }));
}

function getComparison(stat, yearsBack) {
  return stat.comparisons.find((comparison) => comparison.yearsBack === yearsBack) ?? null;
}

function getHistoryWindowLabel(stat) {
  return `Serie ${stat.historical.availableFrom}-${stat.historical.availableTo}`;
}

function getComparisonStrip(stat, digits = 2, unit = 'pp') {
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
    throw new Error('No hay puntos suficientes para construir una serie anual.');
  }

  const latest = points.at(-1);
  const previous = points.at(-2) ?? null;
  const values = points.map((point) => point.value);
  const mean = average(values);
  const variance = average(values.map((value) => (value - mean) ** 2));
  const stdDev = Math.sqrt(variance);

  return {
    points,
    latest,
    previous,
    current: latest.value,
    deltaYoY: previous ? latest.value - previous.value : 0,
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
      availableFrom: points[0].year,
      availableTo: latest.year,
      mean,
      stdDev,
      deltaVsMean: latest.value - mean,
      zScore: stdDev ? (latest.value - mean) / stdDev : 0,
      rank: 1 + values.filter((value) => value > latest.value).length,
      total: values.length
    }
  };
}

function buildHistoricalDeck({ eyebrow, title, pill, stat, unit, digits = 2, note }) {
  return {
    eyebrow,
    title,
    pill,
    steps: [
      {
        label: 'Actual',
        value: stat.current,
        unit,
        digits,
        period: String(stat.latest.year),
        current: true
      },
      ...COMPARISON_YEARS.map((yearsBack) => {
        const comparison = getComparison(stat, yearsBack);
        if (!comparison) {
          return {
            label: `Hace ${yearsBack} años`,
            valueDisplay: 'n/d',
            period: `Serie ${stat.historical.availableFrom}-${stat.historical.availableTo}`,
            unavailable: true
          };
        }

        return {
          label: `Hace ${yearsBack} años`,
          value: comparison.point.value,
          unit,
          digits,
          period: String(comparison.point.year)
        };
      })
    ],
    note
  };
}

function getTopBy(list, selector) {
  return [...list].sort((left, right) => selector(right) - selector(left))[0] ?? null;
}

function getBottomBy(list, selector) {
  return [...list].sort((left, right) => selector(left) - selector(right))[0] ?? null;
}

function getComparisonDelta(stat, yearsBack) {
  return getComparison(stat, yearsBack)?.delta ?? NaN;
}

function buildResearchDevelopmentSeries(raw) {
  return (raw ?? [])
    .map((item) => ({
      label: normalizeTerritory(item.Nombre),
      points: dedupeAnnualPoints(item.Data)
    }))
    .filter((entry) => entry.points.length >= 8);
}

function buildGapSeries(territories) {
  const yearSet = new Set(territories.flatMap((territory) => territory.points.map((point) => point.year)));

  return [...yearSet]
    .sort((left, right) => left - right)
    .map((year) => {
      const values = territories
        .map((territory) => territory.points.find((point) => point.year === year)?.value ?? NaN)
        .filter((value) => Number.isFinite(value));

      if (values.length < 2) {
        return null;
      }

      return {
        year,
        value: Math.max(...values) - Math.min(...values)
      };
    })
    .filter(Boolean);
}

function getRoundingUnit(unit) {
  return unit ? ` ${unit}` : '';
}

function buildResearchDevelopmentSignalCards({ national, leader, laggard, gapStat, aboveSpainCount, totalTerritories, strongestGain15 }) {
  const national15 = getComparison(national, 15);
  const gap5 = getComparison(gapStat, 5);

  return [
    {
      label: 'España',
      value: national.current,
      digits: 2,
      unit: '% PIB',
      delta: national.deltaYoY,
      deltaText: `${formatSigned(national.deltaYoY, 2)} pp`,
      note: national15
        ? `El esfuerzo actual se sitúa ${formatSigned(national15.delta, 2)} pp sobre ${national15.point.year} y queda en una serie ${national.historical.availableFrom}-${national.historical.availableTo}.`
        : `La serie oficial arranca en ${national.historical.availableFrom}; no hay comparación a 15 años.`,
      period: getHistoryWindowLabel(national),
      sparklineValues: national.sparklineValues,
      sparklineColor: COLORS.dark
    },
    {
      label: 'Territorio líder',
      value: leader.current,
      digits: 2,
      unit: '% PIB',
      delta: leader.gapVsNational,
      deltaText: `${formatSigned(leader.gapVsNational, 2)} pp sobre España`,
      note: `${leader.label} lidera el mapa actual y mantiene ${getComparisonStrip(leader, 2, 'pp')} frente a su propio histórico.`,
      period: getHistoryWindowLabel(leader),
      sparklineValues: leader.sparklineValues,
      sparklineColor: COLORS.red
    },
    {
      label: 'Brecha líder-rezagado',
      value: gapStat.current,
      digits: 2,
      unit: 'pp',
      delta: gap5?.delta ?? 0,
      deltaText: gap5 ? `${formatSigned(gap5.delta, 2)} pp vs ${gap5.point.year}` : '5a n/d',
      note: `${leader.label} y ${laggard.label} marcan hoy la distancia máxima del mapa, con ${aboveSpainCount} de ${totalTerritories} territorios por encima de España.`,
      period: getHistoryWindowLabel(gapStat),
      sparklineValues: gapStat.sparklineValues,
      sparklineColor: COLORS.dark
    },
    {
      label: 'Mayor avance a 15 años',
      value: strongestGain15?.current ?? NaN,
      digits: 2,
      unit: '% PIB',
      delta: strongestGain15?.delta15 ?? 0,
      deltaText: strongestGain15 ? `${formatSigned(strongestGain15.delta15, 2)} pp a 15 años` : '15a n/d',
      note: strongestGain15
        ? `${strongestGain15.label} es el territorio que más gana frente a ${strongestGain15.latest.year - 15}, no solo el que más alto está hoy.`
        : 'No hay territorios con referencia completa a 15 años dentro del corte disponible.',
      period: strongestGain15 ? getHistoryWindowLabel(strongestGain15) : ''
    }
  ];
}

function buildResearchDevelopmentPatternCards({ national, territoryStats, aboveSpainCount, gapStat, leader, laggard }) {
  const convergenceTerritory = getBottomBy(territoryStats, (territory) => Math.abs(territory.gapVsNational));
  const strongestDropMean = getBottomBy(territoryStats, (territory) => territory.historical.deltaVsMean);

  return [
    {
      title: 'Territorios por encima de España',
      value: aboveSpainCount,
      digits: 0,
      delta: aboveSpainCount - (territoryStats.length / 2),
      deltaText: `${aboveSpainCount}/${territoryStats.length}`,
      note: `El dato nacional de ${formatNumber(national.current, 2)}% PIB deja a ${territoryStats.length - aboveSpainCount} territorios por debajo del promedio nacional.`
    },
    {
      title: 'Territorio más convergente',
      value: convergenceTerritory?.current ?? NaN,
      digits: 2,
      unit: '% PIB',
      delta: convergenceTerritory?.gapVsNational ?? 0,
      deltaText: convergenceTerritory ? `${formatSigned(convergenceTerritory.gapVsNational, 2)} pp` : 'n/d',
      note: convergenceTerritory
        ? `${convergenceTerritory.label} es el territorio más cerca de España en el último corte.`
        : 'No hay suficiente detalle territorial para medir convergencia.'
    },
    {
      title: 'Más por debajo de su media',
      value: strongestDropMean?.current ?? NaN,
      digits: 2,
      unit: '% PIB',
      delta: strongestDropMean?.historical.deltaVsMean ?? 0,
      deltaText: strongestDropMean ? `${formatSigned(strongestDropMean.historical.deltaVsMean, 2)} pp vs media` : 'n/d',
      note: strongestDropMean
        ? `${strongestDropMean.label} es el territorio más por debajo de su media ${strongestDropMean.historical.availableFrom}-${strongestDropMean.historical.availableTo}.`
        : 'No hay suficiente histórico para medir desvío frente a la media.'
    },
    {
      title: 'Brecha alta vs baja',
      value: gapStat.current,
      digits: 2,
      unit: 'pp',
      delta: gapStat.deltaYoY,
      deltaText: `${formatSigned(gapStat.deltaYoY, 2)} pp interanual`,
      note: `${leader.label} y ${laggard.label} fijan la horquilla territorial actual del submódulo.`
    }
  ];
}

function buildResearchDevelopmentInsights({ national, leader, laggard, strongestGain15, strongestAboveMean, strongestBelowMean, gapStat }) {
  const national10 = getComparison(national, 10);
  const gap10 = getComparison(gapStat, 10);

  return [
    national10
      ? `España se sitúa en ${formatNumber(national.current, 2)}% del PIB en ${national.latest.year}, ${formatSigned(national10.delta, 2)} puntos por encima de ${national10.point.year}, lo que confirma una recuperación clara del esfuerzo agregado en I+D.`
      : `España se sitúa en ${formatNumber(national.current, 2)}% del PIB en el último dato disponible, pero el histórico comparable a 10 años no está completo.`,
    `${leader.label} lidera el mapa con ${formatNumber(leader.current, 2)}% del PIB, mientras ${laggard.label} cierra la tabla con ${formatNumber(laggard.current, 2)}%; la brecha territorial actual alcanza ${formatNumber(gapStat.current, 2)} puntos.`,
    strongestGain15
      ? `${strongestGain15.label} es el territorio que más mejora a 15 años (${formatSigned(strongestGain15.delta15, 2)} puntos), pero el mayor desacople frente a la media propia aparece entre ${strongestAboveMean.label} y ${strongestBelowMean.label}.`
      : `${strongestAboveMean.label} es hoy el territorio más por encima de su media histórica, mientras ${strongestBelowMean.label} es el que más se queda por debajo de su trayectoria habitual.${gap10 ? ` La brecha frente a hace 10 años cambia ${formatSigned(gap10.delta, 2)} puntos.` : ''}`
  ];
}

function buildResearchDevelopmentMethodCards(national) {
  return [
    {
      title: 'Qué detecta',
      items: [
        'Comparativa territorial del gasto en I+D sobre PIB',
        'Cambios frente a 5, 10 y 15 años cuando existen en la serie',
        'Territorios más por encima o por debajo de su media histórica',
        'Brecha entre comunidad líder y rezagada'
      ]
    },
    {
      title: 'Cobertura real',
      items: [
        `${national.historical.availableFrom}-${national.historical.availableTo} para la serie nacional`,
        '19 territorios con lectura territorial comparable',
        'Magnitud expresada en porcentaje del PIB',
        'Lectura descriptiva, no causal'
      ]
    }
  ];
}

export function buildResearchDevelopmentAnalysis({ profile, raw }) {
  const series = buildResearchDevelopmentSeries(raw);
  const nationalSeries = series.find((entry) => entry.label === 'España');
  const territorySeries = series.filter((entry) => entry.label !== 'España');

  if (!nationalSeries || territorySeries.length < 3) {
    throw new Error('No se han encontrado suficientes series de I+D para construir el módulo.');
  }

  const national = buildAnnualStat(nationalSeries.points);
  const territoryStats = territorySeries
    .map((entry) => {
      const stat = buildAnnualStat(entry.points);
      return {
        label: entry.label,
        ...stat,
        gapVsNational: stat.current - national.current,
        delta5: getComparisonDelta(stat, 5),
        delta10: getComparisonDelta(stat, 10),
        delta15: getComparisonDelta(stat, 15)
      };
    })
    .sort((left, right) => right.current - left.current);

  const leader = territoryStats[0];
  const laggard = territoryStats.at(-1);
  const aboveSpainCount = territoryStats.filter((territory) => territory.current > national.current).length;
  const strongestGain15 = getTopBy(territoryStats.filter((territory) => Number.isFinite(territory.delta15)), (territory) => territory.delta15);
  const strongestAboveMean = getTopBy(territoryStats, (territory) => territory.historical.deltaVsMean);
  const strongestBelowMean = getBottomBy(territoryStats, (territory) => territory.historical.deltaVsMean);
  const gapStat = buildAnnualStat(buildGapSeries(territorySeries));

  return {
    profile,
    latestPeriod: String(national.latest.year),
    coverageCopy: `${territoryStats.length} territorios y serie anual ${national.historical.availableFrom}-${national.historical.availableTo} del gasto en I+D sobre PIB.`,
    resolutionCopy: 'La lectura compara el presente con hace 5, 10 y 15 años, mide distancia frente a España y localiza qué comunidades se apartan más de su propia trayectoria.',
    readyStatus: `Lectura lista · I+D ${national.latest.year}`,
    signalCards: buildResearchDevelopmentSignalCards({
      national,
      leader,
      laggard,
      gapStat,
      aboveSpainCount,
      totalTerritories: territoryStats.length,
      strongestGain15
    }),
    insights: buildResearchDevelopmentInsights({
      national,
      leader,
      laggard,
      strongestGain15,
      strongestAboveMean,
      strongestBelowMean,
      gapStat
    }),
    patternCards: buildResearchDevelopmentPatternCards({
      national,
      territoryStats,
      aboveSpainCount,
      gapStat,
      leader,
      laggard
    }),
    comparisonDecks: [
      buildHistoricalDeck({
        eyebrow: 'Serie nacional',
        title: 'España',
        pill: `${national.latest.year}`,
        stat: national,
        unit: '% PIB',
        note: `Comparativas: ${getComparisonStrip(national, 2, 'pp')}. Serie ${national.historical.availableFrom}-${national.historical.availableTo}.`
      }),
      buildHistoricalDeck({
        eyebrow: 'Brecha territorial',
        title: 'Líder vs rezagado',
        pill: `${formatNumber(gapStat.current, 2)} pp`,
        stat: gapStat,
        unit: 'pp',
        note: `La horquilla entre el territorio más alto y el más bajo queda hoy en ${formatNumber(gapStat.current, 2)} puntos. ${getComparisonStrip(gapStat, 2, 'pp')}.`
      }),
      buildHistoricalDeck({
        eyebrow: 'Territorio líder actual',
        title: leader.label,
        pill: `${formatNumber(leader.current, 2)}% PIB`,
        stat: leader,
        unit: '% PIB',
        note: `${leader.label} mantiene ${formatSigned(leader.gapVsNational, 2)} puntos sobre España y ${getComparisonStrip(leader, 2, 'pp')}.`
      })
    ],
    trendChart: {
      kind: 'line',
      ariaLabel: 'Trayectoria de España, territorio líder y territorio rezagado en I+D',
      digits: 2,
      xLabel: 'Año',
      yLabel: 'Gasto en I+D (% del PIB)',
      labels: national.points.map((point) => String(point.year)),
      series: [
        {
          label: 'España',
          color: COLORS.dark,
          values: national.points.map((point) => point.value)
        },
        {
          label: leader.label,
          color: COLORS.red,
          values: leader.points.map((point) => point.value)
        },
        {
          label: laggard.label,
          color: COLORS.green,
          values: laggard.points.map((point) => point.value)
        }
      ]
    },
    extremesCards: [
      {
        title: 'Más por encima de su media',
        value: strongestAboveMean.current,
        digits: 2,
        unit: '% PIB',
        delta: strongestAboveMean.historical.deltaVsMean,
        deltaText: `${formatSigned(strongestAboveMean.historical.deltaVsMean, 2)} pp`,
        note: `${strongestAboveMean.label} es el territorio más por encima de su media histórica.`
      },
      {
        title: 'Más por debajo de su media',
        value: strongestBelowMean.current,
        digits: 2,
        unit: '% PIB',
        delta: strongestBelowMean.historical.deltaVsMean,
        deltaText: `${formatSigned(strongestBelowMean.historical.deltaVsMean, 2)} pp`,
        note: `${strongestBelowMean.label} es el territorio más por debajo de su trayectoria media.`
      },
      {
        title: 'Mayor salto a 15 años',
        value: strongestGain15?.current ?? NaN,
        digits: 2,
        unit: '% PIB',
        delta: strongestGain15?.delta15 ?? 0,
        deltaText: strongestGain15 ? `${formatSigned(strongestGain15.delta15, 2)} pp` : 'n/d',
        note: strongestGain15
          ? `${strongestGain15.label} es quien más gana frente a hace 15 años.`
          : 'No hay suficiente histórico territorial para medir el salto a 15 años.'
      },
      {
        title: 'Brecha territorial actual',
        value: gapStat.current,
        digits: 2,
        unit: 'pp',
        delta: gapStat.historical.deltaVsMean,
        deltaText: `${formatSigned(gapStat.historical.deltaVsMean, 2)} pp vs media`,
        note: 'La diferencia entre el territorio más alto y el más bajo se compara aquí contra su propia media histórica.'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'current', label: 'Actual', digits: 2 },
          { key: 'gapVsNational', label: 'Vs España', digits: 2, signed: true },
          { key: 'delta5', label: 'Vs 5a', digits: 2, signed: true },
          { key: 'delta10', label: 'Vs 10a', digits: 2, signed: true },
          { key: 'delta15', label: 'Vs 15a', digits: 2, signed: true },
          { key: 'deltaVsMean', label: 'Vs media', digits: 2, signed: true }
        ],
        rows: territoryStats.map((territory) => ({
          label: territory.label,
          current: territory.current,
          gapVsNational: territory.gapVsNational,
          delta5: territory.delta5,
          delta10: territory.delta10,
          delta15: territory.delta15,
          deltaVsMean: territory.historical.deltaVsMean
        })),
        note: 'Rojo indica valores por encima de la media de la columna; verde, por debajo.'
      },
      ranking: {
        items: territoryStats.slice(0, 10).map((territory) => ({
          label: territory.label,
          value: territory.current,
          digits: 2,
          unit: '% PIB',
          metaPrimary: `Vs España ${formatSigned(territory.gapVsNational, 2)} pp`,
          metaSecondary: `Serie ${territory.historical.availableFrom}-${territory.historical.availableTo}`,
          metaTertiary: Number.isFinite(territory.delta5) ? `5a ${formatSigned(territory.delta5, 2)} pp` : '5a n/d',
          metaQuaternary: Number.isFinite(territory.delta15) ? `15a ${formatSigned(territory.delta15, 2)} pp` : '15a n/d'
        }))
      }
    },
    axisSection: {
      ranking: {
        items: territoryStats
          .filter((territory) => Number.isFinite(territory.delta15))
          .sort((left, right) => right.delta15 - left.delta15)
          .slice(0, 10)
          .map((territory) => ({
            label: territory.label,
            value: Math.max(territory.delta15, 0),
            valueDisplay: `${formatSigned(territory.delta15, 2)} pp`,
            metaPrimary: `Actual ${formatNumber(territory.current, 2)}% PIB`,
            metaSecondary: `Vs España ${formatSigned(territory.gapVsNational, 2)} pp`
          }))
      },
      cards: [
        {
          title: 'Media del top 3',
          value: average(territoryStats.slice(0, 3).map((territory) => territory.current)),
          digits: 2,
          unit: '% PIB',
          delta: average(territoryStats.slice(0, 3).map((territory) => territory.gapVsNational)),
          deltaText: `${formatSigned(average(territoryStats.slice(0, 3).map((territory) => territory.gapVsNational)), 2)} pp sobre España`,
          note: `Promedio de ${territoryStats.slice(0, 3).map((territory) => territory.label).join(', ')}.`
        },
        {
          title: 'Media del bottom 3',
          value: average(territoryStats.slice(-3).map((territory) => territory.current)),
          digits: 2,
          unit: '% PIB',
          delta: average(territoryStats.slice(-3).map((territory) => territory.gapVsNational)),
          deltaText: `${formatSigned(average(territoryStats.slice(-3).map((territory) => territory.gapVsNational)), 2)} pp sobre España`,
          note: `Promedio de ${territoryStats.slice(-3).map((territory) => territory.label).join(', ')}.`
        },
        {
          title: 'Territorio más cerca de España',
          value: getBottomBy(territoryStats, (territory) => Math.abs(territory.gapVsNational)).current,
          digits: 2,
          unit: '% PIB',
          delta: getBottomBy(territoryStats, (territory) => Math.abs(territory.gapVsNational)).gapVsNational,
          deltaText: `${formatSigned(getBottomBy(territoryStats, (territory) => Math.abs(territory.gapVsNational)).gapVsNational, 2)} pp`,
          note: `${getBottomBy(territoryStats, (territory) => Math.abs(territory.gapVsNational)).label} es quien más se alinea con España en el último dato.`
        },
        {
          title: 'Territorio más desalineado',
          value: getTopBy(territoryStats, (territory) => Math.abs(territory.gapVsNational)).current,
          digits: 2,
          unit: '% PIB',
          delta: getTopBy(territoryStats, (territory) => Math.abs(territory.gapVsNational)).gapVsNational,
          deltaText: `${formatSigned(getTopBy(territoryStats, (territory) => Math.abs(territory.gapVsNational)).gapVsNational, 2)} pp`,
          note: `${getTopBy(territoryStats, (territory) => Math.abs(territory.gapVsNational)).label} es quien más se separa del nivel nacional actual.`
        }
      ]
    },
    methodCards: buildResearchDevelopmentMethodCards(national)
  };
}

function parseTicRows(raw) {
  const territoryMap = new Map();

  (raw ?? []).forEach((entry) => {
    const name = String(entry.Nombre ?? '');
    const prefix = 'Total Personas, ';
    if (!name.startsWith(prefix)) {
      return;
    }

    const stripped = name.slice(prefix.length);
    const indicator = TIC_INDICATORS.find((candidate) => stripped === candidate.label || stripped.endsWith(`, ${candidate.label}`));
    if (!indicator) {
      return;
    }

    const territoryLabel = stripped === indicator.label
      ? 'España'
      : normalizeTerritory(stripped.slice(0, -indicator.label.length).replace(/,\s*$/u, ''));
    const value = getNumber(entry.Data?.[0]?.Valor);
    if (!Number.isFinite(value)) {
      return;
    }

    const row = territoryMap.get(territoryLabel) ?? { label: territoryLabel };
    row[indicator.key] = value;
    territoryMap.set(territoryLabel, row);
  });

  return [...territoryMap.values()]
    .filter((row) => Number.isFinite(row.last3) && Number.isFinite(row.daily) && Number.isFinite(row.severalDaily))
    .map((row) => {
      const ever = row.ever ?? NaN;
      const last3 = row.last3 ?? NaN;
      const daily = row.daily ?? NaN;
      const severalDaily = row.severalDaily ?? NaN;
      const weekly = row.weekly ?? NaN;

      return {
        ...row,
        recencyGap: Number.isFinite(ever) ? ever - last3 : NaN,
        intensityGap: Number.isFinite(last3) ? last3 - daily : NaN,
        depthGap: Number.isFinite(daily) ? daily - severalDaily : NaN,
        adoptionScore: average([
          last3,
          daily,
          severalDaily,
          Number.isFinite(ever) ? 100 - (ever - last3) : NaN
        ])
      };
    });
}

function buildTicSignalCards({ national, leader, laggard, strongestRecencyGap, gapCurrent }) {
  return [
    {
      label: 'España · uso reciente',
      value: national.last3,
      digits: 1,
      unit: '%',
      delta: national.intensityGap,
      deltaText: `brecha ${formatNumber(national.intensityGap, 1)} pp`,
      note: `${formatNumber(national.daily, 1)}% usa Internet a diario y ${formatNumber(national.severalDaily, 1)}% varias veces al día.`,
      period: 'Último corte territorial oficial',
      sparklineValues: [national.ever, national.last12, national.last3, national.weekly, national.daily, national.severalDaily],
      sparklineColor: COLORS.dark
    },
    {
      label: 'Territorio líder',
      value: leader.last3,
      digits: 1,
      unit: '%',
      delta: leader.last3 - national.last3,
      deltaText: `${formatSigned(leader.last3 - national.last3, 1)} pp sobre España`,
      note: `${leader.label} combina alcance reciente alto con ${formatNumber(leader.daily, 1)}% de uso diario.`,
      period: 'Uso en los últimos 3 meses',
      sparklineValues: [leader.ever, leader.last12, leader.last3, leader.weekly, leader.daily, leader.severalDaily],
      sparklineColor: COLORS.red
    },
    {
      label: 'Territorio más rezagado',
      value: laggard.last3,
      digits: 1,
      unit: '%',
      delta: laggard.last3 - national.last3,
      deltaText: `${formatSigned(laggard.last3 - national.last3, 1)} pp sobre España`,
      note: `${laggard.label} cierra la tabla y además mantiene ${formatNumber(laggard.daily, 1)}% de uso diario.`,
      period: 'Uso en los últimos 3 meses',
      sparklineValues: [laggard.ever, laggard.last12, laggard.last3, laggard.weekly, laggard.daily, laggard.severalDaily],
      sparklineColor: COLORS.green
    },
    {
      label: 'Mayor pérdida de continuidad',
      value: strongestRecencyGap.recencyGap,
      digits: 1,
      unit: 'pp',
      delta: strongestRecencyGap.recencyGap - national.recencyGap,
      deltaText: `${formatSigned(strongestRecencyGap.recencyGap - national.recencyGap, 1)} pp vs España`,
      note: `${strongestRecencyGap.label} muestra la mayor distancia entre haber usado Internet alguna vez y haberlo usado en los últimos 3 meses.`,
      period: `Brecha líder-rezagado: ${formatNumber(gapCurrent, 1)} pp`
    }
  ];
}

function buildTicPatternCards({ rows, national, leader, laggard }) {
  const aboveSpain = rows.filter((row) => row.label !== 'España' && row.last3 > national.last3).length;
  const mostStable = getBottomBy(rows.filter((row) => row.label !== 'España'), (row) => row.recencyGap);
  const highestDepth = getTopBy(rows.filter((row) => row.label !== 'España'), (row) => row.severalDaily);
  const gapCurrent = leader.last3 - laggard.last3;

  return [
    {
      title: 'Territorios por encima de España',
      value: aboveSpain,
      digits: 0,
      delta: aboveSpain - ((rows.length - 1) / 2),
      deltaText: `${aboveSpain}/${rows.length - 1}`,
      note: `${rows.length - 1 - aboveSpain} territorios quedan por debajo del ${formatNumber(national.last3, 1)}% nacional en uso reciente.`
    },
    {
      title: 'Uso diario en España',
      value: national.daily,
      digits: 1,
      unit: '%',
      delta: national.depthGap,
      deltaText: `${formatNumber(national.depthGap, 1)} pp hasta varias veces/día`,
      note: `La capa diaria actúa como filtro útil para separar acceso de intensidad real de uso.`
    },
    {
      title: 'Territorio más estable',
      value: mostStable.last3,
      digits: 1,
      unit: '%',
      delta: -mostStable.recencyGap,
      deltaText: `${formatNumber(mostStable.recencyGap, 1)} pp de brecha`,
      note: `${mostStable.label} muestra la menor pérdida entre uso alguna vez y uso reciente.`
    },
    {
      title: 'Mayor intensidad alta',
      value: highestDepth.severalDaily,
      digits: 1,
      unit: '%',
      delta: highestDepth.severalDaily - national.severalDaily,
      deltaText: `${formatSigned(highestDepth.severalDaily - national.severalDaily, 1)} pp sobre España`,
      note: `${highestDepth.label} lidera el tramo de mayor intensidad: uso varias veces al día.`
    }
  ];
}

function buildTicInsights({ national, leader, laggard, strongestRecencyGap, highestDepth, gapCurrent }) {
  return [
    `El dato nacional sitúa el uso de Internet en los últimos 3 meses en ${formatNumber(national.last3, 1)}%, pero el uso diario baja a ${formatNumber(national.daily, 1)}%, lo que deja una brecha interna de ${formatNumber(national.intensityGap, 1)} puntos.`,
    `${leader.label} encabeza el pulso digital del módulo, mientras ${laggard.label} queda al final; entre ambos se abre una distancia de ${formatNumber(gapCurrent, 1)} puntos en uso reciente.`,
    `${strongestRecencyGap.label} muestra la mayor pérdida de continuidad, mientras ${highestDepth.label} concentra el mayor uso varias veces al día, dos patrones distintos que no se detectan mirando solo el porcentaje total de usuarios.`
  ];
}

function buildTicMethodCards(rows) {
  return [
    {
      title: 'Qué detecta',
      items: [
        'Alcance reciente del uso de Internet por territorio',
        'Diferencia entre uso ocasional y uso diario',
        'Territorios con mayor intensidad de uso varias veces al día',
        'Brechas frente a España y entre líderes y rezagados'
      ]
    },
    {
      title: 'Cobertura real',
      items: [
        `${rows.length - 1} territorios comparables más España`,
        'Personas de 16 a 74 años',
        'Corte territorial oficial vigente del INE',
        'Lectura transversal sin forzar histórico largo cuando la tabla no lo ofrece homogéneamente'
      ]
    }
  ];
}

export function buildTicAnalysis({ profile, raw }) {
  const rows = parseTicRows(raw);
  const national = rows.find((row) => row.label === 'España');
  const territories = rows.filter((row) => row.label !== 'España').sort((left, right) => right.adoptionScore - left.adoptionScore);

  if (!national || territories.length < 3) {
    throw new Error('No se han encontrado suficientes series TIC para construir el módulo.');
  }

  const leader = territories[0];
  const laggard = territories.at(-1);
  const strongestRecencyGap = getTopBy(territories, (row) => row.recencyGap);
  const highestDepth = getTopBy(territories, (row) => row.severalDaily);
  const gapCurrent = leader.last3 - laggard.last3;

  return {
    profile,
    latestPeriod: 'Último corte disponible',
    coverageCopy: `${territories.length} territorios y 6 indicadores de frecuencia de uso entre personas de 16 a 74 años.`,
    resolutionCopy: 'La primera versión de TIC no fuerza series largas: usa el corte territorial oficial vigente para separar alcance, continuidad e intensidad digital por comunidad autónoma.',
    readyStatus: 'Lectura lista · TIC territorial actual',
    signalCards: buildTicSignalCards({
      national,
      leader,
      laggard,
      strongestRecencyGap,
      gapCurrent
    }),
    insights: buildTicInsights({
      national,
      leader,
      laggard,
      strongestRecencyGap,
      highestDepth,
      gapCurrent
    }),
    patternCards: buildTicPatternCards({
      rows,
      national,
      leader,
      laggard
    }),
    comparisonDecks: [
      {
        eyebrow: 'España',
        title: 'Capas de intensidad digital',
        pill: `${formatNumber(national.last3, 1)}% uso reciente`,
        steps: [
          { label: 'Alguna vez', value: national.ever, unit: '%', digits: 1, period: 'Base de alcance', current: true },
          { label: 'Últimos 12 meses', value: national.last12, unit: '%', digits: 1, period: 'Uso relativamente reciente' },
          { label: 'Últimos 3 meses', value: national.last3, unit: '%', digits: 1, period: 'Indicador principal del módulo' },
          { label: 'Uso diario', value: national.daily, unit: '%', digits: 1, period: 'Hábito fuerte' },
          { label: 'Varias veces al día', value: national.severalDaily, unit: '%', digits: 1, period: 'Intensidad máxima' }
        ],
        note: `La distancia entre uso reciente y uso diario es de ${formatNumber(national.intensityGap, 1)} puntos; la brecha hasta el tramo de máxima intensidad añade ${formatNumber(national.depthGap, 1)} puntos más.`
      },
      {
        eyebrow: 'Territorio líder',
        title: leader.label,
        pill: `${formatNumber(leader.adoptionScore, 1)} pts`,
        steps: [
          { label: 'Alguna vez', value: leader.ever, unit: '%', digits: 1, period: 'Base de alcance', current: true },
          { label: 'Últimos 3 meses', value: leader.last3, unit: '%', digits: 1, period: 'Uso reciente' },
          { label: 'Semanal', value: leader.weekly, unit: '%', digits: 1, period: 'Ritmo sostenido' },
          { label: 'Diario', value: leader.daily, unit: '%', digits: 1, period: 'Hábito fuerte' },
          { label: 'Varias veces/día', value: leader.severalDaily, unit: '%', digits: 1, period: 'Intensidad alta' }
        ],
        note: `${leader.label} combina buen alcance reciente con uso diario e intensidad alta por encima de España.`
      },
      {
        eyebrow: 'Territorio rezagado',
        title: laggard.label,
        pill: `${formatNumber(laggard.adoptionScore, 1)} pts`,
        steps: [
          { label: 'Alguna vez', value: laggard.ever, unit: '%', digits: 1, period: 'Base de alcance', current: true },
          { label: 'Últimos 3 meses', value: laggard.last3, unit: '%', digits: 1, period: 'Uso reciente' },
          { label: 'Semanal', value: laggard.weekly, unit: '%', digits: 1, period: 'Ritmo sostenido' },
          { label: 'Diario', value: laggard.daily, unit: '%', digits: 1, period: 'Hábito fuerte' },
          { label: 'Varias veces/día', value: laggard.severalDaily, unit: '%', digits: 1, period: 'Intensidad alta' }
        ],
        note: `${laggard.label} no solo se queda atrás en uso reciente, también mantiene un tramo diario más estrecho que el dato nacional.`
      }
    ],
    trendChart: {
      kind: 'scatter',
      ariaLabel: 'Mapa estructural del uso reciente y diario de Internet por territorio',
      xLabel: 'Uso en los últimos 3 meses (%)',
      yLabel: 'Uso diario (%)',
      xDigits: 1,
      yDigits: 1,
      points: territories.map((row) => ({
        x: row.last3,
        y: row.daily,
        r: Number.isFinite(row.population) ? 3.2 + Math.min(row.population / 1_500_000, 4.8) : 4,
        color: row.label === leader.label
          ? COLORS.red
          : row.label === laggard.label
            ? COLORS.green
            : row.last3 >= national.last3
              ? '#b66d2a'
              : '#11110f'
      }))
    },
    extremesCards: [
      {
        title: 'Mayor uso varias veces al día',
        value: highestDepth.severalDaily,
        digits: 1,
        unit: '%',
        delta: highestDepth.severalDaily - national.severalDaily,
        deltaText: `${formatSigned(highestDepth.severalDaily - national.severalDaily, 1)} pp`,
        note: `${highestDepth.label} lidera el tramo de máxima intensidad frente a España.`
      },
      {
        title: 'Mayor brecha de continuidad',
        value: strongestRecencyGap.recencyGap,
        digits: 1,
        unit: 'pp',
        delta: strongestRecencyGap.recencyGap - national.recencyGap,
        deltaText: `${formatSigned(strongestRecencyGap.recencyGap - national.recencyGap, 1)} pp`,
        note: `${strongestRecencyGap.label} es el territorio donde más se cae del "alguna vez" al "últimos 3 meses".`
      },
      {
        title: 'Mayor ventaja sobre España',
        value: leader.last3,
        digits: 1,
        unit: '%',
        delta: leader.last3 - national.last3,
        deltaText: `${formatSigned(leader.last3 - national.last3, 1)} pp`,
        note: `${leader.label} es quien más supera a España en uso reciente.`
      },
      {
        title: 'Brecha líder-rezagado',
        value: gapCurrent,
        digits: 1,
        unit: 'pp',
        delta: gapCurrent - (leader.daily - laggard.daily),
        deltaText: `${formatNumber(leader.daily - laggard.daily, 1)} pp en uso diario`,
        note: 'La distancia entre el territorio más fuerte y el más débil cambia al pasar del uso reciente al uso diario.'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'last3', label: 'Últ. 3m', digits: 1 },
          { key: 'daily', label: 'Diario', digits: 1 },
          { key: 'severalDaily', label: 'Varias/día', digits: 1 },
          { key: 'gapVsSpain', label: 'Vs España', digits: 1, signed: true },
          { key: 'recencyGap', label: 'Brecha uso', digits: 1, signed: true },
          { key: 'intensityGap', label: 'Brecha diaria', digits: 1, signed: true }
        ],
        rows: territories.map((row) => ({
          label: row.label,
          last3: row.last3,
          daily: row.daily,
          severalDaily: row.severalDaily,
          gapVsSpain: row.last3 - national.last3,
          recencyGap: row.recencyGap,
          intensityGap: row.intensityGap
        })),
        note: 'Rojo indica valores por encima de la media de la columna; verde, por debajo.'
      },
      ranking: {
        items: territories.slice(0, 10).map((row) => ({
          label: row.label,
          value: row.adoptionScore,
          valueDisplay: `${formatNumber(row.adoptionScore, 1)} pts`,
          metaPrimary: `Uso 3m ${formatNumber(row.last3, 1)}%`,
          metaSecondary: `Diario ${formatNumber(row.daily, 1)}%`,
          metaTertiary: `Varias/día ${formatNumber(row.severalDaily, 1)}%`,
          metaQuaternary: `Brecha uso ${formatNumber(row.recencyGap, 1)} pp`
        }))
      }
    },
    axisSection: {
      ranking: {
        items: territories
          .sort((left, right) => right.severalDaily - left.severalDaily)
          .slice(0, 10)
          .map((row) => ({
            label: row.label,
            value: row.severalDaily,
            digits: 1,
            unit: '%',
            metaPrimary: `Uso diario ${formatNumber(row.daily, 1)}%`,
            metaSecondary: `Uso 3m ${formatNumber(row.last3, 1)}%`
          }))
      },
      cards: [
        {
          title: 'España · varias veces al día',
          value: national.severalDaily,
          digits: 1,
          unit: '%',
          delta: national.severalDaily - national.daily,
          deltaText: `${formatSigned(national.severalDaily - national.daily, 1)} pp`,
          note: 'Este tramo muestra cuánta intensidad alta existe dentro del uso diario nacional.'
        },
        {
          title: 'Territorio más estable',
          value: getBottomBy(territories, (row) => row.recencyGap).recencyGap,
          digits: 1,
          unit: 'pp',
          delta: national.recencyGap - getBottomBy(territories, (row) => row.recencyGap).recencyGap,
          deltaText: `${formatSigned(national.recencyGap - getBottomBy(territories, (row) => row.recencyGap).recencyGap, 1)} pp vs España`,
          note: `${getBottomBy(territories, (row) => row.recencyGap).label} es el territorio con menor caída entre haber usado Internet alguna vez y seguir usándolo recientemente.`
        },
        {
          title: 'Mayor brecha líder-rezagado',
          value: gapCurrent,
          digits: 1,
          unit: 'pp',
          delta: leader.daily - laggard.daily,
          deltaText: `${formatNumber(leader.daily - laggard.daily, 1)} pp en diario`,
          note: 'La diferencia entre el mejor y el peor territorio se mantiene también cuando se exige hábito diario.'
        },
        {
          title: 'Media territorial diaria',
          value: average(territories.map((row) => row.daily)),
          digits: 1,
          unit: '%',
          delta: average(territories.map((row) => row.daily)) - national.daily,
          deltaText: `${formatSigned(average(territories.map((row) => row.daily)) - national.daily, 1)} pp vs España`,
          note: 'La media simple territorial sirve para comparar el dato nacional con el reparto real entre comunidades.'
        }
      ]
    },
    methodCards: buildTicMethodCards(rows)
  };
}
