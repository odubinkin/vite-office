---
id: "202612291956-KX2KS8"
title: "Align Calc sheet selection and keyboard navigation with native controls"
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
  updated_at: "2026-12-29T19:56:48.476Z"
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
    body: "Start: Audit Select Sheets and Show Sheet selection, activation and focus. Align the existing multiselect controls with pinned keyboard behavior and compact layouts and verify resulting worksheet selection and focus."
events:
  -
    type: "status"
    at: "2026-12-29T19:56:48.861Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit Select Sheets and Show Sheet selection, activation and focus. Align the existing multiselect controls with pinned keyboard behavior and compact layouts and verify resulting worksheet selection and focus."
doc_version: 3
doc_updated_at: "2026-12-29T19:56:48.861Z"
doc_updated_by: "CODER"
description: "Check existing Calc sheet selection controls against pinned sources. Correct confirmed selection, focus and keyboard differences and add targeted regressions."
sections:
  Summary: |-
    Align Calc sheet selection and keyboard navigation with native controls

    Check existing Calc sheet selection controls against pinned sources. Correct confirmed selection, focus and keyboard differences and add targeted regressions.
  Scope: |-
    - In scope: Check existing Calc sheet selection controls against pinned sources. Correct confirmed selection, focus and keyboard differences and add targeted regressions.
    - Out of scope: unrelated refactors not required for "Align Calc sheet selection and keyboard navigation with native controls".
  Plan: "Audit Select Sheets and Show Sheet selection, activation and focus. Align the existing multiselect controls with pinned keyboard behavior and compact layouts and verify resulting worksheet selection and focus."
  Verify Steps: "Compare sheet chooser behavior with pinned shtabdlg, tabvwsh and VCL list controls. Run targeted Calc selection and focus tests, Chrome scenarios for selection, keyboard travel and compact layout, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc sheet selection and keyboard navigation with native controls

Check existing Calc sheet selection controls against pinned sources. Correct confirmed selection, focus and keyboard differences and add targeted regressions.

## Scope

- In scope: Check existing Calc sheet selection controls against pinned sources. Correct confirmed selection, focus and keyboard differences and add targeted regressions.
- Out of scope: unrelated refactors not required for "Align Calc sheet selection and keyboard navigation with native controls".

## Plan

Audit Select Sheets and Show Sheet selection, activation and focus. Align the existing multiselect controls with pinned keyboard behavior and compact layouts and verify resulting worksheet selection and focus.

## Verify Steps

Compare sheet chooser behavior with pinned shtabdlg, tabvwsh and VCL list controls. Run targeted Calc selection and focus tests, Chrome scenarios for selection, keyboard travel and compact layout, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
