export const DEFAULT_SECTION_ID = 'nivel-condiciones-vida-ipc';
export const DEFAULT_SUBTAB_ID = 'indices-precios-consumo-vivienda';

export const NAVIGATION_SECTIONS = [
  {
    id: 'agricultura-medio-ambiente',
    label: 'Agricultura y medio ambiente',
    summary: 'Operaciones vinculadas a actividad agraria, recursos naturales, residuos y cuentas ambientales.',
    subtabs: [
      {
        id: 'agricultura',
        label: 'Agricultura',
        summary: 'Lectura estructural del mapa agrario para detectar concentración de superficie, fragmentación y tamaño medio de explotación por territorio.',
        module: 'agriculture-dashboard',
        live: true
      },
      {
        id: 'agua',
        label: 'Agua',
        summary: 'Cruce territorial entre pérdidas reales, agua no registrada y agua distribuida a hogares para encontrar ineficiencias y mejoras.',
        module: 'water-dashboard',
        live: true
      },
      {
        id: 'residuos-proteccion-ambiental',
        label: 'Residuos y Protección ambiental',
        summary: 'Comparativa territorial entre volumen total de residuos, recogida separada y corrientes que más crecen o se desacoplan.',
        module: 'waste-dashboard',
        live: true
      },
      {
        id: 'cuentas-ambientales',
        label: 'Cuentas ambientales',
        summary: 'Lectura de impuestos ambientales por clase y por rama de actividad para ver composición fiscal y sectores más tensionados.',
        module: 'environmental-accounts-dashboard',
        live: true
      },
      {
        id: 'otras-operaciones-medioambientales',
        label: 'Otras operaciones medioambientales',
        summary: 'Seguimiento de la inversión ambiental por territorio y ámbito para ver concentración temática, rarezas y cambios de intensidad.',
        module: 'other-environment-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'ciencia-tecnologia',
    label: 'Ciencia y tecnología',
    summary: 'Innovación, I+D y adopción tecnológica en hogares, empresas e instituciones.',
    subtabs: [
      {
        id: 'investigacion-desarrollo',
        label: 'Investigación y desarrollo',
        summary: 'Serie larga del gasto en I+D sobre PIB para detectar aceleraciones, brechas territoriales y convergencia o desacople frente a España.',
        module: 'science-rd-dashboard',
        live: true
      },
      {
        id: 'tic',
        label: 'Nuevas tecnologías de la información y la comunicación',
        summary: 'Lectura territorial del uso de Internet para separar alcance, continuidad e intensidad digital en el último corte oficial del INE.',
        module: 'science-tic-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'demografia-poblacion',
    label: 'Demografía y población',
    summary: 'Padrón, censos y fenómenos demográficos para entender la estructura y dinámica de la población.',
    subtabs: [
      {
        id: 'padron',
        label: 'Padrón',
        summary: 'Lectura territorial del padrón para detectar crecimiento, envejecimiento y peso extranjero comparando el presente con hace 5, 10 y 15 años.',
        module: 'demography-padron-dashboard',
        live: true
      },
      {
        id: 'cifras-poblacion-censos',
        label: 'Cifras de población y Censos demográficos',
        summary: 'Mapa de concentración urbana y rural por tamaño del municipio para separar metropolización, dispersión y cambios recientes.',
        module: 'demography-census-dashboard',
        live: true
      },
      {
        id: 'fenomenos-demograficos',
        label: 'Fenómenos demográficos',
        summary: 'Cruce entre crecimiento, saldo vegetativo, migración exterior y nacimientos frente a defunciones para detectar tensiones demográficas fuertes.',
        module: 'demography-events-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'economia',
    label: 'Economía',
    summary: 'Cuentas económicas, tejido empresarial y estadísticas financieras y monetarias.',
    subtabs: [
      {
        id: 'cuentas-economicas',
        label: 'Cuentas económicas',
        summary: 'PIB territorial, empleo por ramas y desacoples entre producción y ocupación para detectar cambios estructurales fuertes.',
        module: 'economy-accounts-dashboard',
        live: true
      },
      {
        id: 'empresas',
        label: 'Empresas',
        summary: 'Tejido empresarial por tamaño para separar atomización, escalado y crecimiento real del mapa autonómico.',
        module: 'economy-business-dashboard',
        live: true
      },
      {
        id: 'estadisticas-financieras-monetarias',
        label: 'Estadísticas financieras y monetarias',
        summary: 'Hipotecas sobre vivienda por territorio para cruzar volumen, ticket medio y pulsos financieros comparables a 5, 10 y 15 años.',
        module: 'economy-finance-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'industria-energia-construccion',
    label: 'Industria, energía y construcción',
    summary: 'Producción industrial, energía, actividad constructora y mercado de la vivienda.',
    subtabs: [
      {
        id: 'industria-energia',
        label: 'Industria y energía',
        summary: 'Índice de producción industrial por territorio y destino económico para detectar arrastre energético, rebotes y brechas persistentes.',
        module: 'industry-energy-dashboard',
        live: true
      },
      {
        id: 'construccion-vivienda',
        label: 'Construcción y vivienda',
        summary: 'Cruce entre precios de vivienda y compraventas para separar tensión de precios, pulso de mercado y peso de la oferta nueva.',
        module: 'construction-housing-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'mercado-laboral',
    label: 'Mercado laboral',
    summary: 'Actividad, paro, costes laborales y otros módulos especializados del mercado de trabajo.',
    subtabs: [
      {
        id: 'actividad-ocupacion-paro',
        label: 'Actividad, ocupación y paro',
        summary: 'EPA territorial para detectar tensiones donde la actividad sube, el empleo no acompaña lo suficiente o el paro sigue muy por encima del patrón común.',
        module: 'labor-activity-dashboard',
        live: true
      },
      {
        id: 'salarios-costes-laborales',
        label: 'Salarios y costes laborales',
        summary: 'Coste laboral total, coste por hora y estructura salarial por territorio para separar presión laboral, intensidad horaria y peso no salarial.',
        module: 'labor-costs-dashboard',
        live: true
      },
      {
        id: 'discapacidad-mercado-laboral',
        label: 'Discapacidad y mercado laboral',
        summary: 'Prevalencia, actividad territorial y brechas de empleo y paro en discapacidad con lectura explícita de los límites reales del histórico.',
        module: 'labor-disability-dashboard',
        live: true
      },
      {
        id: 'otras-operaciones-mercado-laboral',
        label: 'Otras operaciones de mercado laboral',
        summary: 'Coste por hora extraordinaria por territorio para detectar primas, rarezas y rebotes menos visibles en el mercado laboral.',
        module: 'labor-other-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'nivel-condiciones-vida-ipc',
    label: 'Nivel y condiciones de vida (IPC)',
    summary: 'Área prioritaria de esta primera iteración, con el módulo IPC ya conectado a la API del INE.',
    subtabs: [
      {
        id: 'indices-precios-consumo-vivienda',
        label: 'Índices de precios de consumo y vivienda',
        module: 'ipc-dashboard',
        live: true
      },
      {
        id: 'condiciones-vida',
        label: 'Condiciones de vida',
        summary: 'Cruce territorial entre renta, pobreza, AROPE, privación severa y desigualdad para detectar mejoras reales y tensiones sociales persistentes.',
        module: 'living-conditions-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'servicios',
    label: 'Servicios',
    summary: 'Indicadores del sector servicios, comercio, turismo y transporte.',
    subtabs: [
      {
        id: 'encuestas-globales-servicios',
        label: 'Encuestas globales del sector servicios',
        summary: 'Cifra de negocio y personal ocupado del total servicios por comunidad autónoma para detectar tracción, enfriamientos y desacoples entre ventas y empleo.',
        module: 'services-global-dashboard',
        live: true
      },
      {
        id: 'comercio',
        label: 'Comercio',
        summary: 'Ventas minoristas y empleo comercial por comunidad autónoma para separar tracción de consumo, enfriamientos territoriales y brechas entre facturación y ocupación.',
        module: 'services-commerce-dashboard',
        live: true
      },
      {
        id: 'hosteleria-turismo',
        label: 'Hostelería y turismo',
        summary: 'Lectura hotelera por territorio para cruzar viajeros, pernoctaciones, ADR y RevPAR y separar volumen, presión de precios y rentabilidad real.',
        module: 'services-tourism-dashboard',
        live: true
      },
      {
        id: 'transporte',
        label: 'Transporte',
        summary: 'Autobús urbano por comunidad autónoma con contraste frente al pulso nacional del transporte de viajeros para separar volumen, cuotas y aceleraciones.',
        module: 'services-transport-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'sociedad',
    label: 'Sociedad',
    summary: 'Educación, salud, cultura, seguridad, justicia, procesos electorales y análisis sociales.',
    subtabs: [
      {
        id: 'educacion-cultura',
        label: 'Educación y cultura',
        summary: 'Puerta temática del INE a aprendizaje adulto, gasto de los hogares en educación, enseñanza privada, bibliotecas y producción editorial.',
        module: 'education-culture-dashboard',
        live: true
      },
      {
        id: 'salud',
        label: 'Salud',
        summary: 'Esperanza de vida y mortalidad infantil por territorio para detectar brechas sanitarias persistentes, mejoras reales y diferencias por sexo.',
        module: 'health-dashboard',
        live: true
      },
      {
        id: 'seguridad-justicia',
        label: 'Seguridad y justicia',
        summary: 'Delitos, violencia de género y violencia doméstica leídos como patrones, picos y cambios frente al histórico disponible del INE.',
        module: 'security-dashboard',
        live: true
      },
      {
        id: 'analisis-sociales',
        label: 'Análisis sociales',
        summary: 'Puerta documental del INE a síntesis sociales, perspectiva de género, comparación europea, indicadores sociales históricos y barómetros de opinión.',
        module: 'social-analysis-dashboard',
        live: true
      },
      {
        id: 'procesos-electorales',
        label: 'Procesos electorales',
        summary: 'Puerta documental del INE a las actuaciones de la Oficina del Censo Electoral: censos, voto por correo, series de electores y publicaciones por convocatoria.',
        module: 'electoral-processes-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'estadisticas-experimentales',
    label: 'Estadísticas Experimentales',
    summary: 'Espacio para operaciones experimentales y metodologías emergentes.',
    subtabs: [
      {
        id: 'estadisticas-experimentales',
        label: 'Viviendas turísticas en España',
        summary: 'Operación experimental del INE para seguir viviendas turísticas, plazas, densidad y peso sobre el parque residencial por comunidad autónoma.',
        module: 'experimental-tourist-housing-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'covid-19',
    label: 'Covid-19',
    summary: 'Bloque temático específico para series y análisis relacionados con la pandemia.',
    subtabs: [
      {
        id: 'covid-19',
        label: 'Movilidad COVID19',
        summary: 'Seguimiento territorial de la movilidad durante la pandemia a partir del porcentaje de población que sale de su área, con comparación frente al punto prepandemia del 18 de noviembre de 2019.',
        module: 'covid-mobility-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'clasificaciones-estadisticas',
    label: 'Clasificaciones estadísticas',
    summary: 'Clasificaciones nacionales y estructuras de referencia para normalización estadística.',
    subtabs: [
      {
        id: 'clasificaciones-nacionales',
        label: 'Clasificaciones nacionales',
        summary: 'Mapa de referencia del INE para municipios, CNAE, CNO, CNED, CPA y herramientas oficiales de consulta y codificación.',
        module: 'national-classifications-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'estadisticas-territoriales',
    label: 'Estadísticas territoriales',
    summary: 'Perspectiva territorial y desagregaciones geográficas del sistema estadístico.',
    subtabs: [
      {
        id: 'estadisticas-territoriales',
        label: 'Estadísticas territoriales',
        summary: 'Puerta transversal a la aplicación territorial del INE para comparar indicadores por mapa, gráficos y tabla entre CCAA, provincias y municipios.',
        module: 'territorial-statistics-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'informacion-estadistica-europea',
    label: 'Información estadística europea',
    summary: 'Punto de acceso para estadísticas y marcos comparables con el entorno europeo.',
    subtabs: [
      {
        id: 'informacion-estadistica-europea',
        label: 'Información estadística europea',
        summary: 'Puerta del INE hacia Eurostat, el Sistema Estadístico Europeo, soporte ESDS, marco jurídico y accesos directos a datos y guías europeas.',
        module: 'european-statistics-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'ods-agenda-2030',
    label: 'ODS. Indicadores Agenda 2030',
    summary: 'Indicadores alineados con los Objetivos de Desarrollo Sostenible.',
    subtabs: [
      {
        id: 'ods-agenda-2030',
        label: 'ODS. Indicadores Agenda 2030',
        summary: 'Puerta oficial del INE para navegar objetivos, metodología, informe de progreso 2025 y fichas individuales de indicadores ODS.',
        module: 'ods-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'indicadores-economicos-fmi',
    label: 'Indicadores económicos. FMI',
    summary: 'Indicadores económicos y comparativas ligados al marco del FMI.',
    subtabs: [
      {
        id: 'indicadores-economicos-fmi',
        label: 'Indicadores económicos. FMI',
        summary: 'Página nacional de España en el marco DSBB del FMI, con cuatro sectores macrofinancieros, enlaces a series, fuentes y observancia SDDS Plus.',
        module: 'fmi-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'datos-alto-valor-hvd',
    label: 'Datos de alto valor. HVD',
    summary: 'Colecciones de alto valor reutilizable con orientación a publicación y acceso abierto.',
    subtabs: [
      {
        id: 'datos-alto-valor-hvd',
        label: 'Datos de alto valor. HVD',
        summary: 'Catálogo oficial del INE para datasets, bulk download y metadata de alto valor en la categoría estadística del marco europeo HVD.',
        module: 'hvd-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'inventario-operaciones-estadisticas-ioe',
    label: 'Inventario de Operaciones Estadísticas (IOE)',
    summary: 'Inventario navegable de operaciones para localizar y activar futuros módulos del proyecto.',
    subtabs: [
      {
        id: 'inventario-operaciones-estadisticas-ioe',
        label: 'Inventario de Operaciones Estadísticas (IOE)',
        summary: 'Portal oficial del IOE con filtros del inventario actual, búsqueda avanzada, consulta histórica y fichas operativas con plan, programa y legislación UE.',
        module: 'ioe-dashboard',
        live: true
      }
    ]
  },
  {
    id: 'sintesis-estadistica',
    label: 'Síntesis estadística',
    summary: 'Cruce multivariable del fetch inicial para detectar relaciones territoriales, grupos y anomalías que no se ven módulo a módulo.',
    sectionModule: 'synthesis-dashboard',
    tone: 'muted',
    subtabs: [
      {
        id: 'sintesis-estadistica',
        label: 'Síntesis estadística',
        summary: 'Módulo transversal que resume la base SQLite poblada, redacta observaciones en lenguaje normal y ordena relaciones, ejes y rarezas del conjunto.',
        module: 'synthesis-dashboard',
        live: true
      },
      {
        id: 'sintesis-estadistica-experimental',
        label: 'Síntesis estadística experimental',
        summary: 'Lectura experimental que aparta varios cruces demasiado previsibles y busca relaciones transversales menos directas pero aún consistentes.',
        module: 'synthesis-experimental-dashboard',
        live: true
      }
    ]
  }
];
