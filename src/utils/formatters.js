// Formatters and helpers for Indian currency, dates, and receipts

export function formatINR(amount) {
  if (amount === undefined || amount === null) return "₹0";
  return "₹" + Number(amount).toLocaleString("en-IN");
}

export function maskConsumerNumber(num) {
  if (!num) return "••••••••••";
  const str = String(num);
  if (str.length < 8) return str;
  return str.substring(0, 4) + "••••" + str.substring(str.length - 2);
}

export function generateTransactionId() {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `BBPS-UP-${dateStr}-${rand}`;
}

export function generateComplaintId() {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `UPPCL-GRV-${rand}`;
}

export function getCurrentIndianDate() {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());
}

export function getCurrentIndianTime() {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  }).format(new Date());
}

