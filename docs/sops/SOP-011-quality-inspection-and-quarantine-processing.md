---
sop_id: SOP-011
title: Quality Inspection and Quarantine Processing
domain: Quality
version: "1.0"
effective_date: "2026-07-01"
owner: Quality Manager
role: Quality Technician
classification: Synthetic Demo
synthetic: true
---

# SOP-011 — Quality Inspection and Quarantine Processing

## Purpose

Maintain segregation and traceability of material awaiting inspection or disposition, and ensure only authorized Quality decisions change stock status.

## Scope

Applies to inbound inspection, damage review, suspect/counterfeit material, expired or date-sensitive stock, customer return, process nonconformance, and any unit placed on quality hold.

## Roles

- **Quality Technician:** performs the approved inspection plan and records results.
- **Warehouse Operator:** moves held material only on a valid hold task.
- **Inventory Control:** reconciles quantity/location/status.
- **Quality Manager or authorized designee:** approves disposition where the quality plan requires it.

## Quarantine controls

Quarantine is both a system status and a controlled physical location. A label alone or a bin alone is insufficient. Held material may not be consumed, consolidated with available stock, picked, shipped, or relabeled to bypass the hold.

## Procedure — place on quarantine

1. Identify the material, HU, quantity/unit, lot/serial, source document, current location, and observable hold reason.
2. Create the quality notification/hold record and set the stock to `QUALITY-HOLD` or `BLOCKED-DAMAGE` as applicable.
3. Apply a visible hold marker without obscuring identity labels. Include hold reference, date, and responsible Quality queue; do not write an unapproved disposition.
4. Create a move task to the designated `QH-*` location. If movement is unsafe, control the current area and record the actual location.
5. Scan source, HU, and quarantine destination. Verify system location and status after confirmation.

## Procedure — inspect and decide

1. Review the approved inspection plan, specification revision, sampling instruction, and required measuring equipment.
2. Confirm measuring equipment is suitable and within calibration where required.
3. Select the sample exactly as the plan requires. Preserve lot/serial traceability and identify any destructive sample consumption.
4. Record objective results, units, defect codes, photos or attachments, and sample identity. Do not enter `pass` without required measurements.
5. Assign one authorized disposition: `ACCEPT`, `REWORK`, `RETURN`, `SCRAP-PENDING-AUTHORIZATION`, or `CONTINUE-HOLD`.
6. For accept, record approval, change system status to available, remove/void hold markers, and create the appropriate putaway/transfer task.
7. For rework, issue a controlled instruction defining work, quantity, location, and reinspection requirement. Reworked material remains held until reinspection passes.
8. For return, keep stock blocked and transfer it to a controlled vendor-return location with linked documentation.
9. For scrap, maintain physical and system control until the required authorization and destruction process are complete. Quality disposition alone does not authorize disposal.
10. Reconcile the original, sampled, accepted, reworked, returned, and scrapped quantities before closing the hold.

## Exceptions and escalation

Stop and escalate for mixed lots, broken chain of identity, suspected counterfeit, unknown substance, safety-critical defect, missing specification, expired calibration, or a physical unit absent from its recorded quarantine location. Never release solely because production or shipping is urgent.

## Records and indicators

Retain hold reference, source, identities, quantities, status/location history, inspection plan/revision, sample, results, attachments, disposition, approvals, and closure. Monitor quarantine age, repeat defects, unauthorized movements, release-to-availability time, and quantity reconciliation errors.

> **Synthetic demo only:** Real inspection plans and regulatory release authority must be site approved.

