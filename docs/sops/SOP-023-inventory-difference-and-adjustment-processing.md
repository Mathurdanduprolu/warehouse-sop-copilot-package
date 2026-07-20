---
sop_id: SOP-023
title: Inventory Difference and Adjustment Processing
domain: Inventory
version: "1.0"
effective_date: "2026-07-01"
owner: Inventory Control Manager
role: Inventory Control Analyst
classification: Synthetic Demo
synthetic: true
---

# SOP-023 — Inventory Difference and Adjustment Processing

## Purpose

Investigate physical-versus-system inventory differences, correct root transactions where possible, and post only authorized residual adjustments with a complete audit trail.

## Scope

Applies after an approved count or operational discrepancy. It covers quantity, location, HU, lot/serial, and status differences. Monetary authorization limits are maintained outside this synthetic SOP.

## Roles and segregation

- **Inventory Control Analyst:** researches and proposes resolution.
- **Independent Counter:** performs recount when required.
- **Inventory Control Manager/Finance-authorized role:** approves adjustment according to configured thresholds.
- **Quality/Warehouse/Shipping/Receiving Leads:** resolve process-specific causes.

No person may count, investigate, approve, and post the same material difference when system segregation requires independent roles.

## Procedure

1. Receive the difference document with bin, HU/material, lot/serial, book quantity, physical quantity, unit, count events, and value/risk classification if provided.
2. Preserve any count freeze or targeted movement restriction needed for investigation.
3. Validate count integrity: correct bin, unit conversion, pack method, lot/serial, nested HU handling, cutoff, and independent recount.
4. Review transactions around the cutoff: open/confirmed warehouse tasks, in-transit stock, receipts, picks, packing/staging/loading, replenishments, repacks, quality status changes, reversals, and prior adjustments.
5. Search adjacent and linked controlled locations using scan/task history. Do not move found stock before recording its actual location.
6. Determine whether the difference is:
   - timing/open transaction;
   - wrong-bin or unconfirmed movement;
   - HU/content relationship error;
   - unit-of-measure/pack conversion error;
   - lot/serial/status misclassification;
   - receiving/picking/shipping discrepancy;
   - damage/scrap not transacted;
   - unresolved gain or loss.
7. Correct the originating transaction or location/status relationship when supported by evidence and authorization. Do not post a quantity adjustment when task confirmation or HU repair is the correct remedy.
8. Recount/revalidate after corrective action. Calculate the remaining physical-versus-book difference.
9. For a residual adjustment, select the specific reason code, attach investigation evidence, record root-cause category, and submit to the required approval workflow.
10. The approver reviews evidence, value/risk, segregation, and proposed quantity/status. Approval cannot be implied by chat, verbal request, or the analyst's access.
11. Post once after approval and record the adjustment document. Verify resulting quantity, location, HU, attributes, and status.
12. Release count/movement controls, assign corrective action for repeated/process-caused differences, and close only when physical and system states agree.

## High-risk escalation

Immediately escalate suspected theft/tampering, regulated or safety-critical material, repeated serial duplication, large/unusual patterns, negative inventory, cross-owner stock, or a difference implicating access/control failure. Preserve evidence and involve Security/Compliance as directed.

## Records and indicators

Retain all counts, book/physical/difference quantities and units, transaction research, evidence, found stock, root cause, correction, reason code, approvals, posting document/user/time, and corrective action. Monitor adjustment rate/value, root-cause distribution, repeat bins/materials, approval bypass attempts, and unresolved age.

> **Synthetic demo only:** Real financial thresholds, approval matrices, and legal reporting are organization specific.

