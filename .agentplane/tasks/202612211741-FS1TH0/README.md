---
id: "202612211741-FS1TH0"
title: "Align Calc Navigator contents keyboard travel and activation"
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
  updated_at: "2026-12-21T17:41:41.809Z"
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
    body: "Start: inspect Calc Navigator contents keyboard, category expansion and activation."
events:
  -
    type: "status"
    at: "2026-12-21T17:41:42.170Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc Navigator contents keyboard, category expansion and activation."
doc_version: 3
doc_updated_at: "2026-12-21T17:41:42.170Z"
doc_updated_by: "CODER"
description: "Trace upstream Calc Navigator tree selection and activation for the four connected contents categories. Correct keyboard and pointer discrepancies without exposing new categories or commands."
sections:
  Summary: |-
    Align Calc Navigator contents keyboard travel and activation

    Trace upstream Calc Navigator tree selection and activation for the four connected contents categories. Correct keyboard and pointer discrepancies without exposing new categories or commands.
  Scope: |-
    - In scope: Trace upstream Calc Navigator tree selection and activation for the four connected contents categories. Correct keyboard and pointer discrepancies without exposing new categories or commands.
    - Out of scope: unrelated refactors not required for "Align Calc Navigator contents keyboard travel and activation".
  Plan: "Check Calc Navigator contents keyboard, category expansion and activation against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScContentTree and VCL tree handlers. Run targeted Calc Navigator unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Align Calc Navigator contents keyboard travel and activation

Trace upstream Calc Navigator tree selection and activation for the four connected contents categories. Correct keyboard and pointer discrepancies without exposing new categories or commands.

## Scope

- In scope: Trace upstream Calc Navigator tree selection and activation for the four connected contents categories. Correct keyboard and pointer discrepancies without exposing new categories or commands.
- Out of scope: unrelated refactors not required for "Align Calc Navigator contents keyboard travel and activation".

## Plan

Check Calc Navigator contents keyboard, category expansion and activation against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScContentTree and VCL tree handlers. Run targeted Calc Navigator unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
