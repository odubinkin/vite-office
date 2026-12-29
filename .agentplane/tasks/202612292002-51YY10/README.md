---
id: "202612292002-51YY10"
title: "Align Calc tab color palette navigation and selection"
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
  updated_at: "2026-12-29T20:03:27.218Z"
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
    body: "Start: Align existing Tab Color dialog with the 12-column icon view, shared profile palette, keyboard activation, focus cycling and compact styling. Cover the existing palette choices without adding commands or palettes."
events:
  -
    type: "status"
    at: "2026-12-29T20:03:27.577Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Align existing Tab Color dialog with the 12-column icon view, shared profile palette, keyboard activation, focus cycling and compact styling. Cover the existing palette choices without adding commands or palettes."
doc_version: 3
doc_updated_at: "2026-12-29T20:03:27.577Z"
doc_updated_by: "CODER"
description: "Compare the existing Tab Color dialog with LibreOffice palette and icon view controls. Correct confirmed keyboard, activation, focus and rendering differences and cover them with targeted tests."
sections:
  Summary: |-
    Align Calc tab color palette navigation and selection

    Compare the existing Tab Color dialog with LibreOffice palette and icon view controls. Correct confirmed keyboard, activation, focus and rendering differences and cover them with targeted tests.
  Scope: |-
    - In scope: Compare the existing Tab Color dialog with LibreOffice palette and icon view controls. Correct confirmed keyboard, activation, focus and rendering differences and cover them with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc tab color palette navigation and selection".
  Plan: "Align existing Tab Color dialog with the 12-column icon view, shared profile palette, keyboard activation, focus cycling and compact styling. Cover the existing palette choices without adding commands or palettes."
  Verify Steps: "Compare tabbgcolordlg, tabcolordialog.ui, PaletteManager and IconViewImpl with the browser dialog. Run focused Calc unit tests, Chrome scenarios covering palette choice, navigation, acceptance, cancellation and compact layout, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc tab color palette navigation and selection

Compare the existing Tab Color dialog with LibreOffice palette and icon view controls. Correct confirmed keyboard, activation, focus and rendering differences and cover them with targeted tests.

## Scope

- In scope: Compare the existing Tab Color dialog with LibreOffice palette and icon view controls. Correct confirmed keyboard, activation, focus and rendering differences and cover them with targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc tab color palette navigation and selection".

## Plan

Align existing Tab Color dialog with the 12-column icon view, shared profile palette, keyboard activation, focus cycling and compact styling. Cover the existing palette choices without adding commands or palettes.

## Verify Steps

Compare tabbgcolordlg, tabcolordialog.ui, PaletteManager and IconViewImpl with the browser dialog. Run focused Calc unit tests, Chrome scenarios covering palette choice, navigation, acceptance, cancellation and compact layout, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
