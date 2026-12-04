---
id: "202612040733-ZXGDVK"
title: "Connect Calc Descriptive Statistics and live statistical worksheet formulas"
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
  updated_at: "2026-12-04T07:35:38.790Z"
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
    at: "2026-12-04T07:35:42.967Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T07:35:42.967Z"
doc_updated_by: "CODER"
description: "Implement the original modeless Descriptive Statistics command and its input/output ranges, grouping and native labeled formula output. Connect the missing native statistic opcodes through the original compiler and interpreter owners. Preserve grouped worksheet history and verify pinned numerical and UI cases with targeted tests."
sections:
  Summary: |-
    Connect Calc Descriptive Statistics and live statistical worksheet formulas

    Implement the original modeless Descriptive Statistics command and its input/output ranges, grouping and native labeled formula output. Connect the missing native statistic opcodes through the original compiler and interpreter owners. Preserve grouped worksheet history and verify pinned numerical and UI cases with targeted tests.
  Scope: |-
    - In scope: Implement the original modeless Descriptive Statistics command and its input/output ranges, grouping and native labeled formula output. Connect the missing native statistic opcodes through the original compiler and interpreter owners. Preserve grouped worksheet history and verify pinned numerical and UI cases with targeted tests.
    - Out of scope: unrelated refactors not required for "Connect Calc Descriptive Statistics and live statistical worksheet formulas".
  Plan: "Connect the pinned LibreOffice Descriptive Statistics command and modeless dialog to Calc's shared worksheet reference controls. Write the original labeled table with live formulas and one native undo action. Port the companion MODE, MEDIAN, QUARTILE, KURT and SKEW calculations to the corresponding interpreter and compiler contracts. Register scoped provenance and document any confirmed suspected upstream defects while preserving behavior."
  Verify Steps: |-
    1. Port the pinned Calc Descriptive Statistics UI test and check address selection, grouping, headers, live formulas and compound undo.
    2. Run affected interpreter, command and UI suites with one worker, including numerical and error cases for the new function opcodes.
    3. Verify types, scoped lint, formatting, provenance, runtime and capability evidence, resources, dependencies, file sizes and clean task closeout. Run no full suite.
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

Connect Calc Descriptive Statistics and live statistical worksheet formulas

Implement the original modeless Descriptive Statistics command and its input/output ranges, grouping and native labeled formula output. Connect the missing native statistic opcodes through the original compiler and interpreter owners. Preserve grouped worksheet history and verify pinned numerical and UI cases with targeted tests.

## Scope

- In scope: Implement the original modeless Descriptive Statistics command and its input/output ranges, grouping and native labeled formula output. Connect the missing native statistic opcodes through the original compiler and interpreter owners. Preserve grouped worksheet history and verify pinned numerical and UI cases with targeted tests.
- Out of scope: unrelated refactors not required for "Connect Calc Descriptive Statistics and live statistical worksheet formulas".

## Plan

Connect the pinned LibreOffice Descriptive Statistics command and modeless dialog to Calc's shared worksheet reference controls. Write the original labeled table with live formulas and one native undo action. Port the companion MODE, MEDIAN, QUARTILE, KURT and SKEW calculations to the corresponding interpreter and compiler contracts. Register scoped provenance and document any confirmed suspected upstream defects while preserving behavior.

## Verify Steps

1. Port the pinned Calc Descriptive Statistics UI test and check address selection, grouping, headers, live formulas and compound undo.
2. Run affected interpreter, command and UI suites with one worker, including numerical and error cases for the new function opcodes.
3. Verify types, scoped lint, formatting, provenance, runtime and capability evidence, resources, dependencies, file sizes and clean task closeout. Run no full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
