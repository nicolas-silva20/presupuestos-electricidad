const moneyFormatterAR = new Intl.NumberFormat('es-AR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatCurrencyAR(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return '$0,00';

  if (amount < 0) {
    return `-$${moneyFormatterAR.format(Math.abs(amount))}`;
  }

  return `$${moneyFormatterAR.format(amount)}`;
}
