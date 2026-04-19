import { LONG_MONTHS, SHORT_MONTHS } from '../config/ine.js';

export function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function parsePoint(point) {
  return {
    year: Number(point.Anyo),
    month: Number(point.FK_Periodo),
    value: Number(point.Valor),
    key: `${point.Anyo}-${String(point.FK_Periodo).padStart(2, '0')}`
  };
}

export function average(values) {
  const filtered = values.filter((value) => Number.isFinite(value));
  if (!filtered.length) return 0;
  return filtered.reduce((sum, value) => sum + value, 0) / filtered.length;
}

export function last(array) {
  return array[array.length - 1];
}

export function formatNumber(value, digits = 1) {
  return new Intl.NumberFormat('es-ES', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  }).format(value);
}

export function formatSigned(value, digits = 1) {
  const sign = value > 0 ? '+' : '';
  return `${sign}${formatNumber(value, digits)}`;
}

export function formatPercent(value, digits = 1) {
  return `${formatNumber(value, digits)}%`;
}

export function formatPeriod(point) {
  if (!point) return '';
  if (point.month < 1 || point.month > 12) {
    return String(point.year);
  }

  return `${LONG_MONTHS[point.month - 1]} ${point.year}`;
}

export function formatShortPeriod(point) {
  if (!point) return '';
  if (point.month < 1 || point.month > 12) {
    return String(point.year);
  }

  return `${SHORT_MONTHS[point.month - 1]} ${String(point.year).slice(-2)}`;
}

export function deltaClass(value) {
  if (value > 0.01) return 'up';
  if (value < -0.01) return 'down';
  return 'flat';
}

export function deltaArrow(value) {
  if (value > 0.01) return '↑';
  if (value < -0.01) return '↓';
  return '→';
}

export function cleanRegionName(name) {
  return String(name).split('. Índice general')[0].trim();
}

export function cleanCategoryName(name) {
  return String(name)
    .replace(/^Total Nacional\.\s*/u, '')
    .replace(/\.\s*Variación anual\.\s*$/u, '')
    .trim();
}

export function createLookup(points) {
  return Object.fromEntries(points.map((point) => [point.key, point.value]));
}
