---
id: "202612040837-M6DYYV"
title: "Connect Calc F-Test and Z-Test with live two-variable analysis reports"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "statistics"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T08:37:44.475Z"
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
    at: "2026-12-04T08:37:55.460Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T08:37:55.460Z"
doc_updated_by: "CODER"
description: "Connect the pinned modeless two-variable statistical commands, worksheet range selection, original report geometry and formulas with grouped undo, and the standard normal distribution and inverse required for Z-Test."
sections:
  Summary: |-
    Connect Calc F-Test and Z-Test with live two-variable analysis reports

    Connect the pinned modeless two-variable statistical commands, worksheet range selection, original report geometry and formulas with grouped undo, and the standard normal distribution and inverse required for Z-Test.
  Scope: |-
    - In scope: Connect the pinned modeless two-variable statistical commands, worksheet range selection, original report geometry and formulas with grouped undo, and the standard normal distribution and inverse required for Z-Test.
    - Out of scope: unrelated refactors not required for "Connect Calc F-Test and Z-Test with live two-variable analysis reports".
  Plan: "Connect Calc's pinned F-Test and Z-Test commands through the common modeless StatisticsTwoVariableDialog contract. Implement the two input references, output reference, row and column grouping, live worksheet formulas and labels, Z-Test's editable assumptions and single-cell matrix formula, and native compound worksheet history. Reuse the existing Fisher functions and add the original standard normal distribution and inverse entry points and math required by the reports. Keep the source range and formula semantics including confirmed defects. Record provenance and transfer the source dialog and relevant function cases."
  Verify Steps: |-
    1. Port the pinned F-Test and Z-Test browser dialog cases. Verify native grouping, reference input and validity, exact report formulas, editable assumptions, recalculation and compound undo/redo.
    2. Test standard normal distribution and inverse against relevant pinned FODS cases and numerical boundaries in the represented implementation.
    3. Run affected Calc suites with one worker, then typecheck, scoped ESLint and Prettier, JSDoc, Calc resources, module boundaries, file size, scoped provenance and git diff --check. Skip the full suite.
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

Connect Calc F-Test and Z-Test with live two-variable analysis reports

Connect the pinned modeless two-variable statistical commands, worksheet range selection, original report geometry and formulas with grouped undo, and the standard normal distribution and inverse required for Z-Test.

## Scope

- In scope: Connect the pinned modeless two-variable statistical commands, worksheet range selection, original report geometry and formulas with grouped undo, and the standard normal distribution and inverse required for Z-Test.
- Out of scope: unrelated refactors not required for "Connect Calc F-Test and Z-Test with live two-variable analysis reports".

## Plan

Connect Calc's pinned F-Test and Z-Test commands through the common modeless StatisticsTwoVariableDialog contract. Implement the two input references, output reference, row and column grouping, live worksheet formulas and labels, Z-Test's editable assumptions and single-cell matrix formula, and native compound worksheet history. Reuse the existing Fisher functions and add the original standard normal distribution and inverse entry points and math required by the reports. Keep the source range and formula semantics including confirmed defects. Record provenance and transfer the source dialog and relevant function cases.

## Verify Steps

1. Port the pinned F-Test and Z-Test browser dialog cases. Verify native grouping, reference input and validity, exact report formulas, editable assumptions, recalculation and compound undo/redo.
2. Test standard normal distribution and inverse against relevant pinned FODS cases and numerical boundaries in the represented implementation.
3. Run affected Calc suites with one worker, then typecheck, scoped ESLint and Prettier, JSDoc, Calc resources, module boundaries, file size, scoped provenance and git diff --check. Skip the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
