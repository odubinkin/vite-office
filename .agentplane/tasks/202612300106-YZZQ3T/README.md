---
id: "202612300106-YZZQ3T"
title: "Align Calc clipboard Text Import controls with upstream"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-30T01:07:43.013Z"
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
    body: "Start: Match CSV preview column selection and typing with Calc and verify resulting cells in Chrome."
events:
  -
    type: "status"
    at: "2026-12-30T01:07:43.370Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Match CSV preview column selection and typing with Calc and verify resulting cells in Chrome."
doc_version: 3
doc_updated_at: "2026-12-30T01:07:43.370Z"
doc_updated_by: "CODER"
description: "Review separator, column and keyboard behavior in the connected clipboard Text Import dialog. Check effects on sheet data in Chrome."
sections:
  Summary: |-
    Align Calc clipboard Text Import controls with upstream

    Review separator, column and keyboard behavior in the connected clipboard Text Import dialog. Check effects on sheet data in Chrome.
  Scope: "Connected ScImportAsciiDlg preview, separator and column controls, selection helper and targeted clipboard tests. Preserve document open and save paths. Include shared Text to Columns regression coverage."
  Plan: "Match preview selection and focus using pointer and keyboard, type assignment to selected columns, empty and mixed states and existing separator controls. Check column formats in the actual pasted values and undo."
  Verify Steps: "Compare pinned csvgrid.cxx, csvcontrol.cxx, scuiasciiopt.cxx and textimportcsv.ui. Run focused Calc Chrome paste scenarios, clipboard and Text to Columns unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc clipboard Text Import controls with upstream

Review separator, column and keyboard behavior in the connected clipboard Text Import dialog. Check effects on sheet data in Chrome.

## Scope

Connected ScImportAsciiDlg preview, separator and column controls, selection helper and targeted clipboard tests. Preserve document open and save paths. Include shared Text to Columns regression coverage.

## Plan

Match preview selection and focus using pointer and keyboard, type assignment to selected columns, empty and mixed states and existing separator controls. Check column formats in the actual pasted values and undo.

## Verify Steps

Compare pinned csvgrid.cxx, csvcontrol.cxx, scuiasciiopt.cxx and textimportcsv.ui. Run focused Calc Chrome paste scenarios, clipboard and Text to Columns unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
