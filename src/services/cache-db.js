function canUseLocalStorage() {
  try {
    return typeof localStorage !== 'undefined';
  } catch (error) {
    return false;
  }
}

function getSerializedRecord(value) {
  return JSON.stringify({
    updatedAt: Date.now(),
    value
  });
}

export async function getCachedJson(key, maxAgeMs) {
  if (!canUseLocalStorage()) return null;

  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;

    const record = JSON.parse(raw);
    if (!record?.updatedAt || Date.now() - record.updatedAt > maxAgeMs) {
      localStorage.removeItem(key);
      return null;
    }

    return record.value;
  } catch (error) {
    return null;
  }
}

export async function setCachedJson(key, value) {
  if (!canUseLocalStorage()) return;

  try {
    const serialized = getSerializedRecord(value);

    // Las tablas grandes del INE pueden superar la cuota del navegador.
    // En ese caso preferimos no cachear a bloquear la lectura del módulo.
    if (serialized.length > 400_000) {
      return;
    }

    localStorage.setItem(key, serialized);
  } catch (error) {
    return;
  }
}
