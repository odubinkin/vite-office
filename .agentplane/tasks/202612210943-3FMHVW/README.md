---
id: "202612210943-3FMHVW"
title: "Match Calc drag hit testing to the worksheet body"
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
  updated_at: "2026-12-21T09:43:13.299Z"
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
    body: "Start: trace native and browser grid coordinate handling and verify worksheet boundaries."
events:
  -
    type: "status"
    at: "2026-12-21T09:43:13.664Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace native and browser grid coordinate handling and verify worksheet boundaries."
doc_version: 3
doc_updated_at: "2026-12-21T09:43:13.664Z"
doc_updated_by: "CODER"
description: "Audit cell selection, AutoFill and connected grid drag edge handling against native sheet coordinates including headers and RTL, fix proven differences and test existing paths."
sections:
  Summary: |-
    Match Calc drag hit testing to the worksheet body

    Audit cell selection, AutoFill and connected grid drag edge handling against native sheet coordinates including headers and RTL, fix proven differences and test existing paths.
  Scope: |-
    - In scope: Audit cell selection, AutoFill and connected grid drag edge handling against native sheet coordinates including headers and RTL, fix proven differences and test existing paths.
    - Out of scope: unrelated refactors not required for "Match Calc drag hit testing to the worksheet body".
  Plan: "Compare native selection, fill and drag edges to worksheet body geometry. Correct connected paths and test leading edges, hidden headers and RTL."
  Verify Steps: "Inspect native Calc pointer sources. Run focused grid drag, pointer and autofill tests, scoped ESLint, office types and git diff --check."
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

Match Calc drag hit testing to the worksheet body

Audit cell selection, AutoFill and connected grid drag edge handling against native sheet coordinates including headers and RTL, fix proven differences and test existing paths.

## Scope

- In scope: Audit cell selection, AutoFill and connected grid drag edge handling against native sheet coordinates including headers and RTL, fix proven differences and test existing paths.
- Out of scope: unrelated refactors not required for "Match Calc drag hit testing to the worksheet body".

## Plan

Compare native selection, fill and drag edges to worksheet body geometry. Correct connected paths and test leading edges, hidden headers and RTL.

## Verify Steps

Inspect native Calc pointer sources. Run focused grid drag, pointer and autofill tests, scoped ESLint, office types and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
