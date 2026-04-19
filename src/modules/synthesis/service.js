import synthesisDataset from '../../generated/synthesis-dataset.js';

export async function loadSynthesisDashboard({ setStatus }) {
  setStatus('Leyendo snapshot analítico generado desde la base SQLite local');
  return synthesisDataset;
}
