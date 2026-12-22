---
id: "202612220950-5F6TGA"
title: "Align Calc replacement input and reference hit positions"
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
  updated_at: "2026-12-22T09:50:18.689Z"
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
    body: "Start: align existing editor with ScInputHandler::UpdateAdjust."
events:
  -
    type: "status"
    at: "2026-12-22T09:50:19.048Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align existing editor with ScInputHandler::UpdateAdjust."
doc_version: 3
doc_updated_at: "2026-12-22T09:50:19.048Z"
doc_updated_by: "CODER"
description: "Resolve the numeric-cell replacement alignment mismatch uncovered by DE7V57. Verify existing formula reference and editor selection gestures."
sections:
  Summary: |-
    Align Calc replacement input and reference hit positions

    Resolve the numeric-cell replacement alignment mismatch uncovered by DE7V57. Verify existing formula reference and editor selection gestures.
  Scope: |-
    - In scope: Resolve the numeric-cell replacement alignment mismatch uncovered by DE7V57. Verify existing formula reference and editor selection gestures.
    - Out of scope: unrelated refactors not required for "Align Calc replacement input and reference hit positions".
  Plan: "Correct initial standard alignment when typing over Calc cell contents. Retain alignment through reference pointing and check edit-mode transitions. Do not change explicit alignment, dialogs or file logic."
  Verify Steps: "Compare UpdateAdjust with browser input handling. Run targeted editor tests, formula pointing Chrome scenarios, scoped lint, types and whitespace."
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

Align Calc replacement input and reference hit positions

Resolve the numeric-cell replacement alignment mismatch uncovered by DE7V57. Verify existing formula reference and editor selection gestures.

## Scope

- In scope: Resolve the numeric-cell replacement alignment mismatch uncovered by DE7V57. Verify existing formula reference and editor selection gestures.
- Out of scope: unrelated refactors not required for "Align Calc replacement input and reference hit positions".

## Plan

Correct initial standard alignment when typing over Calc cell contents. Retain alignment through reference pointing and check edit-mode transitions. Do not change explicit alignment, dialogs or file logic.

## Verify Steps

Compare UpdateAdjust with browser input handling. Run targeted editor tests, formula pointing Chrome scenarios, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
