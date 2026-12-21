---
id: "202612210837-REGQG7"
title: "Align Calc grid cursor movement and range selection with upstream"
status: "DOING"
priority: "high"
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
  updated_at: "2026-12-21T08:37:24.135Z"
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
    body: "Start: Trace the connected Calc cursor paths against native Calc and verify keyboard movement and range edges with focused regressions."
events:
  -
    type: "status"
    at: "2026-12-21T08:37:24.501Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace the connected Calc cursor paths against native Calc and verify keyboard movement and range edges with focused regressions."
doc_version: 3
doc_updated_at: "2026-12-21T08:37:24.501Z"
doc_updated_by: "CODER"
description: "Audit already connected Calc keyboard navigation and selection against vendored Calc. Reproduce and fix discrepancies, including range and sheet edges. No dialogs or file behavior changes."
sections:
  Summary: |-
    Align Calc grid cursor movement and range selection with upstream

    Audit already connected Calc keyboard navigation and selection against vendored Calc. Reproduce and fix discrepancies, including range and sheet edges. No dialogs or file behavior changes.
  Scope: |-
    - In scope: Audit already connected Calc keyboard navigation and selection against vendored Calc. Reproduce and fix discrepancies, including range and sheet edges. No dialogs or file behavior changes.
    - Out of scope: unrelated refactors not required for "Align Calc grid cursor movement and range selection with upstream".
  Plan: "Compare connected Calc navigation commands and selection edges with native Calc, reproduce defects, repair the existing paths and verify with focused tests."
  Verify Steps: |-
    1. Trace Calc grid navigation in vendored view and document code.
    2. Run focused Calc unit and browser checks for affected cursor and range operations, including boundaries.
    3. Check office types, scoped lint and git diff --check.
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

Align Calc grid cursor movement and range selection with upstream

Audit already connected Calc keyboard navigation and selection against vendored Calc. Reproduce and fix discrepancies, including range and sheet edges. No dialogs or file behavior changes.

## Scope

- In scope: Audit already connected Calc keyboard navigation and selection against vendored Calc. Reproduce and fix discrepancies, including range and sheet edges. No dialogs or file behavior changes.
- Out of scope: unrelated refactors not required for "Align Calc grid cursor movement and range selection with upstream".

## Plan

Compare connected Calc navigation commands and selection edges with native Calc, reproduce defects, repair the existing paths and verify with focused tests.

## Verify Steps

1. Trace Calc grid navigation in vendored view and document code.
2. Run focused Calc unit and browser checks for affected cursor and range operations, including boundaries.
3. Check office types, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
