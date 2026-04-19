export const HVD_PROFILES = {
  'hvd-dashboard': {
    id: 'hvd-dashboard',
    label: 'Datos de alto valor. HVD',
    coverageCopy: 'Catálogo oficial del INE para conjuntos de datos de alto valor en la categoría estadística, con matriz de acceso por DATASET, BULKDATA y METADATA.',
    resolutionCopy: 'La pieza resume el catálogo HVD del INE como portal documental y de acceso, sin fingir una explotación única cuando en realidad organiza 18 colecciones y varios canales de reutilización.',
    viewCopy: {
      signalsSummary: 'Señales rápidas para entender cuántas colecciones HVD visibles publica el INE, cuántas exponen dataset, bulk download y metadata, y cómo encaja el marco europeo.',
      insightsCopy: 'Lectura automática del bloque HVD del INE: qué publica el catálogo, qué tan homogéneos son sus accesos y por qué conviene distinguir entre fila de datos, descarga masiva y marco regulatorio europeo.',
      toolsTitle: 'Canales de acceso',
      toolsCopy: 'La matriz del INE separa dataset, bulk download y metadata; dentro de metadata aparecen enlaces a API, Inventario de Operaciones e informe metodológico cuando existen.',
      catalogSummary: 'Cada ficha resume un bloque funcional del catálogo HVD del INE: industria, turismo, cuentas y precios, sector público, demografía, mercado laboral y marco regulatorio.',
      usageSummary: 'Estas pautas sirven para decidir cuándo usar el catálogo HVD como puerta de acceso rápida y cuándo bajar a una operación concreta o al marco jurídico europeo.',
      usageTitle: 'Cómo usarlo bien',
      usageCopy: 'La mejor entrada suele ser empezar por la matriz HVD para localizar el conjunto y luego bajar al dataset, bulk o metadata según necesites tabla navegable, descarga masiva o contexto operativo.',
      linksTitle: 'Accesos directos',
      linksCopy: 'Desde aquí puedes abrir la portada HVD del INE, el árbol INEbase, una sección temática real y el reglamento europeo que define el marco de reutilización.',
      methodSummary: 'La pieza usa exclusivamente páginas oficiales del INE y de EUR-Lex ya publicadas y mantiene una lectura documental sobre acceso, cobertura y reutilización.'
    },
    sources: [
      {
        label: 'INE · HVD',
        title: 'Datos de alto valor',
        url: 'https://www.ine.es/HVD/'
      },
      {
        label: 'INE · Árbol HVD',
        title: 'INEbase de datos de alto valor',
        url: 'https://www.ine.es/dynt3/inebase/index.htm?padre=9760'
      },
      {
        label: 'INE · Turismo HVD',
        title: 'Flujos turísticos en Europa',
        url: 'https://www.ine.es/dynt3/inebase/es/index.htm?padre=11080'
      },
      {
        label: 'EUR-Lex · Reg. 2023/138',
        title: 'High-value datasets implementing regulation',
        url: 'https://eur-lex.europa.eu/eli/reg_impl/2023/138/oj/eng'
      }
    ]
  }
};

export function getHvdProfile(profileId) {
  return HVD_PROFILES[profileId] ?? null;
}
