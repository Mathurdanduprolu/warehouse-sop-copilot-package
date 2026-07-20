---
sop_id: SOP-016
title: Replenishment of Picking Locations
domain: Inventory
version: "1.0"
effective_date: "2026-07-01"
owner: Outbound Operations Manager
role: Replenishment Operator
classification: Synthetic Demo
synthetic: true
---

# SOP-016 — Replenishment of Picking Locations

## Purpose

Restore pick-face stock from eligible reserve inventory before shortages disrupt outbound picking, while protecting FIFO/FEFO, capacity, and task accuracy.

## Scope

Applies to system-generated planned, demand-driven, and exception replenishment tasks. It does not permit manual inventory adjustment or use of held stock.

## Roles

- **Replenishment Operator:** executes the task.
- **Picking Lead:** prioritizes outbound demand and coordinates aisle access.
- **Inventory Control:** resolves source/quantity mismatches.
- **Warehouse Lead:** resolves destination capacity and equipment constraints.

## Preconditions

The pick face has a maintained minimum/maximum or demand trigger; the source stock is available and meets lot/expiration selection; replenishment and picking conflicts are controlled.

## Procedure

1. Accept the task and review priority, source reserve bin/HU, material, lot/expiration when relevant, requested quantity, destination pick face, and capacity.
2. Coordinate with active pickers before entering a shared pick aisle. Use aisle controls required for elevated placement or powered equipment.
3. At reserve source, scan bin and HU. Confirm the selected stock follows the system's FIFO/FEFO and status rules; do not choose a more convenient newer lot.
4. Inspect load condition. For a partial replenishment, count the physical transfer and use an appropriate destination/source HU relationship.
5. Confirm pickup/in-transit status when prompted.
6. At the pick face, scan the location and verify material assignment, lot-mixing rule, unit, available capacity, and current physical stock.
7. If another replenishment or recent pick changed the need, follow the system's task-recalculation/exception path. Do not overfill the location.
8. Place stock in the correct presentation sequence so older/earlier-expiring eligible stock remains accessible first, unless the configured process directs otherwise.
9. Confirm only the quantity physically placed. Verify destination available quantity and source remainder.
10. If source HU becomes empty, close/remove its label and route packaging correctly. If partial, return it to the recorded reserve position or complete the directed follow-on task.
11. Notify the Picking Lead when a high-priority task cannot restore the pick face.

## Exceptions

- **No stock at source:** record `REPL-SOURCE-SHORT`; do not zero inventory or substitute an unapproved lot. Inventory Control investigates.
- **Pick face occupied by wrong material:** block replenishment, protect the location, and open a bin mismatch under SOP-013.
- **Destination full:** do not force or place overflow nearby. Request task reduction/alternate response from the Lead.
- **Held or expired source:** do not move it; escalate source determination.
- **Active picker conflict:** pause and coordinate; neither speed nor priority overrides aisle safety.
- **Short pick reported while reserve exists:** verify source status, allocation, task creation, and accessibility before concluding inventory is unavailable.

## Records and indicators

Retain task trigger, priority, source/destination, HU/material/lot, requested/actual quantity, operator, timestamps, exception, and pick-face state. Monitor replenishment completion before demand, source-short rate, pick-face stockouts, overfill events, and emergency-replenishment share.

> **Synthetic demo only:** Actual FIFO/FEFO, capacity, and aisle-safety rules are facility configured.

