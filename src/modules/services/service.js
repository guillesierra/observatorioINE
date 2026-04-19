import { fetchTableData } from '../../services/ine-api.js';
import {
  buildServicesCommerceAnalysis,
  buildServicesGlobalAnalysis,
  buildServicesTransportAnalysis,
  buildServicesTourismAnalysis
} from './analysis.js';
import { getServicesProfile } from './profiles.js';

const TABLES = {
  servicesTurnover: '60294',
  servicesEmployment: '60296',
  commerceTurnover: '60110',
  commerceEmployment: '60120',
  hotelTravelersOvernights: '2941',
  hotelAdr: '2059',
  hotelRevpar: '2057',
  transportNational: '49359',
  transportTerritorialBus: '49360'
};

async function loadServicesGlobalDashboard(profile, { setStatus }) {
  setStatus('Descargando cifra de negocio y personal ocupado del sector servicios por comunidad autónoma');

  const [turnoverRaw, employmentRaw] = await Promise.all([
    fetchTableData(TABLES.servicesTurnover, [['nult', '260']]),
    fetchTableData(TABLES.servicesEmployment, [['nult', '260']])
  ]);

  setStatus('Midiendo tracción, desacoples entre ventas y empleo y cambios frente a 5, 10 y 15 años');
  return buildServicesGlobalAnalysis({ profile, turnoverRaw, employmentRaw });
}

async function loadServicesCommerceDashboard(profile, { setStatus }) {
  setStatus('Descargando ventas minoristas y empleo comercial por comunidad autónoma');

  const [turnoverRaw, employmentRaw] = await Promise.all([
    fetchTableData(TABLES.commerceTurnover, [['nult', '260']]),
    fetchTableData(TABLES.commerceEmployment, [['nult', '260']])
  ]);

  setStatus('Midiendo tracción comercial, enfriamientos territoriales y desacoples entre ventas y empleo');
  return buildServicesCommerceAnalysis({ profile, turnoverRaw, employmentRaw });
}

async function loadServicesTourismDashboard(profile, { setStatus }) {
  setStatus('Descargando viajeros, pernoctaciones, ADR y RevPAR hotelero por comunidad autónoma');

  const [travelersOvernightsRaw, adrRaw, revparRaw] = await Promise.all([
    fetchTableData(TABLES.hotelTravelersOvernights, [['nult', '260']]),
    fetchTableData(TABLES.hotelAdr, [['nult', '260']]),
    fetchTableData(TABLES.hotelRevpar, [['nult', '260']])
  ]);

  setStatus('Midiendo tracción hotelera, dependencia exterior y conversión de precios en rentabilidad');
  return buildServicesTourismAnalysis({
    profile,
    travelersOvernightsRaw,
    adrRaw,
    revparRaw
  });
}

async function loadServicesTransportDashboard(profile, { setStatus }) {
  setStatus('Descargando autobús urbano por comunidad autónoma y contexto nacional del transporte de viajeros');

  const [territorialBusRaw, nationalTransportRaw] = await Promise.all([
    fetchTableData(TABLES.transportTerritorialBus, [['nult', '260']]),
    fetchTableData(TABLES.transportNational, [['nult', '260']])
  ]);

  setStatus('Midiendo volumen territorial, cuotas y gaps frente al patrón nacional del transporte');
  return buildServicesTransportAnalysis({
    profile,
    territorialBusRaw,
    nationalTransportRaw
  });
}

export async function loadServicesDashboard(profileId, { setStatus }) {
  const profile = getServicesProfile(profileId);
  if (!profile) {
    throw new Error(`Perfil de servicios no encontrado: ${profileId}`);
  }

  if (profileId === 'services-global-dashboard') {
    return loadServicesGlobalDashboard(profile, { setStatus });
  }

  if (profileId === 'services-commerce-dashboard') {
    return loadServicesCommerceDashboard(profile, { setStatus });
  }

  if (profileId === 'services-tourism-dashboard') {
    return loadServicesTourismDashboard(profile, { setStatus });
  }

  if (profileId === 'services-transport-dashboard') {
    return loadServicesTransportDashboard(profile, { setStatus });
  }

  throw new Error(`No existe cargador para el perfil ${profileId}`);
}
