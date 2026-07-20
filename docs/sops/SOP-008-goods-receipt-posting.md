---
sop_id: SOP-008
title: Goods Receipt Posting
domain: Inbound
version: "1.0"
effective_date: "2026-07-01"
owner: Inventory Control Manager
role: Receiver
classification: Synthetic Demo
synthetic: true
---

# SOP-008 — Goods Receipt Posting

## Purpose

Post one accurate and auditable goods receipt after identity, quantity, condition, and required attributes have been verified.

## Scope

Applies to approved inbound delivery lines in NCDC-WMS. It includes unrestricted, quality-inspection, and blocked receipt statuses. It does not authorize financial correction, purchase-order change, or inventory adjustment.

## Roles

- **Receiver:** reviews and posts within assigned authorization.
- **Receiving Lead:** resolves posting blocks and duplicate risk.
- **Inventory Control:** reconciles inventory/document inconsistencies.
- **Quality Technician:** determines required quality status; the receiver records but does not override it.

## Preconditions

- Delivery is `VERIFIED-PENDING-GR` under SOP-005.
- Damage, shortage, overage, and wrong-material exceptions have documented dispositions.
- Required lot, batch, serial, expiration, country-of-origin, and handling-unit data are complete.
- Physical freight is in the recorded receiving/hold location and clearly labeled.

## Procedure

1. Open the inbound delivery by scanning its identifier; do not select a visually similar record from a list without verification.
2. Review supplier, source, purchase/transfer reference, facility, delivery status, and prior document history for possible duplicate receipt.
3. For every line, compare expected quantity, verified physical quantity, accepted quantity, unit of measure, material, and required attributes.
4. Confirm the receiving stock status:
   - `AVAILABLE` only for material fully accepted without a required inspection.
   - `QUALITY-INSPECTION` when the material or event requires quality release.
   - `BLOCKED-DAMAGE` or other configured hold when a documented exception remains.
5. Verify the destination is an inbound/inspection staging location, not a final storage bin unless the configured process explicitly combines receipt and putaway.
6. Enter the actual posting date/time allowed by policy. Do not backdate to improve performance reporting.
7. Review the pre-posting summary. Check total lines, total quantities, units, status distribution, and exception references.
8. Post once. Wait for the system response; do not repeatedly select Post during a slow response.
9. Record the generated material/inventory document number. Confirm the delivery shows the intended received quantity and status.
10. Scan at least one affected handling unit to confirm its system material, quantity, status, and location agree with the posting. For multi-line or exception receipts, verify each status group.
11. Print or activate NCDC labels only as required under SOP-009. Do not cover mandatory supplier traceability labels.
12. Release eligible units to putaway task creation. Units on quality or damage hold remain in their controlled location and must not receive unrestricted putaway tasks.

## Ambiguous response and duplicate prevention

If the network times out or the result is unclear, do not post again. Search document history by delivery, user, time, and quantity. If a document exists, validate it; if not, have the Receiving Lead determine whether retry is safe. Link any duplicate reversal/correction to the incident and use authorized correction processes.

## Errors and escalation

Do not bypass missing serials, expired dates, closed purchase order, quantity tolerance, status conflict, or period error. Capture the error code and correlation ID, leave the freight controlled, and send it to the appropriate Receiving, Quality, Procurement, or Inventory Control owner.

## Records and controls

Retain delivery, source reference, material document, posting user/time, quantities/units, attributes, stock status, physical location, exception approvals, and error history. Receiving Lead reviews same-day receipts lacking putaway or hold ownership.

## Performance indicators

First-pass posting success, duplicate attempts, time from count verification to receipt, post-receipt corrections, and receipts missing handling-unit/location confirmation.

> **Synthetic demo only:** NCDC-WMS names and posting logic are fictional and not SAP transaction instructions.

