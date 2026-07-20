---
sop_id: SOP-017
title: Outbound Order Picking
domain: Outbound
version: "1.0"
effective_date: "2026-07-01"
owner: Outbound Operations Manager
role: Picker
classification: Synthetic Demo
synthetic: true
---

# SOP-017 — Outbound Order Picking

## Purpose

Pick the correct material, quantity, lot/serial, and stock status for a released outbound task and deliver it to the assigned consolidation or packing point.

## Scope

Applies to piece, case, pallet, and serial-controlled picking from NCDC-01 pick faces and reserve locations.

## Roles

- **Picker:** performs location, product, quantity, and destination verification.
- **Picking Lead:** manages priority and exceptions.
- **Inventory Control:** investigates missing, extra, or mismatched stock.
- **Quality/Shipping:** controls held stock and shipment restrictions.

## Preconditions and safety

Use only assigned equipment and a serviceable pick container/HU. Confirm the task is released and the destination container/order is correct. Maintain pedestrian and powered-equipment separation and use required aisle controls.

## Procedure

1. Sign in, select the assigned resource, and accept a task. Review order/wave, source, material description, quantity/unit, lot/expiration rule, serial requirement, destination HU, and priority.
2. Verify the destination tote/carton/pallet is empty or correctly assigned. Scan it before the first pick.
3. Travel to the source and scan the physical bin. Confirm the displayed material and task.
4. Locate the exact HU/material. Compare human-readable identity and scan the product/HU as prompted.
5. Check packaging condition, stock status, lot, expiration, revision, and required attributes. Do not pick held, damaged, expired, or identity-uncertain stock.
6. Count the requested quantity in the displayed unit. For case/piece conversion, use the maintained pack quantity.
7. Scan each serial when required; never copy a serial list from another order.
8. Place picked stock securely in the assigned destination HU with separation/protection for unlike items.
9. Enter/scan the actual quantity and review the confirmation screen. Confirm only after the physical stock is in the destination HU.
10. Verify the source remainder is stable and properly located. Close empty source packaging/HU as directed.
11. Repeat for remaining tasks without mixing orders unless the approved cart/container design provides scanned separation.
12. Move the completed destination HU to the directed consolidation, packing, or staging location. Scan the destination and confirm handoff.

## Exceptions

Use SOP-018 for short stock, wrong material, blocked stock, damaged stock, inaccessible location, unit mismatch, serial failure, destination capacity, or system response uncertainty. Do not substitute a material/lot, take from an adjacent bin, split another order, or confirm the requested quantity when less was physically picked.

## Quality controls

A successful product scan does not replace quantity count. A correct quantity does not replace lot/serial/status verification. For high-risk or customer-controlled items, perform the configured second check.

## Records and indicators

Retain task/order, source/destination, material/attributes, requested/actual quantity, serials, picker/resource, timestamps, exceptions, and handoff. Monitor first-pass pick accuracy, short picks, wrong-item prevention, serial errors, damage at pick, and completion-to-handoff time.

> **Synthetic demo only:** Customer, product, and equipment controls are fictional.

