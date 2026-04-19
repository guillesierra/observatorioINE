import {
  average,
  formatNumber,
  formatPeriod,
  formatShortPeriod,
  formatSigned,
  normalizeText
} from '../../utils/format.js';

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
  { label: 'Asturias, Principado de', patterns: ['asturias, principado de', 'asturias (principado de)', 'principado de asturias'] },
  { label: 'Balears, Illes', patterns: ['balears, illes', 'balears (illes)', 'illes balears'] },
  { label: 'Canarias', patterns: ['canarias'] },
  { label: 'Cantabria', patterns: ['cantabria'] },
  { label: 'Castilla y León', patterns: ['castilla y leon'] },
  { label: 'Castilla-La Mancha', patterns: ['castilla-la mancha', 'castilla la mancha', 'castilla - la mancha'] },
  { label: 'Cataluña', patterns: ['cataluna', 'catalunya'] },
  { label: 'Comunitat Valenciana', patterns: ['comunitat valenciana', 'valencia, comunidad'] },
  { label: 'Extremadura', patterns: ['extremadura'] },
  { label: 'Galicia', patterns: ['galicia'] },
  { label: 'Madrid, Comunidad de', patterns: ['madrid, comunidad de', 'madrid (comunidad de)', 'comunidad de madrid', 'madrid'] },
  { label: 'Murcia, Región de', patterns: ['murcia, region de', 'murcia (region de)', 'region de murcia', 'murcia'] },
  { label: 'Navarra, Comunidad Foral de', patterns: ['navarra, comunidad foral de', 'navarra (comunidad foral de)', 'comunidad foral de navarra', 'navarra'] },
  { label: 'País Vasco', patterns: ['pais vasco', 'euskadi'] },
  { label: 'Rioja, La', patterns: ['rioja, la', 'rioja (la)', 'la rioja'] },
  { label: 'Ceuta', patterns: ['ceuta, ciudad autonoma de', 'ceuta'] },
  { label: 'Melilla', patterns: ['melilla, ciudad autonoma de', 'melilla'] },
  { label: 'Ceuta y Melilla', patterns: ['ceuta y melilla'] }
];

const ACCOUNT_SECTORS = [
  { key: 'agriculture', label: 'Agricultura', pattern: 'a. agricultura' },
  { key: 'industry', label: 'Industria y energía', pattern: 'b_e.' },
  { key: 'manufacturing', label: 'Manufacturas', pattern: 'c. - de las cuales: industria manufacturera' },
  { key: 'construction', label: 'Construcción', pattern: 'f. construccion' },
  { key: 'tradeTourism', label: 'Comercio, transporte y hostelería', pattern: 'g_i.' },
  { key: 'info', label: 'Información y comunicaciones', pattern: 'j. informacion y comunicaciones' },
  { key: 'finance', label: 'Finanzas y seguros', pattern: 'k. actividades financieras y de seguros' },
  { key: 'realEstate', label: 'Inmobiliarias', pattern: 'l. actividades inmobiliarias' },
  { key: 'professional', label: 'Profesionales y auxiliares', pattern: 'm_n.' },
  { key: 'public', label: 'Administración, educación y sanidad', pattern: 'o_q.' },
  { key: 'other', label: 'Otros servicios', pattern: 'r_u.' }
];

const BUSINESS_BUCKETS = [
  { key: 'noEmployees', label: 'Sin asalariados', patterns: ['sin asalariados'] },
  { key: 'employees1to2', label: '1-2 asalariados', patterns: ['de 1 a 2 asalariados'] },
  { key: 'employees3to5', label: '3-5 asalariados', patterns: ['de 3 a 5 asalariados'] },
  { key: 'employees6to9', label: '6-9 asalariados', patterns: ['de 6 a 9 asalariados'] },
  { key: 'employees10to19', label: '10-19 asalariados', patterns: ['de 10 a 19 asalariados'] },
  { key: 'employees20to49', label: '20-49 asalariados', patterns: ['de 20 a 49 asalariados'] },
  { key: 'employees50to99', label: '50-99 asalariados', patterns: ['de 50 a 99 asalariados'] },
  { key: 'employees100to199', label: '100-199 asalariados', patterns: ['de 100 a 199 asalariados'] },
  { key: 'employees200to249', label: '200-249 asalariados', patterns: ['de 200 a 249'] },
  { key: 'employees250to999', label: '250-999 asalariados', patterns: ['de 250 a 999'] },
  { key: 'employees1000to4999', label: '1000-4999 asalariados', patterns: ['de 1000 a 4999 asalariados'] },
  { key: 'employees5000plus', label: '5000+ asalariados', patterns: ['de 5000 o mas asalariados'] },
  { key: 'total', label: 'Total', patterns: [] }
];

function getNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : NaN;
}

function getYearFromLabel(label) {
  const match = String(label).match(/\b(19|20)\d{2}\b/u);
  return match ? Number(match[0]) : NaN;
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

    seen.set(year, value);
  });

  return [...seen.entries()]
    .sort((left, right) => left[0] - right[0])
    .map(([year, value]) => ({ year, value }));
}

function dedupeMonthlyPoints(data) {
  const seen = new Map();

  (data ?? []).forEach((item) => {
    const year = Number(item.Anyo);
    const month = Number(item.FK_Periodo);
    const value = getNumber(item.Valor);
    if (!Number.isFinite(year) || !Number.isFinite(month) || !Number.isFinite(value)) {
      return;
    }

    const key = `${year}-${String(month).padStart(2, '0')}`;
    seen.set(key, {
      year,
      month,
      value,
      key
    });
  });

  return [...seen.values()]
    .sort((left, right) => {
      if (left.year !== right.year) {
        return left.year - right.year;
      }
      return left.month - right.month;
    })
    .map((point) => ({
      ...point,
      periodLabel: formatPeriod(point),
      shortLabel: formatShortPeriod(point)
    }));
}

function getAnnualValueMap(points) {
  return new Map((points ?? []).map((point) => [point.year, point.value]));
}

function getMonthlyValueMap(points) {
  return new Map((points ?? []).map((point) => [point.key, point.value]));
}

function mergeAnnualSeries(seriesList) {
  const map = new Map();

  (seriesList ?? []).forEach((series) => {
    (series ?? []).forEach((point) => {
      if (!Number.isFinite(point.year) || !Number.isFinite(point.value)) {
        return;
      }
      map.set(point.year, point.value);
    });
  });

  return [...map.entries()]
    .sort((left, right) => left[0] - right[0])
    .map(([year, value]) => ({ year, value }));
}

function sumAnnualSeries(seriesList) {
  const map = new Map();

  (seriesList ?? []).forEach((series) => {
    (series ?? []).forEach((point) => {
      if (!Number.isFinite(point.year) || !Number.isFinite(point.value)) {
        return;
      }

      map.set(point.year, (map.get(point.year) ?? 0) + point.value);
    });
  });

  return [...map.entries()]
    .sort((left, right) => left[0] - right[0])
    .map(([year, value]) => ({ year, value }));
}

function combineAnnualSeries(leftPoints, rightPoints, operator) {
  const leftMap = getAnnualValueMap(leftPoints);
  const rightMap = getAnnualValueMap(rightPoints);
  const years = [...new Set([...leftMap.keys(), ...rightMap.keys()])].sort((left, right) => left - right);

  return years
    .map((year) => {
      const left = leftMap.get(year);
      const right = rightMap.get(year);
      if (!Number.isFinite(left) || !Number.isFinite(right)) {
        return null;
      }

      return {
        year,
        value: operator(left, right)
      };
    })
    .filter(Boolean);
}

function buildRatioAnnualSeries(numeratorPoints, denominatorPoints, factor = 100) {
  return combineAnnualSeries(numeratorPoints, denominatorPoints, (numerator, denominator) => {
    if (!denominator) {
      return NaN;
    }
    return (numerator / denominator) * factor;
  }).filter((point) => Number.isFinite(point.value));
}

function combineMonthlySeries(leftPoints, rightPoints, operator) {
  const leftMap = getMonthlyValueMap(leftPoints);
  const rightMap = getMonthlyValueMap(rightPoints);
  const keys = [...new Set([...leftMap.keys(), ...rightMap.keys()])].sort();

  return keys
    .map((key) => {
      const left = leftMap.get(key);
      const right = rightMap.get(key);
      if (!Number.isFinite(left) || !Number.isFinite(right)) {
        return null;
      }

      const [year, month] = key.split('-').map(Number);
      const point = {
        year,
        month,
        key,
        value: operator(left, right)
      };

      return Number.isFinite(point.value)
        ? {
            ...point,
            periodLabel: formatPeriod(point),
            shortLabel: formatShortPeriod(point)
          }
        : null;
    })
    .filter(Boolean)
    .sort((left, right) => {
      if (left.year !== right.year) {
        return left.year - right.year;
      }
      return left.month - right.month;
    });
}

function buildRatioMonthlySeries(numeratorPoints, denominatorPoints, factor = 100) {
  return combineMonthlySeries(numeratorPoints, denominatorPoints, (numerator, denominator) => {
    if (!denominator) {
      return NaN;
    }
    return (numerator / denominator) * factor;
  });
}

function buildAverageAnnualSeries(seriesList) {
  const years = [...new Set((seriesList ?? []).flatMap((series) => (series ?? []).map((point) => point.year)))].sort((left, right) => left - right);

  return years
    .map((year) => {
      const values = (seriesList ?? [])
        .map((series) => series?.find((point) => point.year === year)?.value ?? NaN)
        .filter((value) => Number.isFinite(value));

      if (!values.length) {
        return null;
      }

      return {
        year,
        value: average(values)
      };
    })
    .filter(Boolean);
}

function buildAlignedAnnualValues(labels, points) {
  const values = getAnnualValueMap(points);
  return labels.map((year) => values.get(year) ?? NaN);
}

function buildAlignedMonthlyValues(labels, points) {
  const values = getMonthlyValueMap(points);
  return labels.map((label) => values.get(label) ?? NaN);
}

function normalizeToIndex(points) {
  if (!points?.length) {
    return [];
  }

  const base = points[0].value;
  if (!Number.isFinite(base) || !base) {
    return [];
  }

  return points.map((point) => ({
    ...point,
    value: (point.value / base) * 100
  }));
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
    kind: 'annual',
    points,
    latest,
    previous,
    current: latest.value,
    latestLabel: String(latest.year),
    deltaYoY: previous ? latest.value - previous.value : NaN,
    deltaYoYPct: previous && previous.value ? ((latest.value - previous.value) / previous.value) * 100 : NaN,
    comparisons: COMPARISON_YEARS.map((yearsBack) => {
      const point = points.find((candidate) => candidate.year === latest.year - yearsBack);
      if (!point) {
        return null;
      }

      return {
        yearsBack,
        point,
        delta: latest.value - point.value,
        pctChange: point.value ? ((latest.value - point.value) / point.value) * 100 : NaN
      };
    }).filter(Boolean),
    sparklineValues: points.slice(-12).map((point) => point.value),
    historical: {
      availableFrom: points[0].year,
      availableTo: latest.year,
      availableFromLabel: String(points[0].year),
      availableToLabel: String(latest.year),
      mean,
      stdDev,
      deltaVsMean: latest.value - mean,
      zScore: stdDev ? (latest.value - mean) / stdDev : 0
    }
  };
}

function buildMonthlyStat(points) {
  if (!points?.length) {
    throw new Error('No hay puntos mensuales suficientes para construir la serie.');
  }

  const latest = points.at(-1);
  const previousSameMonth = points.find((point) => point.year === latest.year - 1 && point.month === latest.month) ?? null;
  const previousPoint = previousSameMonth ?? points.at(-2) ?? null;
  const values = points.map((point) => point.value);
  const mean = average(values);
  const variance = average(values.map((value) => (value - mean) ** 2));
  const stdDev = Math.sqrt(variance);

  return {
    kind: 'monthly',
    points,
    latest,
    previous: previousPoint,
    current: latest.value,
    latestLabel: latest.periodLabel,
    deltaYoY: previousPoint ? latest.value - previousPoint.value : NaN,
    deltaYoYPct: previousPoint && previousPoint.value ? ((latest.value - previousPoint.value) / previousPoint.value) * 100 : NaN,
    comparisons: COMPARISON_YEARS.map((yearsBack) => {
      const point = points.find((candidate) => candidate.year === latest.year - yearsBack && candidate.month === latest.month);
      if (!point) {
        return null;
      }

      return {
        yearsBack,
        point,
        delta: latest.value - point.value,
        pctChange: point.value ? ((latest.value - point.value) / point.value) * 100 : NaN
      };
    }).filter(Boolean),
    sparklineValues: points.slice(-24).map((point) => point.value),
    historical: {
      availableFromLabel: points[0].periodLabel,
      availableToLabel: latest.periodLabel,
      mean,
      stdDev,
      deltaVsMean: latest.value - mean,
      zScore: stdDev ? (latest.value - mean) / stdDev : 0
    }
  };
}

function getComparison(stat, yearsBack) {
  return stat?.comparisons?.find((comparison) => comparison.yearsBack === yearsBack) ?? null;
}

function getComparisonDelta(stat, yearsBack) {
  return getComparison(stat, yearsBack)?.delta ?? NaN;
}

function getComparisonPct(stat, yearsBack) {
  return getComparison(stat, yearsBack)?.pctChange ?? NaN;
}

function getHistoryWindowLabel(stat) {
  return `Serie ${stat.historical.availableFromLabel}-${stat.historical.availableToLabel}`;
}

function getPeriodLabel(point) {
  if (!point) {
    return '';
  }

  return point.periodLabel ?? String(point.year);
}

function buildComparisonDeck({ eyebrow, title, pill, stat, unit = '', digits = 1, note }) {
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
        period: stat.latestLabel,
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
          period: getPeriodLabel(comparison.point)
        };
      })
    ],
    note
  };
}

function getComparisonStrip(stat, digits = 1, unit = '') {
  return COMPARISON_YEARS.map((yearsBack) => {
    const comparison = getComparison(stat, yearsBack);
    if (!comparison) {
      return `${yearsBack}a n/d`;
    }

    return `${yearsBack}a ${formatSigned(comparison.delta, digits)}${unit ? ` ${unit}` : ''}`.trim();
  }).join(' · ');
}

function getComparisonPctStrip(stat, digits = 1) {
  return COMPARISON_YEARS.map((yearsBack) => {
    const comparison = getComparison(stat, yearsBack);
    if (!comparison) {
      return `${yearsBack}a n/d`;
    }

    return `${yearsBack}a ${formatSigned(comparison.pctChange, digits)}%`;
  }).join(' · ');
}

function getTopBy(list, selector) {
  return [...(list ?? [])]
    .filter(Boolean)
    .sort((left, right) => selector(right) - selector(left))[0] ?? null;
}

function getBottomBy(list, selector) {
  return [...(list ?? [])]
    .filter(Boolean)
    .sort((left, right) => selector(left) - selector(right))[0] ?? null;
}

function getBusinessBucket(name) {
  const normalized = normalizeText(name);
  const explicit = BUSINESS_BUCKETS.find((definition) => definition.patterns.some((pattern) => normalized.includes(pattern)));
  if (explicit) {
    return explicit;
  }

  if (/(^|[,.])\s*total\s*([,.]|$)/u.test(normalized)) {
    return BUSINESS_BUCKETS.find((definition) => definition.key === 'total') ?? null;
  }

  return null;
}

function buildEconomicAccountsTerritories(volumeRaw, employmentRaw) {
  const territories = new Map();

  function ensureTerritory(label) {
    if (!territories.has(label)) {
      territories.set(label, {
        label,
        sectorRateSeries: {},
        sectorEmploymentSeries: {}
      });
    }

    return territories.get(label);
  }

  (volumeRaw ?? []).forEach((item) => {
    const territory = getCanonicalTerritoryLabel(item.Nombre);
    if (!territory || territory === 'España') {
      return;
    }

    const normalized = normalizeText(item.Nombre);
    const points = dedupeAnnualPoints(item.Data);
    if (points.length < 8) {
      return;
    }

    const entry = ensureTerritory(territory);

    if (normalized.includes('producto interior bruto a precios de mercado') && normalized.includes('indices de volumen encadenados')) {
      entry.gdpVolumeSeries = points;
    }

    if (normalized.includes('producto interior bruto a precios de mercado') && normalized.includes('tasas de variacion interanuales')) {
      entry.gdpRateSeries = points;
    }

    const sector = ACCOUNT_SECTORS.find((definition) => normalized.includes(definition.pattern));
    if (sector && normalized.includes('tasas de variacion interanuales')) {
      entry.sectorRateSeries[sector.key] = points;
    }
  });

  (employmentRaw ?? []).forEach((item) => {
    const territory = getCanonicalTerritoryLabel(item.Nombre);
    if (!territory || territory === 'España') {
      return;
    }

    const normalized = normalizeText(item.Nombre);
    if (!normalized.includes('empleo total')) {
      return;
    }

    const sector = ACCOUNT_SECTORS.find((definition) => normalized.includes(definition.pattern));
    if (!sector) {
      return;
    }

    const points = dedupeAnnualPoints(item.Data);
    if (points.length < 8) {
      return;
    }

    const entry = ensureTerritory(territory);
    entry.sectorEmploymentSeries[sector.key] = points;
  });

  return [...territories.values()]
    .map((entry) => {
      const totalEmploymentSeries = sumAnnualSeries(Object.values(entry.sectorEmploymentSeries));
      if (!entry.gdpVolumeSeries?.length || !entry.gdpRateSeries?.length || totalEmploymentSeries.length < 8) {
        return null;
      }

      const gdpVolume = buildAnnualStat(entry.gdpVolumeSeries);
      const gdpRate = buildAnnualStat(entry.gdpRateSeries);
      const employment = buildAnnualStat(totalEmploymentSeries);
      const sectorStats = Object.fromEntries(Object.entries(entry.sectorRateSeries)
        .filter(([, series]) => series?.length >= 8)
        .map(([key, series]) => [key, buildAnnualStat(series)]));

      const sectorList = ACCOUNT_SECTORS
        .map((sector) => ({
          ...sector,
          stat: sectorStats[sector.key] ?? null
        }))
        .filter((sector) => sector.stat);

      const leadingSector = getTopBy(sectorList, (sector) => sector.stat.current);
      const laggingSector = getBottomBy(sectorList, (sector) => sector.stat.current);
      const gap15 = getComparisonPct(gdpVolume, 15) - getComparisonPct(employment, 15);
      const pulseGap = gdpRate.current - employment.deltaYoYPct;

      return {
        label: entry.label,
        gdpVolume,
        gdpRate,
        employment,
        sectorList,
        leadingSector,
        laggingSector,
        gap15,
        pulseGap
      };
    })
    .filter(Boolean);
}

function buildBusinessTerritories(raw) {
  const territories = new Map();

  function ensureTerritory(label) {
    if (!territories.has(label)) {
      territories.set(label, {
        label,
        buckets: {}
      });
    }

    return territories.get(label);
  }

  (raw ?? []).forEach((item) => {
    const territory = getCanonicalTerritoryLabel(item.Nombre);
    const bucket = getBusinessBucket(item.Nombre);
    const points = dedupeAnnualPoints(item.Data);

    if (!territory || !bucket || !points.length) {
      return;
    }

    const entry = ensureTerritory(territory);
    entry.buckets[bucket.key] = points;
  });

  return [...territories.values()]
    .map((entry) => {
      const totalSeries = entry.buckets.total ?? [];
      const noEmployeesSeries = entry.buckets.noEmployees ?? [];
      if (totalSeries.length < 4 || noEmployeesSeries.length < 4) {
        return null;
      }

      const microSeries = sumAnnualSeries([
        entry.buckets.employees1to2,
        entry.buckets.employees3to5,
        entry.buckets.employees6to9
      ]);
      const employees10to19Series = entry.buckets.employees10to19 ?? [];
      const employees20to49Series = entry.buckets.employees20to49 ?? [];
      const scale20Series = sumAnnualSeries([
        entry.buckets.employees20to49,
        entry.buckets.employees50to99,
        entry.buckets.employees100to199,
        entry.buckets.employees200to249,
        entry.buckets.employees250to999,
        entry.buckets.employees1000to4999,
        entry.buckets.employees5000plus
      ]);
      const large50Series = sumAnnualSeries([
        entry.buckets.employees50to99,
        entry.buckets.employees100to199,
        entry.buckets.employees200to249,
        entry.buckets.employees250to999,
        entry.buckets.employees1000to4999,
        entry.buckets.employees5000plus
      ]);
      const salariedSeries = combineAnnualSeries(totalSeries, noEmployeesSeries, (total, solo) => total - solo);

      const total = buildAnnualStat(totalSeries);
      const noEmployeesShare = buildAnnualStat(buildRatioAnnualSeries(noEmployeesSeries, totalSeries));
      const microShare = buildAnnualStat(buildRatioAnnualSeries(microSeries, totalSeries));
      const employees10to19Share = buildAnnualStat(buildRatioAnnualSeries(employees10to19Series, totalSeries));
      const scale20Share = buildAnnualStat(buildRatioAnnualSeries(scale20Series, totalSeries));
      const large50Share = buildAnnualStat(buildRatioAnnualSeries(large50Series, totalSeries));
      const salaried = buildAnnualStat(salariedSeries);
      const salariedShare = buildAnnualStat(buildRatioAnnualSeries(salariedSeries, totalSeries));

      return {
        label: entry.label,
        total,
        noEmployeesShare,
        microShare,
        employees10to19Share,
        scale20Share,
        large50Share,
        salaried,
        salariedShare,
        soloVsScaleGap: noEmployeesShare.current - scale20Share.current,
        growthRelianceOnSolo: getComparisonPct(buildAnnualStat(noEmployeesSeries), 5) - getComparisonPct(salaried, 5)
      };
    })
    .filter(Boolean);
}

function buildFinancialTerritories(raw) {
  const territories = new Map();

  function ensureTerritory(label) {
    if (!territories.has(label)) {
      territories.set(label, {
        label
      });
    }

    return territories.get(label);
  }

  (raw ?? []).forEach((item) => {
    const parts = String(item.Nombre)
      .split('.')
      .map((part) => part.trim())
      .filter(Boolean);
    const metric = parts.find((part) => normalizeText(part).includes('numero de hipotecas'))
      ? 'count'
      : parts.find((part) => normalizeText(part).includes('importe de hipotecas'))
        ? 'amount'
        : null;
    const territoryPart = parts.find((part) => getCanonicalTerritoryLabel(part));
    const territory = getCanonicalTerritoryLabel(territoryPart ?? item.Nombre);
    const points = dedupeMonthlyPoints(item.Data);

    if (!metric || !territory || points.length < 24) {
      return;
    }

    const entry = ensureTerritory(territory);
    entry[metric] = points;
  });

  return [...territories.values()]
    .map((entry) => {
      if (!entry.count?.length || !entry.amount?.length) {
        return null;
      }

      const count = buildMonthlyStat(entry.count);
      const amount = buildMonthlyStat(entry.amount);
      const averageTicket = buildMonthlyStat(buildRatioMonthlySeries(entry.amount, entry.count, 1));

      return {
        label: entry.label,
        count,
        amount,
        averageTicket
      };
    })
    .filter(Boolean);
}

function buildEconomicAccountsAnalysisView(profile, territories) {
  if (territories.length < 10) {
    throw new Error('No se han encontrado suficientes series económicas para construir el módulo.');
  }

  const benchmarkVolume = buildAnnualStat(buildAverageAnnualSeries(territories.map((territory) => territory.gdpVolume.points)));
  const benchmarkRate = buildAnnualStat(buildAverageAnnualSeries(territories.map((territory) => territory.gdpRate.points)));
  const strongestGain15 = getTopBy(territories.filter((territory) => Number.isFinite(getComparisonPct(territory.gdpVolume, 15))), (territory) => getComparisonPct(territory.gdpVolume, 15));
  const weakestGain15 = getBottomBy(territories.filter((territory) => Number.isFinite(getComparisonPct(territory.gdpVolume, 15))), (territory) => getComparisonPct(territory.gdpVolume, 15));
  const leaderCurrent = getTopBy(territories, (territory) => territory.gdpRate.current);
  const laggardCurrent = getBottomBy(territories, (territory) => territory.gdpRate.current);
  const biggestGap = getTopBy(territories.filter((territory) => Number.isFinite(territory.gap15)), (territory) => territory.gap15);
  const jobsLead = getBottomBy(territories.filter((territory) => Number.isFinite(territory.gap15)), (territory) => territory.gap15);
  const aboveBenchmarkCount = territories.filter((territory) => territory.gdpRate.current > benchmarkRate.current).length;

  const sectorSummary = ACCOUNT_SECTORS
    .map((sector) => {
      const active = territories
        .map((territory) => territory.sectorList.find((candidate) => candidate.key === sector.key))
        .filter(Boolean);

      if (!active.length) {
        return null;
      }

      return {
        ...sector,
        current: average(active.map((item) => item.stat.current)),
        leaderCount: territories.filter((territory) => territory.leadingSector?.key === sector.key).length
      };
    })
    .filter(Boolean);

  const topSector = getTopBy(sectorSummary, (sector) => sector.current);
  const weakSector = getBottomBy(sectorSummary, (sector) => sector.current);
  const frequentSector = getTopBy(sectorSummary, (sector) => sector.leaderCount);

  const trendLabels = benchmarkVolume.points.map((point) => point.year);

  return {
    profile,
    latestPeriod: benchmarkRate.latestLabel,
    coverageCopy: `${territories.length} territorios y series ${benchmarkVolume.historical.availableFromLabel}-${benchmarkVolume.historical.availableToLabel} del PIB real territorial.`,
    resolutionCopy: 'La lectura cruza PIB real, empleo agregado por ramas y tasas sectoriales para detectar aceleraciones, frenazos y desacoples descriptivos.',
    readyStatus: `Lectura lista · cuentas económicas ${benchmarkRate.latestLabel}`,
    signalCards: [
      {
        label: 'Promedio territorial',
        value: benchmarkRate.current,
        digits: 1,
        unit: '%',
        delta: benchmarkRate.deltaYoY,
        deltaText: `${formatSigned(benchmarkRate.deltaYoY, 1)} pp`,
        note: `${aboveBenchmarkCount} de ${territories.length} territorios crecen por encima del promedio territorial en ${benchmarkRate.latestLabel}.`,
        period: getHistoryWindowLabel(benchmarkRate),
        sparklineValues: benchmarkRate.sparklineValues,
        sparklineColor: COLORS.dark
      },
      {
        label: 'Territorio más rápido',
        value: leaderCurrent.gdpRate.current,
        digits: 1,
        unit: '%',
        delta: getComparisonDelta(leaderCurrent.gdpVolume, 15),
        deltaText: `${formatSigned(getComparisonDelta(leaderCurrent.gdpVolume, 15), 1)} pts índice a 15a`,
        note: `${leaderCurrent.label} lidera el último corte y su sector más fuerte es ${leaderCurrent.leadingSector?.label ?? 'n/d'}.`,
        period: getHistoryWindowLabel(leaderCurrent.gdpRate),
        sparklineValues: leaderCurrent.gdpRate.sparklineValues,
        sparklineColor: COLORS.red
      },
      {
        label: 'Mayor avance a 15 años',
        value: strongestGain15?.gdpVolume.current ?? NaN,
        digits: 1,
        unit: 'índice',
        delta: getComparisonPct(strongestGain15?.gdpVolume, 15),
        deltaText: strongestGain15 ? `${formatSigned(getComparisonPct(strongestGain15.gdpVolume, 15), 1)}% a 15a` : '15a n/d',
        note: strongestGain15
          ? `${strongestGain15.label} es el territorio que más se separa al alza de su nivel de hace 15 años.`
          : 'No hay ventana suficiente para medir avance a 15 años.',
        period: strongestGain15 ? getHistoryWindowLabel(strongestGain15.gdpVolume) : ''
      },
      {
        label: 'Mayor desacople PIB-empleo',
        value: biggestGap?.gap15 ?? NaN,
        digits: 1,
        unit: 'pp',
        delta: biggestGap?.pulseGap ?? 0,
        deltaText: biggestGap ? `${formatSigned(biggestGap.pulseGap, 1)} pp pulso actual` : 'n/d',
        note: biggestGap
          ? `${biggestGap.label} muestra la mayor diferencia entre el crecimiento acumulado del PIB y el del empleo a 15 años.`
          : 'No hay suficiente histórico para medir desacople acumulado.'
      }
    ],
    insights: [
      `El promedio territorial del PIB real se sitúa en ${formatNumber(benchmarkRate.current, 1)}% en ${benchmarkRate.latestLabel}, con ${leaderCurrent.label} liderando el último corte (${formatNumber(leaderCurrent.gdpRate.current, 1)}%) y ${laggardCurrent.label} cerrando la tabla (${formatNumber(laggardCurrent.gdpRate.current, 1)}%).`,
      strongestGain15
        ? `${strongestGain15.label} registra la mayor ganancia acumulada frente a ${strongestGain15.gdpVolume.latest.year - 15}, mientras ${weakestGain15.label} conserva el avance más corto del grupo observado a largo plazo.`
        : 'La serie actual no ofrece una ventana homogénea a 15 años para todos los territorios.',
      `${topSector.label} es la rama con mayor tracción media actual (${formatNumber(topSector.current, 1)}%), y el desacople más intenso entre producción y empleo aparece en ${biggestGap.label}; en el lado contrario, ${jobsLead.label} es donde el empleo acompaña más o supera al avance del PIB.`
    ],
    patternCards: [
      {
        title: 'Por encima del promedio',
        value: aboveBenchmarkCount,
        digits: 0,
        delta: aboveBenchmarkCount - territories.length / 2,
        deltaText: `${aboveBenchmarkCount}/${territories.length}`,
        note: `${territories.length - aboveBenchmarkCount} territorios quedan por debajo del crecimiento medio actual del bloque observado.`
      },
      {
        title: 'Motor más repetido',
        value: frequentSector?.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: frequentSector?.leaderCount ?? 0,
        deltaText: frequentSector ? `${frequentSector.leaderCount} liderazgos` : 'n/d',
        note: frequentSector
          ? `${frequentSector.label} es la rama que más veces aparece como motor principal del territorio.`
          : 'No hay suficiente detalle sectorial para contar motores dominantes.'
      },
      {
        title: 'Rama media más débil',
        value: weakSector?.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: weakSector?.leaderCount ? -weakSector.leaderCount : 0,
        deltaText: weakSector ? `${weakSector.leaderCount} liderazgos` : 'n/d',
        note: weakSector
          ? `${weakSector.label} es la rama con menor crecimiento medio actual en el conjunto territorial.`
          : 'No hay suficiente detalle sectorial para medir la rama más débil.'
      },
      {
        title: 'Empleo por delante del PIB',
        value: jobsLead?.gap15 ?? NaN,
        digits: 1,
        unit: 'pp',
        delta: jobsLead?.pulseGap ?? 0,
        deltaText: jobsLead ? `${formatSigned(jobsLead.pulseGap, 1)} pp pulso actual` : 'n/d',
        note: jobsLead
          ? `${jobsLead.label} es el territorio donde la trayectoria del empleo más se aproxima o supera a la del PIB a 15 años.`
          : 'No hay suficiente histórico para detectar un territorio job-heavy.'
      }
    ],
    comparisonDecks: [
      buildComparisonDeck({
        eyebrow: 'PIB real',
        title: 'Promedio territorial',
        pill: `Actual ${formatNumber(benchmarkVolume.current, 1)}`,
        stat: benchmarkVolume,
        unit: 'índice',
        digits: 1,
        note: `El promedio territorial actual acumula ${getComparisonStrip(benchmarkVolume, 1, 'pts')} frente a sus referencias históricas.`
      }),
      buildComparisonDeck({
        eyebrow: 'Largo plazo',
        title: strongestGain15 ? `${strongestGain15.label} frente a 15 años` : 'Ventana larga no disponible',
        pill: strongestGain15 ? `${formatSigned(getComparisonPct(strongestGain15.gdpVolume, 15), 1)}%` : 'n/d',
        stat: strongestGain15?.gdpVolume ?? benchmarkVolume,
        unit: 'índice',
        digits: 1,
        note: strongestGain15
          ? `${strongestGain15.label} es el mejor ejemplo de avance acumulado del submódulo.`
          : 'La serie no permite montar una comparación larga homogénea.'
      }),
      buildComparisonDeck({
        eyebrow: 'Ritmo actual',
        title: `${leaderCurrent.label} en tasa anual`,
        pill: `${formatNumber(leaderCurrent.gdpRate.current, 1)}%`,
        stat: leaderCurrent.gdpRate,
        unit: '%',
        digits: 1,
        note: `${leaderCurrent.label} combina liderazgo actual con ${leaderCurrent.leadingSector?.label ?? 'un motor no identificado'} como rama más dinámica.`
      })
    ],
    trendChart: {
      kind: 'line',
      ariaLabel: 'Trayectoria del PIB real territorial',
      digits: 1,
      xLabel: 'Año',
      yLabel: 'PIB real (índice)',
      labels: trendLabels.map(String),
      series: [
        {
          label: 'Promedio territorial',
          color: COLORS.dark,
          values: buildAlignedAnnualValues(trendLabels, benchmarkVolume.points)
        },
        {
          label: strongestGain15?.label ?? leaderCurrent.label,
          color: COLORS.red,
          values: buildAlignedAnnualValues(trendLabels, (strongestGain15 ?? leaderCurrent).gdpVolume.points)
        },
        {
          label: weakestGain15?.label ?? laggardCurrent.label,
          color: COLORS.green,
          values: buildAlignedAnnualValues(trendLabels, (weakestGain15 ?? laggardCurrent).gdpVolume.points)
        }
      ]
    },
    extremesCards: [
      {
        title: 'Mayor crecimiento actual',
        value: leaderCurrent.gdpRate.current,
        digits: 1,
        unit: '%',
        delta: getComparisonDelta(leaderCurrent.gdpVolume, 15),
        deltaText: `${formatSigned(getComparisonDelta(leaderCurrent.gdpVolume, 15), 1)} pts índice`,
        note: `${leaderCurrent.label} encabeza el último corte del PIB real.`
      },
      {
        title: 'Menor crecimiento actual',
        value: laggardCurrent.gdpRate.current,
        digits: 1,
        unit: '%',
        delta: getComparisonDelta(laggardCurrent.gdpVolume, 15),
        deltaText: `${formatSigned(getComparisonDelta(laggardCurrent.gdpVolume, 15), 1)} pts índice`,
        note: `${laggardCurrent.label} es el territorio más débil del último corte.`
      },
      {
        title: 'Mayor avance acumulado',
        value: getComparisonPct(strongestGain15?.gdpVolume, 15),
        digits: 1,
        unit: '%',
        delta: getComparisonDelta(strongestGain15?.gdpVolume, 15),
        deltaText: strongestGain15 ? `${formatSigned(getComparisonDelta(strongestGain15.gdpVolume, 15), 1)} pts índice` : 'n/d',
        note: strongestGain15 ? `${strongestGain15.label} logra la mayor subida acumulada del grupo observado.` : 'n/d'
      },
      {
        title: 'Mayor brecha PIB-empleo',
        value: biggestGap?.gap15 ?? NaN,
        digits: 1,
        unit: 'pp',
        delta: biggestGap?.pulseGap ?? 0,
        deltaText: biggestGap ? `${formatSigned(biggestGap.pulseGap, 1)} pp actual` : 'n/d',
        note: biggestGap ? `${biggestGap.label} es donde más se ha abierto la distancia entre producción y empleo.` : 'n/d'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'growthCurrent', label: 'PIB actual %', digits: 1, signed: true },
          { key: 'indexCurrent', label: 'PIB índice', digits: 1 },
          { key: 'delta15', label: 'PIB 15a', digits: 1, signed: true },
          { key: 'employment15', label: 'Empleo 15a %', digits: 1, signed: true },
          { key: 'gap15', label: 'Brecha PIB-empleo', digits: 1, signed: true }
        ],
        rows: territories
          .map((territory) => ({
            label: territory.label,
            growthCurrent: territory.gdpRate.current,
            indexCurrent: territory.gdpVolume.current,
            delta15: getComparisonDelta(territory.gdpVolume, 15),
            employment15: getComparisonPct(territory.employment, 15),
            gap15: territory.gap15
          }))
          .sort((left, right) => right.growthCurrent - left.growthCurrent),
        note: 'La matriz combina ritmo actual, nivel de PIB real y distancia relativa frente a la evolución del empleo.'
      },
      ranking: {
        items: territories
          .map((territory) => ({
            label: territory.label,
            value: territory.gdpRate.current,
            digits: 1,
            unit: '%',
            metaPrimary: `PIB índice ${formatNumber(territory.gdpVolume.current, 1)}`,
            metaSecondary: territory.leadingSector ? `Motor ${territory.leadingSector.label}` : 'Motor n/d',
            metaTertiary: `15a PIB ${formatSigned(getComparisonDelta(territory.gdpVolume, 15), 1)} pts`,
            metaQuaternary: `15a empleo ${formatSigned(getComparisonPct(territory.employment, 15), 1)}%`
          }))
          .sort((left, right) => right.value - left.value)
      }
    },
    axisSection: {
      ranking: {
        items: sectorSummary
          .map((sector) => ({
            label: sector.label,
            value: Math.max(sector.current, 0),
            valueDisplay: formatNumber(sector.current, 1),
            unit: '%',
            metaPrimary: `${sector.leaderCount} territorios la tienen como motor`,
            metaSecondary: sector === topSector ? 'Rama media líder' : 'Rama media secundaria'
          }))
          .sort((left, right) => right.value - left.value)
      },
      cards: [
        {
          title: 'Motor medio más fuerte',
          value: topSector?.current ?? NaN,
          digits: 1,
          unit: '%',
          delta: topSector?.leaderCount ?? 0,
          deltaText: topSector ? `${topSector.leaderCount} liderazgos` : 'n/d',
          note: topSector
            ? `${topSector.label} presenta el mayor crecimiento medio del conjunto territorial.`
            : 'No hay suficiente detalle sectorial.'
        },
        {
          title: 'Motor medio más débil',
          value: weakSector?.current ?? NaN,
          digits: 1,
          unit: '%',
          delta: weakSector?.leaderCount ? -weakSector.leaderCount : 0,
          deltaText: weakSector ? `${weakSector.leaderCount} liderazgos` : 'n/d',
          note: weakSector
            ? `${weakSector.label} es la rama más floja del promedio territorial actual.`
            : 'No hay suficiente detalle sectorial.'
        },
        {
          title: 'Desacople más alto',
          value: biggestGap?.gap15 ?? NaN,
          digits: 1,
          unit: 'pp',
          delta: biggestGap?.pulseGap ?? 0,
          deltaText: biggestGap ? `${formatSigned(biggestGap.pulseGap, 1)} pp actual` : 'n/d',
          note: biggestGap
            ? `${biggestGap.label} convierte más crecimiento acumulado del PIB en una brecha visible frente al empleo.`
            : 'No hay suficiente histórico para este indicador.'
        },
        {
          title: 'Territorio más job-heavy',
          value: jobsLead?.gap15 ?? NaN,
          digits: 1,
          unit: 'pp',
          delta: jobsLead?.pulseGap ?? 0,
          deltaText: jobsLead ? `${formatSigned(jobsLead.pulseGap, 1)} pp actual` : 'n/d',
          note: jobsLead
            ? `${jobsLead.label} es donde el empleo más acompaña o supera al avance de la producción a largo plazo.`
            : 'No hay suficiente histórico para este indicador.'
        }
      ]
    },
    methodCards: [
      {
        title: 'Cobertura',
        items: [
          `${territories.length} territorios comparados`,
          `Serie ${benchmarkVolume.historical.availableFromLabel}-${benchmarkVolume.historical.availableToLabel}`,
          'PIB real, ramas de actividad y empleo total agregado por sectores'
        ]
      },
      {
        title: 'Patrones',
        items: [
          'Comparación actual frente a 5, 10 y 15 años',
          'Brecha entre PIB y empleo como patrón descriptivo',
          'Motores sectoriales medios y repetición por territorio'
        ]
      },
      {
        title: 'Cautelas',
        items: [
          'El benchmark es el promedio territorial, no una estimación del total nacional',
          'Las relaciones mostradas son descriptivas, no causales',
          'Las ramas se leen con la agregación disponible en la tabla oficial'
        ]
      }
    ]
  };
}

function buildBusinessAnalysisView(profile, territories) {
  if (territories.length < 10) {
    throw new Error('No se han encontrado suficientes series empresariales para construir el módulo.');
  }

  const national = territories.find((territory) => territory.label === 'España');
  const territorial = territories.filter((territory) => territory.label !== 'España');
  if (!national) {
    throw new Error('No se ha encontrado la serie nacional de empresas.');
  }

  const strongestGrowth = getTopBy(territorial.filter((territory) => Number.isFinite(getComparisonPct(territory.total, 5))), (territory) => getComparisonPct(territory.total, 5));
  const weakestGrowth = getBottomBy(territorial.filter((territory) => Number.isFinite(getComparisonPct(territory.total, 5))), (territory) => getComparisonPct(territory.total, 5));
  const mostAtomized = getTopBy(territorial, (territory) => territory.noEmployeesShare.current);
  const mostScaled = getTopBy(territorial, (territory) => territory.scale20Share.current);
  const bestSalariedRecovery = getTopBy(territorial.filter((territory) => Number.isFinite(getComparisonPct(territory.salaried, 5))), (territory) => getComparisonPct(territory.salaried, 5));
  const soloDriven = getTopBy(territorial.filter((territory) => Number.isFinite(territory.growthRelianceOnSolo)), (territory) => territory.growthRelianceOnSolo);
  const aboveNationalGrowth = territorial.filter((territory) => getComparisonPct(territory.total, 5) > getComparisonPct(national.total, 5)).length;

  const normalizedNational = normalizeToIndex(national.total.points);
  const normalizedStrongest = normalizeToIndex(strongestGrowth?.total.points ?? national.total.points);
  const normalizedWeakest = normalizeToIndex(weakestGrowth?.total.points ?? national.total.points);
  const trendLabels = normalizedNational.map((point) => point.year);

  return {
    profile,
    latestPeriod: national.total.latestLabel,
    coverageCopy: `${territorial.length} territorios más España y serie ${national.total.historical.availableFromLabel}-${national.total.historical.availableToLabel} del DIRCE por tamaño empresarial.`,
    resolutionCopy: 'La lectura separa tamaño total del tejido y composición por escalones, dejando explícito que aquí solo existe comparación homogénea con 2020.',
    readyStatus: `Lectura lista · empresas ${national.total.latestLabel}`,
    signalCards: [
      {
        label: 'España',
        value: national.total.current,
        digits: 0,
        unit: 'empresas',
        delta: getComparisonPct(national.total, 5),
        deltaText: `${formatSigned(getComparisonPct(national.total, 5), 1)}% vs 2020`,
        note: `El tejido empresarial nacional se sitúa en ${formatNumber(national.total.current, 0)} empresas, con ${getComparisonPctStrip(national.total, 1)} frente a la ventana disponible.`,
        period: getHistoryWindowLabel(national.total),
        sparklineValues: national.total.sparklineValues,
        sparklineColor: COLORS.dark
      },
      {
        label: 'Peso sin asalariados',
        value: national.noEmployeesShare.current,
        digits: 1,
        unit: '%',
        delta: getComparisonDelta(national.noEmployeesShare, 5),
        deltaText: `${formatSigned(getComparisonDelta(national.noEmployeesShare, 5), 1)} pp vs 2020`,
        note: `La atomización sigue siendo dominante a escala nacional y deja a ${formatNumber(100 - national.noEmployeesShare.current, 1)}% del tejido con al menos un asalariado.`,
        period: getHistoryWindowLabel(national.noEmployeesShare),
        sparklineValues: national.noEmployeesShare.sparklineValues,
        sparklineColor: COLORS.red
      },
      {
        label: 'Peso empresas 20+',
        value: national.scale20Share.current,
        digits: 1,
        unit: '%',
        delta: getComparisonDelta(national.scale20Share, 5),
        deltaText: `${formatSigned(getComparisonDelta(national.scale20Share, 5), 1)} pp vs 2020`,
        note: `${formatNumber(national.scale20Share.current, 1)}% del tejido nacional está ya en el tramo de 20 o más asalariados.`,
        period: getHistoryWindowLabel(national.scale20Share),
        sparklineValues: national.scale20Share.sparklineValues,
        sparklineColor: COLORS.green
      },
      {
        label: 'Mayor avance territorial',
        value: strongestGrowth?.total.current ?? NaN,
        digits: 0,
        unit: 'empresas',
        delta: getComparisonPct(strongestGrowth?.total, 5),
        deltaText: strongestGrowth ? `${formatSigned(getComparisonPct(strongestGrowth.total, 5), 1)}% vs 2020` : '5a n/d',
        note: strongestGrowth
          ? `${strongestGrowth.label} registra el mayor crecimiento del tejido desde 2020.`
          : 'No hay suficiente histórico para ordenar el avance territorial.'
      }
    ],
    insights: [
      `España alcanza ${formatNumber(national.total.current, 0)} empresas en ${national.total.latestLabel}, ${formatSigned(getComparisonPct(national.total, 5), 1)}% frente a 2020, pero con una estructura todavía muy apoyada en negocios sin asalariados (${formatNumber(national.noEmployeesShare.current, 1)}%).`,
      `${mostAtomized.label} es el territorio más atomizado (${formatNumber(mostAtomized.noEmployeesShare.current, 1)}% sin asalariados), mientras ${mostScaled.label} concentra la mayor cuota de empresas de 20 o más empleados (${formatNumber(mostScaled.scale20Share.current, 1)}%).`,
      `${strongestGrowth?.label ?? 'El territorio líder'} es el territorio que más expande su tejido total desde 2020 y ${bestSalariedRecovery?.label ?? 'el territorio con mejor recuperación'} lidera la recuperación con empleo; en cambio, ${soloDriven?.label ?? 'el territorio más dependiente del solo negocio'} es donde el crecimiento reciente descansa más en negocios sin asalariados.`
    ],
    patternCards: [
      {
        title: 'Territorios por encima de España',
        value: aboveNationalGrowth,
        digits: 0,
        delta: aboveNationalGrowth - territorial.length / 2,
        deltaText: `${aboveNationalGrowth}/${territorial.length}`,
        note: `${territorial.length - aboveNationalGrowth} territorios avanzan menos que el total nacional desde 2020.`
      },
      {
        title: 'Territorio más atomizado',
        value: mostAtomized?.noEmployeesShare.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: getComparisonDelta(mostAtomized?.noEmployeesShare, 5),
        deltaText: mostAtomized ? `${formatSigned(getComparisonDelta(mostAtomized.noEmployeesShare, 5), 1)} pp` : 'n/d',
        note: mostAtomized ? `${mostAtomized.label} presenta la mayor dependencia relativa del autoempleo sin asalariados.` : 'n/d'
      },
      {
        title: 'Mayor capacidad de escala',
        value: mostScaled?.scale20Share.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: getComparisonDelta(mostScaled?.scale20Share, 5),
        deltaText: mostScaled ? `${formatSigned(getComparisonDelta(mostScaled.scale20Share, 5), 1)} pp` : 'n/d',
        note: mostScaled ? `${mostScaled.label} es el territorio con mayor peso relativo de empresas de 20 o más asalariados.` : 'n/d'
      },
      {
        title: 'Crecimiento apoyado en solo negocio',
        value: soloDriven?.growthRelianceOnSolo ?? NaN,
        digits: 1,
        unit: 'pp',
        delta: getComparisonPct(soloDriven?.total, 5),
        deltaText: soloDriven ? `${formatSigned(getComparisonPct(soloDriven.total, 5), 1)}% total` : 'n/d',
        note: soloDriven ? `${soloDriven.label} amplía el tejido más por la vía del negocio sin asalariados que por la de las empresas con empleo.` : 'n/d'
      }
    ],
    comparisonDecks: [
      buildComparisonDeck({
        eyebrow: 'Tejido total',
        title: 'España frente a 2020',
        pill: `${formatSigned(getComparisonPct(national.total, 5), 1)}%`,
        stat: national.total,
        unit: 'empresas',
        digits: 0,
        note: 'La comparación larga deja 10 y 15 años como no disponibles porque la serie oficial homogénea arranca en 2020.'
      }),
      buildComparisonDeck({
        eyebrow: 'Atomización',
        title: 'Peso sin asalariados en España',
        pill: `${formatNumber(national.noEmployeesShare.current, 1)}%`,
        stat: national.noEmployeesShare,
        unit: '%',
        digits: 1,
        note: `El peso del negocio sin asalariados cambia ${formatSigned(getComparisonDelta(national.noEmployeesShare, 5), 1)} puntos desde 2020.`
      }),
      buildComparisonDeck({
        eyebrow: 'Territorio líder',
        title: `${strongestGrowth?.label ?? 'Territorio líder'} desde 2020`,
        pill: strongestGrowth ? `${formatSigned(getComparisonPct(strongestGrowth.total, 5), 1)}%` : 'n/d',
        stat: strongestGrowth?.total ?? national.total,
        unit: 'empresas',
        digits: 0,
        note: strongestGrowth
          ? `${strongestGrowth.label} es el territorio con mayor avance del tejido total en la serie disponible.`
          : 'No hay suficiente histórico para ordenar el avance territorial.'
      })
    ],
    trendChart: {
      kind: 'line',
      ariaLabel: 'Evolución indexada del tejido empresarial',
      digits: 1,
      xLabel: 'Año',
      yLabel: 'Índice de empresas (inicio de serie = 100)',
      labels: trendLabels.map(String),
      series: [
        {
          label: 'España',
          color: COLORS.dark,
          values: buildAlignedAnnualValues(trendLabels, normalizedNational)
        },
        {
          label: strongestGrowth?.label ?? 'Territorio líder',
          color: COLORS.red,
          values: buildAlignedAnnualValues(trendLabels, normalizedStrongest)
        },
        {
          label: weakestGrowth?.label ?? 'Territorio más débil',
          color: COLORS.green,
          values: buildAlignedAnnualValues(trendLabels, normalizedWeakest)
        }
      ]
    },
    extremesCards: [
      {
        title: 'Mayor crecimiento total',
        value: getComparisonPct(strongestGrowth?.total, 5),
        digits: 1,
        unit: '%',
        delta: strongestGrowth?.scale20Share.current ?? 0,
        deltaText: strongestGrowth ? `${formatNumber(strongestGrowth.scale20Share.current, 1)}% 20+` : 'n/d',
        note: strongestGrowth ? `${strongestGrowth.label} logra el mayor avance del tejido desde 2020.` : 'n/d'
      },
      {
        title: 'Menor crecimiento total',
        value: getComparisonPct(weakestGrowth?.total, 5),
        digits: 1,
        unit: '%',
        delta: weakestGrowth?.scale20Share.current ?? 0,
        deltaText: weakestGrowth ? `${formatNumber(weakestGrowth.scale20Share.current, 1)}% 20+` : 'n/d',
        note: weakestGrowth ? `${weakestGrowth.label} es el territorio que menos avanza frente a 2020.` : 'n/d'
      },
      {
        title: 'Mayor peso sin asalariados',
        value: mostAtomized?.noEmployeesShare.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: getComparisonDelta(mostAtomized?.noEmployeesShare, 5),
        deltaText: mostAtomized ? `${formatSigned(getComparisonDelta(mostAtomized.noEmployeesShare, 5), 1)} pp` : 'n/d',
        note: mostAtomized ? `${mostAtomized.label} es el territorio más atomizado.` : 'n/d'
      },
      {
        title: 'Mayor peso 20 o más',
        value: mostScaled?.scale20Share.current ?? NaN,
        digits: 1,
        unit: '%',
        delta: getComparisonDelta(mostScaled?.scale20Share, 5),
        deltaText: mostScaled ? `${formatSigned(getComparisonDelta(mostScaled.scale20Share, 5), 1)} pp` : 'n/d',
        note: mostScaled ? `${mostScaled.label} muestra la mayor presencia relativa de empresas medianas y grandes.` : 'n/d'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'totalCurrent', label: 'Empresas', digits: 0 },
          { key: 'change5', label: 'Cambio 5a %', digits: 1, signed: true },
          { key: 'soloShare', label: 'Sin asalariados', digits: 1 },
          { key: 'scaleShare', label: '20+ empleados', digits: 1 },
          { key: 'salaried5', label: 'Con empleo 5a %', digits: 1, signed: true }
        ],
        rows: territorial
          .map((territory) => ({
            label: territory.label,
            totalCurrent: territory.total.current,
            change5: getComparisonPct(territory.total, 5),
            soloShare: territory.noEmployeesShare.current,
            scaleShare: territory.scale20Share.current,
            salaried5: getComparisonPct(territory.salaried, 5)
          }))
          .sort((left, right) => right.totalCurrent - left.totalCurrent),
        note: 'La matriz separa tamaño total del tejido y composición relativa para ver si el crecimiento reciente viene con escala o con atomización.'
      },
      ranking: {
        items: territorial
          .map((territory) => ({
            label: territory.label,
            value: territory.total.current,
            digits: 0,
            metaPrimary: `${formatSigned(getComparisonPct(territory.total, 5), 1)}% vs 2020`,
            metaSecondary: `${formatNumber(territory.noEmployeesShare.current, 1)}% sin asalariados`,
            metaTertiary: `${formatNumber(territory.scale20Share.current, 1)}% empresas 20+`,
            metaQuaternary: `${formatSigned(getComparisonPct(territory.salaried, 5), 1)}% con empleo`
          }))
          .sort((left, right) => right.value - left.value)
      }
    },
    axisSection: {
      ranking: {
        items: [
          {
            label: 'Sin asalariados',
            value: national.noEmployeesShare.current,
            digits: 1,
            unit: '%',
            metaPrimary: `${formatSigned(getComparisonDelta(national.noEmployeesShare, 5), 1)} pp vs 2020`,
            metaSecondary: 'Peso nacional actual'
          },
          {
            label: '1-9 asalariados',
            value: national.microShare.current,
            digits: 1,
            unit: '%',
            metaPrimary: `${formatSigned(getComparisonDelta(national.microShare, 5), 1)} pp vs 2020`,
            metaSecondary: 'Peso nacional actual'
          },
          {
            label: '10-19 asalariados',
            value: national.employees10to19Share.current,
            digits: 1,
            unit: '%',
            metaPrimary: `${formatSigned(getComparisonDelta(national.employees10to19Share, 5), 1)} pp vs 2020`,
            metaSecondary: 'Peso nacional actual'
          },
          {
            label: '20+ asalariados',
            value: national.scale20Share.current,
            digits: 1,
            unit: '%',
            metaPrimary: `${formatSigned(getComparisonDelta(national.scale20Share, 5), 1)} pp vs 2020`,
            metaSecondary: 'Peso nacional actual'
          },
          {
            label: '50+ asalariados',
            value: national.large50Share.current,
            digits: 1,
            unit: '%',
            metaPrimary: `${formatSigned(getComparisonDelta(national.large50Share, 5), 1)} pp vs 2020`,
            metaSecondary: 'Peso nacional actual'
          }
        ].sort((left, right) => right.value - left.value)
      },
      cards: [
        {
          title: 'Estrato dominante',
          value: national.noEmployeesShare.current,
          digits: 1,
          unit: '%',
          delta: getComparisonDelta(national.noEmployeesShare, 5),
          deltaText: `${formatSigned(getComparisonDelta(national.noEmployeesShare, 5), 1)} pp`,
          note: 'El estrato sin asalariados sigue siendo el principal bloque del mapa nacional.'
        },
        {
          title: 'Territorio más atomizado',
          value: mostAtomized?.soloVsScaleGap ?? NaN,
          digits: 1,
          unit: 'pp',
          delta: mostAtomized?.noEmployeesShare.current ?? 0,
          deltaText: mostAtomized ? `${formatNumber(mostAtomized.noEmployeesShare.current, 1)}% solo` : 'n/d',
          note: mostAtomized ? `${mostAtomized.label} abre la mayor brecha entre negocio sin asalariados y empresas de 20 o más.` : 'n/d'
        },
        {
          title: 'Mejor recuperación con empleo',
          value: getComparisonPct(bestSalariedRecovery?.salaried, 5),
          digits: 1,
          unit: '%',
          delta: bestSalariedRecovery?.scale20Share.current ?? 0,
          deltaText: bestSalariedRecovery ? `${formatNumber(bestSalariedRecovery.scale20Share.current, 1)}% 20+` : 'n/d',
          note: bestSalariedRecovery ? `${bestSalariedRecovery.label} lidera el avance de las empresas con al menos un asalariado.` : 'n/d'
        },
        {
          title: 'Crecimiento más dependiente del solo',
          value: soloDriven?.growthRelianceOnSolo ?? NaN,
          digits: 1,
          unit: 'pp',
          delta: getComparisonPct(soloDriven?.total, 5),
          deltaText: soloDriven ? `${formatSigned(getComparisonPct(soloDriven.total, 5), 1)}% total` : 'n/d',
          note: soloDriven ? `${soloDriven.label} crece más por microestructura sin asalariados que por empresas con empleo.` : 'n/d'
        }
      ]
    },
    methodCards: [
      {
        title: 'Cobertura',
        items: [
          `${territorial.length} territorios más España`,
          `Serie ${national.total.historical.availableFromLabel}-${national.total.historical.availableToLabel}`,
          'DIRCE por tamaño empresarial con Total CNAE'
        ]
      },
      {
        title: 'Patrones',
        items: [
          'Crecimiento del tejido frente a 2020',
          'Atomización vs escalado por estratos',
          'Diferencia entre crecimiento total y crecimiento con empleo'
        ]
      },
      {
        title: 'Cautelas',
        items: [
          'La serie homogénea actual no permite 10 ni 15 años',
          'El módulo describe estructura, no productividad ni supervivencia',
          'El filtro usado es el total de actividad disponible en la tabla oficial'
        ]
      }
    ]
  };
}

function buildFinancialAnalysisView(profile, territories) {
  if (territories.length < 10) {
    throw new Error('No se han encontrado suficientes series financieras para construir el módulo.');
  }

  const national = territories.find((territory) => territory.label === 'España');
  const territorial = territories.filter((territory) => territory.label !== 'España');
  if (!national) {
    throw new Error('No se ha encontrado la serie nacional de hipotecas.');
  }

  const fastestYoY = getTopBy(territorial.filter((territory) => Number.isFinite(territory.count.deltaYoYPct)), (territory) => territory.count.deltaYoYPct);
  const coldestYoY = getBottomBy(territorial.filter((territory) => Number.isFinite(territory.count.deltaYoYPct)), (territory) => territory.count.deltaYoYPct);
  const priciest = getTopBy(territorial, (territory) => territory.averageTicket.current);
  const cheapest = getBottomBy(territorial, (territory) => territory.averageTicket.current);
  const strongest15 = getTopBy(territorial.filter((territory) => Number.isFinite(getComparisonPct(territory.count, 15))), (territory) => getComparisonPct(territory.count, 15));
  const highestVolume = getTopBy(territorial, (territory) => territory.count.current);
  const lowestVolume = getBottomBy(territorial, (territory) => territory.count.current);
  const aboveNationalYoY = territorial.filter((territory) => territory.count.deltaYoYPct > national.count.deltaYoYPct).length;
  const latestWindow = national.count.points.slice(-36);
  const trendLabels = latestWindow.map((point) => point.key);

  return {
    profile,
    latestPeriod: national.count.latestLabel,
    coverageCopy: `${territorial.length} territorios más España y serie mensual ${national.count.historical.availableFromLabel}-${national.count.historical.availableToLabel} de hipotecas sobre vivienda.`,
    resolutionCopy: 'La lectura compara siempre el mismo mes frente a 5, 10 y 15 años para separar volumen, ticket medio y desacoples territoriales sin sesgo estacional.',
    readyStatus: `Lectura lista · finanzas ${national.count.latestLabel}`,
    signalCards: [
      {
        label: 'España',
        value: national.count.current,
        digits: 0,
        unit: 'hipotecas',
        delta: national.count.deltaYoYPct,
        deltaText: `${formatSigned(national.count.deltaYoYPct, 1)}% interanual`,
        note: `El volumen nacional del mes actual se compara con ${getComparisonPctStrip(national.count, 1)} frente al mismo mes de hace 5, 10 y 15 años.`,
        period: getHistoryWindowLabel(national.count),
        sparklineValues: national.count.sparklineValues,
        sparklineColor: COLORS.dark
      },
      {
        label: 'Ticket medio nacional',
        value: national.averageTicket.current,
        digits: 1,
        unit: 'k€',
        delta: national.averageTicket.deltaYoYPct,
        deltaText: `${formatSigned(national.averageTicket.deltaYoYPct, 1)}% interanual`,
        note: `El importe medio por hipoteca se sitúa en ${formatNumber(national.averageTicket.current, 1)} k€ en ${national.count.latestLabel}.`,
        period: getHistoryWindowLabel(national.averageTicket),
        sparklineValues: national.averageTicket.sparklineValues,
        sparklineColor: COLORS.red
      },
      {
        label: 'Mayor aceleración',
        value: fastestYoY?.count.current ?? NaN,
        digits: 0,
        unit: 'hipotecas',
        delta: fastestYoY?.count.deltaYoYPct ?? 0,
        deltaText: fastestYoY ? `${formatSigned(fastestYoY.count.deltaYoYPct, 1)}% interanual` : 'n/d',
        note: fastestYoY ? `${fastestYoY.label} es el territorio con mayor subida interanual del número de hipotecas.` : 'n/d'
      },
      {
        label: 'Ticket más alto',
        value: priciest?.averageTicket.current ?? NaN,
        digits: 1,
        unit: 'k€',
        delta: priciest ? priciest.averageTicket.current - national.averageTicket.current : 0,
        deltaText: priciest ? `${formatSigned(priciest.averageTicket.current - national.averageTicket.current, 1)} k€ vs España` : 'n/d',
        note: priciest ? `${priciest.label} registra el ticket medio más alto del mapa territorial.` : 'n/d'
      }
    ],
    insights: [
      `España registra ${formatNumber(national.count.current, 0)} hipotecas sobre vivienda en ${national.count.latestLabel}, con un cambio interanual de ${formatSigned(national.count.deltaYoYPct, 1)}% y ${formatNumber(national.averageTicket.current, 1)} k€ de ticket medio.`,
      `${fastestYoY?.label ?? 'El territorio más dinámico'} es el territorio con mayor aceleración interanual del volumen, mientras ${coldestYoY?.label ?? 'el territorio más frío'} muestra el pulso más débil del último corte comparable; ${aboveNationalYoY} territorios crecen más deprisa que España.`,
      `${priciest?.label ?? 'El territorio más caro'} lidera el ticket medio y ${strongest15?.label ?? 'el territorio con mayor rebote'} encabeza el rebote a 15 años del número de hipotecas; en el extremo opuesto, ${cheapest?.label ?? 'el territorio más barato'} mantiene el ticket más bajo del grupo observado.`
    ],
    patternCards: [
      {
        title: 'Territorios por encima de España',
        value: aboveNationalYoY,
        digits: 0,
        delta: aboveNationalYoY - territorial.length / 2,
        deltaText: `${aboveNationalYoY}/${territorial.length}`,
        note: `${territorial.length - aboveNationalYoY} territorios avanzan menos que España en tasa interanual del mismo mes.`
      },
      {
        title: 'Mayor rebote a 15 años',
        value: getComparisonPct(strongest15?.count, 15),
        digits: 1,
        unit: '%',
        delta: getComparisonPct(strongest15?.count, 5),
        deltaText: strongest15 ? `${formatSigned(getComparisonPct(strongest15.count, 5), 1)}% a 5a` : 'n/d',
        note: strongest15 ? `${strongest15.label} es el territorio más por encima de su nivel comparable de hace 15 años.` : 'n/d'
      },
      {
        title: 'Mayor gap de ticket',
        value: priciest ? priciest.averageTicket.current - national.averageTicket.current : NaN,
        digits: 1,
        unit: 'k€',
        delta: priciest?.averageTicket.deltaYoYPct ?? 0,
        deltaText: priciest ? `${formatSigned(priciest.averageTicket.deltaYoYPct, 1)}% interanual` : 'n/d',
        note: priciest ? `${priciest.label} se aleja más al alza del ticket medio nacional.` : 'n/d'
      },
      {
        title: 'Pulso más frío',
        value: coldestYoY?.count.deltaYoYPct ?? NaN,
        digits: 1,
        unit: '%',
        delta: getComparisonPct(coldestYoY?.count, 5),
        deltaText: coldestYoY ? `${formatSigned(getComparisonPct(coldestYoY.count, 5), 1)}% a 5a` : 'n/d',
        note: coldestYoY ? `${coldestYoY.label} es el territorio con menor variación interanual del último corte.` : 'n/d'
      }
    ],
    comparisonDecks: [
      buildComparisonDeck({
        eyebrow: 'Volumen',
        title: 'España frente al mismo mes histórico',
        pill: `${formatSigned(national.count.deltaYoYPct, 1)}% interanual`,
        stat: national.count,
        unit: 'hipotecas',
        digits: 0,
        note: 'Todas las comparaciones se hacen contra el mismo mes de hace 5, 10 y 15 años para evitar sesgo estacional.'
      }),
      buildComparisonDeck({
        eyebrow: 'Ticket medio',
        title: 'Importe medio por hipoteca en España',
        pill: `${formatNumber(national.averageTicket.current, 1)} k€`,
        stat: national.averageTicket,
        unit: 'k€',
        digits: 1,
        note: `El ticket medio cambia ${getComparisonStrip(national.averageTicket, 1, 'k€')} frente a las referencias equivalentes del pasado.`
      }),
      buildComparisonDeck({
        eyebrow: 'Rebote largo',
        title: `${strongest15?.label ?? 'Territorio líder'} en número de hipotecas`,
        pill: strongest15 ? `${formatSigned(getComparisonPct(strongest15.count, 15), 1)}% a 15a` : 'n/d',
        stat: strongest15?.count ?? national.count,
        unit: 'hipotecas',
        digits: 0,
        note: strongest15
          ? `${strongest15.label} es el territorio con mayor rebote a 15 años en el mismo mes comparable.`
          : 'No hay suficiente histórico para ordenar el rebote a 15 años.'
      })
    ],
    trendChart: {
      kind: 'line',
      ariaLabel: 'Evolución reciente del número de hipotecas sobre vivienda',
      digits: 0,
      xLabel: 'Mes',
      yLabel: 'Hipotecas sobre vivienda (número)',
      labels: latestWindow.map((point) => point.shortLabel),
      series: [
        {
          label: 'España',
          color: COLORS.dark,
          values: buildAlignedMonthlyValues(trendLabels, national.count.points.slice(-36))
        },
        {
          label: fastestYoY?.label ?? 'Territorio más caliente',
          color: COLORS.red,
          values: buildAlignedMonthlyValues(trendLabels, fastestYoY?.count.points.slice(-36) ?? [])
        },
        {
          label: coldestYoY?.label ?? 'Territorio más frío',
          color: COLORS.green,
          values: buildAlignedMonthlyValues(trendLabels, coldestYoY?.count.points.slice(-36) ?? [])
        }
      ]
    },
    extremesCards: [
      {
        title: 'Mayor volumen actual',
        value: highestVolume?.count.current ?? NaN,
        digits: 0,
        unit: 'hipotecas',
        delta: highestVolume?.count.deltaYoYPct ?? 0,
        deltaText: highestVolume ? `${formatSigned(highestVolume.count.deltaYoYPct, 1)}% interanual` : 'n/d',
        note: highestVolume ? `${highestVolume.label} concentra el mayor número actual de hipotecas sobre vivienda.` : 'n/d'
      },
      {
        title: 'Menor volumen actual',
        value: lowestVolume?.count.current ?? NaN,
        digits: 0,
        unit: 'hipotecas',
        delta: lowestVolume?.count.deltaYoYPct ?? 0,
        deltaText: lowestVolume ? `${formatSigned(lowestVolume.count.deltaYoYPct, 1)}% interanual` : 'n/d',
        note: lowestVolume ? `${lowestVolume.label} marca el menor volumen hipotecario del último corte.` : 'n/d'
      },
      {
        title: 'Ticket medio más alto',
        value: priciest?.averageTicket.current ?? NaN,
        digits: 1,
        unit: 'k€',
        delta: priciest ? priciest.averageTicket.current - national.averageTicket.current : 0,
        deltaText: priciest ? `${formatSigned(priciest.averageTicket.current - national.averageTicket.current, 1)} k€` : 'n/d',
        note: priciest ? `${priciest.label} registra el mayor importe medio por hipoteca.` : 'n/d'
      },
      {
        title: 'Mayor rebote a 15 años',
        value: getComparisonPct(strongest15?.count, 15),
        digits: 1,
        unit: '%',
        delta: strongest15?.count.deltaYoYPct ?? 0,
        deltaText: strongest15 ? `${formatSigned(strongest15.count.deltaYoYPct, 1)}% interanual` : 'n/d',
        note: strongest15 ? `${strongest15.label} se separa más al alza de su referencia de hace 15 años.` : 'n/d'
      }
    ],
    detailSection: {
      matrix: {
        labelColumn: 'Territorio',
        columns: [
          { key: 'countCurrent', label: 'Hipotecas', digits: 0 },
          { key: 'yoy', label: 'Interanual %', digits: 1, signed: true },
          { key: 'change5', label: '5a %', digits: 1, signed: true },
          { key: 'ticket', label: 'Ticket medio', digits: 1 },
          { key: 'ticketGap', label: 'Gap ticket', digits: 1, signed: true }
        ],
        rows: territorial
          .map((territory) => ({
            label: territory.label,
            countCurrent: territory.count.current,
            yoy: territory.count.deltaYoYPct,
            change5: getComparisonPct(territory.count, 5),
            ticket: territory.averageTicket.current,
            ticketGap: territory.averageTicket.current - national.averageTicket.current
          }))
          .sort((left, right) => right.countCurrent - left.countCurrent),
        note: 'La matriz combina volumen, ritmo y ticket medio para separar territorios calientes por cantidad de territorios caros por intensidad financiera.'
      },
      ranking: {
        items: territorial
          .map((territory) => ({
            label: territory.label,
            value: territory.count.current,
            digits: 0,
            unit: 'hipotecas',
            metaPrimary: `${formatSigned(territory.count.deltaYoYPct, 1)}% interanual`,
            metaSecondary: `${formatNumber(territory.averageTicket.current, 1)} k€ ticket`,
            metaTertiary: `${formatSigned(getComparisonPct(territory.count, 5), 1)}% a 5a`,
            metaQuaternary: `${formatSigned(getComparisonPct(territory.count, 15), 1)}% a 15a`
          }))
          .sort((left, right) => right.value - left.value)
      }
    },
    axisSection: {
      ranking: {
        items: territorial
          .map((territory) => ({
            label: territory.label,
            value: territory.averageTicket.current,
            digits: 1,
            unit: 'k€',
            metaPrimary: `${formatSigned(territory.averageTicket.current - national.averageTicket.current, 1)} k€ vs España`,
            metaSecondary: `${formatSigned(territory.averageTicket.deltaYoYPct, 1)}% interanual`
          }))
          .sort((left, right) => right.value - left.value)
      },
      cards: [
        {
          title: 'Territorio más caliente',
          value: fastestYoY?.count.deltaYoYPct ?? NaN,
          digits: 1,
          unit: '%',
          delta: getComparisonPct(fastestYoY?.count, 5),
          deltaText: fastestYoY ? `${formatSigned(getComparisonPct(fastestYoY.count, 5), 1)}% a 5a` : 'n/d',
          note: fastestYoY ? `${fastestYoY.label} lidera el rebote interanual del número de hipotecas.` : 'n/d'
        },
        {
          title: 'Territorio más frío',
          value: coldestYoY?.count.deltaYoYPct ?? NaN,
          digits: 1,
          unit: '%',
          delta: getComparisonPct(coldestYoY?.count, 5),
          deltaText: coldestYoY ? `${formatSigned(getComparisonPct(coldestYoY.count, 5), 1)}% a 5a` : 'n/d',
          note: coldestYoY ? `${coldestYoY.label} es el territorio con menor pulso interanual del último corte.` : 'n/d'
        },
        {
          title: 'Ticket más alto',
          value: priciest?.averageTicket.current ?? NaN,
          digits: 1,
          unit: 'k€',
          delta: priciest ? priciest.averageTicket.current - national.averageTicket.current : 0,
          deltaText: priciest ? `${formatSigned(priciest.averageTicket.current - national.averageTicket.current, 1)} k€` : 'n/d',
          note: priciest ? `${priciest.label} se sitúa más por encima del ticket medio nacional.` : 'n/d'
        },
        {
          title: 'Ticket más bajo',
          value: cheapest?.averageTicket.current ?? NaN,
          digits: 1,
          unit: 'k€',
          delta: cheapest ? cheapest.averageTicket.current - national.averageTicket.current : 0,
          deltaText: cheapest ? `${formatSigned(cheapest.averageTicket.current - national.averageTicket.current, 1)} k€` : 'n/d',
          note: cheapest ? `${cheapest.label} mantiene el ticket medio más bajo del mapa.` : 'n/d'
        }
      ]
    },
    methodCards: [
      {
        title: 'Cobertura',
        items: [
          `${territorial.length} territorios más España`,
          `Serie ${national.count.historical.availableFromLabel}-${national.count.historical.availableToLabel}`,
          'Número de hipotecas e importe sobre viviendas'
        ]
      },
      {
        title: 'Patrones',
        items: [
          'Comparación del mismo mes frente a 5, 10 y 15 años',
          'Separación entre volumen y ticket medio',
          'Lectura territorial del pulso hipotecario actual'
        ]
      },
      {
        title: 'Cautelas',
        items: [
          'El módulo no identifica causalidad entre cantidad e importe',
          'Las diferencias territoriales pueden reflejar mezcla de mercado y composición',
          'El ticket medio se expresa en miles de euros para mantener coherencia con la tabla oficial'
        ]
      }
    ]
  };
}

export function buildEconomicAccountsAnalysis({ profile, volumeRaw, employmentRaw }) {
  const territories = buildEconomicAccountsTerritories(volumeRaw, employmentRaw);
  return buildEconomicAccountsAnalysisView(profile, territories);
}

export function buildBusinessAnalysis({ profile, raw }) {
  const territories = buildBusinessTerritories(raw);
  return buildBusinessAnalysisView(profile, territories);
}

export function buildFinancialAnalysis({ profile, raw }) {
  const territories = buildFinancialTerritories(raw);
  return buildFinancialAnalysisView(profile, territories);
}
