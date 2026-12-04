---
id: "202612040805-GDWQC6"
title: "Connect Calc Moving Average and Exponential Smoothing with native formula series"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "statistics"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T08:05:51.969Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-12-04T08:06:00.477Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T08:06:00.477Z"
doc_updated_by: "CODER"
description: "Port the two original modeless series tools, native contiguous formula adoption and history, and the original used-data trimming contract. Preserve live formula output and all pinned dialog regressions."
sections:
  Summary: |-
    Connect Calc Moving Average and Exponential Smoothing with native formula series

    Port the two original modeless series tools, native contiguous formula adoption and history, and the original used-data trimming contract. Preserve live formula output and all pinned dialog regressions.
  Scope: |-
    - In scope: Port the two original modeless series tools, native contiguous formula adoption and history, and the original used-data trimming contract. Preserve live formula output and all pinned dialog regressions.
    - Out of scope: unrelated refactors not required for "Connect Calc Moving Average and Exponential Smoothing with native formula series".
  Plan: "Connect the original Moving Average and Exponential Smoothing Calc commands through the modeless statistical worksheet references and original settings. Port original centered intervals, input trimming to stored contents, recursive smoothing with live Alpha and result references, and exact native labels and border cases. Add original bulk formula column adoption and compound typed history needed by Moving Average. Keep source worksheet operation boundaries and bindings. Port the four pinned UI cases and document any confirmed suspected upstream behavior without altering it."
  Verify Steps: |-
    1. Port both row and column cases from each pinned LibreOffice dialog, including all output cells, default or selected options, Cancel and grouped Undo/Redo.
    2. Exercise editable Alpha, moving window bounds, trimmed versus untrimmed content, output limits, live formula recalculation, and original range geometry.
    3. Verify native typed cell history, dependency ownership and formula column adoption through the real worksheet and affected matrix/clipboard or storage tests.
    4. Run affected tests with one worker, resource freshness, types, scoped lint, formatting, JSDoc, boundaries, file size and provenance checks. Skip the full suite.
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

Connect Calc Moving Average and Exponential Smoothing with native formula series

Port the two original modeless series tools, native contiguous formula adoption and history, and the original used-data trimming contract. Preserve live formula output and all pinned dialog regressions.

## Scope

- In scope: Port the two original modeless series tools, native contiguous formula adoption and history, and the original used-data trimming contract. Preserve live formula output and all pinned dialog regressions.
- Out of scope: unrelated refactors not required for "Connect Calc Moving Average and Exponential Smoothing with native formula series".

## Plan

Connect the original Moving Average and Exponential Smoothing Calc commands through the modeless statistical worksheet references and original settings. Port original centered intervals, input trimming to stored contents, recursive smoothing with live Alpha and result references, and exact native labels and border cases. Add original bulk formula column adoption and compound typed history needed by Moving Average. Keep source worksheet operation boundaries and bindings. Port the four pinned UI cases and document any confirmed suspected upstream behavior without altering it.

## Verify Steps

1. Port both row and column cases from each pinned LibreOffice dialog, including all output cells, default or selected options, Cancel and grouped Undo/Redo.
2. Exercise editable Alpha, moving window bounds, trimmed versus untrimmed content, output limits, live formula recalculation, and original range geometry.
3. Verify native typed cell history, dependency ownership and formula column adoption through the real worksheet and affected matrix/clipboard or storage tests.
4. Run affected tests with one worker, resource freshness, types, scoped lint, formatting, JSDoc, boundaries, file size and provenance checks. Skip the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
