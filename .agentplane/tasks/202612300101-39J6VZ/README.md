---
id: "202612300101-39J6VZ"
title: "Restore keyboard travel in Calc clipboard format and paste confirmation dialogs"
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
  updated_at: "2026-12-30T01:02:32.642Z"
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
    body: "Start: Restore VCL response and focus travel in the existing clipboard dialogs and check sheet effects."
events:
  -
    type: "status"
    at: "2026-12-30T01:02:33.001Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Restore VCL response and focus travel in the existing clipboard dialogs and check sheet effects."
doc_version: 3
doc_updated_at: "2026-12-30T01:02:33.001Z"
doc_updated_by: "CODER"
description: "Compare existing Calc clipboard format selection and confirmation dialogs to upstream. Check focus, keyboard response, cancellation and worksheet effects."
sections:
  Summary: |-
    Restore keyboard travel in Calc clipboard format and paste confirmation dialogs

    Compare existing Calc clipboard format selection and confirmation dialogs to upstream. Check focus, keyboard response, cancellation and worksheet effects.
  Scope: "Existing ScClipboardFormatDlg, ScPasteConfirmationDlg and Calc browser tests. Keep clipboard ownership, format admission, confirmation defaults and warning preferences unchanged."
  Plan: "Reuse VCL modal navigation, response timing and shortcuts in clipboard dialogs. Preserve native list selection, double click and warning choices. Verify focus wrap, disarm, cancel, selection, paste and undo in Chrome."
  Verify Steps: "Compare pinned pastedlg.cxx, warnbox.cxx, viewfun3.cxx and VCL dialog travel. Run focused Calc Chrome scenarios, clipboard unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Restore keyboard travel in Calc clipboard format and paste confirmation dialogs

Compare existing Calc clipboard format selection and confirmation dialogs to upstream. Check focus, keyboard response, cancellation and worksheet effects.

## Scope

Existing ScClipboardFormatDlg, ScPasteConfirmationDlg and Calc browser tests. Keep clipboard ownership, format admission, confirmation defaults and warning preferences unchanged.

## Plan

Reuse VCL modal navigation, response timing and shortcuts in clipboard dialogs. Preserve native list selection, double click and warning choices. Verify focus wrap, disarm, cancel, selection, paste and undo in Chrome.

## Verify Steps

Compare pinned pastedlg.cxx, warnbox.cxx, viewfun3.cxx and VCL dialog travel. Run focused Calc Chrome scenarios, clipboard unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
