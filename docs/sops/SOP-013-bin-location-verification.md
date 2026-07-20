---
sop_id: SOP-013
title: Bin Location Verification
domain: Inventory
version: "1.0"
effective_date: "2026-07-01"
owner: Inventory Control Manager
role: Warehouse Operator
classification: Synthetic Demo
synthetic: true
---

# SOP-013 — Bin Location Verification

## Purpose

Ensure storage-bin identity, physical markings, system status, and contents agree before any placement, removal, count, or task confirmation.

## Scope

Applies to reserve, pick-face, staging, quarantine, work-center, and temporary bins at NCDC-01.

## Roles

- **Warehouse Operator:** performs point-of-work verification.
- **Inventory Control:** investigates mismatches and authorizes inventory-status corrections.
- **Warehouse Lead/Maintenance:** controls unsafe or damaged locations.

## Procedure

1. Navigate using the task and aisle signage, then locate the exact level and position. Similar adjacent labels are not sufficient.
2. Inspect the bin label for readability, secure attachment, and agreement with aisle/bay/level markers.
3. Scan the physical bin barcode. Confirm NCDC-WMS displays the same readable bin, storage type/zone, and expected task.
4. Check system status: open, blocked, count-locked, quality-controlled, replenishment-controlled, or otherwise restricted.
5. Inspect the physical location for rack damage, debris, protrusion, leakage, unstable stock, capacity risk, and incompatible material.
6. For placement, confirm the footprint and weight class are suitable and the HU will not extend into flue spaces, travel paths, sprinklers, or adjacent positions.
7. For removal, match the requested HU/material/lot with the physical label. Do not take a visually similar unit.
8. For count, scan each HU/content according to SOP-022 without viewing or altering expected quantities when blind count is required.
9. Complete the placement/removal/count and then verify the resulting system contents when the workflow provides a review screen.

## Mismatch handling

- **Wrong or duplicate location label:** block activity at both suspected positions, attach a temporary `DO NOT USE` marker, and notify Inventory Control/Maintenance. Do not move the label yourself unless assigned.
- **Unexpected stock:** leave it in place unless unsafe, record HU/material and exact bin, and create `FOUND-STOCK` for Inventory Control.
- **Expected stock missing:** do not confirm removal or zero the quantity. Check adjacent positions only visually and escalate `MISSING-STOCK`.
- **System blocked but physically clear:** the system block remains authoritative until the owning role releases it.
- **Rack damage or instability:** stop access, protect the aisle according to training, and contact the Lead/EHS/Maintenance.

## Temporary locations

Temporary bins must be configured and labeled; a floor space, aisle, or verbal description is not an inventory location. Every temporary placement has an owner and expiry/review time.

## Records and indicators

Record task/event, scanned bin, expected/observed object, mismatch type, photos where authorized, block applied, owner, and resolution. Monitor wrong-bin confirmations, duplicate/missing labels, found/missing stock, blocked-bin attempts, and rack-condition reports.

> **Synthetic demo only:** Actual rack inspection and capacity rules require the facility engineer/EHS program.

