---
id: "202612040819-P3P3C8"
title: "Connect Calc one- and two-factor ANOVA with live analysis tables and F statistics"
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
  updated_at: "2026-12-04T08:19:51.850Z"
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
    at: "2026-12-04T08:20:01.206Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T08:20:01.206Z"
doc_updated_by: "CODER"
description: "Port the original modeless ANOVA UI, report layouts and formulas, workbook Alpha, native SUMPRODUCT and DEVSQ, and right-tail Fisher distribution and inverse services."
sections:
  Summary: |-
    Connect Calc one- and two-factor ANOVA with live analysis tables and F statistics

    Port the original modeless ANOVA UI, report layouts and formulas, workbook Alpha, native SUMPRODUCT and DEVSQ, and right-tail Fisher distribution and inverse services.
  Scope: |-
    - In scope: Port the original modeless ANOVA UI, report layouts and formulas, workbook Alpha, native SUMPRODUCT and DEVSQ, and right-tail Fisher distribution and inverse services.
    - Out of scope: unrelated refactors not required for "Connect Calc one- and two-factor ANOVA with live analysis tables and F statistics".
  Plan: "Connect the pinned modeless Calc Analysis of Variance command and its single-factor and two-factor-without-replication modes, original range/grouping/Alpha controls, report labels and live formulas with native grouped history. Port the native SUMPRODUCT, DEVSQ, right-tailed FDIST and FINV and shared matrix, beta and inverse calculation responsibilities needed by those report formulas. Preserve source supported cases, defaults and original error behaviors, and record confirmed suspected source defects."
  Verify Steps: |-
    1. Port the pinned original ANOVA dialog regression and tdf76731 F critical fixture. Check full single and two-factor tables, grouping and disabled replication controls, Alpha, cancellation, live dependencies and compound history.
    2. Validate SUMPRODUCT and DEVSQ operand and error behavior and the original Fisher distribution and inverse with selected pinned fixtures and numerical boundary cases.
    3. Run affected Calc tests with one worker, then check types, resources, scoped lint and formatting, JSDoc, boundaries, file size and provenance. Skip the full suite.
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

Connect Calc one- and two-factor ANOVA with live analysis tables and F statistics

Port the original modeless ANOVA UI, report layouts and formulas, workbook Alpha, native SUMPRODUCT and DEVSQ, and right-tail Fisher distribution and inverse services.

## Scope

- In scope: Port the original modeless ANOVA UI, report layouts and formulas, workbook Alpha, native SUMPRODUCT and DEVSQ, and right-tail Fisher distribution and inverse services.
- Out of scope: unrelated refactors not required for "Connect Calc one- and two-factor ANOVA with live analysis tables and F statistics".

## Plan

Connect the pinned modeless Calc Analysis of Variance command and its single-factor and two-factor-without-replication modes, original range/grouping/Alpha controls, report labels and live formulas with native grouped history. Port the native SUMPRODUCT, DEVSQ, right-tailed FDIST and FINV and shared matrix, beta and inverse calculation responsibilities needed by those report formulas. Preserve source supported cases, defaults and original error behaviors, and record confirmed suspected source defects.

## Verify Steps

1. Port the pinned original ANOVA dialog regression and tdf76731 F critical fixture. Check full single and two-factor tables, grouping and disabled replication controls, Alpha, cancellation, live dependencies and compound history.
2. Validate SUMPRODUCT and DEVSQ operand and error behavior and the original Fisher distribution and inverse with selected pinned fixtures and numerical boundary cases.
3. Run affected Calc tests with one worker, then check types, resources, scoped lint and formatting, JSDoc, boundaries, file size and provenance. Skip the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
