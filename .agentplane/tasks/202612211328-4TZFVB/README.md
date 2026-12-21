---
id: "202612211328-4TZFVB"
title: "Audit Calc formula reference frame gestures"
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
  updated_at: "2026-12-21T13:28:52.039Z"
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
    body: "Start: inspect Calc range finder behavior."
events:
  -
    type: "status"
    at: "2026-12-21T13:28:52.400Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc range finder behavior."
doc_version: 3
doc_updated_at: "2026-12-21T13:28:52.400Z"
doc_updated_by: "CODER"
description: "Check the connected Calc range finder against upstream pointer handling, frame resizing, movement, cancellation and release. Correct verified differences without adding commands or changing dialogs and file workflows."
sections:
  Summary: |-
    Audit Calc formula reference frame gestures

    Check the connected Calc range finder against upstream pointer handling, frame resizing, movement, cancellation and release. Correct verified differences without adding commands or changing dialogs and file workflows.
  Scope: |-
    - In scope: Check the connected Calc range finder against upstream pointer handling, frame resizing, movement, cancellation and release. Correct verified differences without adding commands or changing dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Audit Calc formula reference frame gestures".
  Plan: "Check formula reference frame hits, motion, resize and tracking termination against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace native Calc range finder behavior. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc formula reference frame gestures

Check the connected Calc range finder against upstream pointer handling, frame resizing, movement, cancellation and release. Correct verified differences without adding commands or changing dialogs and file workflows.

## Scope

- In scope: Check the connected Calc range finder against upstream pointer handling, frame resizing, movement, cancellation and release. Correct verified differences without adding commands or changing dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Audit Calc formula reference frame gestures".

## Plan

Check formula reference frame hits, motion, resize and tracking termination against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace native Calc range finder behavior. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
