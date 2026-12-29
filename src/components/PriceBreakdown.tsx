import { formatAmount, type LmsCharge } from "@/lib/lmsCharge";

interface PriceBreakdownProps {
  feeLabel: string;
  fee: number;
  charge?: LmsCharge | null;
  currencyCode: string;
}

/** The fee, the LMS charge with its dollar amount and rate, and the total the bank page asks for */
export function PriceBreakdown({ feeLabel, fee, charge, currencyCode }: PriceBreakdownProps) {
  return (
    <dl className="space-y-3 text-sm text-gray-700">
      <div className="flex justify-between gap-4">
        <dt>{feeLabel}</dt>
        <dd className="font-semibold text-gray-900 text-right">{fee === 0 ? "Free" : formatAmount(fee, currencyCode)}</dd>
      </div>
      {charge && (
        <>
          <div className="flex justify-between gap-4">
            <dt>
              LMS charge
              <span className="block text-xs text-gray-500">
                US${charge.usd.toFixed(2)} at {formatAmount(charge.rate, currencyCode)} per dollar
              </span>
            </dt>
            <dd className="font-semibold text-gray-900 text-right">{formatAmount(charge.amount, currencyCode)}</dd>
          </div>
          <div className="flex justify-between gap-4 pt-3 border-t border-gray-200">
            <dt className="font-bold text-gray-900">Total to pay</dt>
            <dd className="text-xl font-extrabold text-medical-green-700 text-right">{formatAmount(fee + charge.amount, currencyCode)}</dd>
          </div>
          <p className="text-xs text-gray-500">
            The LMS charge covers the technical costs of running the online learning system. It is not part of the institute&apos;s fee.
          </p>
        </>
      )}
    </dl>
  );
}
