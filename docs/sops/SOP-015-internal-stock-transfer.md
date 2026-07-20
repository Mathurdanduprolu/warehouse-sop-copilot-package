---
sop_id: SOP-015
title: Internal Stock Transfer
domain: Inventory
version: "1.0"
effective_date: "2026-07-01"
owner: Inventory Control Manager
role: Material Handler
classification: Synthetic Demo
synthetic: true
---

# SOP-015 — Internal Stock Transfer

## Purpose

Move stock between NCDC-01 locations or stock categories through an authorized task while maintaining physical/system synchronization.

## Scope

Applies to bin-to-bin relocation, zone transfer, work-center supply/return, and controlled status-location moves. Replenishment uses SOP-016; quality release decisions use SOP-011.

## Roles

- **Material Handler:** executes source, HU, destination, and quantity scans.
- **Warehouse Lead:** authorizes operational relocation requests.
- **Inventory Control:** approves inventory-driven moves and resolves discrepancies.
- **Quality:** owns release or transfer of quality-held stock.

## Core controls

Every move requires a task/reference before physical movement, except a documented emergency relocation. A physical move is not complete until confirmed, and a system confirmation must never precede physical placement.

## Procedure

1. Review the transfer task: reason, source, destination, HU/material, quantity/unit, status, priority, and restrictions.
2. At source, scan the bin and HU/material. Confirm identity, quantity, status, and availability are consistent.
3. Inspect the load and equipment. Stop for damage, unstable packaging, inaccessible location, or capacity concern.
4. Pick the full HU or authorized partial quantity. For a partial move, create/identify the destination HU and preserve lot/serial traceability.
5. Confirm pickup if the workflow uses an in-transit state. Never leave in-transit stock unowned; the active task and operator/resource identify it.
6. Travel by the approved route. Do not temporarily stage in an unconfigured floor location.
7. At destination, perform SOP-013 bin verification and confirm capacity/compatibility.
8. Scan destination, physically place the stock, then confirm the transfer.
9. Review the completion response: source reduction, destination increase, HU/location, status, and remaining open quantity.
10. For multi-step moves through an intermediate point, confirm each physical leg; do not skip the intermediate scan.

## Exceptions

- **Stock/HU not at source:** record `MISSING-AT-SOURCE` and contact Inventory Control; do not substitute another HU.
- **Destination unavailable:** use the task exception and obtain a system-authorized alternate; do not self-place.
- **Urgent safety relocation:** move only far enough to control the hazard under Lead/EHS direction, record exact temporary location, and create/reconcile the system movement immediately after safety is restored.
- **Status change requested:** a location transfer alone does not release blocked/quality stock. Obtain owning-role authorization.
- **System failure after movement:** keep the unit at the scanned destination, mark it `PENDING-SYSTEM-CONFIRMATION`, and reconcile without moving it repeatedly.

## Records and indicators

Retain task/reason, source/destination, HU/material/attributes, quantities, status, operator/resource, timestamps, exceptions, and authorization. Monitor unplanned transfers, confirmation lag, missing source stock, alternate destinations, and in-transit aging.

> **Synthetic demo only:** This does not authorize financial or ownership stock transfers.

