// ===== Purity / quality options =====
export const GOLD_PURITY = { "24K": 1, "22K": 22 / 24, "18K": 18 / 24 };
export const SILVER_PURITY = { "999": 1, "925": 0.925, "800": 0.8 };
export const DIAMOND_QUALITY = ["VVS", "VS", "SI"]; // clarity label only

export const LOW_STOCK_LIMIT = 3; // quantity below this = low stock

export const defaultPurity = (category) =>
  category === "Gold" ? "22K" : category === "Silver" ? "925" : "VS";

// Text shown in the Purity column
export const purityLabel = (item) => {
  if (item.category === "Gold") return GOLD_PURITY[item.purity] ? item.purity : "24K";
  if (item.category === "Silver") return SILVER_PURITY[item.purity] ? item.purity : "999";
  if (item.category === "Diamond") return DIAMOND_QUALITY.includes(item.purity) ? item.purity : "-";
  return "-";
};

// Text used in CSV (Silver gets "fine" so Excel keeps it as text)
export const purityText = (item) => {
  const p = purityLabel(item);
  return p !== "-" && item.category === "Silver" ? `${p} fine` : p;
};

export const qty = (item) => Number(item.quantity) || 1;

// ===== Live price =====
// Gold = weight x 24K rate x karat factor
// Silver = weight x 999 rate x fineness factor
// Diamond = manual price per piece
export const getUnitPrice = (item, rates) => {
  const rate = Number(rates[item.category]);
  if (item.category === "Gold" && rate > 0) {
    return Math.round(Number(item.weight) * rate * (GOLD_PURITY[item.purity] || 1));
  }
  if (item.category === "Silver" && rate > 0) {
    return Math.round(Number(item.weight) * rate * (SILVER_PURITY[item.purity] || 1));
  }
  return Number(item.price) || 0;
};

export const getTotal = (item, rates) => getUnitPrice(item, rates) * qty(item);

export const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");
