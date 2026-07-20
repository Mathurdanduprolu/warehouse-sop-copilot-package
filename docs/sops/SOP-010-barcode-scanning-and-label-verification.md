---
sop_id: SOP-010
title: Barcode Scanning and Label Verification
domain: Inventory
version: "1.0"
effective_date: "2026-07-01"
owner: Warehouse Systems Manager
role: Warehouse Operator
classification: Synthetic Demo
synthetic: true
---

# SOP-010 — Barcode Scanning and Label Verification

## Purpose

Ensure each barcode scan represents the intended physical object and that label failures are resolved without creating false inventory identities.

## Scope

Applies to material, HU, bin, delivery, task, equipment, and shipping-label scans throughout NCDC-01.

## Roles and principles

- The **operator** owns verification of the screen response after every scan.
- The **Lead** controls identity exceptions and label reprints.
- **Warehouse Systems Support** resolves device, symbology, or configuration defects.

A scanner beep confirms data capture, not correctness. The operator must compare the displayed object, description, quantity/status cue, and requested scan type.

## Procedure

1. Sign in with an individual account and select the correct work mode. Inspect the scanner, battery, screen, and scan window.
2. When prompted, locate the label on the physical object. Avoid scanning a nearby pallet, sign, shelf, or obsolete label.
3. Aim at only the intended barcode. For multiple barcodes, use the human-readable qualifier and the device's target indicator.
4. After the scan, read the result. Confirm the identifier and at least one contextual attribute, such as material description, bin, HU type, delivery, or task.
5. If correct, continue. If unexpected, stop before any confirmation and rescan from the physical source.
6. For a no-read, clean the scanner window and label surface if safe, flatten the label, improve angle/distance, and try once more. Do not repeatedly scan until any value is accepted.
7. Use manual entry only when the workflow explicitly permits it. Read the full human-readable value, enter it once, and obtain the required check digit/system validation. High-risk identifiers such as serials or shipping HUs require Lead verification when manually entered.
8. If the label is damaged but identity is certain from an active system relationship, follow SOP-009 reprint controls. If identity is uncertain, attach `HOLD-IDENTITY` and move to the scan exception area.
9. For a duplicate-ID response, stop both implicated units from moving. Record their locations, preserve both labels, and contact the Lead. Do not relabel one arbitrarily.
10. For a label that scans successfully but shows different physical content, treat it as an inventory/identity mismatch. Block the unit and notify Inventory Control.
11. At a bin confirmation, scan the physical location label only after reaching the destination. Never use a saved photo, printed list barcode, or a label scanned by another operator.
12. Log out or lock the device at breaks and shift end. Return a damaged scanner to the controlled equipment point.

## Printer and system exceptions

If multiple labels print for one request, retain one verified label and void/destroy the others. If NCDC-WMS is unavailable, do not simulate confirmations with offline notes unless the documented contingency process is activated; reconcile every contingency scan before normal work resumes.

## Escalation

Immediate Lead review is required for duplicate HU/serial IDs, unreadable regulated identity, systematic wrong-code acceptance, a bin label in the wrong location, or suspected counterfeit/tampered labels.

## Records and indicators

Record exception type, scanned/manual value, physical object/location, device, operator, time, reprint/hold action, and resolution. Monitor no-read rate, manual-entry rate, wrong-object scans, duplicate identities, and reprints by printer/device.

> **Synthetic demo only:** This SOP does not define GS1, regulatory, or customer-label specifications.

