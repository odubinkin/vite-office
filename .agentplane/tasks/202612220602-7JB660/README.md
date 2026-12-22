---
id: "202612220602-7JB660"
title: "Audit Calc rich text row height after in-cell formatting"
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
  updated_at: "2026-12-22T06:02:35.874Z"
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
    body: "Start: check Calc row fit after existing rich text formatting commands."
events:
  -
    type: "status"
    at: "2026-12-22T06:02:36.256Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: check Calc row fit after existing rich text formatting commands."
doc_version: 3
doc_updated_at: "2026-12-22T06:02:36.256Z"
doc_updated_by: "CODER"
description: "Check automatic height for existing partial text formatting across commit and history against native EditEngine sizing."
sections:
  Summary: |-
    Audit Calc rich text row height after in-cell formatting

    Check automatic height for existing partial text formatting across commit and history against native EditEngine sizing.
  Scope: |-
    - In scope: Check automatic height for existing partial text formatting across commit and history against native EditEngine sizing.
    - Out of scope: unrelated refactors not required for "Audit Calc rich text row height after in-cell formatting".
  Plan: "Compare committed rich cell row sizing with upstream EditEngine, verify clipping after in-cell formatting, fix confirmed deviations and test history and manual rows. Retain all command, dialog and file boundaries."
  Verify Steps: "Trace Calc edit layout and selected run sizes, reproduce in Chrome, run targeted Calc formatting and height tests, scoped lint, typecheck and whitespace."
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

Audit Calc rich text row height after in-cell formatting

Check automatic height for existing partial text formatting across commit and history against native EditEngine sizing.

## Scope

- In scope: Check automatic height for existing partial text formatting across commit and history against native EditEngine sizing.
- Out of scope: unrelated refactors not required for "Audit Calc rich text row height after in-cell formatting".

## Plan

Compare committed rich cell row sizing with upstream EditEngine, verify clipping after in-cell formatting, fix confirmed deviations and test history and manual rows. Retain all command, dialog and file boundaries.

## Verify Steps

Trace Calc edit layout and selected run sizes, reproduce in Chrome, run targeted Calc formatting and height tests, scoped lint, typecheck and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
