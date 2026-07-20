---
sop_id: SOP-018
title: Pick Confirmation and Exception Handling
domain: Outbound
version: "1.0"
effective_date: "2026-07-01"
owner: Outbound Operations Manager
role: Picker
classification: Synthetic Demo
synthetic: true
---

# SOP-018 — Pick Confirmation and Exception Handling

## Purpose

Confirm only the quantity physically picked and route picking exceptions to controlled resolution without masking inventory or fulfillment problems.

## Scope

Applies to outbound warehouse-task confirmation and exceptions discovered before handoff to packing.

## Core rule

Physical movement comes first, system confirmation second. Never use a generic exception to force task completion, and never confirm more than the destination HU actually contains.

## Procedure — normal confirmation

1. Review source bin, source HU/material, destination HU, requested quantity/unit, lot/serial, and order.
2. Confirm the item is physically in the scanned destination HU.
3. Enter or scan the actual picked quantity and serials. Compare the completion summary.
4. Submit once and wait for the response. Verify the task is complete and the destination HU quantity increased correctly.
5. If response is ambiguous, search task/HU history before retrying.

## Exception selection and actions

1. **Short stock (`PICK-SHORT`):** recount source, inspect the exact bin/HU, and check loose/inner packs. Record physical picked quantity and observed remainder. Confirm the short quantity only through the configured partial-confirmation flow; notify Inventory Control. Do not search or take adjacent stock outside a new task.
2. **Stock not found (`NOT-AT-BIN`):** scan the bin, leave task open/exceptioned, and request Inventory Control investigation. Do not confirm zero inventory.
3. **Wrong material or lot (`ID-MISMATCH`):** do not move it; protect the location and create a bin mismatch under SOP-013.
4. **Damaged stock (`PICK-DAMAGE`):** segregate only when safe, apply hold, and route through SOP-006/SOP-011. Request replacement allocation.
5. **Blocked/expired stock (`STATUS-BLOCK`):** do not override status. Picking Lead/Quality resolves allocation.
6. **Inaccessible/unsafe bin (`ACCESS-SAFETY`):** stop, record the condition, and contact the Lead. Do not climb or use unauthorized equipment.
7. **Destination HU full/damaged (`DEST-HU`):** stop adding stock; create an authorized replacement/child HU and preserve order relationships.
8. **Serial mismatch (`SERIAL-ERROR`):** keep the item separated and do not type a different serial. Inventory Control/Quality investigates.
9. **Unit-of-measure mismatch (`UOM-MISMATCH`):** verify pack conversion and task unit; do not change quantity until corrected.
10. **System/network uncertainty (`CONFIRM-UNKNOWN`):** keep stock stationary, record correlation/time, inspect history, and prevent duplicate confirmation.

## Lead and Inventory Control resolution

The Picking Lead decides reprioritization or reallocation; Inventory Control decides recount/investigation; Quality decides held-stock disposition. When a new task is created, the picker executes it normally rather than modifying the original physical record.

## Closure criteria

Close an exception only when physical source, destination HU, confirmed quantity, task status, and any replacement task agree. Link the resolution reference; do not delete the original exception.

## Records and indicators

Retain task/order, exception code, observed/requested/picked quantities, unit, material/lot/serial, source/destination, operator, timestamps, evidence, owner, and resolution. Monitor exception accuracy, short-pick rate, false-short findings, ambiguous confirmations, and exception aging.

> **Synthetic demo only:** Actual exception codes and authorization are warehouse-configured.

