---
id: "202701010857-PJT37V"
title: "Respect VCL toolbar modifiers on Writer and Calc buttons"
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
  updated_at: "2027-01-01T08:57:15.294Z"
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
    body: "Start: Compare native ToolBox key dispatch, reproduce unintended modified button activation and endpoint travel, align existing controls, verify by targeted tests and commit."
events:
  -
    type: "status"
    at: "2027-01-01T08:57:15.704Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare native ToolBox key dispatch, reproduce unintended modified button activation and endpoint travel, align existing controls, verify by targeted tests and commit."
doc_version: 3
doc_updated_at: "2027-01-01T08:57:15.704Z"
doc_updated_by: "CODER"
description: "Align modified Space and endpoint key behavior of existing docked toolbar commands and split menus with ToolBox::KeyInput. Preserve input and popup ownership and prevent unintended browser activation. Targeted checks only."
sections:
  Summary: |-
    Respect VCL toolbar modifiers on Writer and Calc buttons

    Align modified Space and endpoint key behavior of existing docked toolbar commands and split menus with ToolBox::KeyInput. Preserve input and popup ownership and prevent unintended browser activation. Targeted checks only.
  Scope: |-
    - In scope: Align modified Space and endpoint key behavior of existing docked toolbar commands and split menus with ToolBox::KeyInput. Preserve input and popup ownership and prevent unintended browser activation. Targeted checks only.
    - Out of scope: unrelated refactors not required for "Respect VCL toolbar modifiers on Writer and Calc buttons".
  Plan: "Compare native ToolBox key dispatch, reproduce unintended modified button activation and endpoint travel, align existing controls, verify by targeted tests and commit."
  Verify Steps: "Run focused shared toolbar tests, Chrome navigation and popup scenarios for Writer and Calc, build, scoped types, lint, formatting and diff checks. Verify modified Space and Home/End, modified arrows, editor and popup focus."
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

Respect VCL toolbar modifiers on Writer and Calc buttons

Align modified Space and endpoint key behavior of existing docked toolbar commands and split menus with ToolBox::KeyInput. Preserve input and popup ownership and prevent unintended browser activation. Targeted checks only.

## Scope

- In scope: Align modified Space and endpoint key behavior of existing docked toolbar commands and split menus with ToolBox::KeyInput. Preserve input and popup ownership and prevent unintended browser activation. Targeted checks only.
- Out of scope: unrelated refactors not required for "Respect VCL toolbar modifiers on Writer and Calc buttons".

## Plan

Compare native ToolBox key dispatch, reproduce unintended modified button activation and endpoint travel, align existing controls, verify by targeted tests and commit.

## Verify Steps

Run focused shared toolbar tests, Chrome navigation and popup scenarios for Writer and Calc, build, scoped types, lint, formatting and diff checks. Verify modified Space and Home/End, modified arrows, editor and popup focus.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
