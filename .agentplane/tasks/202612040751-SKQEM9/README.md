---
id: "202612040751-SKQEM9"
title: "Connect Calc Correlation and Covariance comparison dialogs and live paired statistics"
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
  updated_at: "2026-12-04T07:52:11.862Z"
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
    at: "2026-12-04T07:52:19.494Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T07:52:19.494Z"
doc_updated_by: "CODER"
description: "Port the original matrix comparison generator, its two modeless dialogs, and paired worksheet calculations with live dependencies, grouped history and pinned regression cases."
sections:
  Summary: |-
    Connect Calc Correlation and Covariance comparison dialogs and live paired statistics

    Port the original matrix comparison generator, its two modeless dialogs, and paired worksheet calculations with live dependencies, grouped history and pinned regression cases.
  Scope: |-
    - In scope: Port the original matrix comparison generator, its two modeless dialogs, and paired worksheet calculations with live dependencies, grouped history and pinned regression cases.
    - Out of scope: unrelated refactors not required for "Connect Calc Correlation and Covariance comparison dialogs and live paired statistics".
  Plan: "Connect the two pinned modeless Statistics submenu commands, Correlation and Covariance, through the shared statistical reference and grouping controls. Port the native MatrixComparisonGenerator's labeled lower triangle and compound history. Register and evaluate CORREL, PEARSON, COVAR, COVARIANCE.P and COVARIANCE.S through Calc's typed worksheet and matrix operand path and the original paired observation algorithm. Port the four source dialog cases and the workshop-relevant pinned function fixtures. Document preserved suspected source defects and record scoped evidence."
  Verify Steps: |-
    1. Reproduce both row and column cases from each pinned dialog, including native menu dispatch, all original result cells, header order, cancellation, and compound Undo/Redo.
    2. Validate live recalculation, same-shape coordinate pairing, matrix/range operands, missing values, error handling, minimum observations and cancellation-resistant arithmetic.
    3. Match the source reference behavior for an output on another sheet. Record suspected upstream behavior without changing it.
    4. Run only affected Calc suites with one worker, then scoped lint, formatting, JSDoc, type, module boundary, resource, size and provenance checks.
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

Connect Calc Correlation and Covariance comparison dialogs and live paired statistics

Port the original matrix comparison generator, its two modeless dialogs, and paired worksheet calculations with live dependencies, grouped history and pinned regression cases.

## Scope

- In scope: Port the original matrix comparison generator, its two modeless dialogs, and paired worksheet calculations with live dependencies, grouped history and pinned regression cases.
- Out of scope: unrelated refactors not required for "Connect Calc Correlation and Covariance comparison dialogs and live paired statistics".

## Plan

Connect the two pinned modeless Statistics submenu commands, Correlation and Covariance, through the shared statistical reference and grouping controls. Port the native MatrixComparisonGenerator's labeled lower triangle and compound history. Register and evaluate CORREL, PEARSON, COVAR, COVARIANCE.P and COVARIANCE.S through Calc's typed worksheet and matrix operand path and the original paired observation algorithm. Port the four source dialog cases and the workshop-relevant pinned function fixtures. Document preserved suspected source defects and record scoped evidence.

## Verify Steps

1. Reproduce both row and column cases from each pinned dialog, including native menu dispatch, all original result cells, header order, cancellation, and compound Undo/Redo.
2. Validate live recalculation, same-shape coordinate pairing, matrix/range operands, missing values, error handling, minimum observations and cancellation-resistant arithmetic.
3. Match the source reference behavior for an output on another sheet. Record suspected upstream behavior without changing it.
4. Run only affected Calc suites with one worker, then scoped lint, formatting, JSDoc, type, module boundary, resource, size and provenance checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
