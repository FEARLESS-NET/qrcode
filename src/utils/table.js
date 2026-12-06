
/**
 * QR TABLE DETECTION
 * Stol raqami faqat URL dagi ?table=N orqali aniqlanadi.
 * Oddiy /order sahifasida stol raqami bo'lmaydi.
 */

export const getCurrentTable = () => {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("table");

  if (!raw || !/^\d+$/.test(raw)) {
    localStorage.removeItem("currentTable");
    return null;
  }

  const tableNumber = Number(raw);

  if (!Number.isSafeInteger(tableNumber) || tableNumber <= 0) {
    localStorage.removeItem("currentTable");
    return null;
  }

  localStorage.setItem("currentTable", String(tableNumber));

  return tableNumber;
};

export const clearCurrentTable = () => {
  localStorage.removeItem("currentTable");
};
