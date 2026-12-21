---
id: "202612212353-M1A5KM"
title: "Audit Writer tall table row autoscroll and direction reversal"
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
  updated_at: "2026-12-21T23:53:39.663Z"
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
    body: "Start: inspect Writer tall table row drag scroll steps, timing and direction reversal."
events:
  -
    type: "status"
    at: "2026-12-21T23:53:40.024Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer tall table row drag scroll steps, timing and direction reversal."
doc_version: 3
doc_updated_at: "2026-12-21T23:53:40.024Z"
doc_updated_by: "CODER"
description: "Trace Writer selection scroll behavior for oversized table cells and reversed out-of-window drags. Correct tracking and verify time and geometry with focused checks only."
sections:
  Summary: |-
    Audit Writer tall table row autoscroll and direction reversal

    Trace Writer selection scroll behavior for oversized table cells and reversed out-of-window drags. Correct tracking and verify time and geometry with focused checks only.
  Scope: |-
    - In scope: Trace Writer selection scroll behavior for oversized table cells and reversed out-of-window drags. Correct tracking and verify time and geometry with focused checks only.
    - Out of scope: unrelated refactors not required for "Audit Writer tall table row autoscroll and direction reversal".
  Plan: "Check Writer tall table row drag scroll steps, timing and direction reversal against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer TimerHandler, MakeSelVisible and CalcPt in upstream. Run targeted Writer table tracking unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer tall table row autoscroll and direction reversal

Trace Writer selection scroll behavior for oversized table cells and reversed out-of-window drags. Correct tracking and verify time and geometry with focused checks only.

## Scope

- In scope: Trace Writer selection scroll behavior for oversized table cells and reversed out-of-window drags. Correct tracking and verify time and geometry with focused checks only.
- Out of scope: unrelated refactors not required for "Audit Writer tall table row autoscroll and direction reversal".

## Plan

Check Writer tall table row drag scroll steps, timing and direction reversal against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer TimerHandler, MakeSelVisible and CalcPt in upstream. Run targeted Writer table tracking unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
