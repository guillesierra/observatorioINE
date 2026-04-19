import { API_BASE, FALLBACK_FILTERS, TABLE_NATIONAL, TABLE_TERRITORY } from '../config/ine.js';
import { normalizeText } from '../utils/format.js';
import { getCachedJson, setCachedJson } from './cache-db.js';

const META_TTL_MS = 1000 * 60 * 60 * 24 * 30;
const DATA_TTL_MS = 1000 * 60 * 60 * 12;

function buildUrl(path, params = []) {
  const query = new URLSearchParams();
  params.forEach(([key, value]) => query.append(key, value));
  const suffix = query.toString() ? `?${query.toString()}` : '';
  return `${API_BASE}${path}${suffix}`;
}

async function fetchJson(url) {
  if (typeof fetch === 'function') {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`INE ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  const [{ request }, { URL }] = await Promise.all([
    import('node:https'),
    import('node:url')
  ]);

  return new Promise((resolve, reject) => {
    const target = new URL(url);
    const req = request(target, (response) => {
      if ((response.statusCode ?? 0) >= 300 && (response.statusCode ?? 0) < 400 && response.headers.location) {
        const redirectUrl = new URL(response.headers.location, target).toString();
        response.resume();
        fetchJson(redirectUrl).then(resolve).catch(reject);
        return;
      }

      if ((response.statusCode ?? 0) < 200 || (response.statusCode ?? 0) >= 300) {
        reject(new Error(`INE ${response.statusCode ?? 'n/d'} ${response.statusMessage ?? ''}`.trim()));
        response.resume();
        return;
      }

      let body = '';
      response.setEncoding('utf8');
      response.on('data', (chunk) => {
        body += chunk;
      });
      response.on('end', () => {
        try {
          resolve(JSON.parse(body));
        } catch (error) {
          reject(error);
        }
      });
    });

    req.on('error', reject);
    req.end();
  });
}

async function ineGet(path, params, maxAgeMs = DATA_TTL_MS) {
  const url = buildUrl(path, params);
  const cached = await getCachedJson(url, maxAgeMs);

  if (cached) {
    return cached;
  }

  const data = await fetchJson(url);
  await setCachedJson(url, data);
  return data;
}

export async function fetchTableData(tableId, params = [], maxAgeMs = DATA_TTL_MS) {
  return ineGet(`/DATOS_TABLA/${tableId}`, params, maxAgeMs);
}

export async function fetchTableGroups(tableId, maxAgeMs = META_TTL_MS) {
  return ineGet(`/GRUPOS_TABLA/${tableId}`, [], maxAgeMs);
}

export async function fetchTableGroupValues(tableId, groupId, params = [['det', '1']], maxAgeMs = META_TTL_MS) {
  return ineGet(`/VALORES_GRUPOSTABLA/${tableId}/${groupId}`, params, maxAgeMs);
}

export async function resolveTerritoryFilters() {
  try {
    const groups = await ineGet(`/GRUPOS_TABLA/${TABLE_TERRITORY}`, [], META_TTL_MS);
    const territoryGroup = groups.find((group) => normalizeText(group.Nombre).includes('comunidades'));
    const ecoicopGroup = groups.find((group) => normalizeText(group.Nombre).includes('ecoicop'));
    const typeGroup = groups.find((group) => normalizeText(group.Nombre).includes('tipo de dato'));

    const [territories, ecoicops, types] = await Promise.all([
      ineGet(`/VALORES_GRUPOSTABLA/${TABLE_TERRITORY}/${territoryGroup.Id}`, [['det', '1']], META_TTL_MS),
      ineGet(`/VALORES_GRUPOSTABLA/${TABLE_TERRITORY}/${ecoicopGroup.Id}`, [['det', '1']], META_TTL_MS),
      ineGet(`/VALORES_GRUPOSTABLA/${TABLE_TERRITORY}/${typeGroup.Id}`, [['det', '1']], META_TTL_MS)
    ]);

    const general = ecoicops.find((value) => normalizeText(value.Nombre) === 'indice general');
    const annual = types.find((value) => normalizeText(value.Nombre).includes('variacion anual'));
    const territoryValue = territories.find((value) => normalizeText(value.Variable?.Nombre).includes('comunidades'));

    return {
      territoryVarId: territoryValue?.Variable?.Id ?? FALLBACK_FILTERS.territoryVarId,
      ecoicopVarId: ecoicops[0]?.Variable?.Id ?? FALLBACK_FILTERS.ecoicopVarId,
      generalEcoicopId: general?.Id ?? FALLBACK_FILTERS.generalEcoicopId,
      typeVarId: types[0]?.Variable?.Id ?? FALLBACK_FILTERS.typeVarId,
      annualTypeId: annual?.Id ?? FALLBACK_FILTERS.annualTypeId
    };
  } catch (error) {
    console.warn('No se pudieron resolver metadatos; usando fallback.', error);
    return FALLBACK_FILTERS;
  }
}

export async function fetchDashboardDataset(filters, historyLength = 18) {
  const [territoryRaw, nationalRaw] = await Promise.all([
    ineGet(`/DATOS_TABLA/${TABLE_TERRITORY}`, [
      ['nult', String(historyLength)],
      ['tv', `${filters.typeVarId}:${filters.annualTypeId}`],
      ['tv', `${filters.ecoicopVarId}:${filters.generalEcoicopId}`],
      ['tv', `${filters.territoryVarId}:`]
    ], DATA_TTL_MS),
    ineGet(`/DATOS_TABLA/${TABLE_NATIONAL}`, [
      ['nult', String(historyLength)],
      ['tv', '3:74'],
      ['tv', '762:']
    ], DATA_TTL_MS)
  ]);

  return { territoryRaw, nationalRaw };
}
