---
id: "202612220921-6883NA"
title: "Audit Writer and Calc toolbar overflow against VCL"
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
  updated_at: "2026-12-22T09:22:00.119Z"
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
    body: "Start: compare toolbar overflow and button behavior with VCL at different window widths."
events:
  -
    type: "status"
    at: "2026-12-22T09:22:00.499Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare toolbar overflow and button behavior with VCL at different window widths."
doc_version: 3
doc_updated_at: "2026-12-22T09:22:00.499Z"
doc_updated_by: "CODER"
description: "Check already connected toolbar commands, imagery and behavior on narrow windows and during resizing against LibreOffice."
sections:
  Summary: |-
    Audit Writer and Calc toolbar overflow against VCL

    Check already connected toolbar commands, imagery and behavior on narrow windows and during resizing against LibreOffice.
  Scope: |-
    - In scope: Check already connected toolbar commands, imagery and behavior on narrow windows and during resizing against LibreOffice.
    - Out of scope: unrelated refactors not required for "Audit Writer and Calc toolbar overflow against VCL".
  Plan: "Compare toolbar layout, overflow behavior and imagery with VCL, reproduce discrepancies in connected commands and fix them without changing available UI, dialog or file behavior. Validate with focused checks."
  Verify Steps: "Trace native toolbar and overflow menu paths. Run targeted toolbar tests and Chrome scenarios for both editors, typecheck, scoped lint and whitespace."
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

Audit Writer and Calc toolbar overflow against VCL

Check already connected toolbar commands, imagery and behavior on narrow windows and during resizing against LibreOffice.

## Scope

- In scope: Check already connected toolbar commands, imagery and behavior on narrow windows and during resizing against LibreOffice.
- Out of scope: unrelated refactors not required for "Audit Writer and Calc toolbar overflow against VCL".

## Plan

Compare toolbar layout, overflow behavior and imagery with VCL, reproduce discrepancies in connected commands and fix them without changing available UI, dialog or file behavior. Validate with focused checks.

## Verify Steps

Trace native toolbar and overflow menu paths. Run targeted toolbar tests and Chrome scenarios for both editors, typecheck, scoped lint and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
