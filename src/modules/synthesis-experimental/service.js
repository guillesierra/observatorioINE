import synthesisDataset from '../../generated/synthesis-dataset.js';

export async function loadSynthesisExperimentalDashboard({ setStatus }) {
  setStatus('Leyendo snapshot experimental generado desde la base SQLite local');

  if (!synthesisDataset.experimental) {
    throw new Error('El snapshot actual no incluye la síntesis estadística experimental.');
  }

  return synthesisDataset.experimental;
}
