export const FMI_PROFILES = {
  'fmi-dashboard': {
    id: 'fmi-dashboard',
    label: 'Indicadores económicos. FMI',
    coverageCopy: 'Puerta oficial del INE para la página nacional de resumen de datos del estándar DSBB, con indicadores macrofinancieros organizados por sector y enlaces a series, fuentes y SDMX.',
    resolutionCopy: 'La pieza resume la página española de indicadores económicos y financieros del marco FMI sin fingir una única base homogénea donde en realidad conviven ventanas mensuales, trimestrales y anuales.',
    viewCopy: {
      signalsSummary: 'Señales rápidas para entender el marco DSBB de España, cuántos sectores cubre la página nacional, qué ventana temporal se ve hoy y qué dice el informe de observancia del FMI.',
      insightsCopy: 'Lectura automática del bloque FMI del INE: qué centraliza la página nacional de datos, cómo se reparten los sectores y qué cautelas deja el informe de observancia 2024.',
      toolsTitle: 'Acceso y estructura',
      toolsCopy: 'La página combina presentación nacional, enlaces a la fuente emisora, series temporales, metadatos y descarga SDMX dentro del marco DSBB del FMI.',
      catalogSummary: 'Cada ficha resume un bloque operativo del portal FMI del INE: sector real, fiscal, financiero, exterior y observancia del estándar SDDS Plus.',
      usageSummary: 'Estas pautas sirven para decidir cuándo usar esta puerta macrofinanciera y cuándo bajar a la fuente emisora o al informe de observancia del FMI.',
      usageTitle: 'Cómo usarla bien',
      usageCopy: 'La mejor entrada suele ser empezar por la página nacional del INE para localizar el indicador y bajar después a la fuente emisora o al SDMX cuando ya necesitas detalle operativo.',
      linksTitle: 'Accesos directos',
      linksCopy: 'Desde aquí puedes abrir la página nacional del INE, el marco DSBB del FMI y el informe de observancia de España para 2024.',
      methodSummary: 'La pieza usa únicamente páginas oficiales del INE y del FMI ya publicadas y mantiene una lectura documental con señales cuantitativas visibles en la NSDP española.'
    },
    sources: [
      {
        label: 'INE · Indicadores económicos y financieros',
        title: 'Página nacional de España en el marco FMI',
        url: 'https://ine.es/dynt3/FMI/es/'
      },
      {
        label: 'FMI · DSBB',
        title: 'Dissemination Standards Bulletin Board',
        url: 'https://dsbb.imf.org/'
      },
      {
        label: 'FMI · España 2024',
        title: 'SDDS Plus Annual Observance Report',
        url: 'https://dsbb.imf.org/Content/pdfs/AnnualReports/2024/ESP_SDDS_AR2024.pdf'
      },
      {
        label: 'FMI · SDDS Plus',
        title: 'Consulta por dimensiones y categorías',
        url: 'https://dsbb.imf.org/sdds-plus/query-dimension'
      }
    ]
  }
};

export function getFmiProfile(profileId) {
  return FMI_PROFILES[profileId] ?? null;
}
