const KEY = "APP_STATE_V1";

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return undefined;
    return JSON.parse(raw);
  } catch (e) {
    console.error("Failed to load local state:", e);
    return undefined;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.error("Failed to save local state:", e);
  }
}

export function clearState() {
  try {
    localStorage.removeItem(KEY);
  } catch (e) {
    console.error("Failed to clear local state:", e);
  }
}

export const STORAGE_KEY = KEY;
