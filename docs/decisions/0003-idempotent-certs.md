# 0003 - Idempotent certificates

## Status
Accepted

## Decision
Issuing a certificate is idempotent per enrollment and gated on completion + pass mark.

## Consequences
Re-running issuance never duplicates a certificate.
