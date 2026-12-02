---
id: "202612021125-CCTTZT"
title: "Connect Calc cursor boundary commands to the cell shell and grid"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612021113-FBNVT3"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T11:25:42.762Z"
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
    body: "Start: connect native row, document and contiguous-data cursor boundaries."
events:
  -
    type: "status"
    at: "2026-12-02T11:25:43.122Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native row, document and contiguous-data cursor boundaries."
doc_version: 3
doc_updated_at: "2026-12-02T11:25:43.122Z"
doc_updated_by: "CODER"
description: "Expose upstream row and document endpoints and sparse data-area cursor movement with Shift variants, split origins, hidden axes and selection locks. Port the represented printable bounds and verify cursor, selection and pane behavior."
sections:
  Summary: |-
    Connect Calc cursor boundary commands to the cell shell and grid

    Expose upstream row and document endpoints and sparse data-area cursor movement with Shift variants, split origins, hidden axes and selection locks. Port the represented printable bounds and verify cursor, selection and pane behavior.
  Scope: |-
    - In scope: Expose upstream row and document endpoints and sparse data-area cursor movement with Shift variants, split origins, hidden axes and selection locks. Port the represented printable bounds and verify cursor, selection and pane behavior.
    - Out of scope: unrelated refactors not required for "Connect Calc cursor boundary commands to the cell shell and grid".
  Plan: "Port consumed ScTable print and data-area endpoints and ScTabView movement, through native Calc Sfx slot names and browser grid keys. Verify typed selection arguments, selection locks and frozen panes with targeted behavior coverage. Record source provenance and close in direct mode."
  Verify Steps: "Run targeted Calc cursor boundary, pane, selection and connected-area suites with one worker. Check Home under freeze, native printable endpoints, sparse navigation across hidden cells, Shift continuation and keyboard dispatch. Run office typecheck, scoped lint and formatting, file and dependency gates, and Calc source parity inventory."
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

Connect Calc cursor boundary commands to the cell shell and grid

Expose upstream row and document endpoints and sparse data-area cursor movement with Shift variants, split origins, hidden axes and selection locks. Port the represented printable bounds and verify cursor, selection and pane behavior.

## Scope

- In scope: Expose upstream row and document endpoints and sparse data-area cursor movement with Shift variants, split origins, hidden axes and selection locks. Port the represented printable bounds and verify cursor, selection and pane behavior.
- Out of scope: unrelated refactors not required for "Connect Calc cursor boundary commands to the cell shell and grid".

## Plan

Port consumed ScTable print and data-area endpoints and ScTabView movement, through native Calc Sfx slot names and browser grid keys. Verify typed selection arguments, selection locks and frozen panes with targeted behavior coverage. Record source provenance and close in direct mode.

## Verify Steps

Run targeted Calc cursor boundary, pane, selection and connected-area suites with one worker. Check Home under freeze, native printable endpoints, sparse navigation across hidden cells, Shift continuation and keyboard dispatch. Run office typecheck, scoped lint and formatting, file and dependency gates, and Calc source parity inventory.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
