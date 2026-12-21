# Security policy

## Reporting a vulnerability
Do not publish exploit details, customer/supplier records, cash or transaction records, credentials or database dumps in public issues or pull requests. Use GitHub's private vulnerability reporting feature when enabled; otherwise contact the repository owner privately through an established private channel. Use synthetic data in reproductions.

## Scope and sensitive data
Melat handles POS, payment tenders, stock, supplier liabilities and accounting records. Do not test production stores, live payment flows or real financial data without explicit authorization. Never attach secrets or production database exports to a report.

## Response
Reports are prioritized by unauthorized financial changes, payment/ledger integrity, stock integrity, data exposure and store availability. Coordinated disclosure is preferred.