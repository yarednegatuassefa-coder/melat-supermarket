# MELAT Telebirr merchant and settlement controls

## Purpose

Document the controlled use of MELAT's approved telebirr merchant channel while the business is transitioning to a dedicated business bank account. This is an operating control, not a claim that settlement has been completed or that a personal account is the permanent business account.

## Confirmed merchant setup

The store operator has confirmed the following in the live telebirr Partner Superapp:

- MELAT merchant organization is approved.
- Merchant short code: `654376`.
- Merchant QR code accepts a customer payment.
- The Operator ID is activated and can sign in.
- The test QR payment appears in merchant transaction history.
- The settlement bank account entered on the application is visible in the merchant profile.
- The test funds are still held in the merchant balance; a bank settlement has not yet been verified.

Do not treat these confirmations as evidence that a bank deposit has occurred.

## Interim operating policy

1. Accept customer telebirr QR payments only when the customer's payment confirmation and the merchant-side transaction record are visible.
2. Issue the normal store receipt and record the sale in the POS with telebirr as the tender type. Do not classify telebirr as physical cash.
3. Retain the merchant transaction reference, date/time, gross amount, any displayed fee, and transaction status. Do not store customer PINs, OTPs, or unnecessary customer personal data.
4. Keep the merchant balance as a separate clearing/settlement position. A confirmed merchant payment is not the same event as a bank settlement.
5. Do not record a bank deposit until the credit is visible on the bank statement or official bank transaction history.
6. Reconcile settlement batches to the underlying merchant transactions. Record gross collections, fees, net settlement, settlement reference, and bank credit date separately.
7. If the merchant app shows a settlement or withdrawal action, verify the schedule, fees, destination account, limits, and approval requirements with Ethio telecom before initiating it. Never assume an instant or automatic settlement.
8. The currently registered bank account is an interim arrangement only while MELAT arranges a dedicated business account. Use it only if Ethio telecom accepts it for merchant settlement and the bank confirms it can receive the credits. Keep the merchant statements, bank statements, sales records, and supporting approvals together.
9. When the dedicated business account is ready, update the settlement destination through Ethio telecom's approved process. Verify the changed account in the Partner Superapp before relying on it.
10. Any unmatched amount, duplicate reference, unexpected fee, rejected transfer, or settlement to an unexpected account must be escalated to the owner/manager. Do not create a balancing journal or silently edit the source transaction.

## Daily reconciliation checklist

- [ ] POS telebirr tender total agrees with merchant-side confirmed transactions for the same period.
- [ ] Pending, failed, and reversed payments are excluded from confirmed collections.
- [ ] Merchant opening balance + confirmed collections - reversals - fees - settlements = merchant closing balance, using the provider's actual statement fields.
- [ ] Each bank credit is matched to a settlement reference or provider statement.
- [ ] Gross amount, fees, and net bank credit are separately documented.
- [ ] Unmatched items are listed with an owner and follow-up status.
- [ ] The cashier's cash drawer excludes telebirr receipts.

## Settlement evidence to retain

For each settlement, retain:

- Provider settlement or payout reference.
- Settlement period and date.
- Gross amount included.
- Provider fees and other deductions, if any.
- Net amount paid.
- Destination bank account identifier, masked in routine reports.
- Bank credit date and bank statement reference.
- Person who reviewed and reconciled the settlement.

Never place full bank account numbers, passwords, OTPs, API keys, or customer credentials in this repository.

## Acceptance tests before declaring settlement operational

Use a small, authorized test transaction and the provider's approved settlement process.

- [ ] Initiate settlement only after confirming the displayed destination and any fee.
- [ ] Confirm the merchant balance changes as described by the provider.
- [ ] Confirm the corresponding credit appears in the destination bank account.
- [ ] Match the net bank credit to the provider's settlement record.
- [ ] Confirm the transaction is not counted twice in POS, merchant balance, or bank reconciliation.
- [ ] Record the result and reviewer.

Until all checks pass, the payment channel may be described as **QR collection verified; bank settlement pending**.

## System design requirements

The supermarket system must keep these events distinct:

- POS sale and tender allocation.
- Merchant-side payment confirmation.
- Telebirr merchant balance / clearing position.
- Provider settlement or payout.
- Bank statement credit and reconciliation.

AI may identify likely matches and explain exceptions. Deterministic accounting logic must calculate amounts, and an authorized owner/manager must approve adjustments. The system must never infer settlement solely from a successful QR payment.
