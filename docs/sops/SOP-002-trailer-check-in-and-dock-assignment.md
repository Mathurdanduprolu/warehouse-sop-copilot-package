---
sop_id: SOP-002
title: Trailer Check-In and Dock Assignment
domain: Inbound
version: "1.0"
effective_date: "2026-07-01"
owner: Yard and Dock Manager
role: Gate Clerk
classification: Synthetic Demo
synthetic: true
---

# SOP-002 — Trailer Check-In and Dock Assignment

## Purpose

Establish a traceable, safe process to admit inbound vehicles, verify appointments, control yard movement, and assign a compatible dock door.

## Scope

Applies from arrival at the NCDC-01 gate until the vehicle is positioned, restrained, and handed to the Dock Coordinator. Parcel vans using the designated parcel entrance follow the simplified parcel check-in, but all safety and identity requirements still apply.

## Roles

- **Gate Clerk:** records arrival, validates driver and shipment references, and issues yard instructions.
- **Dock Coordinator:** selects the door, monitors capacity, and accepts the vehicle at the dock.
- **Yard Driver:** moves dropped trailers when authorized.
- **Security/EHS:** responds to access, spill, threat, or unsafe-vehicle conditions.

## Preconditions and safety

Keep traffic lanes, pedestrian crossings, fire routes, and emergency equipment unobstructed. Never direct a vehicle into the yard when the driver appears impaired, the vehicle is actively leaking, smoke is present, cargo doors are unsafe, or required site vehicle rules cannot be met.

## Procedure

1. Greet the driver from the protected check-in position. Request the appointment or ASN number, carrier name, tractor and trailer number, origin, and a government-issued driver credential only to the extent required by site access policy.
2. Search the NCDC Yard Worklist. Match at least two shipment identifiers; do not rely only on the carrier name.
3. Record arrival time and status `AT-GATE`. Confirm that NCDC-01 is the intended destination and that the load type matches the appointment.
4. Verify trailer number and externally visible seal number without breaking the seal. If the recorded and visible seal values differ, set `SEAL-EXCEPTION` and contact Security and the Receiving Lead.
5. Ask the driver to report refrigeration requirements, hazardous-material documentation, live-load versus drop status, special unloading equipment, and any known load shift or damage.
6. Inspect from a safe exterior position for tire failure, severe leaning, active leak, smoke, unsecured doors, hanging equipment, or other obvious hazards. This is a gate screen, not the dock safety inspection in SOP-003.
7. Check door compatibility and workload in the dock board: equipment type, trailer height, freight type, temperature zone, planned receiving team, and congestion.
8. Assign an available door only when the Dock Coordinator accepts the assignment. Otherwise direct the driver to a numbered waiting bay and set status `YARD-WAIT`.
9. Provide the speed limit, one-way route, required high-visibility PPE area, backing protocol, prohibited parking zones, and the assigned door or bay. Confirm the driver repeats the door/bay number.
10. For a live unload, instruct the driver to remain in the approved waiting location or follow the site's key-control method. For a dropped trailer, record the drop location and yard-driver responsibility.
11. When the vehicle reaches the door, the Dock Coordinator verifies trailer number and door, records `AT-DOCK`, and starts SOP-003. A system door assignment alone does not authorize unloading.
12. If the vehicle cannot reach the assigned door or the door becomes unavailable, stop movement in a safe location and obtain a new assignment. Do not self-select another door.

## Exceptions and escalation

- **Early or late arrival:** use the appointment tolerance configured for the demo worklist; the Dock Coordinator decides wait, work-in, or reschedule based on safe capacity.
- **No appointment:** set `UNPLANNED-ARRIVAL`; do not promise unloading. Receiving Lead validates business authorization.
- **Wrong facility or load:** keep the vehicle outside controlled dock flow and contact Transportation.
- **Active leak, smoke, threat, or medical issue:** call the site emergency channel and follow EHS/Security direction; do not approach the hazard.
- **System outage:** use a numbered gate log, assign no duplicate door numbers, and reconcile entries when NCDC-WMS returns.

## Records and controls

Record appointment, carrier, tractor/trailer, arrival, visible seal, load type, special conditions, assigned bay/door, status timestamps, and clerk/coordinator identities. Do not retain copies of driver identification unless site policy specifically requires it.

## Performance indicators

Gate processing time, appointment adherence, yard dwell, door reassignment rate, unplanned arrivals, and seal exceptions.

> **Synthetic demo only:** This SOP is fictional and cannot replace local security, traffic, or dock rules.

