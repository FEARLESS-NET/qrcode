const STORAGE_KEY = "currentTable";

// QR linkdan (?table=N) stol raqamini o'qiydi.
// URL da stol bo'lmasa, oldin saqlangan raqamni qaytaradi.
export const getCurrentTable = () => {
  const raw = new URLSearchParams(window.location.search).get("table");
  const fromUrl = Number(raw);

  if (Number.isInteger(fromUrl) && fromUrl > 0) {
    localStorage.setItem(STORAGE_KEY, String(fromUrl));
    return fromUrl;
  }

  const saved = Number(localStorage.getItem(STORAGE_KEY));
  return Number.isInteger(saved) && saved > 0 ? saved : null;
};

export const clearCurrentTable = () => {
  localStorage.removeItem(STORAGE_KEY);
};