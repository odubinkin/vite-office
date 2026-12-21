---
id: "202612211517-HRX4YQ"
title: "Audit Writer modified arrow travel across table cells"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-21T15:17:55.276Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "pending"
  updated_at: null
  updated_by: null
  note: null
  attempts: 0
commit: null
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer table keyboard travel and selection."
events:
  -
    type: "status"
    at: "2026-12-21T15:17:55.636Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table keyboard travel and selection."
doc_version: 3
doc_updated_at: "2026-12-21T15:17:55.636Z"
doc_updated_by: "CODER"
description: "Trace existing Writer word and paragraph keyboard movement and selection at table and body boundaries. Align mounted behavior to upstream without new commands, file or dialog changes."
sections:
  Summary: |-
    Audit Writer modified arrow travel across table cells

    Trace existing Writer word and paragraph keyboard movement and selection at table and body boundaries. Align mounted behavior to upstream without new commands, file or dialog changes.
  Scope: |-
    - In scope: Trace existing Writer word and paragraph keyboard movement and selection at table and body boundaries. Align mounted behavior to upstream without new commands, file or dialog changes.
    - Out of scope: unrelated refactors not required for "Audit Writer modified arrow travel across table cells".
  Plan: "Check modified arrow movement and selection near tables against upstream Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer word and paragraph motion. Run targeted Writer unit tests and table browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: ""
id_source: "generated"
---
## Summary

Audit Writer modified arrow travel across table cells

Trace existing Writer word and paragraph keyboard movement and selection at table and body boundaries. Align mounted behavior to upstream without new commands, file or dialog changes.

## Scope

- In scope: Trace existing Writer word and paragraph keyboard movement and selection at table and body boundaries. Align mounted behavior to upstream without new commands, file or dialog changes.
- Out of scope: unrelated refactors not required for "Audit Writer modified arrow travel across table cells".

## Plan

Check modified arrow movement and selection near tables against upstream Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer word and paragraph motion. Run targeted Writer unit tests and table browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
