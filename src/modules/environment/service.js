import { fetchTableData, fetchTableGroupValues, fetchTableGroups } from '../../services/ine-api.js';
import { normalizeText } from '../../utils/format.js';
import {
  buildAgricultureAnalysis,
  buildEnvironmentalAccountsAnalysis,
  buildOtherEnvironmentAnalysis,
  buildWasteAnalysis,
  buildWaterAnalysis
} from './analysis.js';
import { getEnvironmentProfile } from './profiles.js';

const HISTORY_LENGTH = 18;

const TABLES = {
  agriculture: '75472',
  water: '53454',
  waste: '67547',
  accounts: '53476',
  otherEnvironment: '71706'
};

async function fetchEnvironmentTable(tableId, params = []) {
  try {
    return await fetchTableData(tableId, [['tip', 'AM'], ...params]);
  } catch (primaryError) {
    try {
      return await fetchTableData(tableId, params);
    } catch (fallbackError) {
      throw primaryError;
    }
  }
}

function findGroupByPattern(groups, patterns) {
  return groups.find((group) => {
    const normalized = normalizeText(group.Nombre);
    return patterns.every((pattern) => normalized.includes(pattern));
  }) ?? null;
}

function findValueByPatterns(values, patterns) {
  return values.find((value) => {
    const normalized = normalizeText(value.Nombre);
    return patterns.every((pattern) => normalized.includes(pattern));
  }) ?? null;
}

async function resolveEnvironmentMetadata(tableId, definitions) {
  const groups = await fetchTableGroups(tableId);
  const entries = await Promise.all(definitions.map(async (definition) => {
    const group = findGroupByPattern(groups, definition.groupPatterns);
    if (!group) {
      throw new Error(`No se encontró el grupo ${definition.groupPatterns.join(' / ')} en la tabla ${tableId}.`);
    }

    const values = await fetchTableGroupValues(tableId, group.Id);

    return {
      key: definition.key,
      group,
      values,
      variableId: values[0]?.Variable?.Id ?? null
    };
  }));

  return Object.fromEntries(entries.map((entry) => [entry.key, entry]));
}

async function loadAgricultureDashboard(profile, { setStatus }) {
  setStatus('Descargando fotografía estructural agraria del INE');
  const raw = await fetchEnvironmentTable(TABLES.agriculture);

  setStatus('Detectando concentración, fragmentación y tamaño medio de explotación');
  return buildAgricultureAnalysis({ profile, raw });
}

async function loadWaterDashboard(profile, { setStatus }) {
  setStatus('Descargando indicadores de abastecimiento y pérdidas del agua');
  const raw = await fetchEnvironmentTable(TABLES.water, [
    ['nult', String(HISTORY_LENGTH)]
  ]);

  setStatus('Midiendo pérdidas, agua no registrada y reparto a hogares');
  return buildWaterAnalysis({ profile, raw });
}

async function loadWasteDashboard(profile, { setStatus }) {
  setStatus('Descargando recogida municipal de residuos');
  const raw = await fetchEnvironmentTable(TABLES.waste, [
    ['nult', String(HISTORY_LENGTH)]
  ]);

  setStatus('Separando volumen total, recogida separada y corrientes dominantes');
  return buildWasteAnalysis({ profile, raw });
}

async function loadEnvironmentalAccountsDashboard(profile, { setStatus }) {
  setStatus('Resolviendo metadatos de cuentas ambientales');

  try {
    const metadata = await resolveEnvironmentMetadata(TABLES.accounts, [
      {
        key: 'classes',
        groupPatterns: ['clase', 'impuesto']
      },
      {
        key: 'sectors',
        groupPatterns: ['ramas', 'actividad']
      }
    ]);

    const totalSector = findValueByPatterns(metadata.sectors.values, ['total actividades'])
      ?? findValueByPatterns(metadata.sectors.values, ['total']);
    const totalClass = findValueByPatterns(metadata.classes.values, ['total impuestos'])
      ?? findValueByPatterns(metadata.classes.values, ['total']);

    if (!totalSector?.Id || !metadata.sectors.variableId || !totalClass?.Id || !metadata.classes.variableId) {
      throw new Error('No se pudieron resolver los filtros principales de cuentas ambientales.');
    }

    const [classRaw, sectorRaw] = await Promise.all([
      fetchEnvironmentTable(TABLES.accounts, [
        ['nult', String(HISTORY_LENGTH)],
        ['tv', `${metadata.sectors.variableId}:${totalSector.Id}`]
      ]),
      fetchEnvironmentTable(TABLES.accounts, [
        ['nult', String(HISTORY_LENGTH)],
        ['tv', `${metadata.classes.variableId}:${totalClass.Id}`]
      ])
    ]);

    setStatus('Midiendo composición fiscal ambiental y carga sectorial');
    return buildEnvironmentalAccountsAnalysis({
      profile,
      classRaw,
      sectorRaw,
      metadata: {
        classLabels: metadata.classes.values.map((value) => value.Nombre),
        sectorLabels: metadata.sectors.values.map((value) => value.Nombre)
      }
    });
  } catch (error) {
    console.warn('Fallo al resolver metadatos de cuentas ambientales; usando lectura de respaldo.', error);
    const raw = await fetchEnvironmentTable(TABLES.accounts, [
      ['nult', String(HISTORY_LENGTH)]
    ]);

    setStatus('Midiendo cuentas ambientales con lectura de respaldo');
    return buildEnvironmentalAccountsAnalysis({
      profile,
      classRaw: raw,
      sectorRaw: raw,
      metadata: null
    });
  }
}

async function loadOtherEnvironmentDashboard(profile, { setStatus }) {
  setStatus('Resolviendo metadatos de inversión medioambiental');

  try {
    const metadata = await resolveEnvironmentMetadata(TABLES.otherEnvironment, [
      {
        key: 'sector',
        groupPatterns: ['sector', 'actividad']
      },
      {
        key: 'type',
        groupPatterns: ['tipo', 'equipo']
      },
      {
        key: 'scope',
        groupPatterns: ['ambito', 'medioambiental']
      }
    ]);

    const totalActivities = findValueByPatterns(metadata.sector.values, ['total actividades'])
      ?? findValueByPatterns(metadata.sector.values, ['total']);
    const totalInvestment = findValueByPatterns(metadata.type.values, ['inversion total'])
      ?? findValueByPatterns(metadata.type.values, ['inversion']);
    const totalScope = findValueByPatterns(metadata.scope.values, ['total'])
      ?? metadata.scope.values[0];

    if (!totalActivities?.Id || !metadata.sector.variableId || !totalInvestment?.Id || !metadata.type.variableId) {
      throw new Error('No se pudieron resolver los filtros principales de otras operaciones medioambientales.');
    }

    const raw = await fetchEnvironmentTable(TABLES.otherEnvironment, [
      ['nult', String(HISTORY_LENGTH)],
      ['tv', `${metadata.sector.variableId}:${totalActivities.Id}`],
      ['tv', `${metadata.type.variableId}:${totalInvestment.Id}`]
    ]);

    setStatus('Midiendo inversión ambiental por territorio y ámbito');
    return buildOtherEnvironmentAnalysis({
      profile,
      raw,
      metadata: {
        scopeLabels: metadata.scope.values.map((value) => value.Nombre),
        totalScopeLabel: totalScope?.Nombre ?? 'Total'
      }
    });
  } catch (error) {
    console.warn('Fallo al resolver metadatos de otras operaciones medioambientales; usando lectura de respaldo.', error);
    const raw = await fetchEnvironmentTable(TABLES.otherEnvironment, [
      ['nult', String(HISTORY_LENGTH)]
    ]);

    setStatus('Midiendo inversión ambiental con lectura de respaldo');
    return buildOtherEnvironmentAnalysis({
      profile,
      raw,
      metadata: null
    });
  }
}

export async function loadEnvironmentDashboard(profileId, { setStatus }) {
  const profile = getEnvironmentProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil ambiental no encontrado: ${profileId}`);
  }

  if (profileId === 'agriculture-dashboard') {
    return loadAgricultureDashboard(profile, { setStatus });
  }

  if (profileId === 'water-dashboard') {
    return loadWaterDashboard(profile, { setStatus });
  }

  if (profileId === 'waste-dashboard') {
    return loadWasteDashboard(profile, { setStatus });
  }

  if (profileId === 'environmental-accounts-dashboard') {
    return loadEnvironmentalAccountsDashboard(profile, { setStatus });
  }

  if (profileId === 'other-environment-dashboard') {
    return loadOtherEnvironmentDashboard(profile, { setStatus });
  }

  throw new Error(`No existe cargador para el perfil ${profileId}`);
}
