const SCALE = 10_000n;
const DECIMAL_AMOUNT = /^(-?)(\d+)(?:\.(\d{1,4}))?$/;

/** Parse a decimal ETB amount into exact 1/10,000 ETB units. */
export function toMinorUnits(value: string | number): bigint {
  const normalized = String(value).trim();
  const match = normalized.match(DECIMAL_AMOUNT);
  if (!match) {
    throw new Error(`Invalid monetary amount: ${normalized}`);
  }

  const fraction = match[3] ?? "";
  const units = BigInt(match[2]) * SCALE + BigInt(fraction.padEnd(4, "0"));
  return match[1] === "-" ? -units : units;
}

export function fromMinorUnits(value: bigint): string {
  const sign = value < 0n ? "-" : "";
  const absolute = value < 0n ? -value : value;
  const whole = absolute / SCALE;
  const fraction = (absolute % SCALE).toString().padStart(4, "0");
  return `${sign}${whole}.${fraction}`;
}

export function formatMoney(value: string | number): string {
  const units = toMinorUnits(value);
  const sign = units < 0n ? "-" : "";
  const absolute = units < 0n ? -units : units;
  const whole = new Intl.NumberFormat("en-ET", { maximumFractionDigits: 0 }).format(absolute / SCALE);
  const fraction = (absolute % SCALE).toString().padStart(4, "0");
  return `ETB ${sign}${whole}.${fraction}`;
}
