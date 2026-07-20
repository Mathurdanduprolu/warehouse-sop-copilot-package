---
sop_id: SOP-012
title: Putaway Warehouse Task Execution
domain: Inventory
version: "1.0"
effective_date: "2026-07-01"
owner: Warehouse Operations Manager
role: Putaway Operator
classification: Synthetic Demo
synthetic: true
---

# SOP-012 — Putaway Warehouse Task Execution

## Purpose

Move received or released handling units from staging to the system-determined storage bin with accurate source, destination, quantity, and HU confirmation.

## Scope

Applies to system-created putaway warehouse tasks at NCDC-01. It excludes engineered moves, quarantine release decisions, and inventory adjustments.

## Roles

- **Putaway Operator:** safely executes and confirms the assigned task.
- **Warehouse Lead:** resolves destination, capacity, and task exceptions.
- **Inventory Control:** investigates physical/system mismatch.

## Preconditions and safety

The operator is authorized for the equipment, the task is assigned/released, the HU is eligible for putaway, and travel routes are open. Never move an unstable load, enter a restricted zone, exceed equipment/rack capacity, or place stock in an unconfirmed alternate bin.

## Procedure

1. Accept the next task in NCDC-WMS and review source, HU, material/quantity summary, destination, equipment/resource requirement, and special storage attributes.
2. Travel to the source and scan the physical source location, then the HU. Confirm the screen matches the unit and that its status is eligible.
3. Inspect pallet/package integrity and label visibility. Stop for damage, leakage, unexpected mixed contents, or inaccessible load.
4. Pick up the HU using the approved load-engagement method. Confirm the load is stable and within equipment capacity.
5. Follow the directed route and zone controls. Do not use shortcuts through pedestrian or restricted aisles.
6. At the destination, verify rack/bay condition, clearance, weight/capacity markings, compatibility, and absence of obstruction or unrelated stock.
7. Scan the destination bin label from the physical location. Compare the displayed bin and HU; do not scan a barcode carried from elsewhere.
8. Place the HU fully within the assigned footprint with labels visible, stable support, required orientation, and required separation from incompatible stock.
9. Confirm the task only after placement. Verify the system shows the HU and full task quantity at the scanned destination.
10. If the task is partial by design, confirm only the physical moved quantity and ensure the remaining quantity/HU remains accurately identified at source.
11. Remove wrap, debris, or empty packaging only when authorized and without compromising load stability.
12. Continue to the next task or report completion; do not leave an active task with the HU in transit at shift end.

## Destination exception

If the bin is occupied, full, damaged, blocked, incompatible, inaccessible, or would create an unsafe placement, do not place or confirm. Select the accurate exception code, keep the HU at a safe controlled location, and contact the Warehouse Lead. Only an authorized system process may propose an alternate bin; then scan and confirm that physical alternate.

## Other exceptions

- **HU not at source:** search immediate controlled area and scan history; escalate to Inventory Control without confirming.
- **Quantity/status mismatch:** keep the HU controlled and do not edit task quantity to fit the observation.
- **Equipment failure:** lower the load safely if possible, secure the area, and contact the Lead/Maintenance.
- **System outage:** stop confirmations; use contingency movement only when formally activated and reconcile before resuming.

## Records and indicators

Retain task, HU, material/quantity, source/destination, operator/resource, timestamps, exception, alternate-bin authorization, and confirmation. Monitor putaway cycle time, first-destination success, exception reasons, wrong-bin events, and unconfirmed in-transit tasks.

> **Synthetic demo only:** Actual rack capacity, equipment, and warehouse-task rules are site specific.

