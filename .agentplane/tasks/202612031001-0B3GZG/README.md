---
id: "202612031001-0B3GZG"
title: "Connect the Calc Functions sidebar and native function insertion"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 4
origin:
  system: "manual"
depends_on:
  - "202612030928-R504PR"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Exercise the View menu, Functions rail, keyboard search, focus and formula insertion in Chromium."
  - "Run focused Calc sidebar, formula editing, formula wizard, command and shared SidebarDeck tests."
  - "Run office typecheck, scoped ESLint, formatting, JSDoc, module boundaries, file size, provenance and git diff checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T10:01:45.458Z"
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
    body: "Start: connect native Function List sidebar and function template insertion."
events:
  -
    type: "status"
    at: "2026-12-03T10:02:10.133Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native Function List sidebar and function template insertion."
doc_version: 3
doc_updated_at: "2026-12-03T10:02:10.133Z"
doc_updated_by: "CODER"
description: "Expose the existing Calc function catalog in the pinned Functions sidebar. Connect the View menu and deck rail, native search, favorites and recent functions, and SID_INS_FUNCTION argument placeholder insertion into the active editor."
sections:
  Summary: |-
    Connect the Calc Functions sidebar and native function insertion

    Expose the existing Calc function catalog in the pinned Functions sidebar. Connect the View menu and deck rail, native search, favorites and recent functions, and SID_INS_FUNCTION argument placeholder insertion into the active editor.
  Scope: |-
    - In scope: Expose the existing Calc function catalog in the pinned Functions sidebar. Connect the View menu and deck rail, native search, favorites and recent functions, and SID_INS_FUNCTION argument placeholder insertion into the active editor.
    - Out of scope: unrelated refactors not required for "Connect the Calc Functions sidebar and native function insertion".
  Plan: "Connect the pinned ScFunctionsDeck and ScFunctionsPanel through the existing Sfx Sidebar rail and View > Function List. Reuse the Calc function catalog, native search, favorites and recent-function options. Preserve the separate panel category and search keyboard ownership. Route selected function insertion through the original SID_INS_FUNCTION semantics, including native argument placeholders, selection and editor focus. Preserve the Wizard, Navigator and Writer deck behavior and verify with focused browser, formula and source checks."
  Verify Steps: |-
    PLANNER fallback scaffold for "Connect the Calc Functions sidebar and native function insertion". Replace with task-specific acceptance checks when PLANNER context is available.

    1. Review the requested outcome for "Connect the Calc Functions sidebar and native function insertion". Expected: the visible result matches ## Summary and stays inside approved scope.
    2. Run the most relevant validation step for this task. Expected: it succeeds without unexpected regressions in touched behavior.
    3. Compare the final result against ## Scope and record any residual follow-up in ## Findings. Expected: open edges are explicit rather than implicit.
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

Connect the Calc Functions sidebar and native function insertion

Expose the existing Calc function catalog in the pinned Functions sidebar. Connect the View menu and deck rail, native search, favorites and recent functions, and SID_INS_FUNCTION argument placeholder insertion into the active editor.

## Scope

- In scope: Expose the existing Calc function catalog in the pinned Functions sidebar. Connect the View menu and deck rail, native search, favorites and recent functions, and SID_INS_FUNCTION argument placeholder insertion into the active editor.
- Out of scope: unrelated refactors not required for "Connect the Calc Functions sidebar and native function insertion".

## Plan

Connect the pinned ScFunctionsDeck and ScFunctionsPanel through the existing Sfx Sidebar rail and View > Function List. Reuse the Calc function catalog, native search, favorites and recent-function options. Preserve the separate panel category and search keyboard ownership. Route selected function insertion through the original SID_INS_FUNCTION semantics, including native argument placeholders, selection and editor focus. Preserve the Wizard, Navigator and Writer deck behavior and verify with focused browser, formula and source checks.

## Verify Steps

PLANNER fallback scaffold for "Connect the Calc Functions sidebar and native function insertion". Replace with task-specific acceptance checks when PLANNER context is available.

1. Review the requested outcome for "Connect the Calc Functions sidebar and native function insertion". Expected: the visible result matches ## Summary and stays inside approved scope.
2. Run the most relevant validation step for this task. Expected: it succeeds without unexpected regressions in touched behavior.
3. Compare the final result against ## Scope and record any residual follow-up in ## Findings. Expected: open edges are explicit rather than implicit.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
