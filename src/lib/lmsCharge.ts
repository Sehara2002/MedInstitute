/**
 * The LMS charge: set in US dollars by the LMS owner, converted to rupees by the LMS
 * backend, and paid by the candidate on top of the institute's fee. The backend's own
 * figures are shown and charged; this site never works out the charge itself.
 */
export interface LmsCharge {
  /** US dollars */
  usd: number;
  /** Rupees per US dollar used for this price */
  rate: number;
  /** The charge in rupees */
  amount: number;
}

/** A usable charge, or null when the backend sent none (or is from before the charge existed) */
export function readLmsCharge(value: unknown): LmsCharge | null {
  if (!value || typeof value !== "object") return null;
  const { usd, rate, amount } = value as Record<string, unknown>;
  const valid = [usd, rate, amount].every((n) => typeof n === "number" && Number.isFinite(n) && n > 0);
  return valid ? { usd: usd as number, rate: rate as number, amount: amount as number } : null;
}

export function formatAmount(amount: number, currencyCode: string): string {
  return `${currencyCode} ${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
