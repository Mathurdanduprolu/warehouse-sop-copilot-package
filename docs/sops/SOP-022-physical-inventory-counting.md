---
sop_id: SOP-022
title: Physical Inventory Counting
domain: Inventory
version: "1.0"
effective_date: "2026-07-01"
owner: Inventory Control Manager
role: Inventory Counter
classification: Synthetic Demo
synthetic: true
---

# SOP-022 — Physical Inventory Counting

## Purpose

Obtain an objective physical count by exact location and stock identity while controlling movements and preserving an auditable count trail.

## Scope

Applies to cycle counts, wall-to-wall counts, recounts, and directed spot counts. It does not authorize inventory adjustment.

## Roles and separation

- **Counter:** performs a blind physical count and records observations.
- **Recount Counter:** independently repeats a count when triggered.
- **Inventory Control:** creates documents, controls freezes, researches, and proposes resolution.
- **Operations Lead:** coordinates work stoppage and safe access.

Where configured, counters must not approve adjustments to their own count.

## Preconditions

The count document is released; affected locations have the required movement freeze or controlled cutoff; open tasks and in-transit stock are identified; counting equipment is suitable.

## Procedure

1. Attend the count briefing and verify assigned zone, sequence, cutoff time, blind-count rules, and handling of open transactions.
2. At the location, scan the physical bin and verify it under SOP-013.
3. Count every physical HU/material in the bin, including partial/open packs. Do not infer quantity from NCDC-WMS or prior labels when direct verification is required.
4. Verify material, lot/batch, serial, owner, stock status, unit, and expiration attributes. Count unlike identities separately.
5. Use the approved method: piece count, intact verified standard pack, measured weight with valid conversion, or serial scan. Document the method.
6. For nested HUs, avoid double counting parent and child content. Scan/count at the level defined by the count document.
7. Record physical quantity once, along with observed damage, unknown stock, empty labeled HUs, or location concerns.
8. Mark the location counted as required without obscuring labels. Do not move stock to make the area look orderly before the count.
9. Submit the count and proceed; do not seek the expected quantity from another person.
10. If a recount is assigned, a different counter repeats from the beginning when practical, without being told the first count/difference.
11. Inventory Control verifies all bins/documents are completed and releases movement controls only after transaction cutoff and reconciliation requirements are satisfied.

## Exceptions

- **Unsafe/inaccessible stock:** do not climb, reach, or move without authorized equipment; record `COUNT-ACCESS`.
- **Unidentified stock:** leave controlled, record physical descriptors/HU, and create `FOUND-STOCK`.
- **Stock moving during count:** stop, record task/HU and time, and have Inventory Control reset or reconcile the count.
- **Broken seal or mixed pack:** direct count; do not use standard-pack quantity.
- **System outage:** use sequential controlled count sheets, ink corrections with traceability, and dual reconciliation before entry.

## Count integrity

No pencil-whipping, copying labels without observation, pre-filling counts, changing results after seeing a variance, or moving stock between bins to reduce differences. Report pressure to alter counts to the Inventory Control Manager.

## Records and indicators

Retain document/bin, identities/attributes, quantity/unit, method, counter/time, recounts, cutoff/open-task references, exceptions, and release. Monitor count accuracy, recount rate, inaccessible locations, found/missing stock, and count completion.

> **Synthetic demo only:** Financial-control and regulatory count requirements must be defined by the real organization.

