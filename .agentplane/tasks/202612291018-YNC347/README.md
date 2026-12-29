---
id: "202612291018-YNC347"
title: "Keep trailing Writer tables intact on HTML clipboard transfer"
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
  updated_at: "2026-12-29T10:19:24.584Z"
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
    body: "Start: trace Writer table command selection boundaries using pinned sources and targeted regressions."
events:
  -
    type: "status"
    at: "2026-12-29T10:19:26.238Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Writer table command selection boundaries using pinned sources and targeted regressions."
doc_version: 3
doc_updated_at: "2026-12-29T10:19:26.238Z"
doc_updated_by: "CODER"
description: "Compare Writer HTML clipboard boundaries with pinned Select All behavior. Correct loss of structure at document edges and verify copy and paste without changing UI scope."
sections:
  Summary: |-
    Keep trailing Writer tables intact on HTML clipboard transfer

    Compare Writer HTML clipboard boundaries with pinned Select All behavior. Correct loss of structure at document edges and verify copy and paste without changing UI scope.
  Scope: |-
    - In scope: Compare Writer HTML clipboard boundaries with pinned Select All behavior. Correct loss of structure at document edges and verify copy and paste without changing UI scope.
    - Out of scope: unrelated refactors not required for "Keep trailing Writer tables intact on HTML clipboard transfer".
  Plan: "Trace selected table boxes through Writer copy and paste, reproduce HTML clipboard discrepancies at document edges, correct affected range handling and add targeted regression coverage."
  Verify Steps: "Compare against pinned Writer selection handling. Run targeted Writer regression tests for whole and partial selection behavior, scoped ESLint, Prettier and git diff --check."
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

Keep trailing Writer tables intact on HTML clipboard transfer

Compare Writer HTML clipboard boundaries with pinned Select All behavior. Correct loss of structure at document edges and verify copy and paste without changing UI scope.

## Scope

- In scope: Compare Writer HTML clipboard boundaries with pinned Select All behavior. Correct loss of structure at document edges and verify copy and paste without changing UI scope.
- Out of scope: unrelated refactors not required for "Keep trailing Writer tables intact on HTML clipboard transfer".

## Plan

Trace selected table boxes through Writer copy and paste, reproduce HTML clipboard discrepancies at document edges, correct affected range handling and add targeted regression coverage.

## Verify Steps

Compare against pinned Writer selection handling. Run targeted Writer regression tests for whole and partial selection behavior, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
