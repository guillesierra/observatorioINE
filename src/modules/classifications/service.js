import { buildNationalClassificationsDashboard } from './analysis.js';
import { getNationalClassificationsProfile } from './profiles.js';

const NATIONAL_CLASSIFICATIONS_REFERENCE = {
  classifications: [
    {
      family: 'Territorio',
      shortLabel: 'Municipios',
      title: 'Relación de municipios y sus códigos por provincias',
      signalValue: '2026',
      signalBadge: 'Último dato',
      signalNote: 'La categoría oficial de Clasificaciones nacionales muestra 01/01/2026 como último dato visible para la relación de municipios y sus códigos por provincias.',
      signalPeriod: 'Codificación territorial',
      pill: '01/01/2026',
      scopeValue: 'Municipios',
      scopePeriod: 'provincias, islas y fichero completo',
      versionValue: '2026',
      versionPeriod: 'relación a 1 de enero',
      alignmentValue: 'REL',
      alignmentPeriod: 'registro base de entidades locales',
      useValue: 'Territorio',
      usePeriod: 'joins y diccionarios geográficos',
      note: 'El INE publica la relación anual, sus modificaciones y los códigos asociados para mantener coherencia territorial entre operaciones estadísticas.'
    },
    {
      family: 'Actividad',
      shortLabel: 'CNAE',
      title: 'Clasificación Nacional de Actividades Económicas. CNAE',
      signalValue: '2025',
      signalBadge: 'Vigente',
      signalNote: 'La ficha oficial muestra CNAE-2025 y sitúa su implantación en las estadísticas del INE a partir del 1 de enero de 2025.',
      signalPeriod: 'Actividad económica',
      pill: 'CNAE-2025',
      scopeValue: 'Actividad',
      scopePeriod: 'empresas, establecimientos y ramas',
      versionValue: '2025',
      versionPeriod: 'sustituye a la CNAE-2009',
      alignmentValue: 'NACE 2.1',
      alignmentPeriod: 'e ISIC Rev.5',
      useValue: 'Empresas',
      usePeriod: 'clasificación por actividad principal',
      note: 'La ficha oficial indica que la CNAE-2025 se usa para resumir y presentar información sobre la actividad económica de las empresas en dominios económicos y en otros ámbitos.'
    },
    {
      family: 'Ocupación',
      shortLabel: 'CNO',
      title: 'Clasificación Nacional de Ocupaciones. CNO',
      signalValue: 'CNO-11',
      signalBadge: 'Vigente',
      signalNote: 'La ficha oficial mantiene la CNO-11 y la presenta como referencia para tratamiento uniforme y comparabilidad de los datos sobre ocupaciones.',
      signalPeriod: 'Ocupaciones',
      pill: 'CNO-11',
      scopeValue: 'Ocupación',
      scopePeriod: 'tipo de trabajo y competencias',
      versionValue: '11',
      versionPeriod: 'sustituye a la CNO-94',
      alignmentValue: 'CIUO-08',
      alignmentPeriod: 'marco conceptual de referencia',
      useValue: 'Empleo',
      usePeriod: 'encuestas y registros laborales',
      note: 'La ficha oficial explica que los criterios de clasificación son el tipo de trabajo realizado y las competencias, con comparabilidad nacional, internacional y comunitaria.'
    },
    {
      family: 'Educación',
      shortLabel: 'CNED',
      title: 'Clasificación Nacional de Educación. CNED',
      signalValue: '2014',
      signalBadge: 'Vigente',
      signalNote: 'La referencia visible es CNED-2014, con tres subclasificaciones para niveles, formación alcanzada y sectores de estudio.',
      signalPeriod: 'Programas y titulaciones',
      pill: 'CNED-2014',
      scopeValue: 'Educación',
      scopePeriod: 'programas, titulaciones y campos',
      versionValue: '2014',
      versionPeriod: 'CNED-P y CNED-A en 2014; CNED-F en 2016',
      alignmentValue: 'CINE 2011',
      alignmentPeriod: 'y CINE-F 2013',
      useValue: 'Formación',
      usePeriod: 'niveles, logros y sectores de estudio',
      note: 'La CNED-2014 facilita comparación, integración y análisis de datos educativos entre operaciones estadísticas y entre países.'
    },
    {
      family: 'Producto',
      shortLabel: 'CPA',
      title: 'Clasificación de Productos por Actividades. CPA',
      signalValue: '2.1',
      signalBadge: 'Vigente',
      signalNote: 'La ficha oficial identifica como referencia visible la CPA 2.1, clasificación nacional de productos por actividad.',
      signalPeriod: 'Productos',
      pill: 'CPA 2.1',
      scopeValue: 'Productos',
      scopePeriod: 'según actividad de origen',
      versionValue: '2.1',
      versionPeriod: 'sustituye a la CPA-2008',
      alignmentValue: 'CPC / UE',
      alignmentPeriod: 'versión europea vinculante',
      useValue: 'Oferta',
      usePeriod: 'productos vinculados a actividad',
      note: 'La ficha oficial indica que la CPA clasifica los productos por la actividad económica de la que proceden y que su estructura se ajusta a la clasificación europea de actividades económicas.'
    }
  ],
  tools: [
    {
      title: 'GESCLA',
      valueDisplay: 'Cruces',
      badge: 'Oficial',
      note: 'Consulta estructura, metodología y correspondencias entre clasificaciones estadísticas desde una misma aplicación del INE.'
    },
    {
      title: 'AYUDACOD',
      valueDisplay: 'Codifica',
      badge: 'Oficial',
      note: 'Parte de un literal y devuelve códigos oficiales con enlace a notas explicativas cuando la clasificación lo soporta.'
    },
    {
      title: 'INEbase',
      valueDisplay: 'Portal',
      badge: 'Acceso',
      note: 'Agrupa las fichas de municipios, CNAE, CNO, CNED y CPA con estructuras, documentos, reglamentos y notas.'
    },
    {
      title: 'Correspondencias',
      valueDisplay: 'Puentes',
      badge: 'Útil',
      note: 'Las fichas oficiales publican tablas de paso y equivalencias para migraciones entre versiones o marcos internacionales.'
    }
  ]
};

export async function loadNationalClassificationsDashboard(profileId, { setStatus }) {
  const profile = getNationalClassificationsProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil no encontrado para ${profileId}`);
  }

  setStatus('Organizando las referencias oficiales de clasificaciones del INE...', 'loading');

  return buildNationalClassificationsDashboard(profile, NATIONAL_CLASSIFICATIONS_REFERENCE);
}
