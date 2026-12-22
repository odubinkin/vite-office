---
id: "202612220337-RQWGV9"
title: "Align shared formatting palette split button tracking"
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
  updated_at: "2026-12-22T03:37:31.043Z"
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
    body: "Start: inspect Writer and Calc formatting palette mouse activation, hold and focus."
events:
  -
    type: "status"
    at: "2026-12-22T03:37:31.403Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc formatting palette mouse activation, hold and focus."
doc_version: 3
doc_updated_at: "2026-12-22T03:37:31.403Z"
doc_updated_by: "CODER"
description: "Audit existing color, currency and border controls in Writer and Calc against VCL split and dropdown-only toolbar gestures. Preserve command coverage, dialogs and file I/O."
sections:
  Summary: |-
    Align shared formatting palette split button tracking

    Audit existing color, currency and border controls in Writer and Calc against VCL split and dropdown-only toolbar gestures. Preserve command coverage, dialogs and file I/O.
  Scope: |-
    - In scope: Audit existing color, currency and border controls in Writer and Calc against VCL split and dropdown-only toolbar gestures. Preserve command coverage, dialogs and file I/O.
    - Out of scope: unrelated refactors not required for "Align shared formatting palette split button tracking".
  Plan: "Check Writer and Calc formatting palette mouse activation, hold and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL ToolBox, color, currency and border controller handlers. Run targeted formatting control unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Align shared formatting palette split button tracking

Audit existing color, currency and border controls in Writer and Calc against VCL split and dropdown-only toolbar gestures. Preserve command coverage, dialogs and file I/O.

## Scope

- In scope: Audit existing color, currency and border controls in Writer and Calc against VCL split and dropdown-only toolbar gestures. Preserve command coverage, dialogs and file I/O.
- Out of scope: unrelated refactors not required for "Align shared formatting palette split button tracking".

## Plan

Check Writer and Calc formatting palette mouse activation, hold and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL ToolBox, color, currency and border controller handlers. Run targeted formatting control unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
