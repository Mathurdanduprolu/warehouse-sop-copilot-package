---
sop_id: SOP-005
title: Receiving Quantity Verification
domain: Inbound
version: "1.0"
effective_date: "2026-07-01"
owner: Inventory Control Manager
role: Receiver
classification: Synthetic Demo
synthetic: true
---

# SOP-005 — Receiving Quantity Verification

## Purpose

Verify the physically delivered material and quantity against the authorized inbound record before goods receipt, while preserving unit-of-measure and count evidence.

## Scope

Applies to inbound materials after unloading and before receipt posting. It covers piece, carton, pallet, weight, and supplier-sealed pack verification as defined by the material record.

## Roles

- **Receiver:** performs and records the primary verification.
- **Inventory Control:** performs independent recounts when required.
- **Receiving Lead:** approves documented variance disposition.
- **Quality Technician:** handles identity, packaging, or condition concerns.

## Preconditions

Freight is separated by inbound delivery and physical status; every accessible unit has a readable or exception-controlled identifier; the material's base and receiving units of measure are visible in NCDC-WMS.

## Procedure

1. Select the inbound delivery and compare expected lines with supplier paperwork without changing expected quantities.
2. Verify material identity using the approved combination of material number, description, supplier part, revision/lot when applicable, and barcode result. Similar appearance is not acceptable evidence.
3. Confirm the expected unit of measure. Where the ASN is in cartons and inventory is in pieces, use the maintained pack conversion. Do not create an assumed conversion from one observed carton.
4. Count handling units and their contained quantity. Use one of the authorized methods: full piece count, sealed-standard-pack count, verified weight conversion, or configured sampling plan.
5. For sealed standard packs, confirm the seal and label are intact and that the pack quantity matches the material record. An opened, re-taped, mixed, or damaged pack requires direct verification.
6. Record lot, batch, serial, manufacture/expiration date, or country-of-origin attributes when the material master requires them. Do not substitute placeholder values to bypass validation.
7. Enter the physical quantity separately from the expected quantity. Review the variance displayed by NCDC-WMS.
8. For a zero variance, mark the line `COUNT-VERIFIED` and proceed through all lines.
9. For a shortage or damage-related reduction, stop final receipt and follow SOP-006. Keep the physical count unchanged.
10. For an overage or incorrect material, follow SOP-007. Do not silently receive extra material against another open line.
11. When an independent recount is triggered by site rules or requested by a lead, reset the count display, have Inventory Control recount without seeing the first result when practical, and record both count events.
12. Confirm no counted unit is located in another receiving lane, exception area, dock, or trailer. Use scan history rather than moving quantities between records without physical verification.
13. Mark the delivery `VERIFIED-PENDING-GR` only when all lines have identity, unit-of-measure, quantity, and required attribute checks complete.
14. Transfer the verified record to SOP-008. The receiver who counted may post goods receipt if role authorization permits; system separation of duties takes precedence.

## Counting controls

Never estimate a partial pallet by visual height, count a damaged unit as usable, alter pack size to force agreement, or combine two delivery counts. Pause when packaging prevents a reliable count and obtain an approved count method.

## Exceptions and system outage

Quarantine unknown or mismatched identity. Use numbered count sheets during outage, with material, unit, location, counter, time, and second-check signature. On recovery, verify no receipt was posted and enter the physical result once.

## Records and indicators

Retain expected and physical quantity, unit, count method, counter, timestamps, required attributes, recount results, variance code, and linked evidence. Monitor first-count accuracy, recount frequency, unit-of-measure errors, and receipt variance rate.

> **Synthetic demo only:** Count tolerances and regulated traceability must come from the actual site and material controls.

