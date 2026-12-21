---
id: "202612211902-75H099"
title: "Audit Calc toolbar focus and subsequent grid input"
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
  updated_at: "2026-12-21T19:02:41.771Z"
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
    body: "Start: inspect Calc toolbar mouse activation, cell cursor and keyboard focus."
events:
  -
    type: "status"
    at: "2026-12-21T19:02:42.133Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc toolbar mouse activation, cell cursor and keyboard focus."
doc_version: 3
doc_updated_at: "2026-12-21T19:02:42.133Z"
doc_updated_by: "CODER"
description: "Compare existing Calc formatting and standard toolbar pointer activation with upstream grid and text editing focus. Verify arrows and typing, preserving keyboard toolbox navigation and popup behavior."
sections:
  Summary: |-
    Audit Calc toolbar focus and subsequent grid input

    Compare existing Calc formatting and standard toolbar pointer activation with upstream grid and text editing focus. Verify arrows and typing, preserving keyboard toolbox navigation and popup behavior.
  Scope: |-
    - In scope: Compare existing Calc formatting and standard toolbar pointer activation with upstream grid and text editing focus. Verify arrows and typing, preserving keyboard toolbox navigation and popup behavior.
    - Out of scope: unrelated refactors not required for "Audit Calc toolbar focus and subsequent grid input".
  Plan: "Check Calc toolbar mouse activation, cell cursor and keyboard focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL ToolBox and Calc grid and edit shell focus handling. Run targeted Calc toolbar unit and Chrome tests with grid navigation and text input. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc toolbar focus and subsequent grid input

Compare existing Calc formatting and standard toolbar pointer activation with upstream grid and text editing focus. Verify arrows and typing, preserving keyboard toolbox navigation and popup behavior.

## Scope

- In scope: Compare existing Calc formatting and standard toolbar pointer activation with upstream grid and text editing focus. Verify arrows and typing, preserving keyboard toolbox navigation and popup behavior.
- Out of scope: unrelated refactors not required for "Audit Calc toolbar focus and subsequent grid input".

## Plan

Check Calc toolbar mouse activation, cell cursor and keyboard focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL ToolBox and Calc grid and edit shell focus handling. Run targeted Calc toolbar unit and Chrome tests with grid navigation and text input. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
