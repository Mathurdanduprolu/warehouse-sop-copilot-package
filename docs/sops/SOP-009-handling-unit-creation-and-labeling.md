---
sop_id: SOP-009
title: Handling Unit Creation and Labeling
domain: Inventory
version: "1.0"
effective_date: "2026-07-01"
owner: Warehouse Systems Manager
role: Material Handler
classification: Synthetic Demo
synthetic: true
---

# SOP-009 — Handling Unit Creation and Labeling

## Purpose

Create a unique system identity for each physical handling unit (HU) and apply a durable, readable label that preserves material, quantity, status, and traceability.

## Scope

Applies when an NCDC HU is required for received, repacked, consolidated, transferred, picked, or shipped material. Supplier HUs may be retained when configured and verified.

## Roles

- **Material Handler/Receiver:** creates the HU and applies the label.
- **Warehouse Lead:** controls reprints and resolves duplicates.
- **Quality Technician:** approves relabeling when regulated identity or quality status is involved.

## Label controls

Every physical HU has one active NCDC identity. Never photocopy a label, hand-create a barcode, or place one HU label on multiple pallets. Preserve required supplier, lot, serial, hazard, and regulatory labels.

## Procedure

1. Inspect the physical packaging and select the correct packaging type in NCDC-WMS: pallet, tote, carton, rack, or other configured type. Do not choose a smaller capacity to bypass limits.
2. Determine whether the supplier HU is reusable. Scan it and confirm the inbound delivery, material, quantity, lot/serial, and status. If accepted by configuration, link it; otherwise create a new NCDC HU.
3. Create the HU at the actual work center/location. Record packaging material and parent HU if nested.
4. Add contents by scanning source HU/material. Enter only the physically present quantity and correct unit. Mixed materials or lots are allowed only in packaging types and processes configured for them.
5. Confirm gross weight/dimensions when required. Use measured values where a scale/dimensioner is part of the process; do not copy a clearly invalid master-data value.
6. Review status. A quality- or damage-held source remains held after packing; creating a new HU does not release stock.
7. Generate the label using the designated printer. Required human-readable fields are HU ID, material summary or mixed indicator, quantity/unit where allowed, lot/status cues, and facility identifier.
8. Compare the screen HU ID with both the printed human-readable ID and barcode. Destroy a misprint securely and record it as void.
9. Remove or fully deface obsolete NCDC barcodes while preserving legally or operationally required source labels. Do not layer an active label over another active barcode.
10. Apply the label on a clean, flat, visible surface; avoid seams, corners, stretch-wrap gaps, straps, and areas likely to be cut.
11. Perform post-application verification under SOP-010 by scanning the label from the normal handling distance.
12. Set status `HU-LABELED-VERIFIED` and place the unit in its recorded lane/bin.

## Reprint and replacement

Reprint only after scanning or manually entering the exact HU and selecting a reason such as damaged, unreadable, or printer fault. A reprint must not create a new HU. For a missing label, identify contents from controlled source records and obtain Lead verification before replacement. If identity is uncertain, set `HOLD-IDENTITY`.

## Split, merge, and nested units

When splitting or consolidating, scan source and destination, verify totals before confirmation, and physically separate closed/empty HUs. Do not reuse a closed HU identifier. Parent/child relationships must match the physical nesting.

## Records and indicators

Retain creator, time, work center, packaging type, contents, attributes, source/destination relationships, print/reprint reason, printer, verification scan, and voided labels. Monitor reprint rate, duplicate scans, label failures, orphan HUs, and system/physical mismatch incidents.

> **Synthetic demo only:** Label content and retention requirements must be validated for the real product and jurisdiction.

