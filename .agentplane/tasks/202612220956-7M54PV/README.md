---
id: "202612220956-7M54PV"
title: "Audit Calc existing cell edit alignment and direction"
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
  updated_at: "2026-12-22T09:56:53.896Z"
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
    body: "Start: compare active cell editing with upstream alignment and growth."
events:
  -
    type: "status"
    at: "2026-12-22T09:56:54.276Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare active cell editing with upstream alignment and growth."
doc_version: 3
doc_updated_at: "2026-12-22T09:56:54.276Z"
doc_updated_by: "CODER"
description: "Compare standard adjustment and editor growth when editing existing cells with ScInputHandler and ScViewData, including direction changes."
sections:
  Summary: |-
    Audit Calc existing cell edit alignment and direction

    Compare standard adjustment and editor growth when editing existing cells with ScInputHandler and ScViewData, including direction changes.
  Scope: |-
    - In scope: Compare standard adjustment and editor growth when editing existing cells with ScInputHandler and ScViewData, including direction changes.
    - Out of scope: unrelated refactors not required for "Audit Calc existing cell edit alignment and direction".
  Plan: "Reproduce and correct existing-cell standard alignment and growth in Calc on F2 and double click. Retain explicit formatting, first-key replacement and empty-cell behavior. No new commands or changes to file or dialog behavior."
  Verify Steps: "Trace native UpdateAdjust and EditGrowX. Run targeted Calc tests and Chrome edit checks, scoped lint, types and whitespace."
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

Audit Calc existing cell edit alignment and direction

Compare standard adjustment and editor growth when editing existing cells with ScInputHandler and ScViewData, including direction changes.

## Scope

- In scope: Compare standard adjustment and editor growth when editing existing cells with ScInputHandler and ScViewData, including direction changes.
- Out of scope: unrelated refactors not required for "Audit Calc existing cell edit alignment and direction".

## Plan

Reproduce and correct existing-cell standard alignment and growth in Calc on F2 and double click. Retain explicit formatting, first-key replacement and empty-cell behavior. No new commands or changes to file or dialog behavior.

## Verify Steps

Trace native UpdateAdjust and EditGrowX. Run targeted Calc tests and Chrome edit checks, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
