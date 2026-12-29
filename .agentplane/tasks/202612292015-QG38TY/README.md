---
id: "202612292015-QG38TY"
title: "Align Calc row height and column width dialogs with native metric controls"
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
  updated_at: "2026-12-29T20:16:02.747Z"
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
    body: "Start: Align existing row and column size forms with the VCL backend including step boundaries, keyboard modifiers, focus, wheel, defaults and compact layout. Correct conflicting test expectations against pinned source and cover worksheet results."
events:
  -
    type: "status"
    at: "2026-12-29T20:16:03.102Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Align existing row and column size forms with the VCL backend including step boundaries, keyboard modifiers, focus, wheel, defaults and compact layout. Correct conflicting test expectations against pinned source and cover worksheet results."
doc_version: 3
doc_updated_at: "2026-12-29T20:16:03.102Z"
doc_updated_by: "CODER"
description: "Verify existing Calc size dialog editing, default toggling, keyboard travel and compact presentation against pinned LibreOffice and fix confirmed deviations with focused tests."
sections:
  Summary: |-
    Align Calc row height and column width dialogs with native metric controls

    Verify existing Calc size dialog editing, default toggling, keyboard travel and compact presentation against pinned LibreOffice and fix confirmed deviations with focused tests.
  Scope: |-
    - In scope: Verify existing Calc size dialog editing, default toggling, keyboard travel and compact presentation against pinned LibreOffice and fix confirmed deviations with focused tests.
    - Out of scope: unrelated refactors not required for "Align Calc row height and column width dialogs with native metric controls".
  Plan: "Align existing row and column size forms with the VCL backend including step boundaries, keyboard modifiers, focus, wheel, defaults and compact layout. Correct conflicting test expectations against pinned source and cover worksheet results."
  Verify Steps: "Compare mtrindlg, SpinField, FormattedField and Calc dialog UI resources. Run targeted Calc unit and Chrome checks for editing, spin increments and bounds, defaults, compact layout and focus, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc row height and column width dialogs with native metric controls

Verify existing Calc size dialog editing, default toggling, keyboard travel and compact presentation against pinned LibreOffice and fix confirmed deviations with focused tests.

## Scope

- In scope: Verify existing Calc size dialog editing, default toggling, keyboard travel and compact presentation against pinned LibreOffice and fix confirmed deviations with focused tests.
- Out of scope: unrelated refactors not required for "Align Calc row height and column width dialogs with native metric controls".

## Plan

Align existing row and column size forms with the VCL backend including step boundaries, keyboard modifiers, focus, wheel, defaults and compact layout. Correct conflicting test expectations against pinned source and cover worksheet results.

## Verify Steps

Compare mtrindlg, SpinField, FormattedField and Calc dialog UI resources. Run targeted Calc unit and Chrome checks for editing, spin increments and bounds, defaults, compact layout and focus, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
