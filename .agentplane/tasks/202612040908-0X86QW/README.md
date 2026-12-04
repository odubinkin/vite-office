---
id: "202612040908-0X86QW"
title: "Connect Calc Chi-Square Test of Independence with native contingency formulas"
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
  updated_at: "2026-12-04T09:09:06.111Z"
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
    at: "2026-12-04T09:09:16.375Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T09:09:16.375Z"
doc_updated_by: "CODER"
description: "Connect the pinned source worksheet report, native reference axes and matrix arithmetic, expected frequencies, right-tailed chi-square probability and inverse, and grouped worksheet history."
sections:
  Summary: |-
    Connect Calc Chi-Square Test of Independence with native contingency formulas

    Connect the pinned source worksheet report, native reference axes and matrix arithmetic, expected frequencies, right-tailed chi-square probability and inverse, and grouped worksheet history.
  Scope: |-
    - In scope: Connect the pinned source worksheet report, native reference axes and matrix arithmetic, expected frequencies, right-tailed chi-square probability and inverse, and grouped worksheet history.
    - Out of scope: unrelated refactors not required for "Connect Calc Chi-Square Test of Independence with native contingency formulas".
  Plan: "Connect Calc's original modeless Test of Independence (Chi-Square) command using the live input/output dialog contract, original radio controls and report cells, editable Alpha and compound edit history. Preserve the exact source worksheet formulas and add the required ROW/COLUMN array coordinates, ROWS/COLUMNS, TRANSPOSE, MMULT, CHITEST and CHIINV native contracts and relevant right-tail aliases. Reuse the original matrix branch, normalized gamma and inverse owners. Implement the source parameter-class force-array propagation needed to evaluate the unmodified expected-count expression in a normal worksheet formula. Port the source dialog, formula and matrix fixtures for the represented operations and record any confirmed original issues."
  Verify Steps: |-
    1. Port the pinned Chi-Square dialog case and check original layout, grouping, range picker, validity, live worksheet formulas, significance editing, cross-sheet output and compound Undo/Redo.
    2. Verify the required original matrix dimensions, typed transpose, multiplication, compiled array context, matched expected and observed inputs, Fisher-independent chi-square probability and inverse behavior through pinned source formula and matrix fixtures.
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

Connect Calc Chi-Square Test of Independence with native contingency formulas

Connect the pinned source worksheet report, native reference axes and matrix arithmetic, expected frequencies, right-tailed chi-square probability and inverse, and grouped worksheet history.

## Scope

- In scope: Connect the pinned source worksheet report, native reference axes and matrix arithmetic, expected frequencies, right-tailed chi-square probability and inverse, and grouped worksheet history.
- Out of scope: unrelated refactors not required for "Connect Calc Chi-Square Test of Independence with native contingency formulas".

## Plan

Connect Calc's original modeless Test of Independence (Chi-Square) command using the live input/output dialog contract, original radio controls and report cells, editable Alpha and compound edit history. Preserve the exact source worksheet formulas and add the required ROW/COLUMN array coordinates, ROWS/COLUMNS, TRANSPOSE, MMULT, CHITEST and CHIINV native contracts and relevant right-tail aliases. Reuse the original matrix branch, normalized gamma and inverse owners. Implement the source parameter-class force-array propagation needed to evaluate the unmodified expected-count expression in a normal worksheet formula. Port the source dialog, formula and matrix fixtures for the represented operations and record any confirmed original issues.

## Verify Steps

1. Port the pinned Chi-Square dialog case and check original layout, grouping, range picker, validity, live worksheet formulas, significance editing, cross-sheet output and compound Undo/Redo.
2. Verify the required original matrix dimensions, typed transpose, multiplication, compiled array context, matched expected and observed inputs, Fisher-independent chi-square probability and inverse behavior through pinned source formula and matrix fixtures.
3. Run affected Calc suites with one worker, then typecheck, scoped ESLint and Prettier, JSDoc, Calc resources, module boundaries, file size, scoped provenance and git diff --check. Skip the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
