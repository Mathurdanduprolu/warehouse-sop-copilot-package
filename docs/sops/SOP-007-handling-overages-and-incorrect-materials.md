---
sop_id: SOP-007
title: Handling Overages and Incorrect Materials
domain: Inbound
version: "1.0"
effective_date: "2026-07-01"
owner: Receiving Operations Manager
role: Receiver
classification: Synthetic Demo
synthetic: true
---

# SOP-007 — Handling Overages and Incorrect Materials

## Purpose

Control material delivered above the authorized quantity or material that does not match the expected identity, preventing unapproved ownership, payment, or inventory contamination.

## Scope

Applies to extra quantity, duplicate handling units, wrong material, wrong revision, mixed material, unexpected substitute, or freight belonging to another consignee.

## Core rule

Do not receive an overage against another open purchase order, relabel incorrect material as the expected item, or place it in available stock without documented authorization.

## Roles

- **Receiver:** verifies and segregates the exception.
- **Receiving Lead:** coordinates the hold and document review.
- **Procurement/Planning:** decides whether an overage/substitute is commercially authorized.
- **Quality/Engineering:** validates identity, revision, or substitution where applicable.

## Procedure

1. Reconfirm expected material, revision, quantity, unit, supplier, and delivery using the system and source documents.
2. Recount or rescan the physical material. Check for duplicated labels or an item already scanned in another lane.
3. Classify the exception accurately:
   - `OVERAGE`: correct material exceeds authorized quantity.
   - `WRONG-MATERIAL`: identity differs.
   - `WRONG-REVISION`: base item appears correct but revision/engineering level differs.
   - `MIXED-HU`: one handling unit contains multiple identities without an authorized pack record.
   - `WRONG-CONSIGNEE`: freight is addressed elsewhere.
4. Apply `HOLD-RECEIVING-EXCEPTION` and move the material to `RX-OVERAGE` when safe. Keep each delivery and exception type physically separated.
5. Preserve supplier labels and packaging. Create no NCDC product label until identity and disposition are authorized.
6. Record expected and physical identities/quantities, unit, lot/serial, HU, delivery, location, and evidence. Use `UNKNOWN` only in an exception field designed for it; never enter a guessed material number.
7. The Receiving Lead sends the exception to Procurement/Planning. For revision or substitution questions, Quality/Engineering must also approve.
8. Apply one documented disposition:
   - **Accept:** authorized reference and quantity are added or corrected by the proper business role; then recount and process through SOP-005/SOP-008.
   - **Return:** retain blocked status, create return documentation, and stage only in a controlled return area.
   - **Carrier redirection:** do not alter consignee labels; release only to the authorized carrier process.
   - **Hold:** maintain the exception with an owner and next-review time.
9. When part of a unit is accepted, create separate physical and system handling units so accepted and rejected quantities cannot be confused.
10. Close the exception only after the physical location, system quantity, labels, and disposition references agree.

## Special controls

Unexpected material with no readable identity is treated as unknown and may require EHS review before handling. Serial-controlled extras remain individually recorded. A supplier email alone is not sufficient when the purchasing or quality approval workflow is required.

## Records and indicators

Retain classification, expected/actual values, recount, evidence, communications, approving role, disposition, relabeling history, and closure. Monitor overage rate, wrong-material rate, average hold age, unauthorized receipts, and recurrence by supplier.

> **Synthetic demo only:** Approval roles and commercial terms are fictional.

