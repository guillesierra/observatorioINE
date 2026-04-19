export const synthesisDataset = {
  "runId": "initial-fetch-2026-04-05T12:16:41.926Z",
  "generatedAt": "2026-04-05T12:16:41.926Z",
  "generatedAtLabel": "5 abr 2026, 14:16",
  "databasePath": "data/observatory.sqlite",
  "latestPeriod": "Fetch inicial multitemático · 5 abr 2026, 14:16",
  "coverageCopy": "19 territorios, 118 métricas y 27 datasets cuantitativos cruzados desde la base inicial.",
  "resolutionCopy": "Síntesis estadística ya no cruza dos módulos sueltos: lee una base SQLite derivada del fetch inicial y ordena correlaciones, ejes latentes y territorios anómalos.",
  "readyStatus": "Base inicial lista · 27 datasets · SQLite poblada",
  "latestPeriods": {
    "generatedAt": "5 abr 2026, 14:16"
  },
  "coverage": {
    "datasetCount": 27,
    "territoryCount": 19,
    "featureCount": 118,
    "metricCount": 2557
  },
  "featureCatalog": [
    {
      "featureId": "ipc.gapVsSpain",
      "datasetId": "ipc",
      "datasetLabel": "IPC",
      "domainId": "precios",
      "domainLabel": "Precios",
      "metricKey": "gapVsSpain",
      "metricLabel": "IPC vs España",
      "latestPeriod": "2025-12",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": -0.047368421052631504,
      "std": 0.3118171209178658
    },
    {
      "featureId": "ipc.delta5",
      "datasetId": "ipc",
      "datasetLabel": "IPC",
      "domainId": "precios",
      "domainLabel": "Precios",
      "metricKey": "delta5",
      "metricLabel": "Cambio IPC 5 años",
      "latestPeriod": "2025-12",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 3.3894736842105266,
      "std": 0.23596328180484102
    },
    {
      "featureId": "ipc.delta10",
      "datasetId": "ipc",
      "datasetLabel": "IPC",
      "domainId": "precios",
      "domainLabel": "Precios",
      "metricKey": "delta10",
      "metricLabel": "Cambio IPC 10 años",
      "latestPeriod": "2025-12",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 3.0105263157894737,
      "std": 0.2552495926943608
    },
    {
      "featureId": "ipc.historicalZ",
      "datasetId": "ipc",
      "datasetLabel": "IPC",
      "domainId": "precios",
      "domainLabel": "Precios",
      "metricKey": "historicalZ",
      "metricLabel": "IPC vs su media histórica",
      "latestPeriod": "2025-12",
      "digits": 2,
      "signed": true,
      "coverageCount": 19,
      "mean": 0.44587945551812397,
      "std": 0.07036762381274131
    },
    {
      "featureId": "ipc.avgGap12",
      "datasetId": "ipc",
      "datasetLabel": "IPC",
      "domainId": "precios",
      "domainLabel": "Precios",
      "metricKey": "avgGap12",
      "metricLabel": "Brecha media reciente vs España",
      "latestPeriod": "2025-12",
      "digits": 2,
      "signed": true,
      "coverageCount": 19,
      "mean": -0.031140350877192982,
      "std": 0.3104637413412333
    },
    {
      "featureId": "ipc.aboveCount",
      "datasetId": "ipc",
      "datasetLabel": "IPC",
      "domainId": "precios",
      "domainLabel": "Precios",
      "metricKey": "aboveCount",
      "metricLabel": "Meses recientes sobre España",
      "latestPeriod": "2025-12",
      "digits": 0,
      "signed": false,
      "coverageCount": 19,
      "mean": 4.842105263157895,
      "std": 4.368103983420301
    },
    {
      "featureId": "living-conditions.incomeCurrent",
      "datasetId": "living-conditions",
      "datasetLabel": "Condiciones de vida",
      "domainId": "bienestar",
      "domainLabel": "Bienestar",
      "metricKey": "incomeCurrent",
      "metricLabel": "Renta UC",
      "latestPeriod": "2025",
      "digits": 0,
      "signed": false,
      "coverageCount": 19,
      "mean": 22613.736842105263,
      "std": 2903.0798136517246
    },
    {
      "featureId": "living-conditions.householdCurrent",
      "datasetId": "living-conditions",
      "datasetLabel": "Condiciones de vida",
      "domainId": "bienestar",
      "domainLabel": "Bienestar",
      "metricKey": "householdCurrent",
      "metricLabel": "Renta hogar",
      "latestPeriod": "2025",
      "digits": 0,
      "signed": false,
      "coverageCount": 19,
      "mean": 38853.36842105263,
      "std": 4927.452840550062
    },
    {
      "featureId": "living-conditions.povertyCurrent",
      "datasetId": "living-conditions",
      "datasetLabel": "Condiciones de vida",
      "domainId": "bienestar",
      "domainLabel": "Bienestar",
      "metricKey": "povertyCurrent",
      "metricLabel": "Pobreza",
      "latestPeriod": "2025",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 20.568421052631578,
      "std": 8.309541290245425
    },
    {
      "featureId": "living-conditions.aropeCurrent",
      "datasetId": "living-conditions",
      "datasetLabel": "Condiciones de vida",
      "domainId": "bienestar",
      "domainLabel": "Bienestar",
      "metricKey": "aropeCurrent",
      "metricLabel": "AROPE",
      "latestPeriod": "2025",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 26.04210526315789,
      "std": 8.331381119438765
    },
    {
      "featureId": "living-conditions.giniCurrent",
      "datasetId": "living-conditions",
      "datasetLabel": "Condiciones de vida",
      "domainId": "bienestar",
      "domainLabel": "Bienestar",
      "metricKey": "giniCurrent",
      "metricLabel": "Gini",
      "latestPeriod": "2025",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 30.294736842105266,
      "std": 3.5492732664901423
    },
    {
      "featureId": "health.totalLifeCurrent",
      "datasetId": "health",
      "datasetLabel": "Salud",
      "domainId": "bienestar",
      "domainLabel": "Bienestar",
      "metricKey": "totalLifeCurrent",
      "metricLabel": "Esperanza total",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 83.70097584210527,
      "std": 0.885298800079284
    },
    {
      "featureId": "health.maleLifeCurrent",
      "datasetId": "health",
      "datasetLabel": "Salud",
      "domainId": "bienestar",
      "domainLabel": "Bienestar",
      "metricKey": "maleLifeCurrent",
      "metricLabel": "Hombres",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 81.12246515789475,
      "std": 0.8157465730546111
    },
    {
      "featureId": "health.femaleLifeCurrent",
      "datasetId": "health",
      "datasetLabel": "Salud",
      "domainId": "bienestar",
      "domainLabel": "Bienestar",
      "metricKey": "femaleLifeCurrent",
      "metricLabel": "Mujeres",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 86.21307600000002,
      "std": 0.9674711436734654
    },
    {
      "featureId": "health.gapCurrent",
      "datasetId": "health",
      "datasetLabel": "Salud",
      "domainId": "bienestar",
      "domainLabel": "Bienestar",
      "metricKey": "gapCurrent",
      "metricLabel": "Brecha",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 5.090610842105262,
      "std": 0.44495481255708674
    },
    {
      "featureId": "health.infantRateCurrent",
      "datasetId": "health",
      "datasetLabel": "Salud",
      "domainId": "bienestar",
      "domainLabel": "Bienestar",
      "metricKey": "infantRateCurrent",
      "metricLabel": "Mortalidad 0 años",
      "latestPeriod": "2024",
      "digits": 2,
      "signed": false,
      "coverageCount": 19,
      "mean": 3.290126263157895,
      "std": 1.4035861072274773
    },
    {
      "featureId": "security.crimeZ",
      "datasetId": "security",
      "datasetLabel": "Seguridad y justicia",
      "domainId": "seguridad",
      "domainLabel": "Seguridad",
      "metricKey": "crimeZ",
      "metricLabel": "Delitos vs su media",
      "latestPeriod": "2024",
      "digits": 2,
      "signed": true,
      "coverageCount": 19,
      "mean": 1.6767668246687475,
      "std": 1.0642575991515617
    },
    {
      "featureId": "security.crimeDelta5Pct",
      "datasetId": "security",
      "datasetLabel": "Seguridad y justicia",
      "domainId": "seguridad",
      "domainLabel": "Seguridad",
      "metricKey": "crimeDelta5Pct",
      "metricLabel": "Delitos 5 años %",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 12.130521436328689,
      "std": 18.77597673866876
    },
    {
      "featureId": "security.genderZ",
      "datasetId": "security",
      "datasetLabel": "Seguridad y justicia",
      "domainId": "seguridad",
      "domainLabel": "Seguridad",
      "metricKey": "genderZ",
      "metricLabel": "Violencia de género vs su media",
      "latestPeriod": "2024",
      "digits": 2,
      "signed": true,
      "coverageCount": 19,
      "mean": 1.6802278921751246,
      "std": 0.8433418125563226
    },
    {
      "featureId": "security.genderDelta5Pct",
      "datasetId": "security",
      "datasetLabel": "Seguridad y justicia",
      "domainId": "seguridad",
      "domainLabel": "Seguridad",
      "metricKey": "genderDelta5Pct",
      "metricLabel": "Violencia de género 5 años %",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 25.675644399335834,
      "std": 36.13652095769021
    },
    {
      "featureId": "security.domesticZ",
      "datasetId": "security",
      "datasetLabel": "Seguridad y justicia",
      "domainId": "seguridad",
      "domainLabel": "Seguridad",
      "metricKey": "domesticZ",
      "metricLabel": "Violencia doméstica vs su media",
      "latestPeriod": "2024",
      "digits": 2,
      "signed": true,
      "coverageCount": 19,
      "mean": 1.3261905265931504,
      "std": 1.1845842535466886
    },
    {
      "featureId": "security.domesticDelta5Pct",
      "datasetId": "security",
      "datasetLabel": "Seguridad y justicia",
      "domainId": "seguridad",
      "domainLabel": "Seguridad",
      "metricKey": "domesticDelta5Pct",
      "metricLabel": "Violencia doméstica 5 años %",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 53.90621095066326,
      "std": 115.51602719154123
    },
    {
      "featureId": "demography-padron.growth15Pct",
      "datasetId": "demography-padron",
      "datasetLabel": "Padrón",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "metricKey": "growth15Pct",
      "metricLabel": "Vs 15a %",
      "latestPeriod": "2022",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 5.128387598306935,
      "std": 6.948694461824219
    },
    {
      "featureId": "demography-padron.foreignShare",
      "datasetId": "demography-padron",
      "datasetLabel": "Padrón",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "metricKey": "foreignShare",
      "metricLabel": "Extranj. %",
      "latestPeriod": "2022",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 10.53526315789474,
      "std": 4.455776107506033
    },
    {
      "featureId": "demography-padron.seniorShare",
      "datasetId": "demography-padron",
      "datasetLabel": "Padrón",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "metricKey": "seniorShare",
      "metricLabel": "65+ %",
      "latestPeriod": "2022",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 19.957189745496542,
      "std": 4.199076573136399
    },
    {
      "featureId": "demography-padron.youthShare",
      "datasetId": "demography-padron",
      "datasetLabel": "Padrón",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "metricKey": "youthShare",
      "metricLabel": "0-15 %",
      "latestPeriod": "2022",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 15.223957481815516,
      "std": 2.715777768093961
    },
    {
      "featureId": "demography-padron.seniorYouthGap",
      "datasetId": "demography-padron",
      "datasetLabel": "Padrón",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "metricKey": "seniorYouthGap",
      "metricLabel": "65+ vs 0-15",
      "latestPeriod": "2022",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 4.733232263681023,
      "std": 6.733536341190548
    },
    {
      "featureId": "demography-census.urbanShare",
      "datasetId": "demography-census",
      "datasetLabel": "Censos",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "metricKey": "urbanShare",
      "metricLabel": "Urbano %",
      "latestPeriod": "2025",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 33.33588283935237,
      "std": 17.46860950718703
    },
    {
      "featureId": "demography-census.metroShare",
      "datasetId": "demography-census",
      "datasetLabel": "Censos",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "metricKey": "metroShare",
      "metricLabel": "500k+ %",
      "latestPeriod": "2025",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 7.975115066938188,
      "std": 15.744587721339656
    },
    {
      "featureId": "demography-census.ruralShare",
      "datasetId": "demography-census",
      "datasetLabel": "Censos",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "metricKey": "ruralShare",
      "metricLabel": "Rural %",
      "latestPeriod": "2025",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 22.356054146178902,
      "std": 15.316766526127726
    },
    {
      "featureId": "demography-census.urbanDelta",
      "datasetId": "demography-census",
      "datasetLabel": "Censos",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "metricKey": "urbanDelta",
      "metricLabel": "Urbano Δ",
      "latestPeriod": "2025",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 0.544906229701373,
      "std": 1.7648007064207984
    },
    {
      "featureId": "demography-census.populationDeltaPct",
      "datasetId": "demography-census",
      "datasetLabel": "Censos",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "metricKey": "populationDeltaPct",
      "metricLabel": "Población Δ %",
      "latestPeriod": "2025",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 2.5863585267118623,
      "std": 2.1920564655159156
    },
    {
      "featureId": "economy-accounts.growthCurrent",
      "datasetId": "economy-accounts",
      "datasetLabel": "Cuentas económicas",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "growthCurrent",
      "metricLabel": "PIB actual %",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 3.1263157894736846,
      "std": 0.8552267198715622
    },
    {
      "featureId": "economy-accounts.indexCurrent",
      "datasetId": "economy-accounts",
      "datasetLabel": "Cuentas económicas",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "indexCurrent",
      "metricLabel": "PIB índice",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 118.49473684210524,
      "std": 7.157585132623147
    },
    {
      "featureId": "economy-accounts.delta15",
      "datasetId": "economy-accounts",
      "datasetLabel": "Cuentas económicas",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "delta15",
      "metricLabel": "PIB 15a",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 15.831578947368419,
      "std": 6.716911307061098
    },
    {
      "featureId": "economy-accounts.employment15",
      "datasetId": "economy-accounts",
      "datasetLabel": "Cuentas económicas",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "employment15",
      "metricLabel": "Empleo 15a %",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 7.348069704074721,
      "std": 6.564661876308949
    },
    {
      "featureId": "economy-accounts.gap15",
      "datasetId": "economy-accounts",
      "datasetLabel": "Cuentas económicas",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "gap15",
      "metricLabel": "Brecha PIB-empleo",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 8.175321001695126,
      "std": 6.407704084407101
    },
    {
      "featureId": "economy-business.change5",
      "datasetId": "economy-business",
      "datasetLabel": "Empresas",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "change5",
      "metricLabel": "Cambio 5a %",
      "latestPeriod": "2025",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": -4.801561285300259,
      "std": 4.66162819632745
    },
    {
      "featureId": "economy-business.soloShare",
      "datasetId": "economy-business",
      "datasetLabel": "Empresas",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "soloShare",
      "metricLabel": "Sin asalariados",
      "latestPeriod": "2025",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 53.37912999798571,
      "std": 2.1696346908804
    },
    {
      "featureId": "economy-business.scaleShare",
      "datasetId": "economy-business",
      "datasetLabel": "Empresas",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "scaleShare",
      "metricLabel": "20+ empleados",
      "latestPeriod": "2025",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 2.2778984078940456,
      "std": 0.39782614087520435
    },
    {
      "featureId": "economy-business.salaried5",
      "datasetId": "economy-business",
      "datasetLabel": "Empresas",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "salaried5",
      "metricLabel": "Con empleo 5a %",
      "latestPeriod": "2025",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": -1.2019994455243348,
      "std": 4.359821230066445
    },
    {
      "featureId": "economy-finance.yoy",
      "datasetId": "economy-finance",
      "datasetLabel": "Finanzas y vivienda",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "yoy",
      "metricLabel": "Interanual %",
      "latestPeriod": "enero 2026",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 5.39828745295419,
      "std": 15.39828729322821
    },
    {
      "featureId": "economy-finance.change5",
      "datasetId": "economy-finance",
      "datasetLabel": "Finanzas y vivienda",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "change5",
      "metricLabel": "5a %",
      "latestPeriod": "enero 2026",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 64.76508346287545,
      "std": 114.22836363556834
    },
    {
      "featureId": "economy-finance.ticket",
      "datasetId": "economy-finance",
      "datasetLabel": "Finanzas y vivienda",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "ticket",
      "metricLabel": "Ticket medio",
      "latestPeriod": "enero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 154.78879532230357,
      "std": 46.4009974940562
    },
    {
      "featureId": "economy-finance.ticketGap",
      "datasetId": "economy-finance",
      "datasetLabel": "Finanzas y vivienda",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "ticketGap",
      "metricLabel": "Gap ticket",
      "latestPeriod": "enero 2026",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": -10.888531919272635,
      "std": 46.4009974940562
    },
    {
      "featureId": "industry-energy.indexCurrent",
      "datasetId": "industry-energy",
      "datasetLabel": "Industria y energía",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "indexCurrent",
      "metricLabel": "Indice",
      "latestPeriod": "2023",
      "digits": 1,
      "signed": false,
      "coverageCount": 17,
      "mean": 128.1734705882353,
      "std": 5.236320566262569
    },
    {
      "featureId": "industry-energy.variationCurrent",
      "datasetId": "industry-energy",
      "datasetLabel": "Industria y energía",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "variationCurrent",
      "metricLabel": "Var anual",
      "latestPeriod": "2023",
      "digits": 1,
      "signed": true,
      "coverageCount": 17,
      "mean": -5.858823529411764,
      "std": 5.607773892346379
    },
    {
      "featureId": "industry-energy.delta15",
      "datasetId": "industry-energy",
      "datasetLabel": "Industria y energía",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "delta15",
      "metricLabel": "vs 15a",
      "latestPeriod": "2023",
      "digits": 1,
      "signed": true,
      "coverageCount": 17,
      "mean": 50.35188235294117,
      "std": 10.414794549849312
    },
    {
      "featureId": "industry-energy.gapVsSpain",
      "datasetId": "industry-energy",
      "datasetLabel": "Industria y energía",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "gapVsSpain",
      "metricLabel": "vs España",
      "latestPeriod": "2023",
      "digits": 1,
      "signed": true,
      "coverageCount": 17,
      "mean": -0.9835294117647175,
      "std": 5.23632056626257
    },
    {
      "featureId": "industry-energy.energyGap",
      "datasetId": "industry-energy",
      "datasetLabel": "Industria y energía",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "energyGap",
      "metricLabel": "Gap energía",
      "latestPeriod": "2023",
      "digits": 1,
      "signed": true,
      "coverageCount": 17,
      "mean": 24.44117647058823,
      "std": 6.1404214095211085
    },
    {
      "featureId": "construction-housing.priceIndex",
      "datasetId": "construction-housing",
      "datasetLabel": "Construcción y vivienda",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "priceIndex",
      "metricLabel": "Indice",
      "latestPeriod": "2025T3 / 2025",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 175.48036842105262,
      "std": 17.53585526019108
    },
    {
      "featureId": "construction-housing.priceYoY",
      "datasetId": "construction-housing",
      "datasetLabel": "Construcción y vivienda",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "priceYoY",
      "metricLabel": "Precio",
      "latestPeriod": "2025T3 / 2025",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 13.121052631578946,
      "std": 1.2249936400988164
    },
    {
      "featureId": "construction-housing.salesYoY",
      "datasetId": "construction-housing",
      "datasetLabel": "Construcción y vivienda",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "salesYoY",
      "metricLabel": "Ventas %",
      "latestPeriod": "2025T3 / 2025",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 12.664557901084368,
      "std": 5.418331898915383
    },
    {
      "featureId": "construction-housing.newShare",
      "datasetId": "construction-housing",
      "datasetLabel": "Construcción y vivienda",
      "domainId": "economia",
      "domainLabel": "Economía",
      "metricKey": "newShare",
      "metricLabel": "Nueva %",
      "latestPeriod": "2025T3 / 2025",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 20.879715210911264,
      "std": 4.7088084081584265
    },
    {
      "featureId": "labor-activity.employmentCurrent",
      "datasetId": "labor-activity",
      "datasetLabel": "Actividad, empleo y paro",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "employmentCurrent",
      "metricLabel": "Empleo",
      "latestPeriod": "2025 T4",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 51.87105263157895,
      "std": 3.9398956635087656
    },
    {
      "featureId": "labor-activity.unemploymentCurrent",
      "datasetId": "labor-activity",
      "datasetLabel": "Actividad, empleo y paro",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "unemploymentCurrent",
      "metricLabel": "Paro",
      "latestPeriod": "2025 T4",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 10.82157894736842,
      "std": 4.620105106070179
    },
    {
      "featureId": "labor-activity.activityCurrent",
      "datasetId": "labor-activity",
      "datasetLabel": "Actividad, empleo y paro",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "activityCurrent",
      "metricLabel": "Actividad",
      "latestPeriod": "2025 T4",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 58.17052631578947,
      "std": 3.3972891262302385
    },
    {
      "featureId": "labor-activity.employmentDelta5",
      "datasetId": "labor-activity",
      "datasetLabel": "Actividad, empleo y paro",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "employmentDelta5",
      "metricLabel": "Empleo 5a",
      "latestPeriod": "2025 T4",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 3.625263157894738,
      "std": 3.64870469939395
    },
    {
      "featureId": "labor-activity.unemploymentDelta15",
      "datasetId": "labor-activity",
      "datasetLabel": "Actividad, empleo y paro",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "unemploymentDelta15",
      "metricLabel": "Paro 15a",
      "latestPeriod": "2025 T4",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": -8.719473684210527,
      "std": 3.9208799679398103
    },
    {
      "featureId": "labor-costs.totalCurrent",
      "datasetId": "labor-costs",
      "datasetLabel": "Costes laborales",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "totalCurrent",
      "metricLabel": "Coste",
      "latestPeriod": "2025 T4",
      "digits": 2,
      "signed": false,
      "coverageCount": 17,
      "mean": 3249.7276470588235,
      "std": 363.17630010666926
    },
    {
      "featureId": "labor-costs.hourCurrent",
      "datasetId": "labor-costs",
      "datasetLabel": "Costes laborales",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "hourCurrent",
      "metricLabel": "Hora",
      "latestPeriod": "2025 T4",
      "digits": 2,
      "signed": false,
      "coverageCount": 17,
      "mean": 25.775882352941178,
      "std": 2.803879788527338
    },
    {
      "featureId": "labor-costs.salaryShareCurrent",
      "datasetId": "labor-costs",
      "datasetLabel": "Costes laborales",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "salaryShareCurrent",
      "metricLabel": "Peso salarial",
      "latestPeriod": "2025 T4",
      "digits": 1,
      "signed": false,
      "coverageCount": 17,
      "mean": 74.47688315571341,
      "std": 0.7621532908590358
    },
    {
      "featureId": "labor-costs.totalDelta5",
      "datasetId": "labor-costs",
      "datasetLabel": "Costes laborales",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "totalDelta5",
      "metricLabel": "Coste 5a",
      "latestPeriod": "2025 T4",
      "digits": 2,
      "signed": true,
      "coverageCount": 17,
      "mean": 586.3041176470589,
      "std": 155.88942106728098
    },
    {
      "featureId": "labor-costs.totalDelta15",
      "datasetId": "labor-costs",
      "datasetLabel": "Costes laborales",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "totalDelta15",
      "metricLabel": "Coste 15a",
      "latestPeriod": "2025 T4",
      "digits": 2,
      "signed": true,
      "coverageCount": 17,
      "mean": 685.8841176470588,
      "std": 148.30199594304872
    },
    {
      "featureId": "labor-disability.prevalenceCurrent",
      "datasetId": "labor-disability",
      "datasetLabel": "Discapacidad y empleo",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "prevalenceCurrent",
      "metricLabel": "Prevalencia",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": false,
      "coverageCount": 18,
      "mean": 6.427777777777777,
      "std": 1.4980748963458832
    },
    {
      "featureId": "labor-disability.activityDisabledCurrent",
      "datasetId": "labor-disability",
      "datasetLabel": "Discapacidad y empleo",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "activityDisabledCurrent",
      "metricLabel": "Actividad disc.",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": false,
      "coverageCount": 18,
      "mean": 36.18888888888889,
      "std": 5.587077241166927
    },
    {
      "featureId": "labor-disability.activityGapCurrent",
      "datasetId": "labor-disability",
      "datasetLabel": "Discapacidad y empleo",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "activityGapCurrent",
      "metricLabel": "Brecha act.",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": false,
      "coverageCount": 18,
      "mean": 41.888888888888886,
      "std": 6.16530515500417
    },
    {
      "featureId": "labor-disability.prevalenceDeltaStart",
      "datasetId": "labor-disability",
      "datasetLabel": "Discapacidad y empleo",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "prevalenceDeltaStart",
      "metricLabel": "Cambio serie",
      "latestPeriod": "2024",
      "digits": 1,
      "signed": true,
      "coverageCount": 18,
      "mean": -0.10555555555555572,
      "std": 0.40065532738006193
    },
    {
      "featureId": "labor-other.current",
      "datasetId": "labor-other",
      "datasetLabel": "Hora extra",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "current",
      "metricLabel": "Actual",
      "latestPeriod": "2025 T4",
      "digits": 2,
      "signed": false,
      "coverageCount": 17,
      "mean": 20.909999999999997,
      "std": 2.359723313790636
    },
    {
      "featureId": "labor-other.delta5",
      "datasetId": "labor-other",
      "datasetLabel": "Hora extra",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "delta5",
      "metricLabel": "5a",
      "latestPeriod": "2025 T4",
      "digits": 2,
      "signed": true,
      "coverageCount": 17,
      "mean": 3.395882352941176,
      "std": 1.8840977207812992
    },
    {
      "featureId": "labor-other.delta10",
      "datasetId": "labor-other",
      "datasetLabel": "Hora extra",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "delta10",
      "metricLabel": "10a",
      "latestPeriod": "2025 T4",
      "digits": 2,
      "signed": true,
      "coverageCount": 17,
      "mean": 4.453529411764706,
      "std": 2.2880635048171465
    },
    {
      "featureId": "labor-other.delta15",
      "datasetId": "labor-other",
      "datasetLabel": "Hora extra",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "delta15",
      "metricLabel": "15a",
      "latestPeriod": "2025 T4",
      "digits": 2,
      "signed": true,
      "coverageCount": 17,
      "mean": 3.815882352941177,
      "std": 2.195533055529767
    },
    {
      "featureId": "labor-other.volatility",
      "datasetId": "labor-other",
      "datasetLabel": "Hora extra",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "metricKey": "volatility",
      "metricLabel": "Rango",
      "latestPeriod": "2025 T4",
      "digits": 2,
      "signed": false,
      "coverageCount": 17,
      "mean": 10.841176470588236,
      "std": 7.030377684066684
    },
    {
      "featureId": "services-global.turnoverAnnualCurrent",
      "datasetId": "services-global",
      "datasetLabel": "Servicios globales",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "turnoverAnnualCurrent",
      "metricLabel": "Negocio anual",
      "latestPeriod": "enero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 17,
      "mean": 1.0176470588235293,
      "std": 1.9749118503388947
    },
    {
      "featureId": "services-global.employmentAnnualCurrent",
      "datasetId": "services-global",
      "datasetLabel": "Servicios globales",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "employmentAnnualCurrent",
      "metricLabel": "Empleo anual",
      "latestPeriod": "enero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 17,
      "mean": 1.1117647058823528,
      "std": 0.6008644292049056
    },
    {
      "featureId": "services-global.turnoverYtdCurrent",
      "datasetId": "services-global",
      "datasetLabel": "Servicios globales",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "turnoverYtdCurrent",
      "metricLabel": "Negocio YTD",
      "latestPeriod": "enero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 17,
      "mean": 1.0176470588235293,
      "std": 1.9749118503388947
    },
    {
      "featureId": "services-global.employmentYtdCurrent",
      "datasetId": "services-global",
      "datasetLabel": "Servicios globales",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "employmentYtdCurrent",
      "metricLabel": "Empleo YTD",
      "latestPeriod": "enero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 17,
      "mean": 1.1117647058823528,
      "std": 0.6008644292049056
    },
    {
      "featureId": "services-global.gapAnnual",
      "datasetId": "services-global",
      "datasetLabel": "Servicios globales",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "gapAnnual",
      "metricLabel": "Gap actual",
      "latestPeriod": "enero 2026",
      "digits": 1,
      "signed": true,
      "coverageCount": 17,
      "mean": -0.09411764705882343,
      "std": 1.9416398733863796
    },
    {
      "featureId": "services-commerce.turnoverAnnualCurrent",
      "datasetId": "services-commerce",
      "datasetLabel": "Comercio",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "turnoverAnnualCurrent",
      "metricLabel": "Ventas anuales",
      "latestPeriod": "febrero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 3.431578947368421,
      "std": 1.4498829831472417
    },
    {
      "featureId": "services-commerce.employmentAnnualCurrent",
      "datasetId": "services-commerce",
      "datasetLabel": "Comercio",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "employmentAnnualCurrent",
      "metricLabel": "Empleo anual",
      "latestPeriod": "febrero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 0.9684210526315791,
      "std": 0.8435842275851717
    },
    {
      "featureId": "services-commerce.turnoverYtdCurrent",
      "datasetId": "services-commerce",
      "datasetLabel": "Comercio",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "turnoverYtdCurrent",
      "metricLabel": "Ventas YTD",
      "latestPeriod": "febrero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 4.189473684210525,
      "std": 1.4567067171650563
    },
    {
      "featureId": "services-commerce.employmentYtdCurrent",
      "datasetId": "services-commerce",
      "datasetLabel": "Comercio",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "employmentYtdCurrent",
      "metricLabel": "Empleo YTD",
      "latestPeriod": "febrero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 1.089473684210526,
      "std": 0.8783325930672965
    },
    {
      "featureId": "services-commerce.gapAnnual",
      "datasetId": "services-commerce",
      "datasetLabel": "Comercio",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "gapAnnual",
      "metricLabel": "Gap actual",
      "latestPeriod": "febrero 2026",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 2.463157894736842,
      "std": 1.6361734968857542
    },
    {
      "featureId": "services-tourism.travelersYoYCurrent",
      "datasetId": "services-tourism",
      "datasetLabel": "Turismo",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "travelersYoYCurrent",
      "metricLabel": "Viajeros anual",
      "latestPeriod": "febrero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": -4.143069579564856,
      "std": 10.279188535146721
    },
    {
      "featureId": "services-tourism.overnightsYoYCurrent",
      "datasetId": "services-tourism",
      "datasetLabel": "Turismo",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "overnightsYoYCurrent",
      "metricLabel": "Pernoctaciones anual",
      "latestPeriod": "febrero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": -2.5634229455586905,
      "std": 7.6624362199401865
    },
    {
      "featureId": "services-tourism.adrCurrent",
      "datasetId": "services-tourism",
      "datasetLabel": "Turismo",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "adrCurrent",
      "metricLabel": "ADR",
      "latestPeriod": "febrero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 85.09105263157895,
      "std": 25.52057599059956
    },
    {
      "featureId": "services-tourism.revparCurrent",
      "datasetId": "services-tourism",
      "datasetLabel": "Turismo",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "revparCurrent",
      "metricLabel": "RevPAR",
      "latestPeriod": "febrero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 47.00842105263159,
      "std": 28.649848215480706
    },
    {
      "featureId": "services-tourism.avgStayCurrent",
      "datasetId": "services-tourism",
      "datasetLabel": "Turismo",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "avgStayCurrent",
      "metricLabel": "Estancia media",
      "latestPeriod": "febrero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 2.3011524627748194,
      "std": 1.0670009417714348
    },
    {
      "featureId": "services-transport.annualCurrent",
      "datasetId": "services-transport",
      "datasetLabel": "Transporte",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "annualCurrent",
      "metricLabel": "Anual",
      "latestPeriod": "enero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 0.18947368421052638,
      "std": 3.4946417234994596
    },
    {
      "featureId": "services-transport.ytdCurrent",
      "datasetId": "services-transport",
      "datasetLabel": "Transporte",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "ytdCurrent",
      "metricLabel": "Media YTD",
      "latestPeriod": "enero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 0.18947368421052638,
      "std": 3.4946417234994596
    },
    {
      "featureId": "services-transport.shareCurrent",
      "datasetId": "services-transport",
      "datasetLabel": "Transporte",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "shareCurrent",
      "metricLabel": "Cuota España",
      "latestPeriod": "enero 2026",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 4.896796710429152,
      "std": 6.790535981668885
    },
    {
      "featureId": "services-transport.delta10",
      "datasetId": "services-transport",
      "datasetLabel": "Transporte",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "delta10",
      "metricLabel": "Vs 10 años",
      "latestPeriod": "enero 2026",
      "digits": 1,
      "signed": true,
      "coverageCount": 13,
      "mean": 34.78809541193803,
      "std": 20.08648788594207
    },
    {
      "featureId": "science-rd.current",
      "datasetId": "science-rd",
      "datasetLabel": "I+D",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "metricKey": "current",
      "metricLabel": "Actual",
      "latestPeriod": "2024",
      "digits": 2,
      "signed": false,
      "coverageCount": 18,
      "mean": 1.1866666666666668,
      "std": 0.6025777958073132
    },
    {
      "featureId": "science-rd.gapVsNational",
      "datasetId": "science-rd",
      "datasetLabel": "I+D",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "metricKey": "gapVsNational",
      "metricLabel": "Vs España",
      "latestPeriod": "2024",
      "digits": 2,
      "signed": true,
      "coverageCount": 18,
      "mean": -0.31333333333333335,
      "std": 0.6025777958073132
    },
    {
      "featureId": "science-rd.delta5",
      "datasetId": "science-rd",
      "datasetLabel": "I+D",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "metricKey": "delta5",
      "metricLabel": "Vs 5a",
      "latestPeriod": "2024",
      "digits": 2,
      "signed": true,
      "coverageCount": 18,
      "mean": 0.20222222222222225,
      "std": 0.17037721403323977
    },
    {
      "featureId": "science-rd.delta10",
      "datasetId": "science-rd",
      "datasetLabel": "I+D",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "metricKey": "delta10",
      "metricLabel": "Vs 10a",
      "latestPeriod": "2024",
      "digits": 2,
      "signed": true,
      "coverageCount": 18,
      "mean": 0.21333333333333335,
      "std": 0.1636052158907737
    },
    {
      "featureId": "science-rd.delta15",
      "datasetId": "science-rd",
      "datasetLabel": "I+D",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "metricKey": "delta15",
      "metricLabel": "Vs 15a",
      "latestPeriod": "2024",
      "digits": 2,
      "signed": true,
      "coverageCount": 18,
      "mean": 0.05555555555555558,
      "std": 0.1532689075601812
    },
    {
      "featureId": "science-rd.deltaVsMean",
      "datasetId": "science-rd",
      "datasetLabel": "I+D",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "metricKey": "deltaVsMean",
      "metricLabel": "Vs media",
      "latestPeriod": "2024",
      "digits": 2,
      "signed": true,
      "coverageCount": 18,
      "mean": 0.20944444444444446,
      "std": 0.1564307522417303
    },
    {
      "featureId": "science-tic.last3",
      "datasetId": "science-tic",
      "datasetLabel": "TIC",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "metricKey": "last3",
      "metricLabel": "Últ. 3m",
      "latestPeriod": "Último corte disponible",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 95.88947368421053,
      "std": 1.75436140333684
    },
    {
      "featureId": "science-tic.daily",
      "datasetId": "science-tic",
      "datasetLabel": "TIC",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "metricKey": "daily",
      "metricLabel": "Diario",
      "latestPeriod": "Último corte disponible",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 92.01052631578946,
      "std": 2.2599242504403834
    },
    {
      "featureId": "science-tic.severalDaily",
      "datasetId": "science-tic",
      "datasetLabel": "TIC",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "metricKey": "severalDaily",
      "metricLabel": "Varias/día",
      "latestPeriod": "Último corte disponible",
      "digits": 1,
      "signed": false,
      "coverageCount": 19,
      "mean": 83.7,
      "std": 2.574980837946077
    },
    {
      "featureId": "science-tic.gapVsSpain",
      "datasetId": "science-tic",
      "datasetLabel": "TIC",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "metricKey": "gapVsSpain",
      "metricLabel": "Vs España",
      "latestPeriod": "Último corte disponible",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": -0.4105263157894705,
      "std": 1.7543614033368402
    },
    {
      "featureId": "science-tic.recencyGap",
      "datasetId": "science-tic",
      "datasetLabel": "TIC",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "metricKey": "recencyGap",
      "metricLabel": "Brecha uso",
      "latestPeriod": "Último corte disponible",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 0.9421052631578936,
      "std": 0.35439464988489194
    },
    {
      "featureId": "science-tic.intensityGap",
      "datasetId": "science-tic",
      "datasetLabel": "TIC",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "metricKey": "intensityGap",
      "metricLabel": "Brecha diaria",
      "latestPeriod": "Último corte disponible",
      "digits": 1,
      "signed": true,
      "coverageCount": 19,
      "mean": 3.8789473684210534,
      "std": 0.8660733817021941
    },
    {
      "featureId": "agriculture.averageSizeCurrent",
      "datasetId": "agriculture",
      "datasetLabel": "Agricultura",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "metricKey": "averageSizeCurrent",
      "metricLabel": "Ha/explot.",
      "latestPeriod": "Censo Agrario 2020",
      "digits": 1,
      "signed": false,
      "coverageCount": 16,
      "mean": 19.582766273695984,
      "std": 17.14801976061537
    },
    {
      "featureId": "agriculture.imbalance",
      "datasetId": "agriculture",
      "datasetLabel": "Agricultura",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "metricKey": "imbalance",
      "metricLabel": "Desequilibrio",
      "latestPeriod": "Censo Agrario 2020",
      "digits": 1,
      "signed": true,
      "coverageCount": 16,
      "mean": 1.3105090472011194e-15,
      "std": 5.828219312105839
    },
    {
      "featureId": "water.lossesCurrent",
      "datasetId": "water",
      "datasetLabel": "Agua",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "metricKey": "lossesCurrent",
      "metricLabel": "Pérdidas %",
      "latestPeriod": "2022",
      "digits": 1,
      "signed": false,
      "coverageCount": 18,
      "mean": 20.79444444444444,
      "std": 10.810358829599107
    },
    {
      "featureId": "water.nonRegisteredShare",
      "datasetId": "water",
      "datasetLabel": "Agua",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "metricKey": "nonRegisteredShare",
      "metricLabel": "No reg. %",
      "latestPeriod": "2022",
      "digits": 1,
      "signed": false,
      "coverageCount": 18,
      "mean": 30.725969451852848,
      "std": 13.057327722277364
    },
    {
      "featureId": "water.householdShare",
      "datasetId": "water",
      "datasetLabel": "Agua",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "metricKey": "householdShare",
      "metricLabel": "Hogares %",
      "latestPeriod": "2022",
      "digits": 1,
      "signed": false,
      "coverageCount": 18,
      "mean": 48.043584852480755,
      "std": 9.177475425604461
    },
    {
      "featureId": "water.zScore",
      "datasetId": "water",
      "datasetLabel": "Agua",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "metricKey": "zScore",
      "metricLabel": "Rareza",
      "latestPeriod": "2022",
      "digits": 2,
      "signed": true,
      "coverageCount": 18,
      "mean": 1.194255512768653,
      "std": 3.9853327184437553
    },
    {
      "featureId": "waste.shareCurrent",
      "datasetId": "waste",
      "datasetLabel": "Residuos",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "metricKey": "shareCurrent",
      "metricLabel": "Cuota %",
      "latestPeriod": "2023",
      "digits": 1,
      "signed": false,
      "coverageCount": 16,
      "mean": 23.9322954351551,
      "std": 11.043838560732972
    },
    {
      "featureId": "waste.shareDelta5",
      "datasetId": "waste",
      "datasetLabel": "Residuos",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "metricKey": "shareDelta5",
      "metricLabel": "Delta 5a",
      "latestPeriod": "2023",
      "digits": 1,
      "signed": true,
      "coverageCount": 16,
      "mean": 5.5108153921813505,
      "std": 4.48181018861749
    },
    {
      "featureId": "other-environment.delta5Pct",
      "datasetId": "other-environment",
      "datasetLabel": "Inversión ambiental",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "metricKey": "delta5Pct",
      "metricLabel": "5a %",
      "latestPeriod": "2023",
      "digits": 1,
      "signed": true,
      "coverageCount": 17,
      "mean": 105.87713054941707,
      "std": 113.54503937125835
    },
    {
      "featureId": "other-environment.delta15Pct",
      "datasetId": "other-environment",
      "datasetLabel": "Inversión ambiental",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "metricKey": "delta15Pct",
      "metricLabel": "15a %",
      "latestPeriod": "2023",
      "digits": 1,
      "signed": true,
      "coverageCount": 17,
      "mean": -26.164996921290374,
      "std": 66.10258401331214
    },
    {
      "featureId": "other-environment.dominantScopeShare",
      "datasetId": "other-environment",
      "datasetLabel": "Inversión ambiental",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "metricKey": "dominantScopeShare",
      "metricLabel": "Ámbito líder %",
      "latestPeriod": "2023",
      "digits": 1,
      "signed": false,
      "coverageCount": 17,
      "mean": 80.30994065234944,
      "std": 11.87235910081944
    },
    {
      "featureId": "experimental-tourist-housing.shareCurrent",
      "datasetId": "experimental-tourist-housing",
      "datasetLabel": "Vivienda turística experimental",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "shareCurrent",
      "metricLabel": "% parque",
      "latestPeriod": "noviembre 2025",
      "digits": 2,
      "signed": false,
      "coverageCount": 19,
      "mean": 1.0515789473684212,
      "std": 1.084077406237526
    },
    {
      "featureId": "experimental-tourist-housing.ratioCurrent",
      "datasetId": "experimental-tourist-housing",
      "datasetLabel": "Vivienda turística experimental",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "ratioCurrent",
      "metricLabel": "Plazas/viv.",
      "latestPeriod": "noviembre 2025",
      "digits": 2,
      "signed": false,
      "coverageCount": 19,
      "mean": 5.062105263157895,
      "std": 0.7579027777351229
    },
    {
      "featureId": "experimental-tourist-housing.homesDelta12",
      "datasetId": "experimental-tourist-housing",
      "datasetLabel": "Vivienda turística experimental",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "metricKey": "homesDelta12",
      "metricLabel": "Cambio 12m",
      "latestPeriod": "noviembre 2025",
      "digits": 0,
      "signed": true,
      "coverageCount": 19,
      "mean": -2457.842105263158,
      "std": 3832.036482948485
    }
  ],
  "datasetCatalog": [
    {
      "datasetId": "ipc",
      "datasetLabel": "IPC",
      "domainId": "precios",
      "domainLabel": "Precios",
      "latestPeriod": "2025-12",
      "territoryCount": 19,
      "featureCount": 7,
      "metricCount": 133
    },
    {
      "datasetId": "living-conditions",
      "datasetLabel": "Condiciones de vida",
      "domainId": "bienestar",
      "domainLabel": "Bienestar",
      "latestPeriod": "2025",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95
    },
    {
      "datasetId": "health",
      "datasetLabel": "Salud",
      "domainId": "bienestar",
      "domainLabel": "Bienestar",
      "latestPeriod": "2024",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95
    },
    {
      "datasetId": "security",
      "datasetLabel": "Seguridad y justicia",
      "domainId": "seguridad",
      "domainLabel": "Seguridad",
      "latestPeriod": "2024",
      "territoryCount": 19,
      "featureCount": 9,
      "metricCount": 171
    },
    {
      "datasetId": "demography-padron",
      "datasetLabel": "Padrón",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "latestPeriod": "2022",
      "territoryCount": 19,
      "featureCount": 6,
      "metricCount": 114
    },
    {
      "datasetId": "demography-census",
      "datasetLabel": "Censos",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "latestPeriod": "2025",
      "territoryCount": 19,
      "featureCount": 6,
      "metricCount": 114
    },
    {
      "datasetId": "demography-events",
      "datasetLabel": "Fenómenos demográficos",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "latestPeriod": "2024",
      "territoryCount": 11,
      "featureCount": 6,
      "metricCount": 66
    },
    {
      "datasetId": "economy-accounts",
      "datasetLabel": "Cuentas económicas",
      "domainId": "economia",
      "domainLabel": "Economía",
      "latestPeriod": "2024",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95
    },
    {
      "datasetId": "economy-business",
      "datasetLabel": "Empresas",
      "domainId": "economia",
      "domainLabel": "Economía",
      "latestPeriod": "2025",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95
    },
    {
      "datasetId": "economy-finance",
      "datasetLabel": "Finanzas y vivienda",
      "domainId": "economia",
      "domainLabel": "Economía",
      "latestPeriod": "enero 2026",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95
    },
    {
      "datasetId": "industry-energy",
      "datasetLabel": "Industria y energía",
      "domainId": "economia",
      "domainLabel": "Economía",
      "latestPeriod": "2023",
      "territoryCount": 17,
      "featureCount": 5,
      "metricCount": 85
    },
    {
      "datasetId": "construction-housing",
      "datasetLabel": "Construcción y vivienda",
      "domainId": "economia",
      "domainLabel": "Economía",
      "latestPeriod": "2025T3 / 2025",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95
    },
    {
      "datasetId": "labor-activity",
      "datasetLabel": "Actividad, empleo y paro",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "latestPeriod": "2025 T4",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95
    },
    {
      "datasetId": "labor-costs",
      "datasetLabel": "Costes laborales",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "latestPeriod": "2025 T4",
      "territoryCount": 17,
      "featureCount": 5,
      "metricCount": 85
    },
    {
      "datasetId": "labor-disability",
      "datasetLabel": "Discapacidad y empleo",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "latestPeriod": "2024",
      "territoryCount": 18,
      "featureCount": 5,
      "metricCount": 90
    },
    {
      "datasetId": "labor-other",
      "datasetLabel": "Hora extra",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "latestPeriod": "2025 T4",
      "territoryCount": 17,
      "featureCount": 5,
      "metricCount": 85
    },
    {
      "datasetId": "services-global",
      "datasetLabel": "Servicios globales",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "latestPeriod": "enero 2026",
      "territoryCount": 17,
      "featureCount": 5,
      "metricCount": 85
    },
    {
      "datasetId": "services-commerce",
      "datasetLabel": "Comercio",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "latestPeriod": "febrero 2026",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95
    },
    {
      "datasetId": "services-tourism",
      "datasetLabel": "Turismo",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "latestPeriod": "febrero 2026",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95
    },
    {
      "datasetId": "services-transport",
      "datasetLabel": "Transporte",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "latestPeriod": "enero 2026",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 89
    },
    {
      "datasetId": "science-rd",
      "datasetLabel": "I+D",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "latestPeriod": "2024",
      "territoryCount": 18,
      "featureCount": 6,
      "metricCount": 108
    },
    {
      "datasetId": "science-tic",
      "datasetLabel": "TIC",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "latestPeriod": "Último corte disponible",
      "territoryCount": 19,
      "featureCount": 6,
      "metricCount": 114
    },
    {
      "datasetId": "agriculture",
      "datasetLabel": "Agricultura",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "latestPeriod": "Censo Agrario 2020",
      "territoryCount": 16,
      "featureCount": 4,
      "metricCount": 64
    },
    {
      "datasetId": "water",
      "datasetLabel": "Agua",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "latestPeriod": "2022",
      "territoryCount": 18,
      "featureCount": 4,
      "metricCount": 72
    },
    {
      "datasetId": "waste",
      "datasetLabel": "Residuos",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "latestPeriod": "2023",
      "territoryCount": 16,
      "featureCount": 4,
      "metricCount": 64
    },
    {
      "datasetId": "other-environment",
      "datasetLabel": "Inversión ambiental",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "latestPeriod": "2023",
      "territoryCount": 17,
      "featureCount": 4,
      "metricCount": 68
    },
    {
      "datasetId": "experimental-tourist-housing",
      "datasetLabel": "Vivienda turística experimental",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "latestPeriod": "noviembre 2025",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95
    }
  ],
  "ingestionReport": [
    {
      "datasetId": "ipc",
      "datasetLabel": "IPC",
      "domainId": "precios",
      "domainLabel": "Precios",
      "status": "ok",
      "latestPeriod": "2025-12",
      "territoryCount": 19,
      "featureCount": 7,
      "metricCount": 133,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "living-conditions",
      "datasetLabel": "Condiciones de vida",
      "domainId": "bienestar",
      "domainLabel": "Bienestar",
      "status": "ok",
      "latestPeriod": "2025",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "health",
      "datasetLabel": "Salud",
      "domainId": "bienestar",
      "domainLabel": "Bienestar",
      "status": "ok",
      "latestPeriod": "2024",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "security",
      "datasetLabel": "Seguridad y justicia",
      "domainId": "seguridad",
      "domainLabel": "Seguridad",
      "status": "ok",
      "latestPeriod": "2024",
      "territoryCount": 19,
      "featureCount": 9,
      "metricCount": 171,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "demography-padron",
      "datasetLabel": "Padrón",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "status": "ok",
      "latestPeriod": "2022",
      "territoryCount": 19,
      "featureCount": 6,
      "metricCount": 114,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "demography-census",
      "datasetLabel": "Censos",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "status": "ok",
      "latestPeriod": "2025",
      "territoryCount": 19,
      "featureCount": 6,
      "metricCount": 114,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "demography-events",
      "datasetLabel": "Fenómenos demográficos",
      "domainId": "demografia",
      "domainLabel": "Demografía",
      "status": "ok",
      "latestPeriod": "2024",
      "territoryCount": 11,
      "featureCount": 6,
      "metricCount": 66,
      "warningCount": 1,
      "warnings": [
        "Cobertura territorial limitada: 11 territorios."
      ],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "economy-accounts",
      "datasetLabel": "Cuentas económicas",
      "domainId": "economia",
      "domainLabel": "Economía",
      "status": "ok",
      "latestPeriod": "2024",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "economy-business",
      "datasetLabel": "Empresas",
      "domainId": "economia",
      "domainLabel": "Economía",
      "status": "ok",
      "latestPeriod": "2025",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "economy-finance",
      "datasetLabel": "Finanzas y vivienda",
      "domainId": "economia",
      "domainLabel": "Economía",
      "status": "ok",
      "latestPeriod": "enero 2026",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "industry-energy",
      "datasetLabel": "Industria y energía",
      "domainId": "economia",
      "domainLabel": "Economía",
      "status": "ok",
      "latestPeriod": "2023",
      "territoryCount": 17,
      "featureCount": 5,
      "metricCount": 85,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "construction-housing",
      "datasetLabel": "Construcción y vivienda",
      "domainId": "economia",
      "domainLabel": "Economía",
      "status": "ok",
      "latestPeriod": "2025T3 / 2025",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "labor-activity",
      "datasetLabel": "Actividad, empleo y paro",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "status": "ok",
      "latestPeriod": "2025 T4",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "labor-costs",
      "datasetLabel": "Costes laborales",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "status": "ok",
      "latestPeriod": "2025 T4",
      "territoryCount": 17,
      "featureCount": 5,
      "metricCount": 85,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "labor-disability",
      "datasetLabel": "Discapacidad y empleo",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "status": "ok",
      "latestPeriod": "2024",
      "territoryCount": 18,
      "featureCount": 5,
      "metricCount": 90,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "labor-other",
      "datasetLabel": "Hora extra",
      "domainId": "trabajo",
      "domainLabel": "Mercado laboral",
      "status": "ok",
      "latestPeriod": "2025 T4",
      "territoryCount": 17,
      "featureCount": 5,
      "metricCount": 85,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "services-global",
      "datasetLabel": "Servicios globales",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "status": "ok",
      "latestPeriod": "enero 2026",
      "territoryCount": 17,
      "featureCount": 5,
      "metricCount": 85,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "services-commerce",
      "datasetLabel": "Comercio",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "status": "ok",
      "latestPeriod": "febrero 2026",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "services-tourism",
      "datasetLabel": "Turismo",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "status": "ok",
      "latestPeriod": "febrero 2026",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "services-transport",
      "datasetLabel": "Transporte",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "status": "ok",
      "latestPeriod": "enero 2026",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 89,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "science-rd",
      "datasetLabel": "I+D",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "status": "ok",
      "latestPeriod": "2024",
      "territoryCount": 18,
      "featureCount": 6,
      "metricCount": 108,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "science-tic",
      "datasetLabel": "TIC",
      "domainId": "ciencia",
      "domainLabel": "Ciencia y digital",
      "status": "ok",
      "latestPeriod": "Último corte disponible",
      "territoryCount": 19,
      "featureCount": 6,
      "metricCount": 114,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "agriculture",
      "datasetLabel": "Agricultura",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "status": "ok",
      "latestPeriod": "Censo Agrario 2020",
      "territoryCount": 16,
      "featureCount": 4,
      "metricCount": 64,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "water",
      "datasetLabel": "Agua",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "status": "ok",
      "latestPeriod": "2022",
      "territoryCount": 18,
      "featureCount": 4,
      "metricCount": 72,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "waste",
      "datasetLabel": "Residuos",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "status": "ok",
      "latestPeriod": "2023",
      "territoryCount": 16,
      "featureCount": 4,
      "metricCount": 64,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "environmental-accounts",
      "datasetLabel": "Cuentas ambientales",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "status": "skipped",
      "latestPeriod": "",
      "territoryCount": 0,
      "featureCount": 0,
      "metricCount": 0,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": "La lectura disponible es sectorial y no permite comparacion territorial homogénea."
    },
    {
      "datasetId": "other-environment",
      "datasetLabel": "Inversión ambiental",
      "domainId": "medioambiente",
      "domainLabel": "Medio ambiente",
      "status": "ok",
      "latestPeriod": "2023",
      "territoryCount": 17,
      "featureCount": 4,
      "metricCount": 68,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    },
    {
      "datasetId": "experimental-tourist-housing",
      "datasetLabel": "Vivienda turística experimental",
      "domainId": "servicios",
      "domainLabel": "Servicios",
      "status": "ok",
      "latestPeriod": "noviembre 2025",
      "territoryCount": 19,
      "featureCount": 5,
      "metricCount": 95,
      "warningCount": 0,
      "warnings": [],
      "error": null,
      "skipReason": null
    }
  ],
  "pipelineHealth": {
    "totalDatasets": 27,
    "skippedCount": 1,
    "okCount": 27,
    "emptyCount": 0,
    "errorCount": 0,
    "warningCount": 1,
    "issueCount": 0,
    "weakestDatasets": [
      {
        "datasetId": "demography-events",
        "datasetLabel": "Fenómenos demográficos",
        "territoryCount": 11,
        "featureCount": 6
      },
      {
        "datasetId": "agriculture",
        "datasetLabel": "Agricultura",
        "territoryCount": 16,
        "featureCount": 4
      },
      {
        "datasetId": "waste",
        "datasetLabel": "Residuos",
        "territoryCount": 16,
        "featureCount": 4
      }
    ]
  },
  "warnings": [
    "1 datasets dejaron advertencias de cobertura o reutilización.",
    "Cobertura más débil entre datasets útiles: Fenómenos demográficos (11 territorios) · Agricultura (16 territorios) · Residuos (16 territorios)."
  ],
  "observations": [
    "La foto conjunta ya permite comparar 27 fuentes distintas sobre los mismos 19 territorios, así que empiezan a verse patrones que no salen mirando una sola estadística.",
    "Cuando sube la renta por persona, también suele subir el coste laboral por trabajador. Se ve con claridad en País Vasco, Madrid y Extremadura.",
    "Cuando sube la renta por persona, también suele subir el coste laboral por hora. Se ve con claridad en País Vasco, Madrid y Navarra.",
    "Cuando sube la pobreza, también suele subir el paro. Se ve con claridad en Melilla, Ceuta y País Vasco.",
    "Cuando sube el riesgo de exclusión social, también suele subir el paro. Se ve con claridad en Melilla, Ceuta y País Vasco.",
    "Cuando sube el peso de la población extranjera, también suele subir el crecimiento reciente de la población. Se ve con claridad en Baleares, Extremadura y Comunitat Valenciana.",
    "Cuando sube la pobreza, suele bajar el coste laboral por trabajador. Se ve con claridad en País Vasco, Madrid y Extremadura.",
    "Cuando sube el aumento reciente del coste laboral, suele bajar el peso de la discapacidad. Se ve con claridad en Baleares, Cantabria y Madrid.",
    "Cuando sube el peso de las personas mayores, suele bajar el avance del empleo en los últimos 15 años. Se ve con claridad en Melilla, Asturias y Galicia.",
    "Cuando sube la renta por hogar, también suele subir el aumento del coste laboral a largo plazo. Se ve con claridad en Madrid, Navarra y Extremadura.",
    "Cuando sube la renta por persona, también suele subir el aumento del coste laboral a largo plazo. Se ve con claridad en Madrid, Murcia y Navarra.",
    "Cuando sube la renta por hogar, también suele subir el coste laboral por trabajador. Se ve con claridad en Madrid, País Vasco y Extremadura.",
    "Cuando sube el crecimiento de la población en los últimos 15 años, también suele subir el avance del empleo en los últimos 15 años. Se ve con claridad en Melilla, Asturias y Castilla y León.",
    "Ceuta se sale del dibujo medio porque aparece muy arriba en precios y abajo en demografía al mismo tiempo.",
    "Madrid se sale del dibujo medio porque aparece muy arriba en precios y muy arriba en ciencia y digital al mismo tiempo.",
    "Baleares se sale del dibujo medio porque aparece muy arriba en economía y arriba en seguridad al mismo tiempo.",
    "Canarias se sale del dibujo medio porque aparece arriba en servicios y abajo en medio ambiente al mismo tiempo.",
    "Melilla se sale del dibujo medio porque aparece arriba en seguridad y arriba en bienestar al mismo tiempo.",
    "País Vasco se sale del dibujo medio porque aparece abajo en seguridad y arriba en ciencia y digital al mismo tiempo.",
    "Extremadura se sale del dibujo medio porque aparece muy abajo en ciencia y digital y arriba en seguridad al mismo tiempo.",
    "Navarra se sale del dibujo medio porque aparece muy arriba en ciencia y digital y arriba en mercado laboral al mismo tiempo.",
    "Galicia se sale del dibujo medio porque aparece abajo en seguridad y abajo en precios al mismo tiempo.",
    "Cataluña se sale del dibujo medio porque aparece muy abajo en seguridad y arriba en ciencia y digital al mismo tiempo.",
    "El gran corte del mapa separa territorios con más esperanza de vida de los hombres, esperanza de vida total y empleo de otros donde pesan más pobreza, paro y riesgo de exclusión social.",
    "Otro corte distinto separa lugares con más presión de precios de la vivienda, crecimiento de la población en los últimos 15 años y avance del empleo en los últimos 15 años de otros donde pesan más peso de las personas mayores, distancia entre mayores y jóvenes y rural %.",
    "Asturias, Cantabria, Castilla-La Mancha, Castilla y León, Extremadura y Galicia forman un grupo reconocible dentro del mapa común: al cruzar todos los temas, se parecen más entre sí que al resto.",
    "Baleares, Canarias, Cataluña, Comunitat Valenciana y Madrid forman un grupo reconocible dentro del mapa común: al cruzar todos los temas, se parecen más entre sí que al resto.",
    "Andalucía, Ceuta, Melilla y Murcia forman un grupo reconocible dentro del mapa común: al cruzar todos los temas, se parecen más entre sí que al resto.",
    "Aragón, Navarra, País Vasco y La Rioja forman un grupo reconocible dentro del mapa común: al cruzar todos los temas, se parecen más entre sí que al resto.",
    "Madrid, Extremadura y País Vasco aparecen una y otra vez en las relaciones más claras del conjunto, así que su perfil pesa mucho en la historia general del mapa."
  ],
  "strongestRelation": {
    "id": "living-conditions.incomeCurrent__labor-costs.totalCurrent",
    "leftFeatureId": "living-conditions.incomeCurrent",
    "rightFeatureId": "labor-costs.totalCurrent",
    "leftDatasetId": "living-conditions",
    "rightDatasetId": "labor-costs",
    "leftDomainId": "bienestar",
    "rightDomainId": "trabajo",
    "leftLabel": "Condiciones de vida · Renta UC",
    "rightLabel": "Costes laborales · Coste",
    "leftMetricLabel": "Renta UC",
    "rightMetricLabel": "Coste",
    "leftDomainLabel": "Bienestar",
    "rightDomainLabel": "Mercado laboral",
    "xLabel": "Renta por persona (valor)",
    "yLabel": "Coste laboral por trabajador (€)",
    "correlation": 0.9460784313725491,
    "direction": "positive",
    "strengthLabel": "muy fuerte",
    "strengthCopy": "muy fuerte y positiva",
    "sampleSize": 17,
    "xDigits": 0,
    "yDigits": 2,
    "digits": 2,
    "points": [
      {
        "territoryId": "pais-vasco",
        "label": "País Vasco",
        "x": 28762,
        "y": 3848.71,
        "xz": 2.0065463820299163,
        "yz": 1.6492881081867075
      },
      {
        "territoryId": "madrid",
        "label": "Madrid, Comunidad de",
        "x": 27136,
        "y": 4058.71,
        "xz": 1.4505847616851935,
        "yz": 2.227519672136008
      },
      {
        "territoryId": "navarra",
        "label": "Navarra, Comunidad Foral de",
        "x": 26752,
        "y": 3748.21,
        "xz": 1.3192875524524912,
        "yz": 1.3725630025823992
      },
      {
        "territoryId": "cataluna",
        "label": "Cataluña",
        "x": 25424,
        "y": 3590.14,
        "xz": 0.8652180371893964,
        "yz": 0.9373198439468465
      },
      {
        "territoryId": "balears",
        "label": "Balears, Illes",
        "x": 24811,
        "y": 3481.94,
        "xz": 0.6556211901590672,
        "yz": 0.6393929143310644
      },
      {
        "territoryId": "aragon",
        "label": "Aragón",
        "x": 24297,
        "y": 3279.78,
        "xz": 0.47987440488404404,
        "yz": 0.08274866210253784
      },
      {
        "territoryId": "asturias",
        "label": "Asturias, Principado de",
        "x": 23536,
        "y": 3236.05,
        "xz": 0.21967342512861088,
        "yz": -0.03766117738080948
      },
      {
        "territoryId": "cantabria",
        "label": "Cantabria",
        "x": 23087,
        "y": 3137.14,
        "xz": 0.06615142787474822,
        "yz": -0.310008244000931
      },
      {
        "territoryId": "galicia",
        "label": "Galicia",
        "x": 22633,
        "y": 3039.63,
        "xz": -0.08908016845766524,
        "yz": -0.5785004335280557
      },
      {
        "territoryId": "la-rioja",
        "label": "Rioja, La",
        "x": 22511,
        "y": 3244.86,
        "xz": -0.13079438597430498,
        "yz": -0.013402986531317534
      },
      {
        "territoryId": "castilla-y-leon",
        "label": "Castilla y León",
        "x": 21985,
        "y": 3087.99,
        "xz": -0.3106442090378501,
        "yz": -0.4453419648014462
      },
      {
        "territoryId": "canarias",
        "label": "Canarias",
        "x": 20899,
        "y": 2805.01,
        "xz": -0.6819691288990858,
        "yz": -1.2245227646413173
      },
      {
        "territoryId": "comunitat-valenciana",
        "label": "Comunitat Valenciana",
        "x": 20584,
        "y": 2984.48,
        "xz": -0.7896738708477868,
        "yz": -0.7303550561556938
      },
      {
        "territoryId": "castilla-la-mancha",
        "label": "Castilla - La Mancha",
        "x": 19709,
        "y": 2989.51,
        "xz": -1.0888537095941784,
        "yz": -0.7165050334572886
      },
      {
        "territoryId": "andalucia",
        "label": "Andalucía",
        "x": 19292,
        "y": 2988.2,
        "xz": -1.2314342727453158,
        "yz": -0.7201120970228782
      },
      {
        "territoryId": "murcia",
        "label": "Murcia, Región de",
        "x": 18920,
        "y": 2968.61,
        "xz": -1.358628444189496,
        "yz": -0.7740528414884336
      },
      {
        "territoryId": "extremadura",
        "label": "Extremadura",
        "x": 18852,
        "y": 2756.4,
        "xz": -1.3818789916577872,
        "yz": -1.3583696042773914
      }
    ],
    "supportTerritories": [
      {
        "label": "País Vasco",
        "score": 6.04926013514068,
        "mode": "alto-alto"
      },
      {
        "label": "Madrid, Comunidad de",
        "score": 5.942356728175189,
        "mode": "alto-alto"
      },
      {
        "label": "Extremadura",
        "score": 2.5718636341243237,
        "mode": "bajo-bajo"
      },
      {
        "label": "Navarra, Comunidad Foral de",
        "score": 2.4372086047527786,
        "mode": "alto-alto"
      }
    ]
  },
  "strongestPositive": {
    "id": "living-conditions.incomeCurrent__labor-costs.totalCurrent",
    "leftFeatureId": "living-conditions.incomeCurrent",
    "rightFeatureId": "labor-costs.totalCurrent",
    "leftDatasetId": "living-conditions",
    "rightDatasetId": "labor-costs",
    "leftDomainId": "bienestar",
    "rightDomainId": "trabajo",
    "leftLabel": "Condiciones de vida · Renta UC",
    "rightLabel": "Costes laborales · Coste",
    "leftMetricLabel": "Renta UC",
    "rightMetricLabel": "Coste",
    "leftDomainLabel": "Bienestar",
    "rightDomainLabel": "Mercado laboral",
    "xLabel": "Renta por persona (valor)",
    "yLabel": "Coste laboral por trabajador (€)",
    "correlation": 0.9460784313725491,
    "direction": "positive",
    "strengthLabel": "muy fuerte",
    "strengthCopy": "muy fuerte y positiva",
    "sampleSize": 17,
    "xDigits": 0,
    "yDigits": 2,
    "digits": 2,
    "points": [
      {
        "territoryId": "pais-vasco",
        "label": "País Vasco",
        "x": 28762,
        "y": 3848.71,
        "xz": 2.0065463820299163,
        "yz": 1.6492881081867075
      },
      {
        "territoryId": "madrid",
        "label": "Madrid, Comunidad de",
        "x": 27136,
        "y": 4058.71,
        "xz": 1.4505847616851935,
        "yz": 2.227519672136008
      },
      {
        "territoryId": "navarra",
        "label": "Navarra, Comunidad Foral de",
        "x": 26752,
        "y": 3748.21,
        "xz": 1.3192875524524912,
        "yz": 1.3725630025823992
      },
      {
        "territoryId": "cataluna",
        "label": "Cataluña",
        "x": 25424,
        "y": 3590.14,
        "xz": 0.8652180371893964,
        "yz": 0.9373198439468465
      },
      {
        "territoryId": "balears",
        "label": "Balears, Illes",
        "x": 24811,
        "y": 3481.94,
        "xz": 0.6556211901590672,
        "yz": 0.6393929143310644
      },
      {
        "territoryId": "aragon",
        "label": "Aragón",
        "x": 24297,
        "y": 3279.78,
        "xz": 0.47987440488404404,
        "yz": 0.08274866210253784
      },
      {
        "territoryId": "asturias",
        "label": "Asturias, Principado de",
        "x": 23536,
        "y": 3236.05,
        "xz": 0.21967342512861088,
        "yz": -0.03766117738080948
      },
      {
        "territoryId": "cantabria",
        "label": "Cantabria",
        "x": 23087,
        "y": 3137.14,
        "xz": 0.06615142787474822,
        "yz": -0.310008244000931
      },
      {
        "territoryId": "galicia",
        "label": "Galicia",
        "x": 22633,
        "y": 3039.63,
        "xz": -0.08908016845766524,
        "yz": -0.5785004335280557
      },
      {
        "territoryId": "la-rioja",
        "label": "Rioja, La",
        "x": 22511,
        "y": 3244.86,
        "xz": -0.13079438597430498,
        "yz": -0.013402986531317534
      },
      {
        "territoryId": "castilla-y-leon",
        "label": "Castilla y León",
        "x": 21985,
        "y": 3087.99,
        "xz": -0.3106442090378501,
        "yz": -0.4453419648014462
      },
      {
        "territoryId": "canarias",
        "label": "Canarias",
        "x": 20899,
        "y": 2805.01,
        "xz": -0.6819691288990858,
        "yz": -1.2245227646413173
      },
      {
        "territoryId": "comunitat-valenciana",
        "label": "Comunitat Valenciana",
        "x": 20584,
        "y": 2984.48,
        "xz": -0.7896738708477868,
        "yz": -0.7303550561556938
      },
      {
        "territoryId": "castilla-la-mancha",
        "label": "Castilla - La Mancha",
        "x": 19709,
        "y": 2989.51,
        "xz": -1.0888537095941784,
        "yz": -0.7165050334572886
      },
      {
        "territoryId": "andalucia",
        "label": "Andalucía",
        "x": 19292,
        "y": 2988.2,
        "xz": -1.2314342727453158,
        "yz": -0.7201120970228782
      },
      {
        "territoryId": "murcia",
        "label": "Murcia, Región de",
        "x": 18920,
        "y": 2968.61,
        "xz": -1.358628444189496,
        "yz": -0.7740528414884336
      },
      {
        "territoryId": "extremadura",
        "label": "Extremadura",
        "x": 18852,
        "y": 2756.4,
        "xz": -1.3818789916577872,
        "yz": -1.3583696042773914
      }
    ],
    "supportTerritories": [
      {
        "label": "País Vasco",
        "score": 6.04926013514068,
        "mode": "alto-alto"
      },
      {
        "label": "Madrid, Comunidad de",
        "score": 5.942356728175189,
        "mode": "alto-alto"
      },
      {
        "label": "Extremadura",
        "score": 2.5718636341243237,
        "mode": "bajo-bajo"
      },
      {
        "label": "Navarra, Comunidad Foral de",
        "score": 2.4372086047527786,
        "mode": "alto-alto"
      }
    ]
  },
  "strongestNegative": {
    "id": "living-conditions.povertyCurrent__labor-costs.totalCurrent",
    "leftFeatureId": "living-conditions.povertyCurrent",
    "rightFeatureId": "labor-costs.totalCurrent",
    "leftDatasetId": "living-conditions",
    "rightDatasetId": "labor-costs",
    "leftDomainId": "bienestar",
    "rightDomainId": "trabajo",
    "leftLabel": "Condiciones de vida · Pobreza",
    "rightLabel": "Costes laborales · Coste",
    "leftMetricLabel": "Pobreza",
    "rightMetricLabel": "Coste",
    "leftDomainLabel": "Bienestar",
    "rightDomainLabel": "Mercado laboral",
    "xLabel": "Riesgo de pobreza (%)",
    "yLabel": "Coste laboral por trabajador (€)",
    "correlation": -0.8823529411764707,
    "direction": "negative",
    "strengthLabel": "muy fuerte",
    "strengthCopy": "muy fuerte y inversa",
    "sampleSize": 17,
    "xDigits": 1,
    "yDigits": 2,
    "digits": 2,
    "points": [
      {
        "territoryId": "pais-vasco",
        "label": "País Vasco",
        "x": 9.3,
        "y": 3848.71,
        "xz": -1.525476918610913,
        "yz": 1.6492881081867075
      },
      {
        "territoryId": "madrid",
        "label": "Madrid, Comunidad de",
        "x": 12.7,
        "y": 4058.71,
        "xz": -0.961713709559054,
        "yz": 2.227519672136008
      },
      {
        "territoryId": "navarra",
        "label": "Navarra, Comunidad Foral de",
        "x": 12.3,
        "y": 3748.21,
        "xz": -1.0280387929769195,
        "yz": 1.3725630025823992
      },
      {
        "territoryId": "cataluna",
        "label": "Cataluña",
        "x": 14.3,
        "y": 3590.14,
        "xz": -0.6964133758875907,
        "yz": 0.9373198439468465
      },
      {
        "territoryId": "balears",
        "label": "Balears, Illes",
        "x": 11.6,
        "y": 3481.94,
        "xz": -1.144107688958185,
        "yz": 0.6393929143310644
      },
      {
        "territoryId": "aragon",
        "label": "Aragón",
        "x": 13.6,
        "y": 3279.78,
        "xz": -0.8124822718688559,
        "yz": 0.08274866210253784
      },
      {
        "territoryId": "asturias",
        "label": "Asturias, Principado de",
        "x": 17.2,
        "y": 3236.05,
        "xz": -0.21555652110806392,
        "yz": -0.03766117738080948
      },
      {
        "territoryId": "cantabria",
        "label": "Cantabria",
        "x": 13.9,
        "y": 3137.14,
        "xz": -0.7627384593054565,
        "yz": -0.310008244000931
      },
      {
        "territoryId": "galicia",
        "label": "Galicia",
        "x": 16,
        "y": 3039.63,
        "xz": -0.41453177136166114,
        "yz": -0.5785004335280557
      },
      {
        "territoryId": "la-rioja",
        "label": "Rioja, La",
        "x": 18.4,
        "y": 3244.86,
        "xz": -0.01658127085446668,
        "yz": -0.013402986531317534
      },
      {
        "territoryId": "castilla-y-leon",
        "label": "Castilla y León",
        "x": 19.8,
        "y": 3087.99,
        "xz": 0.21555652110806392,
        "yz": -0.4453419648014462
      },
      {
        "territoryId": "canarias",
        "label": "Canarias",
        "x": 22.9,
        "y": 2805.01,
        "xz": 0.7295759175965234,
        "yz": -1.2245227646413173
      },
      {
        "territoryId": "comunitat-valenciana",
        "label": "Comunitat Valenciana",
        "x": 26,
        "y": 2984.48,
        "xz": 1.2435953140849834,
        "yz": -0.7303550561556938
      },
      {
        "territoryId": "castilla-la-mancha",
        "label": "Castilla - La Mancha",
        "x": 25.9,
        "y": 2989.51,
        "xz": 1.2270140432305168,
        "yz": -0.7165050334572886
      },
      {
        "territoryId": "andalucia",
        "label": "Andalucía",
        "x": 27.7,
        "y": 2988.2,
        "xz": 1.525476918610913,
        "yz": -0.7201120970228782
      },
      {
        "territoryId": "murcia",
        "label": "Murcia, Región de",
        "x": 26.7,
        "y": 2968.61,
        "xz": 1.3596642100662484,
        "yz": -0.7740528414884336
      },
      {
        "territoryId": "extremadura",
        "label": "Extremadura",
        "x": 26.2,
        "y": 2756.4,
        "xz": 1.2767578557939163,
        "yz": -1.3583696042773914
      }
    ],
    "supportTerritories": [
      {
        "label": "País Vasco",
        "score": 3.9937765285956806,
        "mode": "bajo-alto"
      },
      {
        "label": "Madrid, Comunidad de",
        "score": 3.416045611429177,
        "mode": "bajo-alto"
      },
      {
        "label": "Extremadura",
        "score": 2.2850627185194483,
        "mode": "alto-bajo"
      },
      {
        "label": "Navarra, Comunidad Foral de",
        "score": 1.6936821961654454,
        "mode": "bajo-alto"
      }
    ]
  },
  "relations": [
    {
      "id": "living-conditions.incomeCurrent__labor-costs.totalCurrent",
      "leftFeatureId": "living-conditions.incomeCurrent",
      "rightFeatureId": "labor-costs.totalCurrent",
      "leftDatasetId": "living-conditions",
      "rightDatasetId": "labor-costs",
      "leftDomainId": "bienestar",
      "rightDomainId": "trabajo",
      "leftLabel": "Condiciones de vida · Renta UC",
      "rightLabel": "Costes laborales · Coste",
      "leftMetricLabel": "Renta UC",
      "rightMetricLabel": "Coste",
      "leftDomainLabel": "Bienestar",
      "rightDomainLabel": "Mercado laboral",
      "xLabel": "Renta por persona (valor)",
      "yLabel": "Coste laboral por trabajador (€)",
      "correlation": 0.9460784313725491,
      "direction": "positive",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y positiva",
      "sampleSize": 17,
      "xDigits": 0,
      "yDigits": 2,
      "digits": 2,
      "points": [
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 28762,
          "y": 3848.71,
          "xz": 2.0065463820299163,
          "yz": 1.6492881081867075
        },
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 27136,
          "y": 4058.71,
          "xz": 1.4505847616851935,
          "yz": 2.227519672136008
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 26752,
          "y": 3748.21,
          "xz": 1.3192875524524912,
          "yz": 1.3725630025823992
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 25424,
          "y": 3590.14,
          "xz": 0.8652180371893964,
          "yz": 0.9373198439468465
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 24811,
          "y": 3481.94,
          "xz": 0.6556211901590672,
          "yz": 0.6393929143310644
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 24297,
          "y": 3279.78,
          "xz": 0.47987440488404404,
          "yz": 0.08274866210253784
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": 23536,
          "y": 3236.05,
          "xz": 0.21967342512861088,
          "yz": -0.03766117738080948
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 23087,
          "y": 3137.14,
          "xz": 0.06615142787474822,
          "yz": -0.310008244000931
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": 22633,
          "y": 3039.63,
          "xz": -0.08908016845766524,
          "yz": -0.5785004335280557
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 22511,
          "y": 3244.86,
          "xz": -0.13079438597430498,
          "yz": -0.013402986531317534
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": 21985,
          "y": 3087.99,
          "xz": -0.3106442090378501,
          "yz": -0.4453419648014462
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 20899,
          "y": 2805.01,
          "xz": -0.6819691288990858,
          "yz": -1.2245227646413173
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 20584,
          "y": 2984.48,
          "xz": -0.7896738708477868,
          "yz": -0.7303550561556938
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 19709,
          "y": 2989.51,
          "xz": -1.0888537095941784,
          "yz": -0.7165050334572886
        },
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 19292,
          "y": 2988.2,
          "xz": -1.2314342727453158,
          "yz": -0.7201120970228782
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 18920,
          "y": 2968.61,
          "xz": -1.358628444189496,
          "yz": -0.7740528414884336
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": 18852,
          "y": 2756.4,
          "xz": -1.3818789916577872,
          "yz": -1.3583696042773914
        }
      ],
      "supportTerritories": [
        {
          "label": "País Vasco",
          "score": 6.04926013514068,
          "mode": "alto-alto"
        },
        {
          "label": "Madrid, Comunidad de",
          "score": 5.942356728175189,
          "mode": "alto-alto"
        },
        {
          "label": "Extremadura",
          "score": 2.5718636341243237,
          "mode": "bajo-bajo"
        },
        {
          "label": "Navarra, Comunidad Foral de",
          "score": 2.4372086047527786,
          "mode": "alto-alto"
        }
      ]
    },
    {
      "id": "living-conditions.incomeCurrent__labor-costs.hourCurrent",
      "leftFeatureId": "living-conditions.incomeCurrent",
      "rightFeatureId": "labor-costs.hourCurrent",
      "leftDatasetId": "living-conditions",
      "rightDatasetId": "labor-costs",
      "leftDomainId": "bienestar",
      "rightDomainId": "trabajo",
      "leftLabel": "Condiciones de vida · Renta UC",
      "rightLabel": "Costes laborales · Hora",
      "leftMetricLabel": "Renta UC",
      "rightMetricLabel": "Hora",
      "leftDomainLabel": "Bienestar",
      "rightDomainLabel": "Mercado laboral",
      "xLabel": "Renta por persona (valor)",
      "yLabel": "Coste laboral por hora (€)",
      "correlation": 0.9338235294117648,
      "direction": "positive",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y positiva",
      "sampleSize": 17,
      "xDigits": 0,
      "yDigits": 2,
      "digits": 2,
      "points": [
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 28762,
          "y": 31.28,
          "xz": 2.0065463820299163,
          "yz": 1.9630362434153115
        },
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 27136,
          "y": 30.73,
          "xz": 1.4505847616851935,
          "yz": 1.7668794744088652
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 26752,
          "y": 30.15,
          "xz": 1.3192875524524912,
          "yz": 1.560023245274794
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 25424,
          "y": 28,
          "xz": 0.8652180371893964,
          "yz": 0.7932286027950506
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 24811,
          "y": 26.41,
          "xz": 0.6556211901590672,
          "yz": 0.22615721603096098
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 24297,
          "y": 26.09,
          "xz": 0.47987440488404404,
          "yz": 0.11202964133630132
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": 23536,
          "y": 27.33,
          "xz": 0.21967342512861088,
          "yz": 0.5542739932781066
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 23087,
          "y": 25.18,
          "xz": 0.06615142787474822,
          "yz": -0.21252064920163685
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": 22633,
          "y": 24.39,
          "xz": -0.08908016845766524,
          "yz": -0.4942730992290773
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 22511,
          "y": 25.68,
          "xz": -0.13079438597430498,
          "yz": -0.03419631374123129
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": 21985,
          "y": 24.89,
          "xz": -0.3106442090378501,
          "yz": -0.31594876376867176
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 20899,
          "y": 22.01,
          "xz": -0.6819691288990858,
          "yz": -1.3430969360206075
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 20584,
          "y": 23.76,
          "xz": -0.7896738708477868,
          "yz": -0.7189617619091879
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 19709,
          "y": 22.85,
          "xz": -1.0888537095941784,
          "yz": -1.0435120524471262
        },
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 19292,
          "y": 23.43,
          "xz": -1.2314342727453158,
          "yz": -0.8366558233130563
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 18920,
          "y": 23.74,
          "xz": -1.358628444189496,
          "yz": -0.7260947353276053
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": 18852,
          "y": 22.27,
          "xz": -1.3818789916577872,
          "yz": -1.2503682815811972
        }
      ],
      "supportTerritories": [
        {
          "label": "País Vasco",
          "score": 7.817940691783433,
          "mode": "alto-alto"
        },
        {
          "label": "Madrid, Comunidad de",
          "score": 4.123193998364017,
          "mode": "alto-alto"
        },
        {
          "label": "Navarra, Comunidad Foral de",
          "score": 2.962982488367735,
          "mode": "alto-alto"
        },
        {
          "label": "Extremadura",
          "score": 2.274074307240498,
          "mode": "bajo-bajo"
        }
      ]
    },
    {
      "id": "living-conditions.povertyCurrent__labor-activity.unemploymentCurrent",
      "leftFeatureId": "living-conditions.povertyCurrent",
      "rightFeatureId": "labor-activity.unemploymentCurrent",
      "leftDatasetId": "living-conditions",
      "rightDatasetId": "labor-activity",
      "leftDomainId": "bienestar",
      "rightDomainId": "trabajo",
      "leftLabel": "Condiciones de vida · Pobreza",
      "rightLabel": "Actividad, empleo y paro · Paro",
      "leftMetricLabel": "Pobreza",
      "rightMetricLabel": "Paro",
      "leftDomainLabel": "Bienestar",
      "rightDomainLabel": "Mercado laboral",
      "xLabel": "Riesgo de pobreza (%)",
      "yLabel": "Tasa de paro (%)",
      "correlation": 0.907017543859649,
      "direction": "positive",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y positiva",
      "sampleSize": 19,
      "xDigits": 1,
      "yDigits": 1,
      "digits": 1,
      "points": [
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 9.3,
          "y": 7.5,
          "xz": -1.356082202258214,
          "yz": -0.7189401260599737
        },
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 12.7,
          "y": 7.04,
          "xz": -0.9469140085829193,
          "yz": -0.8185049605040264
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 12.3,
          "y": 8.1,
          "xz": -0.9950514431329538,
          "yz": -0.5890729506981659
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 14.3,
          "y": 8.24,
          "xz": -0.7543642703827803,
          "yz": -0.5587706097804106
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 11.6,
          "y": 7.8,
          "xz": -1.0792919535955146,
          "yz": -0.6540065383790697
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 13.6,
          "y": 7.7,
          "xz": -0.8386047808453412,
          "yz": -0.6756510676060377
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": 17.2,
          "y": 8.42,
          "xz": -0.405367869895029,
          "yz": -0.5198104571718682
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 13.9,
          "y": 6.77,
          "xz": -0.802501704932815,
          "yz": -0.8769451894168401
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": 16,
          "y": 8.26,
          "xz": -0.549780173545133,
          "yz": -0.554441703935017
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 18.4,
          "y": 8,
          "xz": -0.260955566244925,
          "yz": -0.6107174799251338
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": 19.8,
          "y": 8.36,
          "xz": -0.0924745453198033,
          "yz": -0.5327971747080491
        },
        {
          "territoryId": "ceuta",
          "label": "Ceuta",
          "x": 37,
          "y": 22.21,
          "xz": 1.9774351403316883,
          "yz": 2.4649701232270167
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 22.9,
          "y": 12.63,
          "xz": 0.2805905724429653,
          "yz": 0.391424223283484
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 26,
          "y": 10.39,
          "xz": 0.6536556902057343,
          "yz": -0.09341323140059886
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 25.9,
          "y": 12.05,
          "xz": 0.6416213315682255,
          "yz": 0.2658859537670697
        },
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 27.7,
          "y": 14.66,
          "xz": 0.8582397870433818,
          "yz": 0.8308081665909339
        },
        {
          "territoryId": "melilla",
          "label": "Melilla",
          "x": 39.3,
          "y": 23,
          "xz": 2.2542253889943877,
          "yz": 2.6359619041200637
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 26.7,
          "y": 11.06,
          "xz": 0.737896200668295,
          "yz": 0.05160511442008661
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": 26.2,
          "y": 13.42,
          "xz": 0.6777244074807516,
          "yz": 0.5624160041765309
        }
      ],
      "supportTerritories": [
        {
          "label": "Melilla",
          "score": 14.528874200781619,
          "mode": "alto-alto"
        },
        {
          "label": "Ceuta",
          "score": 10.826849172592512,
          "mode": "alto-alto"
        },
        {
          "label": "País Vasco",
          "score": 1.0115131154497614,
          "mode": "bajo-bajo"
        },
        {
          "label": "Madrid, Comunidad de",
          "score": 0.6841473519395811,
          "mode": "bajo-bajo"
        }
      ]
    },
    {
      "id": "living-conditions.aropeCurrent__labor-activity.unemploymentCurrent",
      "leftFeatureId": "living-conditions.aropeCurrent",
      "rightFeatureId": "labor-activity.unemploymentCurrent",
      "leftDatasetId": "living-conditions",
      "rightDatasetId": "labor-activity",
      "leftDomainId": "bienestar",
      "rightDomainId": "trabajo",
      "leftLabel": "Condiciones de vida · AROPE",
      "rightLabel": "Actividad, empleo y paro · Paro",
      "leftMetricLabel": "AROPE",
      "rightMetricLabel": "Paro",
      "leftDomainLabel": "Bienestar",
      "rightDomainLabel": "Mercado laboral",
      "xLabel": "AROPE (%)",
      "yLabel": "Tasa de paro (%)",
      "correlation": 0.9035087719298244,
      "direction": "positive",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y positiva",
      "sampleSize": 19,
      "xDigits": 1,
      "yDigits": 1,
      "digits": 1,
      "points": [
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 14.7,
          "y": 7.5,
          "xz": -1.361371554194599,
          "yz": -0.7189401260599737
        },
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 19.4,
          "y": 7.04,
          "xz": -0.7972393973984148,
          "yz": -0.8185049605040264
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 16.5,
          "y": 8.1,
          "xz": -1.145320940953507,
          "yz": -0.5890729506981659
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 21.3,
          "y": 8.24,
          "xz": -0.5691859723105952,
          "yz": -0.5587706097804106
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 15.2,
          "y": 7.8,
          "xz": -1.3013574949609625,
          "yz": -0.6540065383790697
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 19.1,
          "y": 7.7,
          "xz": -0.8332478329385964,
          "yz": -0.6756510676060377
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": 22.4,
          "y": 8.42,
          "xz": -0.4371550419965949,
          "yz": -0.5198104571718682
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 19.2,
          "y": 6.77,
          "xz": -0.8212450210918693,
          "yz": -0.8769451894168401
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": 22.1,
          "y": 8.26,
          "xz": -0.4731634775367765,
          "yz": -0.554441703935017
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 22.8,
          "y": 8,
          "xz": -0.3891437946096853,
          "yz": -0.6107174799251338
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": 24.1,
          "y": 8.36,
          "xz": -0.23310724060222995,
          "yz": -0.5327971747080491
        },
        {
          "territoryId": "ceuta",
          "label": "Ceuta",
          "x": 40.8,
          "y": 22.21,
          "xz": 1.7713623378012333,
          "yz": 2.4649701232270167
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 31.2,
          "y": 12.63,
          "xz": 0.6190924005154101,
          "yz": 0.391424223283484
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 30.7,
          "y": 10.39,
          "xz": 0.5590783412817735,
          "yz": -0.09341323140059886
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 34,
          "y": 12.05,
          "xz": 0.9551711322237754,
          "yz": 0.2658859537670697
        },
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 34.7,
          "y": 14.66,
          "xz": 1.039190815150867,
          "yz": 0.8308081665909339
        },
        {
          "territoryId": "melilla",
          "label": "Melilla",
          "x": 43.7,
          "y": 23,
          "xz": 2.1194438813563266,
          "yz": 2.6359619041200637
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 32.5,
          "y": 11.06,
          "xz": 0.7751289545228655,
          "yz": 0.05160511442008661
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": 30.4,
          "y": 13.42,
          "xz": 0.5230699057415914,
          "yz": 0.5624160041765309
        }
      ],
      "supportTerritories": [
        {
          "label": "Melilla",
          "score": 13.283687105853517,
          "mode": "alto-alto"
        },
        {
          "label": "Ceuta",
          "score": 9.248666219986191,
          "mode": "alto-alto"
        },
        {
          "label": "País Vasco",
          "score": 1.01804694994739,
          "mode": "bajo-bajo"
        },
        {
          "label": "Balears, Illes",
          "score": 0.8321015572037279,
          "mode": "bajo-bajo"
        }
      ]
    },
    {
      "id": "demography-padron.foreignShare__demography-census.populationDeltaPct",
      "leftFeatureId": "demography-padron.foreignShare",
      "rightFeatureId": "demography-census.populationDeltaPct",
      "leftDatasetId": "demography-padron",
      "rightDatasetId": "demography-census",
      "leftDomainId": "demografia",
      "rightDomainId": "demografia",
      "leftLabel": "Padrón · Extranj. %",
      "rightLabel": "Censos · Población Δ %",
      "leftMetricLabel": "Extranj. %",
      "rightMetricLabel": "Población Δ %",
      "leftDomainLabel": "Demografía",
      "rightDomainLabel": "Demografía",
      "xLabel": "Peso de población extranjera (%)",
      "yLabel": "Cambio reciente de población (%)",
      "correlation": 0.8912280701754384,
      "direction": "positive",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y positiva",
      "sampleSize": 19,
      "xDigits": 1,
      "yDigits": 1,
      "digits": 1,
      "points": [
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 8.72,
          "y": 2.2617965011330723,
          "xz": -0.40739550509210165,
          "yz": -0.1480628034380502
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 16.32,
          "y": 4.828838993452308,
          "xz": 1.2982557252732045,
          "yz": 1.0230030576391484
        },
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 14.07,
          "y": 5.756900919329714,
          "xz": 0.7932931899676863,
          "yz": 1.4463780666670203
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 15.39,
          "y": 7.049669972499532,
          "xz": 1.0895378773469238,
          "yz": 2.036129778589987
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": 4.41,
          "y": 0.6138959749490209,
          "xz": -1.3746792949440056,
          "yz": -0.8998228753649414
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": 6.18,
          "y": 0.6707129689760739,
          "xz": -0.9774421005036648,
          "yz": -0.8739033815376321
        },
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 8.36,
          "y": 1.342973152287684,
          "xz": -0.4881895107409849,
          "yz": -0.5672232417295597
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 13.25,
          "y": 3.6688750961483727,
          "xz": 0.6092623993230084,
          "yz": 0.49383607879906183
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 9.42,
          "y": 3.599162974024417,
          "xz": -0.2502960496637184,
          "yz": 0.46203392259523035
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 14.8,
          "y": 4.525518695839174,
          "xz": 0.9571254792001433,
          "yz": 0.8846305739076467
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 12.42,
          "y": 2.4537928942638483,
          "xz": 0.4229873307436394,
          "yz": -0.06047546426538506
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 18.87,
          "y": 5.613330910965287,
          "xz": 1.8705465986194587,
          "yz": 1.380882487231462
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": 3.33,
          "y": -0.7809644736990878,
          "xz": -1.6170613118906545,
          "yz": -1.5361479293000002
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": 4.54,
          "y": 0.2974952500550922,
          "xz": -1.3455036817930204,
          "yz": -1.0441625535946542
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 11.06,
          "y": 3.296215288686953,
          "xz": 0.11776553162563734,
          "yz": 0.323831421837038
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 6.36,
          "y": 1.5246926671090537,
          "xz": -0.9370450976792232,
          "yz": -0.4843241386817736
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 13.05,
          "y": 2.3036901616558785,
          "xz": 0.5643768406291847,
          "yz": -0.12895122434241488
        },
        {
          "territoryId": "melilla",
          "label": "Melilla",
          "x": 13.71,
          "y": 0.7137073452863001,
          "xz": 0.7124991843188034,
          "yz": -0.8542896640141162
        },
        {
          "territoryId": "ceuta",
          "label": "Ceuta",
          "x": 5.91,
          "y": -0.5994932854373142,
          "xz": -1.0380376047403268,
          "yz": -1.453362110998069
        }
      ],
      "supportTerritories": [
        {
          "label": "Balears, Illes",
          "score": 4.1992288573014465,
          "mode": "alto-alto"
        },
        {
          "label": "Extremadura",
          "score": 3.9163574330396558,
          "mode": "bajo-bajo"
        },
        {
          "label": "Comunitat Valenciana",
          "score": 3.4670538852531005,
          "mode": "alto-alto"
        },
        {
          "label": "Ceuta",
          "score": 1.87931826977068,
          "mode": "bajo-bajo"
        }
      ]
    },
    {
      "id": "living-conditions.povertyCurrent__labor-costs.totalCurrent",
      "leftFeatureId": "living-conditions.povertyCurrent",
      "rightFeatureId": "labor-costs.totalCurrent",
      "leftDatasetId": "living-conditions",
      "rightDatasetId": "labor-costs",
      "leftDomainId": "bienestar",
      "rightDomainId": "trabajo",
      "leftLabel": "Condiciones de vida · Pobreza",
      "rightLabel": "Costes laborales · Coste",
      "leftMetricLabel": "Pobreza",
      "rightMetricLabel": "Coste",
      "leftDomainLabel": "Bienestar",
      "rightDomainLabel": "Mercado laboral",
      "xLabel": "Riesgo de pobreza (%)",
      "yLabel": "Coste laboral por trabajador (€)",
      "correlation": -0.8823529411764707,
      "direction": "negative",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y inversa",
      "sampleSize": 17,
      "xDigits": 1,
      "yDigits": 2,
      "digits": 2,
      "points": [
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 9.3,
          "y": 3848.71,
          "xz": -1.525476918610913,
          "yz": 1.6492881081867075
        },
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 12.7,
          "y": 4058.71,
          "xz": -0.961713709559054,
          "yz": 2.227519672136008
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 12.3,
          "y": 3748.21,
          "xz": -1.0280387929769195,
          "yz": 1.3725630025823992
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 14.3,
          "y": 3590.14,
          "xz": -0.6964133758875907,
          "yz": 0.9373198439468465
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 11.6,
          "y": 3481.94,
          "xz": -1.144107688958185,
          "yz": 0.6393929143310644
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 13.6,
          "y": 3279.78,
          "xz": -0.8124822718688559,
          "yz": 0.08274866210253784
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": 17.2,
          "y": 3236.05,
          "xz": -0.21555652110806392,
          "yz": -0.03766117738080948
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 13.9,
          "y": 3137.14,
          "xz": -0.7627384593054565,
          "yz": -0.310008244000931
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": 16,
          "y": 3039.63,
          "xz": -0.41453177136166114,
          "yz": -0.5785004335280557
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 18.4,
          "y": 3244.86,
          "xz": -0.01658127085446668,
          "yz": -0.013402986531317534
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": 19.8,
          "y": 3087.99,
          "xz": 0.21555652110806392,
          "yz": -0.4453419648014462
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 22.9,
          "y": 2805.01,
          "xz": 0.7295759175965234,
          "yz": -1.2245227646413173
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 26,
          "y": 2984.48,
          "xz": 1.2435953140849834,
          "yz": -0.7303550561556938
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 25.9,
          "y": 2989.51,
          "xz": 1.2270140432305168,
          "yz": -0.7165050334572886
        },
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 27.7,
          "y": 2988.2,
          "xz": 1.525476918610913,
          "yz": -0.7201120970228782
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 26.7,
          "y": 2968.61,
          "xz": 1.3596642100662484,
          "yz": -0.7740528414884336
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": 26.2,
          "y": 2756.4,
          "xz": 1.2767578557939163,
          "yz": -1.3583696042773914
        }
      ],
      "supportTerritories": [
        {
          "label": "País Vasco",
          "score": 3.9937765285956806,
          "mode": "bajo-alto"
        },
        {
          "label": "Madrid, Comunidad de",
          "score": 3.416045611429177,
          "mode": "bajo-alto"
        },
        {
          "label": "Extremadura",
          "score": 2.2850627185194483,
          "mode": "alto-bajo"
        },
        {
          "label": "Navarra, Comunidad Foral de",
          "score": 1.6936821961654454,
          "mode": "bajo-alto"
        }
      ]
    },
    {
      "id": "labor-costs.totalDelta5__labor-disability.prevalenceCurrent",
      "leftFeatureId": "labor-costs.totalDelta5",
      "rightFeatureId": "labor-disability.prevalenceCurrent",
      "leftDatasetId": "labor-costs",
      "rightDatasetId": "labor-disability",
      "leftDomainId": "trabajo",
      "rightDomainId": "trabajo",
      "leftLabel": "Costes laborales · Coste 5a",
      "rightLabel": "Discapacidad y empleo · Prevalencia",
      "leftMetricLabel": "Coste 5a",
      "rightMetricLabel": "Prevalencia",
      "leftDomainLabel": "Mercado laboral",
      "rightDomainLabel": "Mercado laboral",
      "xLabel": "Cambio del coste laboral a 5 años (puntos)",
      "yLabel": "Prevalencia de la discapacidad (%)",
      "correlation": -0.8822092530464715,
      "direction": "negative",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y inversa",
      "sampleSize": 17,
      "xDigits": 2,
      "yDigits": 1,
      "digits": 2,
      "points": [
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 840.1199999999999,
          "y": 4.6,
          "xz": 1.6281790041634419,
          "yz": -1.2507811324510565
        },
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 575.5100000000002,
          "y": 5.5,
          "xz": -0.06924214339342495,
          "yz": -0.5624015883323095
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 638.6500000000001,
          "y": 5,
          "xz": 0.33578854802693137,
          "yz": -0.9448346683982799
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 672.3699999999999,
          "y": 6.5,
          "xz": 0.5520957212086602,
          "yz": 0.20246457179963134
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 973.1599999999999,
          "y": 4,
          "xz": 2.481604458496104,
          "yz": -1.7097008285302207
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 581.1700000000001,
          "y": 4.7,
          "xz": -0.03293435572413191,
          "yz": -1.174294516437862
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 729.3000000000002,
          "y": 5,
          "xz": 0.9172904830483981,
          "yz": -0.9448346683982799
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": 370.22000000000025,
          "y": 8,
          "xz": -1.3861371488049723,
          "yz": 1.3497638119975426
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 395.77999999999975,
          "y": 8.5,
          "xz": -1.2221747719803902,
          "yz": 1.732196892063513
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": 515.8199999999997,
          "y": 6.5,
          "xz": -0.4521417628245514,
          "yz": 0.20246457179963134
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": 489.09000000000015,
          "y": 8.2,
          "xz": -0.6236094597150482,
          "yz": 1.5027370440239303
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 510.9000000000001,
          "y": 6.8,
          "xz": -0.4837025959222391,
          "yz": 0.4319244198392135
        },
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 542.21,
          "y": 6.6,
          "xz": -0.28285509911559736,
          "yz": 0.2789511878128252
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 530.6399999999999,
          "y": 5.4,
          "xz": -0.3570743753229714,
          "yz": -0.6388882043455033
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 394.46000000000004,
          "y": 7.5,
          "xz": -1.2306423125675734,
          "yz": 0.9673307319315722
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 710.5300000000002,
          "y": 6.3,
          "xz": 0.7968846218200152,
          "yz": 0.049491339773243055
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": 497.24000000000024,
          "y": 6.9,
          "xz": -0.5713288113926543,
          "yz": 0.508411035852408
        }
      ],
      "supportTerritories": [
        {
          "label": "Balears, Illes",
          "score": 8.891437548113808,
          "mode": "alto-bajo"
        },
        {
          "label": "Cantabria",
          "score": 3.1272723387059442,
          "mode": "bajo-alto"
        },
        {
          "label": "Madrid, Comunidad de",
          "score": 2.931494794677748,
          "mode": "alto-bajo"
        },
        {
          "label": "Asturias, Principado de",
          "score": 2.5593775692322143,
          "mode": "bajo-alto"
        }
      ]
    },
    {
      "id": "demography-padron.seniorShare__economy-accounts.employment15",
      "leftFeatureId": "demography-padron.seniorShare",
      "rightFeatureId": "economy-accounts.employment15",
      "leftDatasetId": "demography-padron",
      "rightDatasetId": "economy-accounts",
      "leftDomainId": "demografia",
      "rightDomainId": "economia",
      "leftLabel": "Padrón · 65+ %",
      "rightLabel": "Cuentas económicas · Empleo 15a %",
      "leftMetricLabel": "65+ %",
      "rightMetricLabel": "Empleo 15a %",
      "leftDomainLabel": "Demografía",
      "rightDomainLabel": "Economía",
      "xLabel": "Peso de población de 65 y más (%)",
      "yLabel": "Cambio del empleo a 15 años (%)",
      "correlation": -0.8754385964912279,
      "direction": "negative",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y inversa",
      "sampleSize": 19,
      "xDigits": 1,
      "yDigits": 1,
      "digits": 1,
      "points": [
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 17.96416949415348,
          "y": 9.60610067341103,
          "xz": -0.4746329857601104,
          "yz": 0.343967596790516
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 19.272038601695886,
          "y": 7.692872168680616,
          "xz": -0.16316709921031497,
          "yz": 0.052524025014943125
        },
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 18.314777219978385,
          "y": 18.068069481711643,
          "xz": -0.39113659799049505,
          "yz": 1.6329858231273224
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 19.973079464814113,
          "y": 8.841799198202514,
          "xz": 0.003784098489469078,
          "yz": 0.22754096437449087
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": 26.115569656386405,
          "y": -0.5274826083632993,
          "xz": 1.4666033837744499,
          "yz": -1.1996889498391246
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": 26.21978049767348,
          "y": 0.5688088971899375,
          "xz": 1.4914209453197103,
          "yz": -1.0326900203878429
        },
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 23.209991603922518,
          "y": 1.8894774290457457,
          "xz": 0.7746469495783388,
          "yz": -0.831511565695159
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 17.122047517083384,
          "y": 15.772455089820378,
          "xz": -0.6751823118804231,
          "yz": 1.283293114630659
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 19.26175457598591,
          "y": 1.4664090030692385,
          "xz": -0.16561621523162476,
          "yz": -0.8959579048894607
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 16.113489455426606,
          "y": 13.287854070888313,
          "xz": -0.9153679917770533,
          "yz": 0.9048119276713303
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 22.086306797404838,
          "y": 4.3898398674765255,
          "xz": 0.5070441119195888,
          "yz": -0.45062942956347535
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 16.341607891496178,
          "y": 11.352474499433347,
          "xz": -0.8610421341518412,
          "yz": 0.6099940668399124
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": 21.494895598686355,
          "y": 7.696030977734757,
          "xz": 0.36620095547370807,
          "yz": 0.053005208831209544
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": 27.15833603732908,
          "y": -2.027027027027008,
          "xz": 1.7149356927429915,
          "yz": -1.428115706147074
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 20.269922317904825,
          "y": 8.672376873661664,
          "xz": 0.07447651095695428,
          "yz": 0.20173273118090107
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 23.072179459585037,
          "y": -2.0328102710414053,
          "xz": 0.7418273184196373,
          "yz": -1.4289966721622875
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 21.52320158053343,
          "y": 3.5035629453681745,
          "xz": 0.3729419570615723,
          "yz": -0.5856366757564307
        },
        {
          "territoryId": "melilla",
          "label": "Melilla",
          "x": 11.170599976517554,
          "y": 21.22302158273382,
          "xz": -2.0925052486994913,
          "yz": 2.11358210675436
        },
        {
          "territoryId": "ceuta",
          "label": "Ceuta",
          "x": 12.502857417856756,
          "y": 10.16949152542373,
          "xz": -1.7752313390350853,
          "yz": 0.4297893592252132
        }
      ],
      "supportTerritories": [
        {
          "label": "Melilla",
          "score": 9.301092686713032,
          "mode": "bajo-alto"
        },
        {
          "label": "Asturias, Principado de",
          "score": 3.8488653896975493,
          "mode": "alto-bajo"
        },
        {
          "label": "Galicia",
          "score": 2.345627850924085,
          "mode": "alto-bajo"
        },
        {
          "label": "Castilla y León",
          "score": 1.9437869676870065,
          "mode": "alto-bajo"
        }
      ]
    },
    {
      "id": "living-conditions.householdCurrent__labor-costs.totalDelta15",
      "leftFeatureId": "living-conditions.householdCurrent",
      "rightFeatureId": "labor-costs.totalDelta15",
      "leftDatasetId": "living-conditions",
      "rightDatasetId": "labor-costs",
      "leftDomainId": "bienestar",
      "rightDomainId": "trabajo",
      "leftLabel": "Condiciones de vida · Renta hogar",
      "rightLabel": "Costes laborales · Coste 15a",
      "leftMetricLabel": "Renta hogar",
      "rightMetricLabel": "Coste 15a",
      "leftDomainLabel": "Bienestar",
      "rightDomainLabel": "Mercado laboral",
      "xLabel": "Renta por hogar (valor)",
      "yLabel": "Cambio del coste laboral a 15 años (puntos)",
      "correlation": 0.8676470588235295,
      "direction": "positive",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y positiva",
      "sampleSize": 17,
      "xDigits": 0,
      "yDigits": 2,
      "digits": 2,
      "points": [
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 46537,
          "y": 757.8800000000001,
          "xz": 1.5704040182612333,
          "yz": 0.48546806059568703
        },
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 47375,
          "y": 1068.2600000000002,
          "xz": 1.734685200248071,
          "yz": 2.578359649992724
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 46136,
          "y": 910.69,
          "xz": 1.4917921400073888,
          "yz": 1.5158655210498433
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 43889,
          "y": 763.4899999999998,
          "xz": 1.0512911663505582,
          "yz": 0.5232962770288229
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 44457,
          "y": 872.5700000000002,
          "xz": 1.1626416572437845,
          "yz": 1.2588224532367922
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 39943,
          "y": 683.8900000000003,
          "xz": 0.27771891799726345,
          "yz": -0.013446330471669942
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": 36869,
          "y": 601.3900000000003,
          "xz": -0.3249068020833316,
          "yz": -0.5697436309589935
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 38022,
          "y": 622.2399999999998,
          "xz": -0.09887314715394772,
          "yz": -0.42915213138129177
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": 36925,
          "y": 639.6300000000001,
          "xz": -0.3139285846713234,
          "yz": -0.3118914034361434
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 36828,
          "y": 717.96,
          "xz": -0.3329444255456948,
          "yz": 0.21628759713563855
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": 35011,
          "y": 641.6899999999996,
          "xz": -0.6891483726460335,
          "yz": -0.2980008284179179
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 37023,
          "y": 639.3300000000004,
          "xz": -0.294716704200309,
          "yz": -0.31391430271064097
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 34682,
          "y": 623.23,
          "xz": -0.7536453999415819,
          "yz": -0.4224765637754423
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 33499,
          "y": 596.0400000000004,
          "xz": -0.9855602427702559,
          "yz": -0.6058186680208981
        },
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 33078,
          "y": 560.7199999999998,
          "xz": -1.0680929129569607,
          "yz": -0.8439813426052934
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 34155,
          "y": 463.49000000000024,
          "xz": -0.8569582673724452,
          "yz": -1.4996029974705325
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": 30519,
          "y": 497.5300000000002,
          "xz": -1.5697582407664086,
          "yz": -1.2700713597906723
        }
      ],
      "supportTerritories": [
        {
          "label": "Madrid, Comunidad de",
          "score": 9.64535347504231,
          "mode": "alto-alto"
        },
        {
          "label": "Navarra, Comunidad Foral de",
          "score": 3.4006927543367036,
          "mode": "alto-alto"
        },
        {
          "label": "Extremadura",
          "score": 2.830891213308527,
          "mode": "bajo-bajo"
        },
        {
          "label": "Balears, Illes",
          "score": 1.7719783084255938,
          "mode": "alto-alto"
        }
      ]
    },
    {
      "id": "living-conditions.incomeCurrent__labor-costs.totalDelta15",
      "leftFeatureId": "living-conditions.incomeCurrent",
      "rightFeatureId": "labor-costs.totalDelta15",
      "leftDatasetId": "living-conditions",
      "rightDatasetId": "labor-costs",
      "leftDomainId": "bienestar",
      "rightDomainId": "trabajo",
      "leftLabel": "Condiciones de vida · Renta UC",
      "rightLabel": "Costes laborales · Coste 15a",
      "leftMetricLabel": "Renta UC",
      "rightMetricLabel": "Coste 15a",
      "leftDomainLabel": "Bienestar",
      "rightDomainLabel": "Mercado laboral",
      "xLabel": "Renta por persona (valor)",
      "yLabel": "Cambio del coste laboral a 15 años (puntos)",
      "correlation": 0.8651960784313727,
      "direction": "positive",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y positiva",
      "sampleSize": 17,
      "xDigits": 0,
      "yDigits": 2,
      "digits": 2,
      "points": [
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 28762,
          "y": 757.8800000000001,
          "xz": 2.0065463820299163,
          "yz": 0.48546806059568703
        },
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 27136,
          "y": 1068.2600000000002,
          "xz": 1.4505847616851935,
          "yz": 2.578359649992724
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 26752,
          "y": 910.69,
          "xz": 1.3192875524524912,
          "yz": 1.5158655210498433
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 25424,
          "y": 763.4899999999998,
          "xz": 0.8652180371893964,
          "yz": 0.5232962770288229
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 24811,
          "y": 872.5700000000002,
          "xz": 0.6556211901590672,
          "yz": 1.2588224532367922
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 24297,
          "y": 683.8900000000003,
          "xz": 0.47987440488404404,
          "yz": -0.013446330471669942
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": 23536,
          "y": 601.3900000000003,
          "xz": 0.21967342512861088,
          "yz": -0.5697436309589935
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 23087,
          "y": 622.2399999999998,
          "xz": 0.06615142787474822,
          "yz": -0.42915213138129177
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": 22633,
          "y": 639.6300000000001,
          "xz": -0.08908016845766524,
          "yz": -0.3118914034361434
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 22511,
          "y": 717.96,
          "xz": -0.13079438597430498,
          "yz": 0.21628759713563855
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": 21985,
          "y": 641.6899999999996,
          "xz": -0.3106442090378501,
          "yz": -0.2980008284179179
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 20899,
          "y": 639.3300000000004,
          "xz": -0.6819691288990858,
          "yz": -0.31391430271064097
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 20584,
          "y": 623.23,
          "xz": -0.7896738708477868,
          "yz": -0.4224765637754423
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 19709,
          "y": 596.0400000000004,
          "xz": -1.0888537095941784,
          "yz": -0.6058186680208981
        },
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 19292,
          "y": 560.7199999999998,
          "xz": -1.2314342727453158,
          "yz": -0.8439813426052934
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 18920,
          "y": 463.49000000000024,
          "xz": -1.358628444189496,
          "yz": -1.4996029974705325
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": 18852,
          "y": 497.5300000000002,
          "xz": -1.3818789916577872,
          "yz": -1.2700713597906723
        }
      ],
      "supportTerritories": [
        {
          "label": "Madrid, Comunidad de",
          "score": 7.534386356760156,
          "mode": "alto-alto"
        },
        {
          "label": "Murcia, Región de",
          "score": 2.9116850676302017,
          "mode": "bajo-bajo"
        },
        {
          "label": "Navarra, Comunidad Foral de",
          "score": 2.834958175317167,
          "mode": "alto-alto"
        },
        {
          "label": "Extremadura",
          "score": 2.327199048468982,
          "mode": "bajo-bajo"
        }
      ]
    },
    {
      "id": "living-conditions.householdCurrent__labor-costs.totalCurrent",
      "leftFeatureId": "living-conditions.householdCurrent",
      "rightFeatureId": "labor-costs.totalCurrent",
      "leftDatasetId": "living-conditions",
      "rightDatasetId": "labor-costs",
      "leftDomainId": "bienestar",
      "rightDomainId": "trabajo",
      "leftLabel": "Condiciones de vida · Renta hogar",
      "rightLabel": "Costes laborales · Coste",
      "leftMetricLabel": "Renta hogar",
      "rightMetricLabel": "Coste",
      "leftDomainLabel": "Bienestar",
      "rightDomainLabel": "Mercado laboral",
      "xLabel": "Renta por hogar (valor)",
      "yLabel": "Coste laboral por trabajador (€)",
      "correlation": 0.8553921568627452,
      "direction": "positive",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y positiva",
      "sampleSize": 17,
      "xDigits": 0,
      "yDigits": 2,
      "digits": 2,
      "points": [
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 46537,
          "y": 3848.71,
          "xz": 1.5704040182612333,
          "yz": 1.6492881081867075
        },
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 47375,
          "y": 4058.71,
          "xz": 1.734685200248071,
          "yz": 2.227519672136008
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 46136,
          "y": 3748.21,
          "xz": 1.4917921400073888,
          "yz": 1.3725630025823992
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 43889,
          "y": 3590.14,
          "xz": 1.0512911663505582,
          "yz": 0.9373198439468465
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 44457,
          "y": 3481.94,
          "xz": 1.1626416572437845,
          "yz": 0.6393929143310644
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 39943,
          "y": 3279.78,
          "xz": 0.27771891799726345,
          "yz": 0.08274866210253784
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": 36869,
          "y": 3236.05,
          "xz": -0.3249068020833316,
          "yz": -0.03766117738080948
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 38022,
          "y": 3137.14,
          "xz": -0.09887314715394772,
          "yz": -0.310008244000931
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": 36925,
          "y": 3039.63,
          "xz": -0.3139285846713234,
          "yz": -0.5785004335280557
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 36828,
          "y": 3244.86,
          "xz": -0.3329444255456948,
          "yz": -0.013402986531317534
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": 35011,
          "y": 3087.99,
          "xz": -0.6891483726460335,
          "yz": -0.4453419648014462
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 37023,
          "y": 2805.01,
          "xz": -0.294716704200309,
          "yz": -1.2245227646413173
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 34682,
          "y": 2984.48,
          "xz": -0.7536453999415819,
          "yz": -0.7303550561556938
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 33499,
          "y": 2989.51,
          "xz": -0.9855602427702559,
          "yz": -0.7165050334572886
        },
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 33078,
          "y": 2988.2,
          "xz": -1.0680929129569607,
          "yz": -0.7201120970228782
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 34155,
          "y": 2968.61,
          "xz": -0.8569582673724452,
          "yz": -0.7740528414884336
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": 30519,
          "y": 2756.4,
          "xz": -1.5697582407664086,
          "yz": -1.3583696042773914
        }
      ],
      "supportTerritories": [
        {
          "label": "Madrid, Comunidad de",
          "score": 7.655069772367256,
          "mode": "alto-alto"
        },
        {
          "label": "País Vasco",
          "score": 4.169579658768282,
          "mode": "alto-alto"
        },
        {
          "label": "Extremadura",
          "score": 3.121840895542871,
          "mode": "bajo-bajo"
        },
        {
          "label": "Navarra, Comunidad Foral de",
          "score": 2.93249628805063,
          "mode": "alto-alto"
        }
      ]
    },
    {
      "id": "demography-padron.growth15Pct__economy-accounts.employment15",
      "leftFeatureId": "demography-padron.growth15Pct",
      "rightFeatureId": "economy-accounts.employment15",
      "leftDatasetId": "demography-padron",
      "rightDatasetId": "economy-accounts",
      "leftDomainId": "demografia",
      "rightDomainId": "economia",
      "leftLabel": "Padrón · Vs 15a %",
      "rightLabel": "Cuentas económicas · Empleo 15a %",
      "leftMetricLabel": "Vs 15a %",
      "rightMetricLabel": "Empleo 15a %",
      "leftDomainLabel": "Demografía",
      "rightDomainLabel": "Economía",
      "xLabel": "Cambio de población a 15 años (%)",
      "yLabel": "Cambio del empleo a 15 años (%)",
      "correlation": 0.8526315789473683,
      "direction": "positive",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y positiva",
      "sampleSize": 19,
      "xDigits": 1,
      "yDigits": 1,
      "digits": 1,
      "points": [
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 5.468430208918438,
          "y": 9.60610067341103,
          "xz": 0.04893618685922662,
          "yz": 0.343967596790516
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 8.072981820420974,
          "y": 7.692872168680616,
          "xz": 0.4237622244425185,
          "yz": 0.052524025014943125
        },
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 10.994429343559002,
          "y": 18.068069481711643,
          "xz": 0.8441933628654719,
          "yz": 1.6329858231273224
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 4.358991522875299,
          "y": 8.841799198202514,
          "xz": -0.11072527071936453,
          "yz": 0.22754096437449087
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": -2.960072972981746,
          "y": -0.5274826083632993,
          "xz": -1.1640259354798634,
          "yz": -1.1996889498391246
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": -6.161048592854739,
          "y": 0.5688088971899375,
          "xz": -1.6246845005468686,
          "yz": -1.0326900203878429
        },
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 3.0960940490975135,
          "y": 1.8894774290457457,
          "xz": -0.292471277932098,
          "yz": -0.831511565695159
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 7.490309489222592,
          "y": 15.772455089820378,
          "xz": 0.3399087273000617,
          "yz": 1.283293114630659
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 3.84483114382007,
          "y": 1.4664090030692385,
          "xz": -0.1847190809062997,
          "yz": -0.8959579048894607
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 10.039457890392834,
          "y": 13.287854070888313,
          "xz": 0.7067615822032577,
          "yz": 0.9048119276713303
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 2.287424179909074,
          "y": 4.3898398674765255,
          "xz": -0.4088485159343201,
          "yz": -0.45062942956347535
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 14.166690923203804,
          "y": 11.352474499433347,
          "xz": 1.3007196351131651,
          "yz": 0.6099940668399124
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": -3.2306718410260644,
          "y": 7.696030977734757,
          "xz": -1.2029683396294448,
          "yz": 0.053005208831209544
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": -6.528838120614553,
          "y": -2.027027027027008,
          "xz": -1.6776137996807465,
          "yz": -1.428115706147074
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 9.61269302629581,
          "y": 8.672376873661664,
          "xz": 0.6453450288576402,
          "yz": 0.20173273118090107
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 2.1957878859824307,
          "y": -2.0328102710414053,
          "xz": -0.4220360714427812,
          "yz": -1.4289966721622875
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 3.5356412314543904,
          "y": 3.5035629453681745,
          "xz": -0.22921519655282205,
          "yz": -0.5856366757564307
        },
        {
          "territoryId": "melilla",
          "label": "Melilla",
          "x": 22.652649769585253,
          "y": 21.22302158273382,
          "xz": 2.5219503127610143,
          "yz": 2.11358210675436
        },
        {
          "territoryId": "ceuta",
          "label": "Ceuta",
          "x": 8.503583410571387,
          "y": 10.16949152542373,
          "xz": 0.48573092842225407,
          "yz": 0.4297893592252132
        }
      ],
      "supportTerritories": [
        {
          "label": "Melilla",
          "score": 12.354502926298991,
          "mode": "alto-alto"
        },
        {
          "label": "Asturias, Principado de",
          "score": 3.7203947063482814,
          "mode": "bajo-bajo"
        },
        {
          "label": "Castilla y León",
          "score": 2.22926546665028,
          "mode": "bajo-bajo"
        },
        {
          "label": "Madrid, Comunidad de",
          "score": 1.7074648592404311,
          "mode": "alto-alto"
        }
      ]
    }
  ],
  "signalCards": [
    {
      "label": "Base inicial",
      "valueDisplay": "27",
      "delta": 118,
      "deltaText": "118 métricas",
      "note": "El fetch inicial ya combina 2557 observaciones territorio-métrica procedentes de 27 datasets cuantitativos.",
      "period": "5 abr 2026, 14:16"
    },
    {
      "label": "Relación más fuerte",
      "valueDisplay": "+0.95",
      "delta": 0.9460784313725491,
      "deltaText": "muy fuerte y positiva",
      "note": "Condiciones de vida · Renta UC y Costes laborales · Coste forman hoy la asociación más intensa del grafo multivariable.",
      "period": "17 territorios"
    },
    {
      "label": "Relación inversa",
      "valueDisplay": "-0.88",
      "delta": -0.8823529411764707,
      "deltaText": "muy fuerte y inversa",
      "note": "Condiciones de vida · Pobreza frente a Costes laborales · Coste es la lectura inversa más nítida del conjunto.",
      "period": "17 territorios"
    },
    {
      "label": "Territorio más singular",
      "valueDisplay": "Ceuta",
      "delta": 1.1163684652321226,
      "deltaText": "score 1.12",
      "note": "Es el territorio que más se aleja del centro del sistema cuando se combinan todas las métricas estandarizadas del fetch inicial.",
      "period": "anomalía multivariable"
    },
    {
      "label": "Calidad de ingesta",
      "valueDisplay": "27/27",
      "delta": 1,
      "deltaText": "sin incidencias críticas",
      "note": "El snapshot final conserva 27 datasets útiles, con 0 vacíos y 0 errores de fetch o extracción. 1 queda fuera por no ser territorial.",
      "period": "salud del pipeline"
    }
  ],
  "patternCards": [
    {
      "title": "Eje latente 1",
      "valueDisplay": "21.2%",
      "unit": "",
      "note": "Separa territorios más alineados con Salud · Hombres, Salud · Esperanza total, Actividad, empleo y paro · Empleo, Censos · Urbano % frente a Condiciones de vida · Pobreza, Actividad, empleo y paro · Paro, Condiciones de vida · AROPE, Agua · No reg. %.",
      "delta": 0.21218664974656085,
      "deltaText": "PCA"
    },
    {
      "title": "Eje latente 2",
      "valueDisplay": "15.2%",
      "unit": "",
      "note": "El segundo eje contrapone Construcción y vivienda · Indice, Padrón · Vs 15a %, Cuentas económicas · Empleo 15a %, Padrón · 0-15 % frente a Padrón · 65+ %, Padrón · 65+ vs 0-15, Censos · Rural %, Salud · Brecha.",
      "delta": 0.15209302610854258,
      "deltaText": "PCA"
    },
    {
      "title": "Cuadrante dominante",
      "valueDisplay": "6",
      "unit": "territorios",
      "note": "Eje1- · Eje2- es la zona más poblada del plano latente, con Asturias, Principado de, Cantabria, Castilla - La Mancha, Castilla y León....",
      "delta": 6,
      "deltaText": "Eje1- · Eje2-"
    },
    {
      "title": "Cobertura útil",
      "valueDisplay": "19",
      "unit": "territorios",
      "note": "La base analítica final usa 118 features con cobertura suficiente para relaciones y perfiles latentes.",
      "delta": 118,
      "deltaText": "27 datasets"
    }
  ],
  "insights": [
    "El fetch inicial del 5 abr 2026, 14:16 ya deja una base SQLite con 27 datasets cuantitativos, 118 métricas con cobertura suficiente y 2557 observaciones territorio-métrica sobre 19 territorios comparables.",
    "La asociación más fuerte del conjunto es muy fuerte y positiva entre condiciones de vida · renta uc y costes laborales · coste, con Spearman +0.95. Los territorios que más la sostienen son País Vasco (alto-alto) · Madrid, Comunidad de (alto-alto) · Extremadura (bajo-bajo) · Navarra, Comunidad Foral de (alto-alto).",
    "La lectura inversa más útil aparece entre condiciones de vida · pobreza y costes laborales · coste, con Spearman -0.88. Aquí destacan País Vasco (bajo-alto) · Madrid, Comunidad de (bajo-alto) · Extremadura (alto-bajo) · Navarra, Comunidad Foral de (bajo-alto) como contraejemplos del patrón dominante.",
    "Ceuta es hoy el territorio más singular del sistema. Sus dos motores principales de desviación son Precios (+1.55) y Demografía (-0.79), lo que indica que no destaca solo en una métrica aislada sino en varios frentes a la vez.",
    "La ingesta inicial no dejó incidencias críticas: el snapshot multivariable se construyó con cobertura útil en todos los datasets que han pasado a producción analítica.",
    "El eje latente principal contrapone hombres, esperanza total, empleo frente a pobreza, paro, arope. El segundo eje abre otra separación entre indice, vs 15a %, empleo 15a % y 65+ %, 65+ vs 0-15, rural %. El cuadrante más poblado es Eje1- · Eje2-, lo que ayuda a agrupar perfiles territoriales que a simple vista quedarían dispersos por módulo."
  ],
  "territoryMatrix": {
    "labelColumn": "Territorio",
    "columns": [
      {
        "key": "precios",
        "label": "Precios",
        "digits": 2,
        "signed": true
      },
      {
        "key": "bienestar",
        "label": "Bienestar",
        "digits": 2,
        "signed": true
      },
      {
        "key": "seguridad",
        "label": "Seguridad",
        "digits": 2,
        "signed": true
      },
      {
        "key": "demografia",
        "label": "Demografía",
        "digits": 2,
        "signed": true
      },
      {
        "key": "economia",
        "label": "Economía",
        "digits": 2,
        "signed": true
      },
      {
        "key": "trabajo",
        "label": "Mercado laboral",
        "digits": 2,
        "signed": true
      },
      {
        "key": "servicios",
        "label": "Servicios",
        "digits": 2,
        "signed": true
      },
      {
        "key": "ciencia",
        "label": "Ciencia y digital",
        "digits": 2,
        "signed": true
      },
      {
        "key": "medioambiente",
        "label": "Medio ambiente",
        "digits": 2,
        "signed": true
      },
      {
        "key": "anomalyScore",
        "label": "Anomalía",
        "digits": 2
      }
    ],
    "rows": [
      {
        "label": "Ceuta",
        "anomalyScore": 1.1163684652321226,
        "precios": 1.5461845129162717,
        "bienestar": -0.007548249788935734,
        "seguridad": -0.23656363704063002,
        "demografia": -0.7928081537967822,
        "economia": -0.1843739625595221,
        "trabajo": 0.5017160670348505,
        "servicios": -0.32504077779482393,
        "ciencia": -0.6498776557081217,
        "medioambiente": 0.40165560633063696
      },
      {
        "label": "Madrid, Comunidad de",
        "anomalyScore": 1.083412827891423,
        "precios": 1.1439580780684853,
        "bienestar": 0.6380382018416991,
        "seguridad": -0.36819053718366285,
        "demografia": 0.661875291517229,
        "economia": 0.6995388581164863,
        "trabajo": 0.6162432009093232,
        "servicios": -0.101363634457608,
        "ciencia": 0.9356472770413812,
        "medioambiente": 0.23938325773182312
      },
      {
        "label": "Balears, Illes",
        "anomalyScore": 0.9277232216765288,
        "precios": 0.12298029272078607,
        "bienestar": -0.20371861502584526,
        "seguridad": 0.47955695459206577,
        "demografia": 0.1719717046034892,
        "economia": 0.8267441028781811,
        "trabajo": -0.16630853725612374,
        "servicios": -0.32859055842464385,
        "ciencia": -0.3458951675613872,
        "medioambiente": -0.052281065924668635
      },
      {
        "label": "Canarias",
        "anomalyScore": 0.8501923221951808,
        "precios": -0.30753212937892005,
        "bienestar": -0.45804322947220955,
        "seguridad": 0.42358621694996335,
        "demografia": -0.19133230606771487,
        "economia": 0.3056816802574939,
        "trabajo": 0.08331734592367797,
        "servicios": 0.7696370257786538,
        "ciencia": -0.44985492185575815,
        "medioambiente": -0.5181683752404074
      },
      {
        "label": "Melilla",
        "anomalyScore": 0.845729354720893,
        "precios": -0.26909252552908,
        "bienestar": 0.3864614382006334,
        "seguridad": 0.5556681431284741,
        "demografia": -0.3490725644682145,
        "economia": -0.21083116040591038,
        "trabajo": -0.17552864897998532,
        "servicios": 0.13739802648258428,
        "ciencia": 0.2984662548514721,
        "medioambiente": 0
      },
      {
        "label": "País Vasco",
        "anomalyScore": 0.7567861727448,
        "precios": -0.002360450996788203,
        "bienestar": 0.29714340009864393,
        "seguridad": -0.6159820287912527,
        "demografia": -0.08614084132478696,
        "economia": -0.08215404499770941,
        "trabajo": 0.3211637936553691,
        "servicios": 0.2917117797046797,
        "ciencia": 0.5615205355657212,
        "medioambiente": -0.058072127667950425
      },
      {
        "label": "Extremadura",
        "anomalyScore": 0.7479673257225401,
        "precios": 0.1892777703592269,
        "bienestar": -0.26466736048822675,
        "seguridad": 0.4421465175543906,
        "demografia": -0.4117262566952283,
        "economia": -0.2776070554675027,
        "trabajo": -0.2361755450882118,
        "servicios": 0.23259379026393381,
        "ciencia": -0.9616899306150383,
        "medioambiente": -0.3268853596706218
      },
      {
        "label": "Navarra, Comunidad Foral de",
        "anomalyScore": 0.7394843210153004,
        "precios": -0.22875183208347635,
        "bienestar": 0.3697881703369175,
        "seguridad": 0.48552745131213054,
        "demografia": 0.16998813261659,
        "economia": 0.052254076554211264,
        "trabajo": 0.4884371454443514,
        "servicios": -0.3432611373822814,
        "ciencia": 0.9775575787913778,
        "medioambiente": 0.23553060065756304
      },
      {
        "label": "Galicia",
        "anomalyScore": 0.7311483781798866,
        "precios": -0.5765607238077705,
        "bienestar": -0.08155052284430006,
        "seguridad": -0.6272791983805518,
        "demografia": 0.20654599439930652,
        "economia": 0.04932363338034263,
        "trabajo": -0.19496788110675306,
        "servicios": -0.4976828198893243,
        "ciencia": 0.21742169226045693,
        "medioambiente": -0.3666408567056557
      },
      {
        "label": "Cataluña",
        "anomalyScore": 0.6987949977898885,
        "precios": -0.6374509283642187,
        "bienestar": 0.17479513783037898,
        "seguridad": -0.8269555892284637,
        "demografia": 0.33630231950609524,
        "economia": 0.0826144163350001,
        "trabajo": 0.07460056109391214,
        "servicios": 0.18744667437697204,
        "ciencia": 0.6975951416789642,
        "medioambiente": 0.050574735412102084
      },
      {
        "label": "Murcia, Región de",
        "anomalyScore": 0.6924981853432658,
        "precios": -0.7932104944393937,
        "bienestar": -0.21307836505843308,
        "seguridad": -0.06562851118652892,
        "demografia": -0.016792236486581447,
        "economia": 0.31682278168778527,
        "trabajo": -0.31004459118764155,
        "servicios": 0.17260660623532562,
        "ciencia": 0.20975809762201025,
        "medioambiente": -0.1375426830308406
      },
      {
        "label": "Asturias, Principado de",
        "anomalyScore": 0.6826544055796572,
        "precios": 0.32748179850263104,
        "bienestar": -0.13876192046652236,
        "seguridad": -0.32055740700504504,
        "demografia": -0.22473746183140939,
        "economia": -0.32291529432984817,
        "trabajo": -0.2653152583533296,
        "servicios": -0.05715964866545975,
        "ciencia": -0.46024705818946304,
        "medioambiente": -0.0366524533496729
      },
      {
        "label": "Castilla y León",
        "anomalyScore": 0.6615590830465019,
        "precios": -0.16088710125064296,
        "bienestar": 0.1708662754368067,
        "seguridad": 0.3064702381834664,
        "demografia": -0.11386834495588945,
        "economia": -0.20772153567683213,
        "trabajo": 0.16136614571558364,
        "servicios": -0.18343186896086755,
        "ciencia": 0.09949911250816999,
        "medioambiente": 0.18749313190066025
      },
      {
        "label": "Andalucía",
        "anomalyScore": 0.6440085594904077,
        "precios": -0.25967258556128064,
        "bienestar": -0.26867371291395037,
        "seguridad": -0.2078916952493173,
        "demografia": -0.04538621686973787,
        "economia": 0.49336918393879736,
        "trabajo": -0.40391764748921904,
        "servicios": 0.1558368962793684,
        "ciencia": -0.3512701990078391,
        "medioambiente": 0.2937779128451018
      },
      {
        "label": "Rioja, La",
        "anomalyScore": 0.6438538434162906,
        "precios": -0.4701477875675679,
        "bienestar": -0.08661919919879688,
        "seguridad": -0.22174781321948325,
        "demografia": 0.1017612499643972,
        "economia": -0.41334812732947007,
        "trabajo": 0.21020450853106082,
        "servicios": 0.0829592479516916,
        "ciencia": -0.399194621767772,
        "medioambiente": 0.32458536235007407
      },
      {
        "label": "Cantabria",
        "anomalyScore": 0.5927263989966203,
        "precios": -0.054114277497917286,
        "bienestar": -0.028118261245637533,
        "seguridad": 0.6523540437203129,
        "demografia": -0.11742433368588705,
        "economia": -0.5010165090589273,
        "trabajo": -0.1996422467093709,
        "servicios": -0.05205305083382192,
        "ciencia": -0.12119554902301011,
        "medioambiente": -0.008674373470122999
      },
      {
        "label": "Castilla - La Mancha",
        "anomalyScore": 0.5845198975099435,
        "precios": -0.2678289760101547,
        "bienestar": -0.07657756033531987,
        "seguridad": 0.2592102295044369,
        "demografia": -0.11437793644143793,
        "economia": -0.2532190273002228,
        "trabajo": -0.011789457582243154,
        "servicios": -0.2516126939528278,
        "ciencia": -0.618769394859151,
        "medioambiente": -0.09186573026733096
      },
      {
        "label": "Comunitat Valenciana",
        "anomalyScore": 0.5476513305459803,
        "precios": 0.46158867973603795,
        "bienestar": -0.11314284163740815,
        "seguridad": -0.3954683161945063,
        "demografia": 0.36433013752203713,
        "economia": -0.10244281065404875,
        "trabajo": -0.3344823974006737,
        "servicios": -0.27531202447834735,
        "ciencia": 0.12104833776535508,
        "medioambiente": -0.09265171154204274
      },
      {
        "label": "Aragón",
        "anomalyScore": 0.5197531415896922,
        "precios": 0.23613868018377718,
        "bienestar": -0.09659278526943868,
        "seguridad": 0.28174493853420135,
        "demografia": 0.4508918224945219,
        "economia": -0.27071920536830096,
        "trabajo": -0.15887655715457946,
        "servicios": 0.38531816776679534,
        "ciencia": 0.2394804705026363,
        "medioambiente": -0.043565870358649714
      }
    ],
    "note": "Cada celda resume la posición relativa del territorio dentro de cada gran bloque temático del fetch inicial, a partir de métricas estandarizadas y agregadas."
  },
  "territoryRanking": [
    {
      "label": "Ceuta",
      "score": 1.1163684652321226,
      "meta": [
        "Precios +1.55",
        "Demografía -0.79"
      ]
    },
    {
      "label": "Madrid, Comunidad de",
      "score": 1.083412827891423,
      "meta": [
        "Precios +1.14",
        "Ciencia y digital +0.94"
      ]
    },
    {
      "label": "Balears, Illes",
      "score": 0.9277232216765288,
      "meta": [
        "Economía +0.83",
        "Seguridad +0.48"
      ]
    },
    {
      "label": "Canarias",
      "score": 0.8501923221951808,
      "meta": [
        "Servicios +0.77",
        "Medio ambiente -0.52"
      ]
    },
    {
      "label": "Melilla",
      "score": 0.845729354720893,
      "meta": [
        "Seguridad +0.56",
        "Bienestar +0.39"
      ]
    },
    {
      "label": "País Vasco",
      "score": 0.7567861727448,
      "meta": [
        "Seguridad -0.62",
        "Ciencia y digital +0.56"
      ]
    },
    {
      "label": "Extremadura",
      "score": 0.7479673257225401,
      "meta": [
        "Ciencia y digital -0.96",
        "Seguridad +0.44"
      ]
    },
    {
      "label": "Navarra, Comunidad Foral de",
      "score": 0.7394843210153004,
      "meta": [
        "Ciencia y digital +0.98",
        "Mercado laboral +0.49"
      ]
    },
    {
      "label": "Galicia",
      "score": 0.7311483781798866,
      "meta": [
        "Seguridad -0.63",
        "Precios -0.58"
      ]
    },
    {
      "label": "Cataluña",
      "score": 0.6987949977898885,
      "meta": [
        "Seguridad -0.83",
        "Ciencia y digital +0.70"
      ]
    }
  ],
  "territoryProfiles": [
    {
      "territoryId": "andalucia",
      "label": "Andalucía",
      "anomalyScore": 0.6440085594904077,
      "axis1": -2.1130260212826726,
      "axis2": 0.5113428433040165,
      "quadrant": "Eje1- · Eje2+",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": -0.25967258556128064
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": -0.26867371291395037
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": -0.2078916952493173
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": -0.04538621686973787
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": 0.49336918393879736
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": -0.40391764748921904
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": 0.1558368962793684
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": -0.3512701990078391
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": 0.2937779128451018
        }
      ]
    },
    {
      "territoryId": "aragon",
      "label": "Aragón",
      "anomalyScore": 0.5197531415896922,
      "axis1": 1.748376192954974,
      "axis2": -1.913917658082097,
      "quadrant": "Eje1+ · Eje2-",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": 0.23613868018377718
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": -0.09659278526943868
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": 0.28174493853420135
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": 0.4508918224945219
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": -0.27071920536830096
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": -0.15887655715457946
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": 0.38531816776679534
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": 0.2394804705026363
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": -0.043565870358649714
        }
      ]
    },
    {
      "territoryId": "asturias",
      "label": "Asturias, Principado de",
      "anomalyScore": 0.6826544055796572,
      "axis1": -1.9983639739394674,
      "axis2": -4.313045022254102,
      "quadrant": "Eje1- · Eje2-",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": 0.32748179850263104
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": -0.13876192046652236
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": -0.32055740700504504
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": -0.22473746183140939
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": -0.32291529432984817
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": -0.2653152583533296
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": -0.05715964866545975
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": -0.46024705818946304
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": -0.0366524533496729
        }
      ]
    },
    {
      "territoryId": "balears",
      "label": "Balears, Illes",
      "anomalyScore": 0.9277232216765288,
      "axis1": 6.5995768042385565,
      "axis2": 4.363938499426323,
      "quadrant": "Eje1+ · Eje2+",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": 0.12298029272078607
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": -0.20371861502584526
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": 0.47955695459206577
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": 0.1719717046034892
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": 0.8267441028781811
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": -0.16630853725612374
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": -0.32859055842464385
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": -0.3458951675613872
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": -0.052281065924668635
        }
      ]
    },
    {
      "territoryId": "canarias",
      "label": "Canarias",
      "anomalyScore": 0.8501923221951808,
      "axis1": 0.36265946037073493,
      "axis2": 2.7831403478518326,
      "quadrant": "Eje1+ · Eje2+",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": -0.30753212937892005
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": -0.45804322947220955
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": 0.42358621694996335
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": -0.19133230606771487
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": 0.3056816802574939
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": 0.08331734592367797
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": 0.7696370257786538
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": -0.44985492185575815
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": -0.5181683752404074
        }
      ]
    },
    {
      "territoryId": "cantabria",
      "label": "Cantabria",
      "anomalyScore": 0.5927263989966203,
      "axis1": -0.32994885745836217,
      "axis2": -2.951646104562315,
      "quadrant": "Eje1- · Eje2-",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": -0.054114277497917286
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": -0.028118261245637533
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": 0.6523540437203129
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": -0.11742433368588705
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": -0.5010165090589273
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": -0.1996422467093709
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": -0.05205305083382192
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": -0.12119554902301011
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": -0.008674373470122999
        }
      ]
    },
    {
      "territoryId": "castilla-la-mancha",
      "label": "Castilla - La Mancha",
      "anomalyScore": 0.5845198975099435,
      "axis1": -2.7690466231485,
      "axis2": -3.7856080067819873,
      "quadrant": "Eje1- · Eje2-",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": -0.2678289760101547
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": -0.07657756033531987
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": 0.2592102295044369
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": -0.11437793644143793
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": -0.2532190273002228
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": -0.011789457582243154
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": -0.2516126939528278
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": -0.618769394859151
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": -0.09186573026733096
        }
      ]
    },
    {
      "territoryId": "castilla-y-leon",
      "label": "Castilla y León",
      "anomalyScore": 0.6615590830465019,
      "axis1": -1.7524210600682124,
      "axis2": -5.387647872881527,
      "quadrant": "Eje1- · Eje2-",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": -0.16088710125064296
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": 0.1708662754368067
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": 0.3064702381834664
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": -0.11386834495588945
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": -0.20772153567683213
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": 0.16136614571558364
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": -0.18343186896086755
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": 0.09949911250816999
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": 0.18749313190066025
        }
      ]
    },
    {
      "territoryId": "cataluna",
      "label": "Cataluña",
      "anomalyScore": 0.6987949977898885,
      "axis1": 6.374248153799015,
      "axis2": 1.740855568013153,
      "quadrant": "Eje1+ · Eje2+",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": -0.6374509283642187
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": 0.17479513783037898
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": -0.8269555892284637
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": 0.33630231950609524
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": 0.0826144163350001
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": 0.07460056109391214
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": 0.18744667437697204
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": 0.6975951416789642
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": 0.050574735412102084
        }
      ]
    },
    {
      "territoryId": "ceuta",
      "label": "Ceuta",
      "anomalyScore": 1.1163684652321226,
      "axis1": -12.011489016158668,
      "axis2": 7.921807103773419,
      "quadrant": "Eje1- · Eje2+",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": 1.5461845129162717
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": -0.007548249788935734
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": -0.23656363704063002
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": -0.7928081537967822
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": -0.1843739625595221
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": 0.5017160670348505
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": -0.32504077779482393
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": -0.6498776557081217
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": 0.40165560633063696
        }
      ]
    },
    {
      "territoryId": "comunitat-valenciana",
      "label": "Comunitat Valenciana",
      "anomalyScore": 0.5476513305459803,
      "axis1": 2.232108972968234,
      "axis2": 1.0503420691828127,
      "quadrant": "Eje1+ · Eje2+",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": 0.46158867973603795
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": -0.11314284163740815
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": -0.3954683161945063
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": 0.36433013752203713
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": -0.10244281065404875
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": -0.3344823974006737
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": -0.27531202447834735
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": 0.12104833776535508
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": -0.09265171154204274
        }
      ]
    },
    {
      "territoryId": "extremadura",
      "label": "Extremadura",
      "anomalyScore": 0.7479673257225401,
      "axis1": -5.383309710909548,
      "axis2": -4.144994221913405,
      "quadrant": "Eje1- · Eje2-",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": 0.1892777703592269
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": -0.26466736048822675
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": 0.4421465175543906
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": -0.4117262566952283
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": -0.2776070554675027
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": -0.2361755450882118
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": 0.23259379026393381
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": -0.9616899306150383
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": -0.3268853596706218
        }
      ]
    },
    {
      "territoryId": "galicia",
      "label": "Galicia",
      "anomalyScore": 0.7311483781798866,
      "axis1": -0.482101965261997,
      "axis2": -4.754092747715195,
      "quadrant": "Eje1- · Eje2-",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": -0.5765607238077705
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": -0.08155052284430006
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": -0.6272791983805518
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": 0.20654599439930652
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": 0.04932363338034263
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": -0.19496788110675306
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": -0.4976828198893243
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": 0.21742169226045693
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": -0.3666408567056557
        }
      ]
    },
    {
      "territoryId": "madrid",
      "label": "Madrid, Comunidad de",
      "anomalyScore": 1.083412827891423,
      "axis1": 10.01994105420341,
      "axis2": 6.235253118398953,
      "quadrant": "Eje1+ · Eje2+",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": 1.1439580780684853
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": 0.6380382018416991
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": -0.36819053718366285
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": 0.661875291517229
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": 0.6995388581164863
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": 0.6162432009093232
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": -0.101363634457608
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": 0.9356472770413812
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": 0.23938325773182312
        }
      ]
    },
    {
      "territoryId": "melilla",
      "label": "Melilla",
      "anomalyScore": 0.845729354720893,
      "axis1": -6.405855569204496,
      "axis2": 7.982357736951389,
      "quadrant": "Eje1- · Eje2+",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": -0.26909252552908
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": 0.3864614382006334
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": 0.5556681431284741
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": -0.3490725644682145
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": -0.21083116040591038
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": -0.17552864897998532
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": 0.13739802648258428
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": 0.2984662548514721
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": 0
        }
      ]
    },
    {
      "territoryId": "murcia",
      "label": "Murcia, Región de",
      "anomalyScore": 0.6924981853432658,
      "axis1": -1.6739232988705977,
      "axis2": 0.7097529334709932,
      "quadrant": "Eje1- · Eje2+",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": -0.7932104944393937
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": -0.21307836505843308
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": -0.06562851118652892
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": -0.016792236486581447
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": 0.31682278168778527
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": -0.31004459118764155
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": 0.17260660623532562
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": 0.20975809762201025
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": -0.1375426830308406
        }
      ]
    },
    {
      "territoryId": "navarra",
      "label": "Navarra, Comunidad Foral de",
      "anomalyScore": 0.7394843210153004,
      "axis1": 4.8716230656304695,
      "axis2": -0.0708758619387369,
      "quadrant": "Eje1+ · Eje2-",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": -0.22875183208347635
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": 0.3697881703369175
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": 0.48552745131213054
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": 0.16998813261659
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": 0.052254076554211264
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": 0.4884371454443514
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": -0.3432611373822814
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": 0.9775575787913778
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": 0.23553060065756304
        }
      ]
    },
    {
      "territoryId": "pais-vasco",
      "label": "País Vasco",
      "anomalyScore": 0.7567861727448,
      "axis1": 2.445916916390096,
      "axis2": -2.760066198204295,
      "quadrant": "Eje1+ · Eje2-",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": -0.002360450996788203
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": 0.29714340009864393
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": -0.6159820287912527
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": -0.08614084132478696
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": -0.08215404499770941
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": 0.3211637936553691
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": 0.2917117797046797
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": 0.5615205355657212
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": -0.058072127667950425
        }
      ]
    },
    {
      "territoryId": "la-rioja",
      "label": "Rioja, La",
      "anomalyScore": 0.6438538434162906,
      "axis1": 0.2650354757471193,
      "axis2": -3.216896526039284,
      "quadrant": "Eje1+ · Eje2-",
      "domainScores": [
        {
          "domainId": "precios",
          "domainLabel": "Precios",
          "score": -0.4701477875675679
        },
        {
          "domainId": "bienestar",
          "domainLabel": "Bienestar",
          "score": -0.08661919919879688
        },
        {
          "domainId": "seguridad",
          "domainLabel": "Seguridad",
          "score": -0.22174781321948325
        },
        {
          "domainId": "demografia",
          "domainLabel": "Demografía",
          "score": 0.1017612499643972
        },
        {
          "domainId": "economia",
          "domainLabel": "Economía",
          "score": -0.41334812732947007
        },
        {
          "domainId": "trabajo",
          "domainLabel": "Mercado laboral",
          "score": 0.21020450853106082
        },
        {
          "domainId": "servicios",
          "domainLabel": "Servicios",
          "score": 0.0829592479516916
        },
        {
          "domainId": "ciencia",
          "domainLabel": "Ciencia y digital",
          "score": -0.399194621767772
        },
        {
          "domainId": "medioambiente",
          "domainLabel": "Medio ambiente",
          "score": 0.32458536235007407
        }
      ]
    }
  ],
  "quadrants": [
    {
      "quadrant": "Eje1- · Eje2-",
      "count": 6,
      "territories": [
        "Asturias, Principado de",
        "Cantabria",
        "Castilla - La Mancha",
        "Castilla y León",
        "Extremadura",
        "Galicia"
      ]
    },
    {
      "quadrant": "Eje1+ · Eje2+",
      "count": 5,
      "territories": [
        "Balears, Illes",
        "Canarias",
        "Cataluña",
        "Comunitat Valenciana",
        "Madrid, Comunidad de"
      ]
    },
    {
      "quadrant": "Eje1- · Eje2+",
      "count": 4,
      "territories": [
        "Andalucía",
        "Ceuta",
        "Melilla",
        "Murcia, Región de"
      ]
    },
    {
      "quadrant": "Eje1+ · Eje2-",
      "count": 4,
      "territories": [
        "Aragón",
        "Navarra, Comunidad Foral de",
        "País Vasco",
        "Rioja, La"
      ]
    }
  ],
  "latentAxes": {
    "axis1": {
      "varianceShare": 0.21218664974656085,
      "positiveLoadings": [
        {
          "featureId": "health.maleLifeCurrent",
          "datasetLabel": "Salud",
          "metricLabel": "Hombres",
          "domainLabel": "Bienestar",
          "loading": 0.15724658788511517
        },
        {
          "featureId": "health.totalLifeCurrent",
          "datasetLabel": "Salud",
          "metricLabel": "Esperanza total",
          "domainLabel": "Bienestar",
          "loading": 0.15585802715858157
        },
        {
          "featureId": "labor-activity.employmentCurrent",
          "datasetLabel": "Actividad, empleo y paro",
          "metricLabel": "Empleo",
          "domainLabel": "Mercado laboral",
          "loading": 0.15457860984567295
        },
        {
          "featureId": "demography-census.urbanShare",
          "datasetLabel": "Censos",
          "metricLabel": "Urbano %",
          "domainLabel": "Demografía",
          "loading": 0.15455916487341684
        }
      ],
      "negativeLoadings": [
        {
          "featureId": "living-conditions.povertyCurrent",
          "datasetLabel": "Condiciones de vida",
          "metricLabel": "Pobreza",
          "domainLabel": "Bienestar",
          "loading": -0.1627327614426909
        },
        {
          "featureId": "labor-activity.unemploymentCurrent",
          "datasetLabel": "Actividad, empleo y paro",
          "metricLabel": "Paro",
          "domainLabel": "Mercado laboral",
          "loading": -0.15612336487039094
        },
        {
          "featureId": "living-conditions.aropeCurrent",
          "datasetLabel": "Condiciones de vida",
          "metricLabel": "AROPE",
          "domainLabel": "Bienestar",
          "loading": -0.15512318039665335
        },
        {
          "featureId": "water.nonRegisteredShare",
          "datasetLabel": "Agua",
          "metricLabel": "No reg. %",
          "domainLabel": "Medio ambiente",
          "loading": -0.1518513786569718
        }
      ]
    },
    "axis2": {
      "varianceShare": 0.15209302610854258,
      "positiveLoadings": [
        {
          "featureId": "construction-housing.priceIndex",
          "datasetLabel": "Construcción y vivienda",
          "metricLabel": "Indice",
          "domainLabel": "Economía",
          "loading": 0.2071409999156989
        },
        {
          "featureId": "demography-padron.growth15Pct",
          "datasetLabel": "Padrón",
          "metricLabel": "Vs 15a %",
          "domainLabel": "Demografía",
          "loading": 0.20584142001118835
        },
        {
          "featureId": "economy-accounts.employment15",
          "datasetLabel": "Cuentas económicas",
          "metricLabel": "Empleo 15a %",
          "domainLabel": "Economía",
          "loading": 0.2056456786106031
        },
        {
          "featureId": "demography-padron.youthShare",
          "datasetLabel": "Padrón",
          "metricLabel": "0-15 %",
          "domainLabel": "Demografía",
          "loading": 0.18516101372210478
        }
      ],
      "negativeLoadings": [
        {
          "featureId": "demography-padron.seniorShare",
          "datasetLabel": "Padrón",
          "metricLabel": "65+ %",
          "domainLabel": "Demografía",
          "loading": -0.21211239241808605
        },
        {
          "featureId": "demography-padron.seniorYouthGap",
          "datasetLabel": "Padrón",
          "metricLabel": "65+ vs 0-15",
          "domainLabel": "Demografía",
          "loading": -0.2069540092825197
        },
        {
          "featureId": "demography-census.ruralShare",
          "datasetLabel": "Censos",
          "metricLabel": "Rural %",
          "domainLabel": "Demografía",
          "loading": -0.1868558899451594
        },
        {
          "featureId": "health.gapCurrent",
          "datasetLabel": "Salud",
          "metricLabel": "Brecha",
          "domainLabel": "Bienestar",
          "loading": -0.17375162168681113
        }
      ]
    }
  },
  "methodCards": [
    {
      "title": "Ingesta inicial",
      "items": [
        "Fetch inicial sobre 27 datasets cuantitativos ya conectados al observatorio.",
        "Persistencia en SQLite local: data/observatory.sqlite.",
        "2557 observaciones territorio-métrica y 118 features analíticas reutilizables."
      ]
    },
    {
      "title": "Salud del pipeline",
      "items": [
        "27 datasets útiles sobre 27 intentados.",
        "0 datasets vacíos y 0 con error en esta ejecución.",
        "1 dataset quedó fuera de la síntesis por no ser territorial."
      ]
    },
    {
      "title": "Algoritmos",
      "items": [
        "Correlaciones de Spearman entre features de datasets distintos.",
        "PCA de dos ejes latentes para condensar estructura multivariable (21.2% y 15.2% de varianza).",
        "Score de anomalía territorial calculado como desviación media absoluta sobre la malla estandarizada."
      ]
    },
    {
      "title": "Validación",
      "items": [
        "Comprobación automática de conteos entre JSON intermedio, snapshot JS y SQLite final.",
        "La validación falla si no coinciden runs, datasets, métricas, relaciones o perfiles territoriales.",
        "La base queda preparada para consultas posteriores sin rehacer el análisis en navegador."
      ]
    },
    {
      "title": "Límites",
      "items": [
        "Correlación no implica causalidad.",
        "Los periodos no son idénticos entre módulos: se comparan últimos cortes disponibles y métricas estructurales.",
        "Los módulos documentales no entran en esta base; solo los cuantitativos con salida territorial reutilizable."
      ]
    }
  ],
  "experimental": {
    "latestPeriod": "Síntesis experimental · 5 abr 2026, 14:16",
    "coverageCopy": "12 relaciones menos directas seleccionadas dentro de 294 candidatas, con 19 territorios comparables.",
    "resolutionCopy": "La lectura experimental deja fuera varios bucles socioeconómicos demasiado previsibles y prioriza correlaciones transversales menos obvias pero aún consistentes.",
    "readyStatus": "Síntesis experimental lista · 12 relaciones menos obvias",
    "coverage": {
      "datasetCount": 27,
      "territoryCount": 19,
      "featureCount": 118,
      "metricCount": 2557
    },
    "pipelineHealth": {
      "totalDatasets": 27,
      "skippedCount": 1,
      "okCount": 27,
      "emptyCount": 0,
      "errorCount": 0,
      "warningCount": 1,
      "issueCount": 0,
      "weakestDatasets": [
        {
          "datasetId": "demography-events",
          "datasetLabel": "Fenómenos demográficos",
          "territoryCount": 11,
          "featureCount": 6
        },
        {
          "datasetId": "agriculture",
          "datasetLabel": "Agricultura",
          "territoryCount": 16,
          "featureCount": 4
        },
        {
          "datasetId": "waste",
          "datasetLabel": "Residuos",
          "territoryCount": 16,
          "featureCount": 4
        }
      ]
    },
    "warnings": [
      "1 datasets dejaron advertencias de cobertura o reutilización.",
      "Cobertura más débil entre datasets útiles: Fenómenos demográficos (11 territorios) · Agricultura (16 territorios) · Residuos (16 territorios)."
    ],
    "observations": [
      "La lectura experimental parte de 294 cruces candidatos entre 118 métricas y se queda solo con los patrones menos directos y más repetidos.",
      "Aparece una relación menos directa entre ipc vs su media histórica y rural %: cuando una sube, la otra suele bajar. El patrón se ve especialmente en Ceuta, Castilla-La Mancha y Castilla y León.",
      "Aparece una relación menos directa entre el peso de la población extranjera y el uso reciente de internet: cuando una sube, la otra también suele hacerlo. El patrón se ve especialmente en Ceuta, Asturias y Extremadura.",
      "Aparece una relación menos directa entre el nivel del PIB real y el peso de la vivienda turística: cuando una sube, la otra también suele hacerlo. El patrón se ve especialmente en Canarias, Baleares y Ceuta.",
      "Aparece una relación menos directa entre la esperanza de vida de las mujeres y el esfuerzo en I+D: cuando una sube, la otra también suele hacerlo. El patrón se ve especialmente en Ceuta, Madrid y Navarra.",
      "Aparece una relación menos directa entre la distancia entre mayores y jóvenes y el aumento de la inversión ambiental a largo plazo: cuando una sube, la otra suele bajar. El patrón se ve especialmente en Murcia, Andalucía y Asturias.",
      "Aparece una relación menos directa entre 500k+ % y cuota españa: cuando una sube, la otra también suele hacerlo. El patrón se ve especialmente en Madrid, Cataluña y Aragón.",
      "Aparece una relación menos directa entre el crecimiento económico de los últimos 15 años y el agua no registrada: cuando una sube, la otra suele bajar. El patrón se ve especialmente en Ceuta, Madrid y Baleares.",
      "Aparece una relación menos directa entre el peso de la discapacidad y el uso diario de internet: cuando una sube, la otra suele bajar. El patrón se ve especialmente en Ceuta, Baleares y Galicia.",
      "Aparece una relación menos directa entre la esperanza de vida total y la distancia en I+D frente a España: cuando una sube, la otra también suele hacerlo. El patrón se ve especialmente en Madrid, Ceuta y Navarra.",
      "Aparece una relación menos directa entre el coste laboral por hora y la recogida separada de residuos: cuando una sube, la otra también suele hacerlo. El patrón se ve especialmente en Navarra, País Vasco y Extremadura.",
      "Aparece una relación menos directa entre la presión de precios de la vivienda y el precio medio por habitación: cuando una sube, la otra también suele hacerlo. El patrón se ve especialmente en Madrid, Cataluña y Extremadura.",
      "Aparece una relación menos directa entre el crecimiento reciente de la población y la ventaja digital frente a España: cuando una sube, la otra también suele hacerlo. El patrón se ve especialmente en Ceuta, Extremadura y Madrid.",
      "Ceuta aparece una y otra vez sosteniendo relaciones poco obvias: entra en 8 patrones y en 6 combinaciones temáticas distintas.",
      "Madrid aparece una y otra vez sosteniendo relaciones poco obvias: entra en 9 patrones y en 8 combinaciones temáticas distintas.",
      "Baleares aparece una y otra vez sosteniendo relaciones poco obvias: entra en 4 patrones y en 4 combinaciones temáticas distintas.",
      "Canarias aparece una y otra vez sosteniendo relaciones poco obvias: entra en 1 patrones y en 1 combinaciones temáticas distintas.",
      "Navarra aparece una y otra vez sosteniendo relaciones poco obvias: entra en 3 patrones y en 2 combinaciones temáticas distintas.",
      "País Vasco aparece una y otra vez sosteniendo relaciones poco obvias: entra en 3 patrones y en 2 combinaciones temáticas distintas.",
      "El cruce ciencia y digital · demografía es uno de los que más repite señales menos evidentes en esta pasada experimental.",
      "El cruce economía · servicios es uno de los que más repite señales menos evidentes en esta pasada experimental.",
      "El cruce bienestar · ciencia y digital es uno de los que más repite señales menos evidentes en esta pasada experimental."
    ],
    "strongestRelation": {
      "id": "ipc.historicalZ__demography-census.ruralShare",
      "leftFeatureId": "ipc.historicalZ",
      "rightFeatureId": "demography-census.ruralShare",
      "leftDatasetId": "ipc",
      "rightDatasetId": "demography-census",
      "leftDomainId": "precios",
      "rightDomainId": "demografia",
      "leftLabel": "IPC · IPC vs su media histórica",
      "rightLabel": "Censos · Rural %",
      "leftMetricLabel": "IPC vs su media histórica",
      "rightMetricLabel": "Rural %",
      "leftDomainLabel": "Precios",
      "rightDomainLabel": "Demografía",
      "xLabel": "Desviación del IPC frente a su media (desv. típicas)",
      "yLabel": "Peso rural (%)",
      "correlation": -0.8310663371353085,
      "direction": "negative",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y inversa",
      "sampleSize": 19,
      "xDigits": 2,
      "yDigits": 1,
      "digits": 2,
      "points": [
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 0.4217161687510358,
          "y": 18.59888646772113,
          "xz": -0.34338642486195453,
          "yz": -0.24529770510301252
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 0.42234631598935246,
          "y": 28.47713760817106,
          "xz": -0.3344313514322536,
          "yz": 0.39963287626997895
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": 0.46903376207388553,
          "y": 14.2456911837719,
          "xz": 0.32904772537692345,
          "yz": -0.5295088195391724
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 0.4168287982866144,
          "y": 14.1491258109012,
          "xz": -0.41284124228519753,
          "yz": -0.5358133729647258
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 0.5674188690878851,
          "y": 10.074347039620765,
          "xz": 1.7272064478572635,
          "yz": -0.8018472492616305
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 0.41256849850351734,
          "y": 35.58285309026099,
          "xz": -0.47338470747928085,
          "yz": 0.8635503401791417
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": 0.3485367698311477,
          "y": 42.726054786294135,
          "xz": -1.3833447885922598,
          "yz": 1.3299152014472229
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 0.3296382431319589,
          "y": 43.87498365765635,
          "xz": -1.6519132818169362,
          "yz": 1.4049263906171003
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 0.43003740056055745,
          "y": 17.255369993030634,
          "xz": -0.22513272580760407,
          "yz": -0.33301311634197683
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 0.45070054515554075,
          "y": 16.375063546255223,
          "xz": 0.06851289522361054,
          "yz": -0.3904865031219974
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": 0.4189092016950101,
          "y": 49.53419819717187,
          "xz": -0.3832764609884469,
          "yz": 1.774404800427806
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": 0.3966434128242463,
          "y": 29.070250163827783,
          "xz": -0.6996973895964155,
          "yz": 0.4383559680299126
        },
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 0.5391375910879543,
          "y": 5.564567663861918,
          "xz": 1.3252989161322841,
          "yz": -1.0962814151194147
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 0.4609809058440445,
          "y": 3.152195761911393,
          "xz": 0.214607933417046,
          "yz": -1.253780186014397
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 0.417756711765154,
          "y": 43.12923518762777,
          "xz": -0.399654588704157,
          "yz": 1.3562380157726799
        },
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 0.4277286372913405,
          "y": 19.142343521932194,
          "xz": -0.25794274757785646,
          "yz": -0.20981651830787393
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 0.4144342229966532,
          "y": 33.81272509738283,
          "xz": -0.4468707456308483,
          "yz": 0.747982345468337
        },
        {
          "territoryId": "ceuta",
          "label": "Ceuta",
          "x": 0.6360873841585775,
          "y": 0,
          "xz": 2.7030602759391877,
          "yz": -1.459580526218989
        },
        {
          "territoryId": "melilla",
          "label": "Melilla",
          "x": 0.49120621580987983,
          "y": 0,
          "xz": 0.6441422608268982,
          "yz": -1.459580526218989
        }
      ],
      "supportTerritories": [
        {
          "label": "Ceuta",
          "score": 8.211504434566251,
          "mode": "alto-bajo"
        },
        {
          "label": "Castilla - La Mancha",
          "score": 3.54718207360996,
          "mode": "bajo-alto"
        },
        {
          "label": "Castilla y León",
          "score": 2.4958346144213386,
          "mode": "bajo-alto"
        },
        {
          "label": "Madrid, Comunidad de",
          "score": 1.7591577232819753,
          "mode": "alto-bajo"
        }
      ],
      "surpriseScore": 1.3975468617105264
    },
    "strongestPositive": {
      "id": "demography-padron.foreignShare__science-tic.last3",
      "leftFeatureId": "demography-padron.foreignShare",
      "rightFeatureId": "science-tic.last3",
      "leftDatasetId": "demography-padron",
      "rightDatasetId": "science-tic",
      "leftDomainId": "demografia",
      "rightDomainId": "ciencia",
      "leftLabel": "Padrón · Extranj. %",
      "rightLabel": "TIC · Últ. 3m",
      "leftMetricLabel": "Extranj. %",
      "rightMetricLabel": "Últ. 3m",
      "leftDomainLabel": "Demografía",
      "rightDomainLabel": "Ciencia y digital",
      "xLabel": "Peso de población extranjera (%)",
      "yLabel": "Uso reciente de internet (%)",
      "correlation": 0.8050924964186393,
      "direction": "positive",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y positiva",
      "sampleSize": 19,
      "xDigits": 1,
      "yDigits": 1,
      "digits": 1,
      "points": [
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 8.72,
          "y": 94.7,
          "xz": -0.40739550509210165,
          "yz": -0.6780094921993283
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 16.32,
          "y": 97.8,
          "xz": 1.2982557252732045,
          "yz": 1.0890152463201783
        },
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 14.07,
          "y": 98,
          "xz": 0.7932931899676863,
          "yz": 1.2030168423536967
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 15.39,
          "y": 97.2,
          "xz": 1.0895378773469238,
          "yz": 0.7470104582196313
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": 4.41,
          "y": 93.9,
          "xz": -1.3746792949440056,
          "yz": -1.1340158763333936
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": 6.18,
          "y": 94.8,
          "xz": -0.9774421005036648,
          "yz": -0.6210086941825731
        },
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 8.36,
          "y": 95.5,
          "xz": -0.4881895107409849,
          "yz": -0.22200310806526283
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 13.25,
          "y": 96.4,
          "xz": 0.6092623993230084,
          "yz": 0.29100407408556583
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 9.42,
          "y": 96,
          "xz": -0.2502960496637184,
          "yz": 0.06300088201852908
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 14.8,
          "y": 95.7,
          "xz": 0.9571254792001433,
          "yz": -0.10800151203174445
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 12.42,
          "y": 97.3,
          "xz": 0.4229873307436394,
          "yz": 0.8040112562363864
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 18.87,
          "y": 97.3,
          "xz": 1.8705465986194587,
          "yz": 0.8040112562363864
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": 3.33,
          "y": 93.9,
          "xz": -1.6170613118906545,
          "yz": -1.1340158763333936
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": 4.54,
          "y": 93.3,
          "xz": -1.3455036817930204,
          "yz": -1.4760206644339489
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 11.06,
          "y": 97.1,
          "xz": 0.11776553162563734,
          "yz": 0.690009660202868
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 6.36,
          "y": 96.7,
          "xz": -0.9370450976792232,
          "yz": 0.46200646813583934
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 13.05,
          "y": 96.3,
          "xz": 0.5643768406291847,
          "yz": 0.23400327606880258
        },
        {
          "territoryId": "melilla",
          "label": "Melilla",
          "x": 13.71,
          "y": 98.4,
          "xz": 0.7124991843188034,
          "yz": 1.4310200344207336
        },
        {
          "territoryId": "ceuta",
          "label": "Ceuta",
          "x": 5.91,
          "y": 91.6,
          "xz": -1.0380376047403268,
          "yz": -2.445034230718843
        }
      ],
      "supportTerritories": [
        {
          "label": "Ceuta",
          "score": 4.4200834256307795,
          "mode": "bajo-bajo"
        },
        {
          "label": "Asturias, Principado de",
          "score": 2.8017613152673495,
          "mode": "bajo-bajo"
        },
        {
          "label": "Extremadura",
          "score": 2.5224258103953767,
          "mode": "bajo-bajo"
        },
        {
          "label": "Balears, Illes",
          "score": 2.011187966309685,
          "mode": "alto-alto"
        }
      ],
      "surpriseScore": 1.3151185928998474
    },
    "strongestNegative": {
      "id": "ipc.historicalZ__demography-census.ruralShare",
      "leftFeatureId": "ipc.historicalZ",
      "rightFeatureId": "demography-census.ruralShare",
      "leftDatasetId": "ipc",
      "rightDatasetId": "demography-census",
      "leftDomainId": "precios",
      "rightDomainId": "demografia",
      "leftLabel": "IPC · IPC vs su media histórica",
      "rightLabel": "Censos · Rural %",
      "leftMetricLabel": "IPC vs su media histórica",
      "rightMetricLabel": "Rural %",
      "leftDomainLabel": "Precios",
      "rightDomainLabel": "Demografía",
      "xLabel": "Desviación del IPC frente a su media (desv. típicas)",
      "yLabel": "Peso rural (%)",
      "correlation": -0.8310663371353085,
      "direction": "negative",
      "strengthLabel": "muy fuerte",
      "strengthCopy": "muy fuerte y inversa",
      "sampleSize": 19,
      "xDigits": 2,
      "yDigits": 1,
      "digits": 2,
      "points": [
        {
          "territoryId": "andalucia",
          "label": "Andalucía",
          "x": 0.4217161687510358,
          "y": 18.59888646772113,
          "xz": -0.34338642486195453,
          "yz": -0.24529770510301252
        },
        {
          "territoryId": "aragon",
          "label": "Aragón",
          "x": 0.42234631598935246,
          "y": 28.47713760817106,
          "xz": -0.3344313514322536,
          "yz": 0.39963287626997895
        },
        {
          "territoryId": "asturias",
          "label": "Asturias, Principado de",
          "x": 0.46903376207388553,
          "y": 14.2456911837719,
          "xz": 0.32904772537692345,
          "yz": -0.5295088195391724
        },
        {
          "territoryId": "balears",
          "label": "Balears, Illes",
          "x": 0.4168287982866144,
          "y": 14.1491258109012,
          "xz": -0.41284124228519753,
          "yz": -0.5358133729647258
        },
        {
          "territoryId": "canarias",
          "label": "Canarias",
          "x": 0.5674188690878851,
          "y": 10.074347039620765,
          "xz": 1.7272064478572635,
          "yz": -0.8018472492616305
        },
        {
          "territoryId": "cantabria",
          "label": "Cantabria",
          "x": 0.41256849850351734,
          "y": 35.58285309026099,
          "xz": -0.47338470747928085,
          "yz": 0.8635503401791417
        },
        {
          "territoryId": "castilla-y-leon",
          "label": "Castilla y León",
          "x": 0.3485367698311477,
          "y": 42.726054786294135,
          "xz": -1.3833447885922598,
          "yz": 1.3299152014472229
        },
        {
          "territoryId": "castilla-la-mancha",
          "label": "Castilla - La Mancha",
          "x": 0.3296382431319589,
          "y": 43.87498365765635,
          "xz": -1.6519132818169362,
          "yz": 1.4049263906171003
        },
        {
          "territoryId": "cataluna",
          "label": "Cataluña",
          "x": 0.43003740056055745,
          "y": 17.255369993030634,
          "xz": -0.22513272580760407,
          "yz": -0.33301311634197683
        },
        {
          "territoryId": "comunitat-valenciana",
          "label": "Comunitat Valenciana",
          "x": 0.45070054515554075,
          "y": 16.375063546255223,
          "xz": 0.06851289522361054,
          "yz": -0.3904865031219974
        },
        {
          "territoryId": "extremadura",
          "label": "Extremadura",
          "x": 0.4189092016950101,
          "y": 49.53419819717187,
          "xz": -0.3832764609884469,
          "yz": 1.774404800427806
        },
        {
          "territoryId": "galicia",
          "label": "Galicia",
          "x": 0.3966434128242463,
          "y": 29.070250163827783,
          "xz": -0.6996973895964155,
          "yz": 0.4383559680299126
        },
        {
          "territoryId": "madrid",
          "label": "Madrid, Comunidad de",
          "x": 0.5391375910879543,
          "y": 5.564567663861918,
          "xz": 1.3252989161322841,
          "yz": -1.0962814151194147
        },
        {
          "territoryId": "murcia",
          "label": "Murcia, Región de",
          "x": 0.4609809058440445,
          "y": 3.152195761911393,
          "xz": 0.214607933417046,
          "yz": -1.253780186014397
        },
        {
          "territoryId": "navarra",
          "label": "Navarra, Comunidad Foral de",
          "x": 0.417756711765154,
          "y": 43.12923518762777,
          "xz": -0.399654588704157,
          "yz": 1.3562380157726799
        },
        {
          "territoryId": "pais-vasco",
          "label": "País Vasco",
          "x": 0.4277286372913405,
          "y": 19.142343521932194,
          "xz": -0.25794274757785646,
          "yz": -0.20981651830787393
        },
        {
          "territoryId": "la-rioja",
          "label": "Rioja, La",
          "x": 0.4144342229966532,
          "y": 33.81272509738283,
          "xz": -0.4468707456308483,
          "yz": 0.747982345468337
        },
        {
          "territoryId": "ceuta",
          "label": "Ceuta",
          "x": 0.6360873841585775,
          "y": 0,
          "xz": 2.7030602759391877,
          "yz": -1.459580526218989
        },
        {
          "territoryId": "melilla",
          "label": "Melilla",
          "x": 0.49120621580987983,
          "y": 0,
          "xz": 0.6441422608268982,
          "yz": -1.459580526218989
        }
      ],
      "supportTerritories": [
        {
          "label": "Ceuta",
          "score": 8.211504434566251,
          "mode": "alto-bajo"
        },
        {
          "label": "Castilla - La Mancha",
          "score": 3.54718207360996,
          "mode": "bajo-alto"
        },
        {
          "label": "Castilla y León",
          "score": 2.4958346144213386,
          "mode": "bajo-alto"
        },
        {
          "label": "Madrid, Comunidad de",
          "score": 1.7591577232819753,
          "mode": "alto-bajo"
        }
      ],
      "surpriseScore": 1.3975468617105264
    },
    "relations": [
      {
        "id": "ipc.historicalZ__demography-census.ruralShare",
        "leftFeatureId": "ipc.historicalZ",
        "rightFeatureId": "demography-census.ruralShare",
        "leftDatasetId": "ipc",
        "rightDatasetId": "demography-census",
        "leftDomainId": "precios",
        "rightDomainId": "demografia",
        "leftLabel": "IPC · IPC vs su media histórica",
        "rightLabel": "Censos · Rural %",
        "leftMetricLabel": "IPC vs su media histórica",
        "rightMetricLabel": "Rural %",
        "leftDomainLabel": "Precios",
        "rightDomainLabel": "Demografía",
        "xLabel": "Desviación del IPC frente a su media (desv. típicas)",
        "yLabel": "Peso rural (%)",
        "correlation": -0.8310663371353085,
        "direction": "negative",
        "strengthLabel": "muy fuerte",
        "strengthCopy": "muy fuerte y inversa",
        "sampleSize": 19,
        "xDigits": 2,
        "yDigits": 1,
        "digits": 2,
        "points": [
          {
            "territoryId": "andalucia",
            "label": "Andalucía",
            "x": 0.4217161687510358,
            "y": 18.59888646772113,
            "xz": -0.34338642486195453,
            "yz": -0.24529770510301252
          },
          {
            "territoryId": "aragon",
            "label": "Aragón",
            "x": 0.42234631598935246,
            "y": 28.47713760817106,
            "xz": -0.3344313514322536,
            "yz": 0.39963287626997895
          },
          {
            "territoryId": "asturias",
            "label": "Asturias, Principado de",
            "x": 0.46903376207388553,
            "y": 14.2456911837719,
            "xz": 0.32904772537692345,
            "yz": -0.5295088195391724
          },
          {
            "territoryId": "balears",
            "label": "Balears, Illes",
            "x": 0.4168287982866144,
            "y": 14.1491258109012,
            "xz": -0.41284124228519753,
            "yz": -0.5358133729647258
          },
          {
            "territoryId": "canarias",
            "label": "Canarias",
            "x": 0.5674188690878851,
            "y": 10.074347039620765,
            "xz": 1.7272064478572635,
            "yz": -0.8018472492616305
          },
          {
            "territoryId": "cantabria",
            "label": "Cantabria",
            "x": 0.41256849850351734,
            "y": 35.58285309026099,
            "xz": -0.47338470747928085,
            "yz": 0.8635503401791417
          },
          {
            "territoryId": "castilla-y-leon",
            "label": "Castilla y León",
            "x": 0.3485367698311477,
            "y": 42.726054786294135,
            "xz": -1.3833447885922598,
            "yz": 1.3299152014472229
          },
          {
            "territoryId": "castilla-la-mancha",
            "label": "Castilla - La Mancha",
            "x": 0.3296382431319589,
            "y": 43.87498365765635,
            "xz": -1.6519132818169362,
            "yz": 1.4049263906171003
          },
          {
            "territoryId": "cataluna",
            "label": "Cataluña",
            "x": 0.43003740056055745,
            "y": 17.255369993030634,
            "xz": -0.22513272580760407,
            "yz": -0.33301311634197683
          },
          {
            "territoryId": "comunitat-valenciana",
            "label": "Comunitat Valenciana",
            "x": 0.45070054515554075,
            "y": 16.375063546255223,
            "xz": 0.06851289522361054,
            "yz": -0.3904865031219974
          },
          {
            "territoryId": "extremadura",
            "label": "Extremadura",
            "x": 0.4189092016950101,
            "y": 49.53419819717187,
            "xz": -0.3832764609884469,
            "yz": 1.774404800427806
          },
          {
            "territoryId": "galicia",
            "label": "Galicia",
            "x": 0.3966434128242463,
            "y": 29.070250163827783,
            "xz": -0.6996973895964155,
            "yz": 0.4383559680299126
          },
          {
            "territoryId": "madrid",
            "label": "Madrid, Comunidad de",
            "x": 0.5391375910879543,
            "y": 5.564567663861918,
            "xz": 1.3252989161322841,
            "yz": -1.0962814151194147
          },
          {
            "territoryId": "murcia",
            "label": "Murcia, Región de",
            "x": 0.4609809058440445,
            "y": 3.152195761911393,
            "xz": 0.214607933417046,
            "yz": -1.253780186014397
          },
          {
            "territoryId": "navarra",
            "label": "Navarra, Comunidad Foral de",
            "x": 0.417756711765154,
            "y": 43.12923518762777,
            "xz": -0.399654588704157,
            "yz": 1.3562380157726799
          },
          {
            "territoryId": "pais-vasco",
            "label": "País Vasco",
            "x": 0.4277286372913405,
            "y": 19.142343521932194,
            "xz": -0.25794274757785646,
            "yz": -0.20981651830787393
          },
          {
            "territoryId": "la-rioja",
            "label": "Rioja, La",
            "x": 0.4144342229966532,
            "y": 33.81272509738283,
            "xz": -0.4468707456308483,
            "yz": 0.747982345468337
          },
          {
            "territoryId": "ceuta",
            "label": "Ceuta",
            "x": 0.6360873841585775,
            "y": 0,
            "xz": 2.7030602759391877,
            "yz": -1.459580526218989
          },
          {
            "territoryId": "melilla",
            "label": "Melilla",
            "x": 0.49120621580987983,
            "y": 0,
            "xz": 0.6441422608268982,
            "yz": -1.459580526218989
          }
        ],
        "supportTerritories": [
          {
            "label": "Ceuta",
            "score": 8.211504434566251,
            "mode": "alto-bajo"
          },
          {
            "label": "Castilla - La Mancha",
            "score": 3.54718207360996,
            "mode": "bajo-alto"
          },
          {
            "label": "Castilla y León",
            "score": 2.4958346144213386,
            "mode": "bajo-alto"
          },
          {
            "label": "Madrid, Comunidad de",
            "score": 1.7591577232819753,
            "mode": "alto-bajo"
          }
        ],
        "surpriseScore": 1.3975468617105264
      },
      {
        "id": "demography-padron.foreignShare__science-tic.last3",
        "leftFeatureId": "demography-padron.foreignShare",
        "rightFeatureId": "science-tic.last3",
        "leftDatasetId": "demography-padron",
        "rightDatasetId": "science-tic",
        "leftDomainId": "demografia",
        "rightDomainId": "ciencia",
        "leftLabel": "Padrón · Extranj. %",
        "rightLabel": "TIC · Últ. 3m",
        "leftMetricLabel": "Extranj. %",
        "rightMetricLabel": "Últ. 3m",
        "leftDomainLabel": "Demografía",
        "rightDomainLabel": "Ciencia y digital",
        "xLabel": "Peso de población extranjera (%)",
        "yLabel": "Uso reciente de internet (%)",
        "correlation": 0.8050924964186393,
        "direction": "positive",
        "strengthLabel": "muy fuerte",
        "strengthCopy": "muy fuerte y positiva",
        "sampleSize": 19,
        "xDigits": 1,
        "yDigits": 1,
        "digits": 1,
        "points": [
          {
            "territoryId": "andalucia",
            "label": "Andalucía",
            "x": 8.72,
            "y": 94.7,
            "xz": -0.40739550509210165,
            "yz": -0.6780094921993283
          },
          {
            "territoryId": "cataluna",
            "label": "Cataluña",
            "x": 16.32,
            "y": 97.8,
            "xz": 1.2982557252732045,
            "yz": 1.0890152463201783
          },
          {
            "territoryId": "madrid",
            "label": "Madrid, Comunidad de",
            "x": 14.07,
            "y": 98,
            "xz": 0.7932931899676863,
            "yz": 1.2030168423536967
          },
          {
            "territoryId": "comunitat-valenciana",
            "label": "Comunitat Valenciana",
            "x": 15.39,
            "y": 97.2,
            "xz": 1.0895378773469238,
            "yz": 0.7470104582196313
          },
          {
            "territoryId": "galicia",
            "label": "Galicia",
            "x": 4.41,
            "y": 93.9,
            "xz": -1.3746792949440056,
            "yz": -1.1340158763333936
          },
          {
            "territoryId": "castilla-y-leon",
            "label": "Castilla y León",
            "x": 6.18,
            "y": 94.8,
            "xz": -0.9774421005036648,
            "yz": -0.6210086941825731
          },
          {
            "territoryId": "pais-vasco",
            "label": "País Vasco",
            "x": 8.36,
            "y": 95.5,
            "xz": -0.4881895107409849,
            "yz": -0.22200310806526283
          },
          {
            "territoryId": "canarias",
            "label": "Canarias",
            "x": 13.25,
            "y": 96.4,
            "xz": 0.6092623993230084,
            "yz": 0.29100407408556583
          },
          {
            "territoryId": "castilla-la-mancha",
            "label": "Castilla - La Mancha",
            "x": 9.42,
            "y": 96,
            "xz": -0.2502960496637184,
            "yz": 0.06300088201852908
          },
          {
            "territoryId": "murcia",
            "label": "Murcia, Región de",
            "x": 14.8,
            "y": 95.7,
            "xz": 0.9571254792001433,
            "yz": -0.10800151203174445
          },
          {
            "territoryId": "aragon",
            "label": "Aragón",
            "x": 12.42,
            "y": 97.3,
            "xz": 0.4229873307436394,
            "yz": 0.8040112562363864
          },
          {
            "territoryId": "balears",
            "label": "Balears, Illes",
            "x": 18.87,
            "y": 97.3,
            "xz": 1.8705465986194587,
            "yz": 0.8040112562363864
          },
          {
            "territoryId": "extremadura",
            "label": "Extremadura",
            "x": 3.33,
            "y": 93.9,
            "xz": -1.6170613118906545,
            "yz": -1.1340158763333936
          },
          {
            "territoryId": "asturias",
            "label": "Asturias, Principado de",
            "x": 4.54,
            "y": 93.3,
            "xz": -1.3455036817930204,
            "yz": -1.4760206644339489
          },
          {
            "territoryId": "navarra",
            "label": "Navarra, Comunidad Foral de",
            "x": 11.06,
            "y": 97.1,
            "xz": 0.11776553162563734,
            "yz": 0.690009660202868
          },
          {
            "territoryId": "cantabria",
            "label": "Cantabria",
            "x": 6.36,
            "y": 96.7,
            "xz": -0.9370450976792232,
            "yz": 0.46200646813583934
          },
          {
            "territoryId": "la-rioja",
            "label": "Rioja, La",
            "x": 13.05,
            "y": 96.3,
            "xz": 0.5643768406291847,
            "yz": 0.23400327606880258
          },
          {
            "territoryId": "melilla",
            "label": "Melilla",
            "x": 13.71,
            "y": 98.4,
            "xz": 0.7124991843188034,
            "yz": 1.4310200344207336
          },
          {
            "territoryId": "ceuta",
            "label": "Ceuta",
            "x": 5.91,
            "y": 91.6,
            "xz": -1.0380376047403268,
            "yz": -2.445034230718843
          }
        ],
        "supportTerritories": [
          {
            "label": "Ceuta",
            "score": 4.4200834256307795,
            "mode": "bajo-bajo"
          },
          {
            "label": "Asturias, Principado de",
            "score": 2.8017613152673495,
            "mode": "bajo-bajo"
          },
          {
            "label": "Extremadura",
            "score": 2.5224258103953767,
            "mode": "bajo-bajo"
          },
          {
            "label": "Balears, Illes",
            "score": 2.011187966309685,
            "mode": "alto-alto"
          }
        ],
        "surpriseScore": 1.3151185928998474
      },
      {
        "id": "economy-accounts.indexCurrent__experimental-tourist-housing.shareCurrent",
        "leftFeatureId": "economy-accounts.indexCurrent",
        "rightFeatureId": "experimental-tourist-housing.shareCurrent",
        "leftDatasetId": "economy-accounts",
        "rightDatasetId": "experimental-tourist-housing",
        "leftDomainId": "economia",
        "rightDomainId": "servicios",
        "leftLabel": "Cuentas económicas · PIB índice",
        "rightLabel": "Vivienda turística experimental · % parque",
        "leftMetricLabel": "PIB índice",
        "rightMetricLabel": "% parque",
        "leftDomainLabel": "Economía",
        "rightDomainLabel": "Servicios",
        "xLabel": "Índice de PIB real (índice)",
        "yLabel": "Peso de vivienda turística (% del parque)",
        "correlation": 0.7810443928726765,
        "direction": "positive",
        "strengthLabel": "muy fuerte",
        "strengthCopy": "muy fuerte y positiva",
        "sampleSize": 19,
        "xDigits": 1,
        "yDigits": 2,
        "digits": 2,
        "points": [
          {
            "territoryId": "canarias",
            "label": "Canarias",
            "x": 133,
            "y": 4.56,
            "xz": 2.0265582440342973,
            "yz": 3.2363196875471716
          },
          {
            "territoryId": "murcia",
            "label": "Murcia, Región de",
            "x": 117.7,
            "y": 0.67,
            "xz": -0.11103421438649076,
            "yz": -0.35198496451720673
          },
          {
            "territoryId": "balears",
            "label": "Balears, Illes",
            "x": 139.9,
            "y": 2.97,
            "xz": 2.990570529204458,
            "yz": 1.7696347526416807
          },
          {
            "territoryId": "andalucia",
            "label": "Andalucía",
            "x": 118.6,
            "y": 1.96,
            "xz": 0.014706518461789735,
            "yz": 0.8379669638023429
          },
          {
            "territoryId": "cataluna",
            "label": "Cataluña",
            "x": 121.7,
            "y": 1.2,
            "xz": 0.4478134871614278,
            "yz": 0.1369100137846237
          },
          {
            "territoryId": "madrid",
            "label": "Madrid, Comunidad de",
            "x": 123.2,
            "y": 0.52,
            "xz": 0.6573813752418973,
            "yz": -0.4903514678101777
          },
          {
            "territoryId": "castilla-la-mancha",
            "label": "Castilla - La Mancha",
            "x": 113.1,
            "y": 0.34,
            "xz": -0.7537090711665984,
            "yz": -0.6563912717617427
          },
          {
            "territoryId": "comunitat-valenciana",
            "label": "Comunitat Valenciana",
            "x": 120.1,
            "y": 1.47,
            "xz": 0.22427440654225922,
            "yz": 0.38596971971197136
          },
          {
            "territoryId": "navarra",
            "label": "Navarra, Comunidad Foral de",
            "x": 117.8,
            "y": 0.44,
            "xz": -0.09706302184779358,
            "yz": -0.5641469362330955
          },
          {
            "territoryId": "la-rioja",
            "label": "Rioja, La",
            "x": 117.3,
            "y": 0.63,
            "xz": -0.16691898454128343,
            "yz": -0.3888826987286657
          },
          {
            "territoryId": "aragon",
            "label": "Aragón",
            "x": 114.1,
            "y": 0.45,
            "xz": -0.6139971457796187,
            "yz": -0.5549225026802308
          },
          {
            "territoryId": "asturias",
            "label": "Asturias, Principado de",
            "x": 115.7,
            "y": 0.9,
            "xz": -0.39045806516045006,
            "yz": -0.13982299280131805
          },
          {
            "territoryId": "castilla-y-leon",
            "label": "Castilla y León",
            "x": 113.9,
            "y": 0.38,
            "xz": -0.641939530857013,
            "yz": -0.6194935375502839
          },
          {
            "territoryId": "galicia",
            "label": "Galicia",
            "x": 118,
            "y": 0.87,
            "xz": -0.06912063677039726,
            "yz": -0.16749629345991227
          },
          {
            "territoryId": "extremadura",
            "label": "Extremadura",
            "x": 111.8,
            "y": 0.3,
            "xz": -0.9353345741696715,
            "yz": -0.6932890059732016
          },
          {
            "territoryId": "pais-vasco",
            "label": "País Vasco",
            "x": 118.3,
            "y": 0.44,
            "xz": -0.027207059154303763,
            "yz": -0.5641469362330955
          },
          {
            "territoryId": "cantabria",
            "label": "Cantabria",
            "x": 117.1,
            "y": 1.62,
            "xz": -0.19486136961867975,
            "yz": 0.5243362230049423
          },
          {
            "territoryId": "melilla",
            "label": "Melilla",
            "x": 110.4,
            "y": 0.1,
            "xz": -1.1309312697114418,
            "yz": -0.8777776770304963
          },
          {
            "territoryId": "ceuta",
            "label": "Ceuta",
            "x": 109.7,
            "y": 0.16,
            "xz": -1.228729617482328,
            "yz": -0.8224310757133079
          }
        ],
        "supportTerritories": [
          {
            "label": "Canarias",
            "score": 17.258530189569058,
            "mode": "alto-alto"
          },
          {
            "label": "Balears, Illes",
            "score": 12.596020940214085,
            "mode": "alto-alto"
          },
          {
            "label": "Ceuta",
            "score": 1.0363955231905186,
            "mode": "bajo-bajo"
          },
          {
            "label": "Melilla",
            "score": 0.9970289356208737,
            "mode": "bajo-bajo"
          }
        ],
        "surpriseScore": 1.275836015757517
      },
      {
        "id": "health.femaleLifeCurrent__science-rd.current",
        "leftFeatureId": "health.femaleLifeCurrent",
        "rightFeatureId": "science-rd.current",
        "leftDatasetId": "health",
        "rightDatasetId": "science-rd",
        "leftDomainId": "bienestar",
        "rightDomainId": "ciencia",
        "leftLabel": "Salud · Mujeres",
        "rightLabel": "I+D · Actual",
        "leftMetricLabel": "Mujeres",
        "rightMetricLabel": "Actual",
        "leftDomainLabel": "Bienestar",
        "rightDomainLabel": "Ciencia y digital",
        "xLabel": "Esperanza de vida de las mujeres (años)",
        "yLabel": "Gasto en I+D (% del PIB)",
        "correlation": 0.7997936016511867,
        "direction": "positive",
        "strengthLabel": "muy fuerte",
        "strengthCopy": "muy fuerte y positiva",
        "sampleSize": 18,
        "xDigits": 1,
        "yDigits": 2,
        "digits": 2,
        "points": [
          {
            "territoryId": "madrid",
            "label": "Madrid, Comunidad de",
            "x": 87.738048,
            "y": 2.18,
            "xz": 1.524651655271991,
            "yz": 1.6484731768161138
          },
          {
            "territoryId": "castilla-y-leon",
            "label": "Castilla y León",
            "x": 87.278088,
            "y": 1.37,
            "xz": 1.0472116936887534,
            "yz": 0.3042484051170677
          },
          {
            "territoryId": "navarra",
            "label": "Navarra, Comunidad Foral de",
            "x": 87.331551,
            "y": 2.34,
            "xz": 1.1027064598991365,
            "yz": 1.9139990576455546
          },
          {
            "territoryId": "pais-vasco",
            "label": "País Vasco",
            "x": 87.200611,
            "y": 2.3,
            "xz": 0.966790318126564,
            "yz": 1.8476175874381942
          },
          {
            "territoryId": "aragon",
            "label": "Aragón",
            "x": 86.722543,
            "y": 1.16,
            "xz": 0.47055419421542527,
            "yz": -0.044254313471574186
          },
          {
            "territoryId": "cataluna",
            "label": "Cataluña",
            "x": 86.691544,
            "y": 1.82,
            "xz": 0.4383771323641284,
            "yz": 1.051039944949871
          },
          {
            "territoryId": "galicia",
            "label": "Galicia",
            "x": 86.855611,
            "y": 1.3,
            "xz": 0.6086792068425109,
            "yz": 0.18808083225418706
          },
          {
            "territoryId": "la-rioja",
            "label": "Rioja, La",
            "x": 86.510291,
            "y": 0.91,
            "xz": 0.2502359345276994,
            "yz": -0.4591385022675759
          },
          {
            "territoryId": "cantabria",
            "label": "Cantabria",
            "x": 86.6204,
            "y": 0.98,
            "xz": 0.3645294312012616,
            "yz": -0.3429709294046954
          },
          {
            "territoryId": "castilla-la-mancha",
            "label": "Castilla - La Mancha",
            "x": 86.328407,
            "y": 0.55,
            "xz": 0.06143975665874944,
            "yz": -1.0565717341338186
          },
          {
            "territoryId": "balears",
            "label": "Balears, Illes",
            "x": 85.811487,
            "y": 0.4,
            "xz": -0.4751248683990853,
            "yz": -1.3055022474114197
          },
          {
            "territoryId": "comunitat-valenciana",
            "label": "Comunitat Valenciana",
            "x": 85.839393,
            "y": 1.22,
            "xz": -0.4461583505106987,
            "yz": 0.05531789183946635
          },
          {
            "territoryId": "murcia",
            "label": "Murcia, Región de",
            "x": 85.867545,
            "y": 1.12,
            "xz": -0.41693648382991394,
            "yz": -0.11063578367893417
          },
          {
            "territoryId": "asturias",
            "label": "Asturias, Principado de",
            "x": 86.144839,
            "y": 1.03,
            "xz": -0.12910441863455235,
            "yz": -0.259994091645495
          },
          {
            "territoryId": "extremadura",
            "label": "Extremadura",
            "x": 85.987996,
            "y": 0.7,
            "xz": -0.29190795784361967,
            "yz": -0.8076412208562176
          },
          {
            "territoryId": "andalucia",
            "label": "Andalucía",
            "x": 85.417161,
            "y": 1.09,
            "xz": -0.8844365265677763,
            "yz": -0.16042188633445445
          },
          {
            "territoryId": "canarias",
            "label": "Canarias",
            "x": 84.989454,
            "y": 0.52,
            "xz": -1.3283977702604381,
            "yz": -1.106357836789339
          },
          {
            "territoryId": "ceuta",
            "label": "Ceuta",
            "x": 83.510931,
            "y": 0.37,
            "xz": -2.863109406750387,
            "yz": -1.35528835006694
          }
        ],
        "supportTerritories": [
          {
            "label": "Ceuta",
            "score": 8.184406295291122,
            "mode": "bajo-bajo"
          },
          {
            "label": "Madrid, Comunidad de",
            "score": 3.987582456197056,
            "mode": "alto-alto"
          },
          {
            "label": "Navarra, Comunidad Foral de",
            "score": 3.1834978459618823,
            "mode": "alto-alto"
          },
          {
            "label": "País Vasco",
            "score": 2.5136304372071154,
            "mode": "alto-alto"
          }
        ],
        "surpriseScore": 1.2740712074303406
      },
      {
        "id": "demography-padron.seniorYouthGap__other-environment.delta15Pct",
        "leftFeatureId": "demography-padron.seniorYouthGap",
        "rightFeatureId": "other-environment.delta15Pct",
        "leftDatasetId": "demography-padron",
        "rightDatasetId": "other-environment",
        "leftDomainId": "demografia",
        "rightDomainId": "medioambiente",
        "leftLabel": "Padrón · 65+ vs 0-15",
        "rightLabel": "Inversión ambiental · 15a %",
        "leftMetricLabel": "65+ vs 0-15",
        "rightMetricLabel": "15a %",
        "leftDomainLabel": "Demografía",
        "rightDomainLabel": "Medio ambiente",
        "xLabel": "Brecha entre mayores y jóvenes (%)",
        "yLabel": "Cambio ambiental a 15 años (%)",
        "correlation": -0.7818627450980393,
        "direction": "negative",
        "strengthLabel": "muy fuerte",
        "strengthCopy": "muy fuerte y inversa",
        "sampleSize": 17,
        "xDigits": 1,
        "yDigits": 1,
        "digits": 1,
        "points": [
          {
            "territoryId": "andalucia",
            "label": "Andalucía",
            "x": 2.0341905419257227,
            "y": 135.6449014545739,
            "xz": -0.9388070091405681,
            "yz": 2.4478604095609637
          },
          {
            "territoryId": "cataluna",
            "label": "Cataluña",
            "x": 3.8023969116384713,
            "y": -48.87642316962451,
            "xz": -0.5630858495381252,
            "yz": -0.3435784937508702
          },
          {
            "territoryId": "madrid",
            "label": "Madrid, Comunidad de",
            "x": 2.867279495420675,
            "y": 40.96777219132122,
            "xz": -0.7617862987638949,
            "yz": 1.0155846418816543
          },
          {
            "territoryId": "comunitat-valenciana",
            "label": "Comunitat Valenciana",
            "x": 4.981534796125594,
            "y": -33.40337804526317,
            "xz": -0.31253418267435057,
            "yz": -0.10950224158430909
          },
          {
            "territoryId": "galicia",
            "label": "Galicia",
            "x": 13.925702035039306,
            "y": -93.96300815661279,
            "xz": 1.5879865621009137,
            "yz": -1.0256484258114453
          },
          {
            "territoryId": "castilla-y-leon",
            "label": "Castilla y León",
            "x": 13.96916514936948,
            "y": -69.59499938725209,
            "xz": 1.5972219160707786,
            "yz": -0.6570091489496919
          },
          {
            "territoryId": "pais-vasco",
            "label": "País Vasco",
            "x": 9.178715083141093,
            "y": -45.29347908683333,
            "xz": 0.5793127598033883,
            "yz": -0.28937570975577515
          },
          {
            "territoryId": "canarias",
            "label": "Canarias",
            "x": 3.9317151436308304,
            "y": -46.99519693857893,
            "xz": -0.5356073849685173,
            "yz": -0.31511930022423396
          },
          {
            "territoryId": "castilla-la-mancha",
            "label": "Castilla - La Mancha",
            "x": 3.805918976412924,
            "y": -51.82533693662764,
            "xz": -0.5623374559773288,
            "yz": -0.3881896660827909
          },
          {
            "territoryId": "murcia",
            "label": "Murcia, Región de",
            "x": -1.477924482236837,
            "y": 124.64958566808929,
            "xz": -1.6850863756999637,
            "yz": 2.281523254204521
          },
          {
            "territoryId": "aragon",
            "label": "Aragón",
            "x": 7.614556119775466,
            "y": -56.498640925982116,
            "xz": 0.24694905521286584,
            "yz": -0.4588874165430956
          },
          {
            "territoryId": "balears",
            "label": "Balears, Illes",
            "x": 0.917853005841117,
            "y": -36.59341210042128,
            "xz": -1.1760144079769268,
            "yz": -0.1577610820332042
          },
          {
            "territoryId": "extremadura",
            "label": "Extremadura",
            "x": 7.546436399766396,
            "y": -45.73911522272775,
            "xz": 0.23247448899028203,
            "yz": -0.2961172939547328
          },
          {
            "territoryId": "asturias",
            "label": "Asturias, Principado de",
            "x": 15.97474235731363,
            "y": -87.05933935313138,
            "xz": 2.023381332272531,
            "yz": -0.9212097127636907
          },
          {
            "territoryId": "navarra",
            "label": "Navarra, Comunidad Foral de",
            "x": 4.333724328695093,
            "y": 18.803817750173206,
            "xz": -0.45018559271034597,
            "yz": 0.6802883025330368
          },
          {
            "territoryId": "cantabria",
            "label": "Cantabria",
            "x": 9.702734189497132,
            "y": -90.65803099785373,
            "xz": 0.6906600944054639,
            "yz": -0.9756507259016586
          },
          {
            "territoryId": "la-rioja",
            "label": "Rioja, La",
            "x": 6.581596288747454,
            "y": -58.37066440518526,
            "xz": 0.02745834859379776,
            "yz": -0.48720739082467807
          }
        ],
        "supportTerritories": [
          {
            "label": "Murcia, Región de",
            "score": 7.624941799746128,
            "mode": "bajo-alto"
          },
          {
            "label": "Andalucía",
            "score": 3.8913968742002063,
            "mode": "bajo-alto"
          },
          {
            "label": "Asturias, Principado de",
            "score": 2.744297806585878,
            "mode": "alto-bajo"
          },
          {
            "label": "Galicia",
            "score": 2.1284344538418565,
            "mode": "alto-bajo"
          }
        ],
        "surpriseScore": 1.253841911764706
      },
      {
        "id": "demography-census.metroShare__services-transport.shareCurrent",
        "leftFeatureId": "demography-census.metroShare",
        "rightFeatureId": "services-transport.shareCurrent",
        "leftDatasetId": "demography-census",
        "rightDatasetId": "services-transport",
        "leftDomainId": "demografia",
        "rightDomainId": "servicios",
        "leftLabel": "Censos · 500k+ %",
        "rightLabel": "Transporte · Cuota España",
        "leftMetricLabel": "500k+ %",
        "rightMetricLabel": "Cuota España",
        "leftDomainLabel": "Demografía",
        "rightDomainLabel": "Servicios",
        "xLabel": "Peso metropolitano (%)",
        "yLabel": "Cuota del transporte (%)",
        "correlation": 0.7620563804649229,
        "direction": "positive",
        "strengthLabel": "muy fuerte",
        "strengthCopy": "muy fuerte y positiva",
        "sampleSize": 19,
        "xDigits": 1,
        "yDigits": 1,
        "digits": 1,
        "points": [
          {
            "territoryId": "madrid",
            "label": "Madrid, Comunidad de",
            "x": 48.883226410993935,
            "y": 27.116230985083444,
            "xz": 2.5982332512022746,
            "yz": 3.2721178909346573
          },
          {
            "territoryId": "aragon",
            "label": "Aragón",
            "x": 51.223526532275265,
            "y": 6.478806675527987,
            "xz": 2.746874813795201,
            "yz": 0.23297276818346685
          },
          {
            "territoryId": "asturias",
            "label": "Asturias, Principado de",
            "x": 0,
            "y": 2.1544823512036624,
            "xz": -0.5065305747021245,
            "yz": -0.4038435797451618
          },
          {
            "territoryId": "la-rioja",
            "label": "Rioja, La",
            "x": 0,
            "y": 0,
            "xz": -0.5065305747021245,
            "yz": -0.7211207957145208
          },
          {
            "territoryId": "murcia",
            "label": "Murcia, Región de",
            "x": 0,
            "y": 1.468025402451632,
            "xz": -0.5065305747021245,
            "yz": -0.5049338251403894
          },
          {
            "territoryId": "cataluna",
            "label": "Cataluña",
            "x": 21.088385384470897,
            "y": 15.504356815832226,
            "xz": 0.8328747979700636,
            "yz": 1.5621094025623723
          },
          {
            "territoryId": "pais-vasco",
            "label": "País Vasco",
            "x": 0,
            "y": 5.3705508787476,
            "xz": -0.5065305747021245,
            "yz": 0.06976682983454506
          },
          {
            "territoryId": "canarias",
            "label": "Canarias",
            "x": 0,
            "y": 5.008418254319894,
            "xz": -0.5065305747021245,
            "yz": 0.016437810533964627
          },
          {
            "territoryId": "andalucia",
            "label": "Andalucía",
            "x": 14.81997848724511,
            "y": 12.122286220646876,
            "xz": 0.43474389685222675,
            "yz": 1.064052900937864
          },
          {
            "territoryId": "balears",
            "label": "Balears, Illes",
            "x": 0,
            "y": 0,
            "xz": -0.5065305747021245,
            "yz": -0.7211207957145208
          },
          {
            "territoryId": "comunitat-valenciana",
            "label": "Comunitat Valenciana",
            "x": 15.512069456840342,
            "y": 8.86427411017575,
            "xz": 0.4787012860099749,
            "yz": 0.5842657207703251
          },
          {
            "territoryId": "galicia",
            "label": "Galicia",
            "x": 0,
            "y": 3.094373061586176,
            "xz": -0.5065305747021245,
            "yz": -0.265431720516412
          },
          {
            "territoryId": "castilla-y-leon",
            "label": "Castilla y León",
            "x": 0,
            "y": 4.063801506424458,
            "xz": -0.5065305747021245,
            "yz": -0.12267002284552675
          },
          {
            "territoryId": "navarra",
            "label": "Navarra, Comunidad Foral de",
            "x": 0,
            "y": 0,
            "xz": -0.5065305747021245,
            "yz": -0.7211207957145208
          },
          {
            "territoryId": "cantabria",
            "label": "Cantabria",
            "x": 0,
            "y": 0,
            "xz": -0.5065305747021245,
            "yz": -0.7211207957145208
          },
          {
            "territoryId": "extremadura",
            "label": "Extremadura",
            "x": 0,
            "y": 0.6592822330527248,
            "xz": -0.5065305747021245,
            "yz": -0.6240324016860578
          },
          {
            "territoryId": "castilla-la-mancha",
            "label": "Castilla - La Mancha",
            "x": 0,
            "y": 1.1342490031014623,
            "xz": -0.5065305747021245,
            "yz": -0.5540869995365199
          },
          {
            "territoryId": "ceuta",
            "label": "Ceuta",
            "x": 0,
            "y": 0,
            "xz": -0.5065305747021245,
            "yz": -0.7211207957145208
          },
          {
            "territoryId": "melilla",
            "label": "Melilla",
            "x": 0,
            "y": 0,
            "xz": -0.5065305747021245,
            "yz": -0.7211207957145208
          }
        ],
        "supportTerritories": [
          {
            "label": "Madrid, Comunidad de",
            "score": 24.954057017376538,
            "mode": "alto-alto"
          },
          {
            "label": "Cataluña",
            "score": 1.5579869819149528,
            "mode": "alto-alto"
          },
          {
            "label": "Aragón",
            "score": 0.9534723038127606,
            "mode": "alto-alto"
          },
          {
            "label": "Andalucía",
            "score": 0.3466645834992673,
            "mode": "alto-alto"
          }
        ],
        "surpriseScore": 1.2448190974894515
      },
      {
        "id": "economy-accounts.delta15__water.nonRegisteredShare",
        "leftFeatureId": "economy-accounts.delta15",
        "rightFeatureId": "water.nonRegisteredShare",
        "leftDatasetId": "economy-accounts",
        "rightDatasetId": "water",
        "leftDomainId": "economia",
        "rightDomainId": "medioambiente",
        "leftLabel": "Cuentas económicas · PIB 15a",
        "rightLabel": "Agua · No reg. %",
        "leftMetricLabel": "PIB 15a",
        "rightMetricLabel": "No reg. %",
        "leftDomainLabel": "Economía",
        "rightDomainLabel": "Medio ambiente",
        "xLabel": "Cambio del PIB a 15 años (%)",
        "yLabel": "Agua no registrada (%)",
        "correlation": -0.7523219814241485,
        "direction": "negative",
        "strengthLabel": "muy fuerte",
        "strengthCopy": "muy fuerte y inversa",
        "sampleSize": 18,
        "xDigits": 1,
        "yDigits": 1,
        "digits": 1,
        "points": [
          {
            "territoryId": "canarias",
            "label": "Canarias",
            "x": 22.299999999999997,
            "y": 28.34467120181406,
            "xz": 0.9133804057601034,
            "yz": -0.1823725574396066
          },
          {
            "territoryId": "murcia",
            "label": "Murcia, Región de",
            "x": 22,
            "y": 19.00826446280992,
            "xz": 0.869420920990901,
            "yz": -0.8974045255103101
          },
          {
            "territoryId": "balears",
            "label": "Balears, Illes",
            "x": 29.900000000000006,
            "y": 22.56809338521401,
            "xz": 2.0270206865799096,
            "yz": -0.6247737852761811
          },
          {
            "territoryId": "andalucia",
            "label": "Andalucía",
            "x": 14.599999999999994,
            "y": 25.67049808429119,
            "xz": -0.21491303664943634,
            "yz": -0.3871750388049483
          },
          {
            "territoryId": "cataluna",
            "label": "Cataluña",
            "x": 20.5,
            "y": 22.277227722772277,
            "xz": 0.6496234971448868,
            "yz": -0.6470498335326311
          },
          {
            "territoryId": "madrid",
            "label": "Madrid, Comunidad de",
            "x": 29.60000000000001,
            "y": 13.658536585365855,
            "xz": 1.9830612018107072,
            "yz": -1.307115301806197
          },
          {
            "territoryId": "castilla-la-mancha",
            "label": "Castilla - La Mancha",
            "x": 9.5,
            "y": 37.97909407665505,
            "xz": -0.9622242777258836,
            "yz": 0.555483080387689
          },
          {
            "territoryId": "comunitat-valenciana",
            "label": "Comunitat Valenciana",
            "x": 17.599999999999994,
            "y": 23.694779116465863,
            "xz": 0.22468181104259197,
            "yz": -0.5384861653882623
          },
          {
            "territoryId": "navarra",
            "label": "Navarra, Comunidad Foral de",
            "x": 19.200000000000003,
            "y": 21.864951768488748,
            "xz": 0.45913239647834164,
            "yz": -0.6786241313562308
          },
          {
            "territoryId": "la-rioja",
            "label": "Rioja, La",
            "x": 11.899999999999991,
            "y": 37.17277486910995,
            "xz": -0.6105483995722621,
            "yz": 0.49373084251060606
          },
          {
            "territoryId": "aragon",
            "label": "Aragón",
            "x": 11.699999999999989,
            "y": 29.259259259259256,
            "xz": -0.6398547227517312,
            "yz": -0.11232851191222042
          },
          {
            "territoryId": "asturias",
            "label": "Asturias, Principado de",
            "x": 6,
            "y": 39.24050632911392,
            "xz": -1.4750849333665832,
            "yz": 0.6520887779154264
          },
          {
            "territoryId": "castilla-y-leon",
            "label": "Castilla y León",
            "x": 9.100000000000009,
            "y": 26.174496644295303,
            "xz": -1.0208369240848194,
            "yz": -0.34857613321538944
          },
          {
            "territoryId": "galicia",
            "label": "Galicia",
            "x": 17.799999999999997,
            "y": 39.58333333333333,
            "xz": 0.2539881342220609,
            "yz": 0.6783443036639688
          },
          {
            "territoryId": "extremadura",
            "label": "Extremadura",
            "x": 10.200000000000003,
            "y": 32.945736434108525,
            "xz": -0.8596521465977432,
            "yz": 0.17000162892966852
          },
          {
            "territoryId": "pais-vasco",
            "label": "País Vasco",
            "x": 17.89999999999999,
            "y": 25.263157894736842,
            "xz": 0.26864129581179436,
            "yz": -0.4183713293644152
          },
          {
            "territoryId": "cantabria",
            "label": "Cantabria",
            "x": 11.199999999999989,
            "y": 32.5,
            "xz": -0.7131205307004026,
            "yz": 0.13586474858254777
          },
          {
            "territoryId": "ceuta",
            "label": "Ceuta",
            "x": 8.200000000000003,
            "y": 75.86206896551724,
            "xz": -1.1527153783924287,
            "yz": 3.4567639316164818
          }
        ],
        "supportTerritories": [
          {
            "label": "Ceuta",
            "score": 9.183615307067445,
            "mode": "bajo-alto"
          },
          {
            "label": "Madrid, Comunidad de",
            "score": 4.2642162165451785,
            "mode": "alto-bajo"
          },
          {
            "label": "Balears, Illes",
            "score": 1.6791552239701586,
            "mode": "alto-bajo"
          },
          {
            "label": "Asturias, Principado de",
            "score": 1.0230496588259215,
            "mode": "bajo-alto"
          }
        ],
        "surpriseScore": 1.2384489164086687
      },
      {
        "id": "labor-disability.prevalenceCurrent__science-tic.daily",
        "leftFeatureId": "labor-disability.prevalenceCurrent",
        "rightFeatureId": "science-tic.daily",
        "leftDatasetId": "labor-disability",
        "rightDatasetId": "science-tic",
        "leftDomainId": "trabajo",
        "rightDomainId": "ciencia",
        "leftLabel": "Discapacidad y empleo · Prevalencia",
        "rightLabel": "TIC · Diario",
        "leftMetricLabel": "Prevalencia",
        "rightMetricLabel": "Diario",
        "leftDomainLabel": "Mercado laboral",
        "rightDomainLabel": "Ciencia y digital",
        "xLabel": "Prevalencia de la discapacidad (%)",
        "yLabel": "Uso diario de internet (%)",
        "correlation": -0.7518097207859358,
        "direction": "negative",
        "strengthLabel": "muy fuerte",
        "strengthCopy": "muy fuerte y inversa",
        "sampleSize": 18,
        "xDigits": 1,
        "yDigits": 1,
        "digits": 1,
        "points": [
          {
            "territoryId": "ceuta",
            "label": "Ceuta",
            "x": 9.7,
            "y": 86.9,
            "xz": 2.18428479791221,
            "yz": -2.3253235926248204
          },
          {
            "territoryId": "cantabria",
            "label": "Cantabria",
            "x": 8.5,
            "y": 93,
            "xz": 1.3832567565725884,
            "yz": 0.5793468336573718
          },
          {
            "territoryId": "galicia",
            "label": "Galicia",
            "x": 8.2,
            "y": 88.6,
            "xz": 1.1829997462376824,
            "yz": -1.5158252771035585
          },
          {
            "territoryId": "asturias",
            "label": "Asturias, Principado de",
            "x": 8,
            "y": 89.3,
            "xz": 1.0494950726810792,
            "yz": -1.1825024413006822
          },
          {
            "territoryId": "murcia",
            "label": "Murcia, Región de",
            "x": 7.5,
            "y": 90.7,
            "xz": 0.71573338878957,
            "yz": -0.5158567696949299
          },
          {
            "territoryId": "extremadura",
            "label": "Extremadura",
            "x": 6.9,
            "y": 90.7,
            "xz": 0.3152193681197593,
            "yz": -0.5158567696949299
          },
          {
            "territoryId": "castilla-la-mancha",
            "label": "Castilla - La Mancha",
            "x": 6.8,
            "y": 91.7,
            "xz": 0.24846703134145712,
            "yz": -0.03968128997653723
          },
          {
            "territoryId": "andalucia",
            "label": "Andalucía",
            "x": 6.6,
            "y": 92,
            "xz": 0.11496235778485334,
            "yz": 0.10317135393897921
          },
          {
            "territoryId": "castilla-y-leon",
            "label": "Castilla y León",
            "x": 6.5,
            "y": 89.8,
            "xz": 0.048210021006551744,
            "yz": -0.9444147014414859
          },
          {
            "territoryId": "cataluna",
            "label": "Cataluña",
            "x": 6.5,
            "y": 93.6,
            "xz": 0.048210021006551744,
            "yz": 0.8650521214884047
          },
          {
            "territoryId": "canarias",
            "label": "Canarias",
            "x": 6.3,
            "y": 92.2,
            "xz": -0.08529465255005203,
            "yz": 0.19840644988265907
          },
          {
            "territoryId": "pais-vasco",
            "label": "País Vasco",
            "x": 5.5,
            "y": 90.6,
            "xz": -0.6193133467764665,
            "yz": -0.5634743176667731
          },
          {
            "territoryId": "comunitat-valenciana",
            "label": "Comunitat Valenciana",
            "x": 5.4,
            "y": 94,
            "xz": -0.6860656835547682,
            "yz": 1.0555223133757645
          },
          {
            "territoryId": "navarra",
            "label": "Navarra, Comunidad Foral de",
            "x": 5,
            "y": 94.3,
            "xz": -0.9530750306679757,
            "yz": 1.198374957291281
          },
          {
            "territoryId": "la-rioja",
            "label": "Rioja, La",
            "x": 5,
            "y": 93.4,
            "xz": -0.9530750306679757,
            "yz": 0.7698170255447315
          },
          {
            "territoryId": "aragon",
            "label": "Aragón",
            "x": 4.7,
            "y": 93,
            "xz": -1.1533320410028811,
            "yz": 0.5793468336573718
          },
          {
            "territoryId": "madrid",
            "label": "Madrid, Comunidad de",
            "x": 4.6,
            "y": 94.2,
            "xz": -1.2200843777811832,
            "yz": 1.1507574093194444
          },
          {
            "territoryId": "balears",
            "label": "Balears, Illes",
            "x": 4,
            "y": 94.1,
            "xz": -1.620598398450994,
            "yz": 1.103139861347601
          }
        ],
        "supportTerritories": [
          {
            "label": "Ceuta",
            "score": 11.452531510144192,
            "mode": "alto-bajo"
          },
          {
            "label": "Balears, Illes",
            "score": 2.434677032687076,
            "mode": "bajo-alto"
          },
          {
            "label": "Galicia",
            "score": 2.419794743146721,
            "mode": "alto-bajo"
          },
          {
            "label": "Madrid, Comunidad de",
            "score": 1.6643559916473951,
            "mode": "bajo-alto"
          }
        ],
        "surpriseScore": 1.2376328852119958
      },
      {
        "id": "health.totalLifeCurrent__science-rd.gapVsNational",
        "leftFeatureId": "health.totalLifeCurrent",
        "rightFeatureId": "science-rd.gapVsNational",
        "leftDatasetId": "health",
        "rightDatasetId": "science-rd",
        "leftDomainId": "bienestar",
        "rightDomainId": "ciencia",
        "leftLabel": "Salud · Esperanza total",
        "rightLabel": "I+D · Vs España",
        "leftMetricLabel": "Esperanza total",
        "rightMetricLabel": "Vs España",
        "leftDomainLabel": "Bienestar",
        "rightDomainLabel": "Ciencia y digital",
        "xLabel": "Esperanza de vida total (años)",
        "yLabel": "Brecha de I+D frente a España (% del PIB)",
        "correlation": 0.7750257997936015,
        "direction": "positive",
        "strengthLabel": "muy fuerte",
        "strengthCopy": "muy fuerte y positiva",
        "sampleSize": 18,
        "xDigits": 1,
        "yDigits": 2,
        "digits": 2,
        "points": [
          {
            "territoryId": "madrid",
            "label": "Madrid, Comunidad de",
            "x": 85.578826,
            "y": 0.6800000000000002,
            "xz": 2.0826328605924775,
            "yz": 1.6484731768161143
          },
          {
            "territoryId": "castilla-y-leon",
            "label": "Castilla y León",
            "x": 84.665647,
            "y": -0.1299999999999999,
            "xz": 1.037670554748718,
            "yz": 0.3042484051170682
          },
          {
            "territoryId": "navarra",
            "label": "Navarra, Comunidad Foral de",
            "x": 84.66068,
            "y": 0.8399999999999999,
            "xz": 1.0319867536832816,
            "yz": 1.913999057645555
          },
          {
            "territoryId": "pais-vasco",
            "label": "País Vasco",
            "x": 84.63995,
            "y": 0.7999999999999998,
            "xz": 1.0082651518942112,
            "yz": 1.8476175874381946
          },
          {
            "territoryId": "aragon",
            "label": "Aragón",
            "x": 84.239766,
            "y": -0.3400000000000001,
            "xz": 0.5503295276608735,
            "yz": -0.04425431347157373
          },
          {
            "territoryId": "cataluna",
            "label": "Cataluña",
            "x": 84.235376,
            "y": 0.32000000000000006,
            "xz": 0.5453059950099312,
            "yz": 1.0510399449498713
          },
          {
            "territoryId": "galicia",
            "label": "Galicia",
            "x": 84.087753,
            "y": -0.19999999999999996,
            "xz": 0.37637912472976803,
            "yz": 0.18808083225418754
          },
          {
            "territoryId": "la-rioja",
            "label": "Rioja, La",
            "x": 83.895994,
            "y": -0.59,
            "xz": 0.15694687014846634,
            "yz": -0.4591385022675754
          },
          {
            "territoryId": "cantabria",
            "label": "Cantabria",
            "x": 83.885745,
            "y": -0.52,
            "xz": 0.1452188095244326,
            "yz": -0.342970929404695
          },
          {
            "territoryId": "castilla-la-mancha",
            "label": "Castilla - La Mancha",
            "x": 83.853265,
            "y": -0.95,
            "xz": 0.10805153378351832,
            "yz": -1.0565717341338183
          },
          {
            "territoryId": "balears",
            "label": "Balears, Illes",
            "x": 83.463186,
            "y": -1.1,
            "xz": -0.33832081085124466,
            "yz": -1.3055022474114195
          },
          {
            "territoryId": "comunitat-valenciana",
            "label": "Comunitat Valenciana",
            "x": 83.399732,
            "y": -0.28,
            "xz": -0.41093202744186125,
            "yz": 0.055317891839466816
          },
          {
            "territoryId": "murcia",
            "label": "Murcia, Región de",
            "x": 83.386056,
            "y": -0.3799999999999999,
            "xz": -0.4265816476091266,
            "yz": -0.11063578367893372
          },
          {
            "territoryId": "asturias",
            "label": "Asturias, Principado de",
            "x": 83.320065,
            "y": -0.47,
            "xz": -0.5020959854606675,
            "yz": -0.25999409164549453
          },
          {
            "territoryId": "extremadura",
            "label": "Extremadura",
            "x": 83.132939,
            "y": -0.8,
            "xz": -0.7162266394105788,
            "yz": -0.8076412208562171
          },
          {
            "territoryId": "andalucia",
            "label": "Andalucía",
            "x": 82.824502,
            "y": -0.4099999999999999,
            "xz": -1.0691750084899485,
            "yz": -0.16042188633445398
          },
          {
            "territoryId": "canarias",
            "label": "Canarias",
            "x": 82.789206,
            "y": -0.98,
            "xz": -1.1095646687285916,
            "yz": -1.1063578367893385
          },
          {
            "territoryId": "ceuta",
            "label": "Ceuta",
            "x": 81.600435,
            "y": -1.13,
            "xz": -2.4698903937837895,
            "yz": -1.3552883500669395
          }
        ],
        "supportTerritories": [
          {
            "label": "Madrid, Comunidad de",
            "score": 6.404750224758747,
            "mode": "alto-alto"
          },
          {
            "label": "Ceuta",
            "score": 6.402227821374329,
            "mode": "bajo-bajo"
          },
          {
            "label": "Navarra, Comunidad Foral de",
            "score": 2.9094875129939233,
            "mode": "alto-alto"
          },
          {
            "label": "País Vasco",
            "score": 2.6600954526151166,
            "mode": "alto-alto"
          }
        ],
        "surpriseScore": 1.2346160990712072
      },
      {
        "id": "labor-costs.hourCurrent__waste.shareCurrent",
        "leftFeatureId": "labor-costs.hourCurrent",
        "rightFeatureId": "waste.shareCurrent",
        "leftDatasetId": "labor-costs",
        "rightDatasetId": "waste",
        "leftDomainId": "trabajo",
        "rightDomainId": "medioambiente",
        "leftLabel": "Costes laborales · Hora",
        "rightLabel": "Residuos · Cuota %",
        "leftMetricLabel": "Hora",
        "rightMetricLabel": "Cuota %",
        "leftDomainLabel": "Mercado laboral",
        "rightDomainLabel": "Medio ambiente",
        "xLabel": "Coste laboral por hora (€)",
        "yLabel": "Recogida separada de residuos (%)",
        "correlation": 0.8058823529411765,
        "direction": "positive",
        "strengthLabel": "muy fuerte",
        "strengthCopy": "muy fuerte y positiva",
        "sampleSize": 16,
        "xDigits": 2,
        "yDigits": 1,
        "digits": 2,
        "points": [
          {
            "territoryId": "madrid",
            "label": "Madrid, Comunidad de",
            "x": 30.73,
            "y": 33.53591585408877,
            "xz": 1.7100693256632884,
            "yz": 0.8695908008905445
          },
          {
            "territoryId": "pais-vasco",
            "label": "País Vasco",
            "x": 31.28,
            "y": 38.8084281580178,
            "xz": 1.9071954727138116,
            "yz": 1.3470074413941244
          },
          {
            "territoryId": "navarra",
            "label": "Navarra, Comunidad Foral de",
            "x": 30.15,
            "y": 47.2426438457209,
            "xz": 1.5021908433190998,
            "yz": 2.1107107173267754
          },
          {
            "territoryId": "cataluna",
            "label": "Cataluña",
            "x": 28,
            "y": 42.03442241261242,
            "xz": 0.7316068139397828,
            "yz": 1.63911550118276
          },
          {
            "territoryId": "balears",
            "label": "Balears, Illes",
            "x": 26.41,
            "y": 28.669361122173108,
            "xz": 0.1617330433755434,
            "yz": 0.42893289873513
          },
          {
            "territoryId": "aragon",
            "label": "Aragón",
            "x": 26.09,
            "y": 15.91183458017476,
            "xz": 0.047041466909784425,
            "yz": -0.7262385094524632
          },
          {
            "territoryId": "la-rioja",
            "label": "Rioja, La",
            "x": 25.68,
            "y": 20.886508391515026,
            "xz": -0.09990711543696919,
            "yz": -0.2757906163595655
          },
          {
            "territoryId": "asturias",
            "label": "Asturias, Principado de",
            "x": 27.33,
            "y": 23.780738621121344,
            "xz": 0.4914713257145995,
            "yz": -0.013723200787508206
          },
          {
            "territoryId": "cantabria",
            "label": "Cantabria",
            "x": 25.18,
            "y": 20.519745415399722,
            "xz": -0.2791127036647174,
            "yz": -0.30900035354454675
          },
          {
            "territoryId": "castilla-y-leon",
            "label": "Castilla y León",
            "x": 24.89,
            "y": 17.064832404632433,
            "xz": -0.3830519448368111,
            "yz": -0.6218366008119994
          },
          {
            "territoryId": "galicia",
            "label": "Galicia",
            "x": 24.39,
            "y": 17.615489414564127,
            "xz": -0.5622575330645594,
            "yz": -0.5719755849248614
          },
          {
            "territoryId": "andalucia",
            "label": "Andalucía",
            "x": 23.43,
            "y": 12.108954500614388,
            "xz": -0.9063322624618363,
            "yz": -1.0705825578236283
          },
          {
            "territoryId": "comunitat-valenciana",
            "label": "Comunitat Valenciana",
            "x": 23.76,
            "y": 27.129096323895507,
            "xz": -0.7880565742315218,
            "yz": 0.2894646522728805
          },
          {
            "territoryId": "murcia",
            "label": "Murcia, Región de",
            "x": 23.74,
            "y": 9.942684873746312,
            "xz": -0.7952247977606328,
            "yz": -1.266734431554414
          },
          {
            "territoryId": "canarias",
            "label": "Canarias",
            "x": 22.01,
            "y": 17.178670002503445,
            "xz": -1.4152761330286405,
            "yz": -0.6115288081686184
          },
          {
            "territoryId": "extremadura",
            "label": "Extremadura",
            "x": 22.27,
            "y": 10.48740104170158,
            "xz": -1.3220892271502123,
            "yz": -1.2174113483746183
          }
        ],
        "supportTerritories": [
          {
            "label": "Navarra, Comunidad Foral de",
            "score": 5.727695989112558,
            "mode": "alto-alto"
          },
          {
            "label": "País Vasco",
            "score": 4.180034209468747,
            "mode": "alto-alto"
          },
          {
            "label": "Extremadura",
            "score": 2.04369664599859,
            "mode": "bajo-bajo"
          },
          {
            "label": "Madrid, Comunidad de",
            "score": 1.9180554090839856,
            "mode": "alto-alto"
          }
        ],
        "surpriseScore": 1.2184941176470592
      },
      {
        "id": "construction-housing.priceIndex__services-tourism.adrCurrent",
        "leftFeatureId": "construction-housing.priceIndex",
        "rightFeatureId": "services-tourism.adrCurrent",
        "leftDatasetId": "construction-housing",
        "rightDatasetId": "services-tourism",
        "leftDomainId": "economia",
        "rightDomainId": "servicios",
        "leftLabel": "Construcción y vivienda · Indice",
        "rightLabel": "Turismo · ADR",
        "leftMetricLabel": "Indice",
        "rightMetricLabel": "ADR",
        "leftDomainLabel": "Economía",
        "rightDomainLabel": "Servicios",
        "xLabel": "Índice del precio de la vivienda (índice)",
        "yLabel": "ADR hotelero (€)",
        "correlation": 0.7228070175438595,
        "direction": "positive",
        "strengthLabel": "muy fuerte",
        "strengthCopy": "muy fuerte y positiva",
        "sampleSize": 19,
        "xDigits": 1,
        "yDigits": 1,
        "digits": 1,
        "points": [
          {
            "territoryId": "ceuta",
            "label": "Ceuta",
            "x": 204.6,
            "y": 72.34,
            "xz": 1.6605766383720753,
            "yz": -0.4996381208745352
          },
          {
            "territoryId": "madrid",
            "label": "Madrid, Comunidad de",
            "x": 204.059,
            "y": 130.25,
            "xz": 1.6297255625635205,
            "yz": 1.7695112910090758
          },
          {
            "territoryId": "melilla",
            "label": "Melilla",
            "x": 200.061,
            "y": 76.84,
            "xz": 1.4017355420781197,
            "yz": -0.3233098122322238
          },
          {
            "territoryId": "balears",
            "label": "Balears, Illes",
            "x": 199.625,
            "y": 92.2,
            "xz": 1.3768721981732581,
            "yz": 0.2785574812668656
          },
          {
            "territoryId": "cataluna",
            "label": "Cataluña",
            "x": 190.561,
            "y": 130.06,
            "xz": 0.8599883698391716,
            "yz": 1.7620663179775118
          },
          {
            "territoryId": "andalucia",
            "label": "Andalucía",
            "x": 182.372,
            "y": 92.23,
            "xz": 0.39300230736919883,
            "yz": 0.27973300332448103
          },
          {
            "territoryId": "cantabria",
            "label": "Cantabria",
            "x": 179.33,
            "y": 71.8,
            "xz": 0.21952916021647453,
            "yz": -0.5207975179116128
          },
          {
            "territoryId": "canarias",
            "label": "Canarias",
            "x": 177.382,
            "y": 156.99,
            "xz": 0.10844247689842455,
            "yz": 2.8172932850302774
          },
          {
            "territoryId": "aragon",
            "label": "Aragón",
            "x": 176.563,
            "y": 90.2,
            "xz": 0.061738168049613226,
            "yz": 0.20018934409250497
          },
          {
            "territoryId": "comunitat-valenciana",
            "label": "Comunitat Valenciana",
            "x": 170.956,
            "y": 82.45,
            "xz": -0.2580067156076269,
            "yz": -0.10348718745814237
          },
          {
            "territoryId": "la-rioja",
            "label": "Rioja, La",
            "x": 168.635,
            "y": 75.7,
            "xz": -0.39036410368832136,
            "yz": -0.3679796504216094
          },
          {
            "territoryId": "pais-vasco",
            "label": "País Vasco",
            "x": 168.61,
            "y": 80.4,
            "xz": -0.3917897541415804,
            "yz": -0.18381452806186185
          },
          {
            "territoryId": "murcia",
            "label": "Murcia, Región de",
            "x": 167.963,
            "y": 71.31,
            "xz": -0.4286855878719604,
            "yz": -0.539997711519331
          },
          {
            "territoryId": "navarra",
            "label": "Navarra, Comunidad Foral de",
            "x": 166.609,
            "y": 65.98,
            "xz": -0.5058988164205422,
            "yz": -0.7488487970890019
          },
          {
            "territoryId": "galicia",
            "label": "Galicia",
            "x": 164.069,
            "y": 64,
            "xz": -0.6507449024717991,
            "yz": -0.826433252891619
          },
          {
            "territoryId": "asturias",
            "label": "Asturias, Principado de",
            "x": 162.381,
            "y": 61.15,
            "xz": -0.7470048210759398,
            "yz": -0.9381078483650829
          },
          {
            "territoryId": "castilla-y-leon",
            "label": "Castilla y León",
            "x": 162.037,
            "y": 66.59,
            "xz": -0.7666217713128025,
            "yz": -0.7249465152508219
          },
          {
            "territoryId": "castilla-la-mancha",
            "label": "Castilla - La Mancha",
            "x": 145.063,
            "y": 67.87,
            "xz": -1.7345814030584776,
            "yz": -0.6747909074592311
          },
          {
            "territoryId": "extremadura",
            "label": "Extremadura",
            "x": 143.251,
            "y": 68.37,
            "xz": -1.8379125479107896,
            "yz": -0.655198873165641
          }
        ],
        "supportTerritories": [
          {
            "label": "Madrid, Comunidad de",
            "score": 4.901389845524206,
            "mode": "alto-alto"
          },
          {
            "label": "Cataluña",
            "score": 1.9866738601639393,
            "mode": "alto-alto"
          },
          {
            "label": "Extremadura",
            "score": 1.50110018068542,
            "mode": "bajo-bajo"
          },
          {
            "label": "Castilla - La Mancha",
            "score": 1.4100607607162527,
            "mode": "bajo-bajo"
          }
        ],
        "surpriseScore": 1.1807052631578945
      },
      {
        "id": "demography-census.populationDeltaPct__science-tic.gapVsSpain",
        "leftFeatureId": "demography-census.populationDeltaPct",
        "rightFeatureId": "science-tic.gapVsSpain",
        "leftDatasetId": "demography-census",
        "rightDatasetId": "science-tic",
        "leftDomainId": "demografia",
        "rightDomainId": "ciencia",
        "leftLabel": "Censos · Población Δ %",
        "rightLabel": "TIC · Vs España",
        "leftMetricLabel": "Población Δ %",
        "rightMetricLabel": "Vs España",
        "leftDomainLabel": "Demografía",
        "rightDomainLabel": "Ciencia y digital",
        "xLabel": "Cambio reciente de población (%)",
        "yLabel": "Brecha digital frente a España (puntos)",
        "correlation": 0.7067605884591109,
        "direction": "positive",
        "strengthLabel": "muy fuerte",
        "strengthCopy": "muy fuerte y positiva",
        "sampleSize": 19,
        "xDigits": 1,
        "yDigits": 1,
        "digits": 1,
        "points": [
          {
            "territoryId": "madrid",
            "label": "Madrid, Comunidad de",
            "x": 5.756900919329714,
            "y": 1.7000000000000028,
            "xz": 1.44637806666702,
            "yz": 1.2030168423536898
          },
          {
            "territoryId": "aragon",
            "label": "Aragón",
            "x": 2.4537928942638483,
            "y": 1,
            "xz": -0.06047546426538505,
            "yz": 0.8040112562363795
          },
          {
            "territoryId": "asturias",
            "label": "Asturias, Principado de",
            "x": 0.2974952500550922,
            "y": -3,
            "xz": -1.044162553594654,
            "yz": -1.4760206644339555
          },
          {
            "territoryId": "la-rioja",
            "label": "Rioja, La",
            "x": 2.3036901616558785,
            "y": 0,
            "xz": -0.12895122434241485,
            "yz": 0.23400327606879573
          },
          {
            "territoryId": "murcia",
            "label": "Murcia, Región de",
            "x": 4.525518695839174,
            "y": -0.5999999999999943,
            "xz": 0.8846305739076464,
            "yz": -0.10800151203175128
          },
          {
            "territoryId": "cataluna",
            "label": "Cataluña",
            "x": 4.828838993452308,
            "y": 1.5,
            "xz": 1.0230030576391482,
            "yz": 1.0890152463201714
          },
          {
            "territoryId": "pais-vasco",
            "label": "País Vasco",
            "x": 1.342973152287684,
            "y": -0.7999999999999972,
            "xz": -0.5672232417295596,
            "yz": -0.22200310806526966
          },
          {
            "territoryId": "canarias",
            "label": "Canarias",
            "x": 3.6688750961483727,
            "y": 0.10000000000000853,
            "xz": 0.4938360787990617,
            "yz": 0.29100407408555895
          },
          {
            "territoryId": "andalucia",
            "label": "Andalucía",
            "x": 2.2617965011330723,
            "y": -1.5999999999999943,
            "xz": -0.14806280343805017,
            "yz": -0.678009492199335
          },
          {
            "territoryId": "balears",
            "label": "Balears, Illes",
            "x": 5.613330910965287,
            "y": 1,
            "xz": 1.3808824872314618,
            "yz": 0.8040112562363795
          },
          {
            "territoryId": "comunitat-valenciana",
            "label": "Comunitat Valenciana",
            "x": 7.049669972499532,
            "y": 0.9000000000000057,
            "xz": 2.0361297785899866,
            "yz": 0.7470104582196243
          },
          {
            "territoryId": "galicia",
            "label": "Galicia",
            "x": 0.6138959749490209,
            "y": -2.3999999999999915,
            "xz": -0.8998228753649412,
            "yz": -1.1340158763334003
          },
          {
            "territoryId": "castilla-y-leon",
            "label": "Castilla y León",
            "x": 0.6707129689760739,
            "y": -1.5,
            "xz": -0.873903381537632,
            "yz": -0.6210086941825799
          },
          {
            "territoryId": "navarra",
            "label": "Navarra, Comunidad Foral de",
            "x": 3.296215288686953,
            "y": 0.7999999999999972,
            "xz": 0.32383142183703795,
            "yz": 0.6900096602028611
          },
          {
            "territoryId": "cantabria",
            "label": "Cantabria",
            "x": 1.5246926671090537,
            "y": 0.4000000000000057,
            "xz": -0.4843241386817735,
            "yz": 0.46200646813583246
          },
          {
            "territoryId": "extremadura",
            "label": "Extremadura",
            "x": -0.7809644736990878,
            "y": -2.3999999999999915,
            "xz": -1.5361479292999998,
            "yz": -1.1340158763334003
          },
          {
            "territoryId": "castilla-la-mancha",
            "label": "Castilla - La Mancha",
            "x": 3.599162974024417,
            "y": -0.29999999999999716,
            "xz": 0.46203392259523024,
            "yz": 0.06300088201852223
          },
          {
            "territoryId": "ceuta",
            "label": "Ceuta",
            "x": -0.5994932854373142,
            "y": -4.700000000000003,
            "xz": -1.4533621109980688,
            "yz": -2.44503423071885
          },
          {
            "territoryId": "melilla",
            "label": "Melilla",
            "x": 0.7137073452863001,
            "y": 2.1000000000000085,
            "xz": -0.854289664014116,
            "yz": 1.4310200344207265
          }
        ],
        "supportTerritories": [
          {
            "label": "Ceuta",
            "score": 6.926514900509103,
            "mode": "bajo-bajo"
          },
          {
            "label": "Extremadura",
            "score": 2.3257342232261626,
            "mode": "bajo-bajo"
          },
          {
            "label": "Madrid, Comunidad de",
            "score": 2.304996322012012,
            "mode": "alto-alto"
          },
          {
            "label": "Comunitat Valenciana",
            "score": 2.116592398239781,
            "mode": "alto-alto"
          }
        ],
        "surpriseScore": 1.1544934212479578
      }
    ],
    "signalCards": [
      {
        "label": "Filtro experimental",
        "valueDisplay": "12/294",
        "delta": 12,
        "deltaText": "relaciones seleccionadas",
        "note": "La selección final descarta bucles demasiado evidentes y obliga a repartir la muestra entre varios pares temáticos.",
        "period": "5 abr 2026, 14:16"
      },
      {
        "label": "Patrón menos obvio más claro",
        "valueDisplay": "-0.83",
        "delta": 1.3975468617105264,
        "deltaText": "score 1.40",
        "note": "IPC · IPC vs su media histórica y Censos · Rural % superan el filtro por fuerza, cobertura y poca obviedad directa."
      },
      {
        "label": "Lectura inversa útil",
        "valueDisplay": "-0.83",
        "delta": 1.3975468617105264,
        "deltaText": "score 1.40",
        "note": "IPC · IPC vs su media histórica frente a Censos · Rural % es la inversión menos directa con mejor señal."
      },
      {
        "label": "Territorio más repetido",
        "valueDisplay": "Ceuta",
        "delta": 55.817279217773745,
        "deltaText": "8 relaciones",
        "note": "Es el territorio que más veces sostiene relaciones menos obvias dentro de la selección final."
      },
      {
        "label": "Diversidad temática",
        "valueDisplay": "9",
        "delta": 9,
        "deltaText": "pares de dominios",
        "note": "La muestra final reparte las relaciones entre 9 combinaciones temáticas distintas para no quedarse en una sola historia."
      }
    ],
    "patternCards": [
      {
        "title": "Cobertura media",
        "valueDisplay": "18.3",
        "unit": "territorios",
        "delta": 18.25,
        "deltaText": "muestra media",
        "note": "Las relaciones experimentales conservan tamaño suficiente para no depender de uno o dos casos aislados."
      },
      {
        "title": "Par temático más repetido",
        "valueDisplay": 2,
        "unit": "relaciones",
        "delta": 2,
        "deltaText": "Ciencia y digital · Demografía",
        "note": "Ciencia y digital · Demografía es la combinación temática que más veces sobrevive al filtro experimental."
      },
      {
        "title": "Territorios repetidos",
        "valueDisplay": 11,
        "unit": "territorios",
        "delta": 11,
        "deltaText": "con 2+ patrones",
        "note": "Cuenta cuántos territorios aparecen al menos dos veces sosteniendo relaciones menos obvias."
      },
      {
        "title": "Relaciones negativas",
        "valueDisplay": 4,
        "unit": "",
        "delta": 4,
        "deltaText": "inversas",
        "note": "Las relaciones inversas ayudan a detectar desacoples menos intuitivos dentro del cruce experimental."
      }
    ],
    "insights": [
      "La pasada experimental del 5 abr 2026, 14:16 no ordena simplemente las correlaciones más fuertes: penaliza relaciones demasiado evidentes y reparte la selección entre pares temáticos distintos.",
      "La señal menos obvia más clara del corte actual une ipc · ipc vs su media histórica y censos · rural %, con una correlación de -0.83 sobre 19 territorios.",
      "La lectura inversa más útil aparece entre ipc · ipc vs su media histórica y censos · rural %, lo que deja un desacople poco evidente pero repetido entre territorios.",
      "Ceuta es el territorio que más repite en este filtro: aparece en 8 relaciones y cruza 6 combinaciones temáticas distintas.",
      "Los pares temáticos más presentes en la selección son Ciencia y digital · Demografía · Economía · Servicios · Bienestar · Ciencia y digital."
    ],
    "territoryMatrix": {
      "labelColumn": "Territorio",
      "columns": [
        {
          "key": "relationCount",
          "label": "Relaciones",
          "digits": 0
        },
        {
          "key": "pairCount",
          "label": "Pares",
          "digits": 0
        },
        {
          "key": "highHigh",
          "label": "Alto-alto",
          "digits": 0
        },
        {
          "key": "lowLow",
          "label": "Bajo-bajo",
          "digits": 0
        },
        {
          "key": "highLow",
          "label": "Alto-bajo",
          "digits": 0
        },
        {
          "key": "lowHigh",
          "label": "Bajo-alto",
          "digits": 0
        },
        {
          "key": "supportScore",
          "label": "Huella",
          "digits": 2
        }
      ],
      "rows": [
        {
          "label": "Ceuta",
          "relationCount": 8,
          "pairCount": 6,
          "highHigh": 0,
          "lowLow": 5,
          "highLow": 2,
          "lowHigh": 1,
          "supportScore": 55.817279217773745
        },
        {
          "label": "Madrid, Comunidad de",
          "relationCount": 9,
          "pairCount": 8,
          "highHigh": 6,
          "lowLow": 0,
          "highLow": 2,
          "lowHigh": 1,
          "supportScore": 52.158561206427095
        },
        {
          "label": "Balears, Illes",
          "relationCount": 4,
          "pairCount": 4,
          "highHigh": 2,
          "lowLow": 0,
          "highLow": 1,
          "lowHigh": 1,
          "supportScore": 18.721041163181006
        },
        {
          "label": "Canarias",
          "relationCount": 1,
          "pairCount": 1,
          "highHigh": 1,
          "lowLow": 0,
          "highLow": 0,
          "lowHigh": 0,
          "supportScore": 17.258530189569058
        },
        {
          "label": "Navarra, Comunidad Foral de",
          "relationCount": 3,
          "pairCount": 2,
          "highHigh": 3,
          "lowLow": 0,
          "highLow": 0,
          "lowHigh": 0,
          "supportScore": 11.820681348068364
        },
        {
          "label": "País Vasco",
          "relationCount": 3,
          "pairCount": 2,
          "highHigh": 3,
          "lowLow": 0,
          "highLow": 0,
          "lowHigh": 0,
          "supportScore": 9.35376009929098
        },
        {
          "label": "Extremadura",
          "relationCount": 4,
          "pairCount": 3,
          "highHigh": 0,
          "lowLow": 4,
          "highLow": 0,
          "lowHigh": 0,
          "supportScore": 8.39295686030555
        },
        {
          "label": "Murcia, Región de",
          "relationCount": 1,
          "pairCount": 1,
          "highHigh": 0,
          "lowLow": 0,
          "highLow": 0,
          "lowHigh": 1,
          "supportScore": 7.624941799746128
        },
        {
          "label": "Asturias, Principado de",
          "relationCount": 3,
          "pairCount": 3,
          "highHigh": 0,
          "lowLow": 1,
          "highLow": 1,
          "lowHigh": 1,
          "supportScore": 6.569108780679149
        },
        {
          "label": "Castilla - La Mancha",
          "relationCount": 2,
          "pairCount": 2,
          "highHigh": 0,
          "lowLow": 1,
          "highLow": 0,
          "lowHigh": 1,
          "supportScore": 4.9572428343262125
        },
        {
          "label": "Galicia",
          "relationCount": 2,
          "pairCount": 2,
          "highHigh": 0,
          "lowLow": 0,
          "highLow": 2,
          "lowHigh": 0,
          "supportScore": 4.5482291969885775
        },
        {
          "label": "Andalucía",
          "relationCount": 2,
          "pairCount": 2,
          "highHigh": 1,
          "lowLow": 0,
          "highLow": 0,
          "lowHigh": 1,
          "supportScore": 4.238061457699474
        },
        {
          "label": "Cataluña",
          "relationCount": 2,
          "pairCount": 2,
          "highHigh": 2,
          "lowLow": 0,
          "highLow": 0,
          "lowHigh": 0,
          "supportScore": 3.5446608420788923
        },
        {
          "label": "Castilla y León",
          "relationCount": 1,
          "pairCount": 1,
          "highHigh": 0,
          "lowLow": 0,
          "highLow": 0,
          "lowHigh": 1,
          "supportScore": 2.4958346144213386
        },
        {
          "label": "Comunitat Valenciana",
          "relationCount": 1,
          "pairCount": 1,
          "highHigh": 1,
          "lowLow": 0,
          "highLow": 0,
          "lowHigh": 0,
          "supportScore": 2.116592398239781
        },
        {
          "label": "Melilla",
          "relationCount": 1,
          "pairCount": 1,
          "highHigh": 0,
          "lowLow": 1,
          "highLow": 0,
          "lowHigh": 0,
          "supportScore": 0.9970289356208737
        },
        {
          "label": "Aragón",
          "relationCount": 1,
          "pairCount": 1,
          "highHigh": 1,
          "lowLow": 0,
          "highLow": 0,
          "lowHigh": 0,
          "supportScore": 0.9534723038127606
        }
      ],
      "note": "La tabla cuenta cuántas veces cada territorio aparece sosteniendo relaciones menos directas y qué tipo de patrón repite más en ellas."
    },
    "territoryRanking": [
      {
        "label": "Ceuta",
        "score": 55.817279217773745,
        "meta": [
          "8 relaciones",
          "6 pares de dominios · bajo-bajo"
        ]
      },
      {
        "label": "Madrid, Comunidad de",
        "score": 52.158561206427095,
        "meta": [
          "9 relaciones",
          "8 pares de dominios · alto-alto"
        ]
      },
      {
        "label": "Balears, Illes",
        "score": 18.721041163181006,
        "meta": [
          "4 relaciones",
          "4 pares de dominios · alto-alto"
        ]
      },
      {
        "label": "Canarias",
        "score": 17.258530189569058,
        "meta": [
          "1 relaciones",
          "1 pares de dominios · alto-alto"
        ]
      },
      {
        "label": "Navarra, Comunidad Foral de",
        "score": 11.820681348068364,
        "meta": [
          "3 relaciones",
          "2 pares de dominios · alto-alto"
        ]
      },
      {
        "label": "País Vasco",
        "score": 9.35376009929098,
        "meta": [
          "3 relaciones",
          "2 pares de dominios · alto-alto"
        ]
      },
      {
        "label": "Extremadura",
        "score": 8.39295686030555,
        "meta": [
          "4 relaciones",
          "3 pares de dominios · bajo-bajo"
        ]
      },
      {
        "label": "Murcia, Región de",
        "score": 7.624941799746128,
        "meta": [
          "1 relaciones",
          "1 pares de dominios · bajo-alto"
        ]
      },
      {
        "label": "Asturias, Principado de",
        "score": 6.569108780679149,
        "meta": [
          "3 relaciones",
          "3 pares de dominios · bajo-bajo"
        ]
      },
      {
        "label": "Castilla - La Mancha",
        "score": 4.9572428343262125,
        "meta": [
          "2 relaciones",
          "2 pares de dominios · bajo-bajo"
        ]
      }
    ],
    "methodCards": [
      {
        "title": "Cómo filtra",
        "items": [
          "Excluye relaciones del mismo dataset y del mismo dominio.",
          "Penaliza cruces demasiado directos entre bienestar, mercado laboral y seguridad.",
          "Reduce el peso de variables que suelen dar lecturas sociales demasiado obvias.",
          "Obliga a repartir la selección entre varios pares de dominios y varias métricas."
        ]
      },
      {
        "title": "Qué conserva",
        "items": [
          "Correlaciones con al menos 12 territorios comparables.",
          "Muestra final limitada a 12 relaciones para favorecer diversidad.",
          "294 relaciones candidatas tras aplicar el filtro base de intensidad."
        ]
      },
      {
        "title": "Cómo leerlo",
        "items": [
          "No demuestra causalidad ni sustituye el análisis sustantivo de cada módulo.",
          "Sirve para encontrar pistas transversales que no saltan a la vista en una lectura directa.",
          "Las relaciones se expresan en lenguaje normal, pero la selección sigue siendo algorítmica."
        ]
      }
    ]
  }
};
export default synthesisDataset;
