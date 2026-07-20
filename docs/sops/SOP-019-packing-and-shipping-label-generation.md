---
sop_id: SOP-019
title: Packing and Shipping Label Generation
domain: Outbound
version: "1.0"
effective_date: "2026-07-01"
owner: Shipping Operations Manager
role: Packer
classification: Synthetic Demo
synthetic: true
---

# SOP-019 — Packing and Shipping Label Generation

## Purpose

Verify picked contents, protect them for transport, close the shipping handling unit, and generate the correct carrier/customer label without losing traceability.

## Scope

Applies at NCDC-01 packing stations for parcel, LTL, and full-truckload shipping units. Dangerous goods and export-controlled shipments require specialist procedures in addition.

## Roles

- **Packer:** verifies contents, packages, weighs/measures, and applies labels.
- **Shipping Clerk:** validates route/carrier/service and documentation.
- **Quality/Compliance:** controls special inspection, dangerous-goods, export, or customer requirements.

## Procedure

1. Clear the station and sign in. Scan the outbound order/delivery and the picked destination HU.
2. Compare expected and actual material, quantity/unit, lot/serial, and customer requirements. Perform configured scan/count/second checks.
3. Stop for wrong item, shortage, excess, damage, mixed order, or broken identity. Do not adjust inventory from the packing screen to make it agree.
4. Select packaging appropriate to product dimensions, weight, fragility, electrostatic/moisture protection, orientation, and transport mode.
5. Pack to prevent movement and crushing while avoiding unapproved material contact. Preserve regulated/product labels and include only authorized documents.
6. Record destination shipping HU and pack contents. Scan serials or child HUs when required.
7. Measure actual gross weight and dimensions using approved devices where required. Investigate material variance outside configured tolerance; do not enter nominal values to obtain a label.
8. Review ship-to name/address, order, route, carrier/service, ship date, package count, and special markings. Treat address changes as controlled order changes.
9. Close the shipping HU in NCDC-WMS. Generate one shipping label for that HU.
10. Compare human-readable HU/tracking number, destination, service, and package sequence with the screen. Scan the printed label to verify it resolves to the same HU/order.
11. Remove/deface obsolete carrier labels while preserving needed traceability. Apply the current label flat and visible, away from seams/edges and not over another barcode.
12. Add packing list/document pouch if required, seal the package, and apply tamper evidence where specified.
13. Move the closed HU to the assigned staging lane under SOP-020 and scan the handoff.

## Label failure and reprint

Do not create a second shipment to replace a bad print. Void the unusable label/tracking number according to carrier integration, select a reprint reason, and verify the replacement. If multiple live labels may exist, stop the HU and have the Shipping Clerk resolve them before staging.

## Special holds

No label generation or shipment release may bypass a credit, quality, export, dangerous-goods, address, or carrier hold. Escalate to the owning role.

## Records and indicators

Retain packer/station/time, order/delivery, HU hierarchy, contents/serials, packaging, actual weight/dimensions, label/tracking, reprints/voids, checks, and staging handoff. Monitor pack accuracy, weight variance, label reprint, wrong-carrier prevention, and damage attributed to packing.

> **Synthetic demo only:** Carrier, dangerous-goods, export, and customer specifications must be approved in real use.

