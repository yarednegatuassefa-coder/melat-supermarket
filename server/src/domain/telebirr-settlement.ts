import { fromMinorUnits, toMinorUnits } from "./money.js";

export interface TelebirrSettlementAmounts {
  grossAmount: string;
  feeAmount: string;
  netAmount: string;
}

/** Calculate the provider payout without floating-point arithmetic. */
export function calculateTelebirrSettlement(
  grossAmount: string,
  feeAmount: string,
): TelebirrSettlementAmounts {
  const gross = toMinorUnits(grossAmount);
  const fees = toMinorUnits(feeAmount);
  if (gross <= 0n) throw new Error("Gross telebirr collections must be greater than zero.");
  if (fees < 0n) throw new Error("Settlement fees cannot be negative.");
  if (fees > gross) throw new Error("Settlement fees cannot exceed gross collections.");
  return {
    grossAmount: fromMinorUnits(gross),
    feeAmount: fromMinorUnits(fees),
    netAmount: fromMinorUnits(gross - fees),
  };
}
