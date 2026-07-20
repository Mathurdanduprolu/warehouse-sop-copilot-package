---
sop_id: SOP-020
title: Staging Goods for Shipment
domain: Outbound
version: "1.0"
effective_date: "2026-07-01"
owner: Shipping Operations Manager
role: Staging Operator
classification: Synthetic Demo
synthetic: true
---

# SOP-020 — Staging Goods for Shipment

## Purpose

Place packed shipping units in the correct controlled lane by route/load and maintain readiness, sequence, and completeness before loading.

## Scope

Applies from packing handoff to trailer loading. It covers parcel cages, LTL lanes, and truckload staging areas.

## Roles

- **Staging Operator:** moves and confirms shipping HUs.
- **Shipping Lead:** controls lane assignment, capacity, and load readiness.
- **Shipping Clerk:** controls route, carrier, and document release.

## Procedure

1. Accept the staging task and review shipping HU, delivery/order, carrier, route/load, dock, lane, cutoff, temperature/special handling, and load sequence.
2. Inspect the closed HU and shipping label. Stop for damage, open seal, unreadable or conflicting label, leak, or unstable load.
3. Scan the HU and current location. Confirm status `PACKED-RELEASED`; do not stage a held or incomplete unit.
4. Travel to the directed staging lane. Verify the physical lane sign and scan its barcode.
5. Confirm the lane is assigned to the same load/route and has safe capacity. Keep exits, fire equipment, travel paths, and adjacent lanes clear.
6. Place the HU within lane boundaries, stable and label-visible. Follow the load sequence: later-loaded/first-stop logic or Shipping Lead direction as configured.
7. Maintain separation for different loads, destinations, temperature classes, incompatible materials, and status.
8. Confirm the staging task only after physical placement. Verify NCDC-WMS shows the HU in the lane and on the intended load.
9. For consolidated loads, periodically compare staged HU count with the load worklist. Do not mark the load complete while open packing/picking tasks or unresolved holds exist.
10. Before handoff to loading, perform a lane sweep: identity/count, physical condition, document/label readiness, route, and load status.

## Exceptions

- **Lane full/blocked:** do not place freight outside markings. Obtain a system-authorized alternate from the Shipping Lead.
- **Wrong HU in lane:** stop load readiness, identify the HU without moving it blindly, and correct through controlled tasks.
- **Route/load changed:** obtain a new task; scan source and new lane. Do not move based only on verbal direction.
- **Cutoff risk:** notify Shipping Lead; urgency does not waive checks.
- **HU missing:** search scan history and controlled locations, then open `STAGE-MISSING`; never remove it from the load record without authorization.
- **Damage after packing:** apply hold and return to controlled packing/quality review; do not load.

## Records and indicators

Retain HU, delivery/order, load/route, source/lane, operator, times, sequence, condition, exceptions, and load-readiness check. Monitor wrong-lane events, staging dwell, cutoff misses, lane-capacity exceptions, missing HUs, and post-pack damage.

> **Synthetic demo only:** Traffic, temperature, and dangerous-goods staging rules require site-approved controls.

