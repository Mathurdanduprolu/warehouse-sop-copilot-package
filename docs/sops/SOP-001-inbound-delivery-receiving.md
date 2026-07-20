---
sop_id: SOP-001
title: Inbound Delivery Receiving
domain: Inbound
version: "1.0"
effective_date: "2026-07-01"
owner: Receiving Operations Manager
role: Receiver
classification: Synthetic Demo
synthetic: true
---

# SOP-001 — Inbound Delivery Receiving

## Purpose

Define the controlled process for receiving an expected inbound delivery at fictional facility NCDC-01, from dock readiness through release for quantity verification. The goal is to preserve traceability between the carrier, shipment documents, physical freight, and the NCDC-WMS inbound delivery.

## Scope

Applies to purchase-order, stock-transfer, and customer-return shipments delivered by enclosed trailer, box truck, or approved parcel carrier. Hazardous materials, temperature-controlled freight, and regulated returns require their separate site procedures in addition to this SOP.

## Roles

- **Receiver:** validates documents and system records, creates the receiving record, and controls shipment status.
- **Dock Coordinator:** confirms the assigned door and that vehicle inspection is complete.
- **Receiving Lead:** resolves blocked or unplanned deliveries and approves documented deviations.
- **Quality Technician:** evaluates material placed on quality or damage hold.

## Preconditions and safety

- Trailer check-in and dock assignment are complete under SOP-002.
- The vehicle is secured and released for unloading under SOP-003.
- The receiver has a functioning scanner and is signed into NCDC-WMS with an individual account.
- Stop work for an unsecured vehicle, active leak, strong unknown odor, damaged load-bearing packaging, or unsafe dock condition. Isolate the area if safe and notify the Dock Coordinator and EHS.

## Procedure

1. Open the day's **Inbound Worklist** and locate the delivery using appointment number, ASN, carrier reference, purchase order, or transfer number.
2. Compare the system record with the bill of lading or packing list. Verify supplier or shipping site, carrier, trailer number, seal number when used, delivery number, and expected handling-unit count.
3. If no expected record exists, do not create a false reference or receive against a similar purchase order. Set the dock activity to `UNPLANNED-INBOUND` and contact the Receiving Lead.
4. Confirm the dock door and arrival time in NCDC-WMS. Record the document number exactly as printed; do not enter personal commentary into reference fields.
5. After the seal is released under SOP-003, observe the first accessible freight before removal. Look for collapsed pallets, shifted loads, moisture, leakage, broken stretch wrap, mixed labels, pests, or temperature indicators in alarm condition.
6. Photograph only shipment condition and identifiers using the approved site device when an exception exists. Do not photograph drivers, identification cards, or unrelated paperwork.
7. Scan each supplier handling-unit label as freight crosses the dock threshold. If a label cannot be read, route the unit to the receiving exception lane and follow SOP-010; do not invent or reuse a barcode.
8. Compare the physical handling-unit count with the ASN count. Record a preliminary variance but do not post a goods receipt until quantity verification under SOP-005 is complete.
9. Separate apparently conforming freight from freight requiring damage, quality, or identity review. Apply the appropriate visible hold marker without covering supplier labels.
10. Update receiving status to `UNLOADED-PENDING-VERIFICATION` only after the last unit has been removed and the trailer has been checked for remaining freight.
11. Place paperwork in the controlled receiving queue or attach an approved electronic image to the inbound record. Return driver copies according to carrier instructions; retain only NCDC-required records.
12. Hand the receiving record and physical freight to quantity verification. Keep status blocked from unrestricted putaway until required checks and goods receipt posting are complete.

## Exceptions and escalation

- **Unplanned delivery:** hold at the door or designated waiting location; Receiving Lead determines whether to receive, reschedule, or reject.
- **Record mismatch:** stop processing when supplier, destination, delivery, trailer, or seal does not match. Do not overwrite the expected value to force a match.
- **Suspected tampering or seal mismatch:** keep freight secured and notify the Receiving Lead and Security.
- **Damage, shortage, leakage, or contamination:** follow SOP-006 and, where applicable, SOP-011.
- **System outage:** use the numbered inbound contingency form. Do not post duplicate receipts when service returns; reconcile the form before entry.

## Records and controls

Retain the inbound delivery number, arrival and unload timestamps, carrier/trailer references, seal result, handler identity, handling-unit scan count, exception codes, attachments, and final handoff status. The Receiving Lead reviews deliveries left in an intermediate status at shift end.

## Performance indicators

Dock-to-receiving-start time, units received without manual relabeling, preliminary count variance rate, unplanned-delivery rate, and receipts left open beyond the shift.

## Training and revision

Receivers must demonstrate supervised processing of a normal receipt, an unplanned delivery, and a damaged shipment before independent access. Review annually and after material changes to inbound configuration or safety policy.

> **Synthetic demo only:** This document is manufactured for the fictional NCDC-01 warehouse and is not an approved procedure for a real facility.

