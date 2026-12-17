BEGIN;

CREATE TABLE telebirr_settlement_batches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider_reference text NOT NULL UNIQUE,
  settlement_date date NOT NULL,
  gross_amount numeric(18,4) NOT NULL CHECK (gross_amount > 0),
  fee_amount numeric(18,4) NOT NULL DEFAULT 0 CHECK (fee_amount >= 0),
  net_amount numeric(18,4) NOT NULL CHECK (net_amount >= 0),
  destination_account_code text NOT NULL DEFAULT '1010' CHECK (destination_account_code = '1010'),
  status text NOT NULL DEFAULT 'recorded' CHECK (status IN ('recorded','matched')),
  bank_statement_line_id uuid UNIQUE REFERENCES bank_statement_lines(id),
  recorded_by uuid NOT NULL REFERENCES app_users(id),
  recorded_at timestamptz NOT NULL DEFAULT now(),
  CHECK (net_amount = gross_amount - fee_amount),
  CHECK ((status = 'recorded' AND bank_statement_line_id IS NULL) OR (status = 'matched' AND bank_statement_line_id IS NOT NULL))
);

CREATE INDEX telebirr_settlement_date_idx
  ON telebirr_settlement_batches(settlement_date, provider_reference);

INSERT INTO schema_migrations(version, description)
VALUES ('024','Add auditable telebirr settlement batches')
ON CONFLICT(version) DO NOTHING;

COMMIT;
