---
id: "202612212322-NQ9H4A"
title: "Audit Calc block traversal across hidden and populated cells"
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
  updated_at: "2026-12-21T23:22:26.961Z"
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
    body: "Start: inspect Calc modified arrow navigation and range extension across hidden and populated cells."
events:
  -
    type: "status"
    at: "2026-12-21T23:22:27.317Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc modified arrow navigation and range extension across hidden and populated cells."
doc_version: 3
doc_updated_at: "2026-12-21T23:22:27.317Z"
doc_updated_by: "CODER"
description: "Compare connected Calc modified arrow movement and extension with upstream data boundaries, repair mismatches and exercise focused regressions."
sections:
  Summary: |-
    Audit Calc block traversal across hidden and populated cells

    Compare connected Calc modified arrow movement and extension with upstream data boundaries, repair mismatches and exercise focused regressions.
  Scope: |-
    - In scope: Compare connected Calc modified arrow movement and extension with upstream data boundaries, repair mismatches and exercise focused regressions.
    - Out of scope: unrelated refactors not required for "Audit Calc block traversal across hidden and populated cells".
  Plan: "Check Calc modified arrow navigation and range extension across hidden and populated cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc MoveCursorArea and FindAreaPos upstream handlers. Run targeted Calc cursor unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc block traversal across hidden and populated cells

Compare connected Calc modified arrow movement and extension with upstream data boundaries, repair mismatches and exercise focused regressions.

## Scope

- In scope: Compare connected Calc modified arrow movement and extension with upstream data boundaries, repair mismatches and exercise focused regressions.
- Out of scope: unrelated refactors not required for "Audit Calc block traversal across hidden and populated cells".

## Plan

Check Calc modified arrow navigation and range extension across hidden and populated cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc MoveCursorArea and FindAreaPos upstream handlers. Run targeted Calc cursor unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
