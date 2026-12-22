---
id: "202612220150-X2C7YH"
title: "Audit Calc reference and page break drag tracking"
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
  updated_at: "2026-12-22T01:50:52.665Z"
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
    body: "Start: inspect Calc formula reference and page break drag scrolling, pane transitions and release."
events:
  -
    type: "status"
    at: "2026-12-22T01:50:53.024Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc formula reference and page break drag scrolling, pane transitions and release."
doc_version: 3
doc_updated_at: "2026-12-22T01:50:53.024Z"
doc_updated_by: "CODER"
description: "Compare the existing reference and page break drag gestures, scrolling across panes and release with Calc upstream. Preserve file and dialog behavior."
sections:
  Summary: |-
    Audit Calc reference and page break drag tracking

    Compare the existing reference and page break drag gestures, scrolling across panes and release with Calc upstream. Preserve file and dialog behavior.
  Scope: |-
    - In scope: Compare the existing reference and page break drag gestures, scrolling across panes and release with Calc upstream. Preserve file and dialog behavior.
    - Out of scope: unrelated refactors not required for "Audit Calc reference and page break drag tracking".
  Plan: "Check Calc formula reference and page break drag scrolling, pane transitions and release against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScGridWindow range finder and page break handlers. Run targeted Calc unit and Chrome drag checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc reference and page break drag tracking

Compare the existing reference and page break drag gestures, scrolling across panes and release with Calc upstream. Preserve file and dialog behavior.

## Scope

- In scope: Compare the existing reference and page break drag gestures, scrolling across panes and release with Calc upstream. Preserve file and dialog behavior.
- Out of scope: unrelated refactors not required for "Audit Calc reference and page break drag tracking".

## Plan

Check Calc formula reference and page break drag scrolling, pane transitions and release against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScGridWindow range finder and page break handlers. Run targeted Calc unit and Chrome drag checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
