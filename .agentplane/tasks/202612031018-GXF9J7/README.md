---
id: "202612031018-GXF9J7"
title: "Connect the native Calc formula bar view and multiline editor"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 4
origin:
  system: "manual"
depends_on:
  - "202612031001-0B3GZG"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Exercise browser menu visibility, keyboard focus, resize, typing, selection and multiline commit in Chromium."
  - "Run office typecheck, scoped ESLint, format, JSDoc, module boundaries, file-size, provenance and git diff checks."
  - "Run targeted Calc input-line, editor, formula, command and view-settings/ODS transport tests, including relevant pinned inputLine scenarios."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T10:19:20.933Z"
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
    body: "Start: connect native formula bar visibility, focus, height and multiline input."
events:
  -
    type: "status"
    at: "2026-12-03T10:19:21.296Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native formula bar visibility, focus, height and multiline input."
doc_version: 3
doc_updated_at: "2026-12-03T10:19:21.296Z"
doc_updated_by: "CODER"
description: "Connect Formula Bar visibility and Focus Input Line, native expansion and resizing, stored FormulaBarHeight view data, and multiline input to the existing Calc editor and document view."
sections:
  Summary: |-
    Connect the native Calc formula bar view and multiline editor

    Connect Formula Bar visibility and Focus Input Line, native expansion and resizing, stored FormulaBarHeight view data, and multiline input to the existing Calc editor and document view.
  Scope: |-
    - In scope: Connect Formula Bar visibility and Focus Input Line, native expansion and resizing, stored FormulaBarHeight view data, and multiline input to the existing Calc editor and document view.
    - Out of scope: unrelated refactors not required for "Connect the native Calc formula bar view and multiline editor".
  Plan: "Connect the original Formula Bar visibility command and FocusInputLine shortcut to the frame child and active edit. Port ScInputBarGroup expansion and the 1-to-25 line height with remembered expanded size, the native resize gesture and a browser multiline edit control that preserves draft and caret. Store FormulaBarHeight in existing native ODS view metadata and browser worker transport. Route modifier Enter to normal plain/rich Calc editing and leave matrix commit, completion, protection and reference selection on their existing paths. Verify relevant pinned inputLine scenarios, view-settings round trip, mounted input and actual Chromium interaction."
  Verify Steps: |-
    PLANNER fallback scaffold for "Connect the native Calc formula bar view and multiline editor". Replace with task-specific acceptance checks when PLANNER context is available.

    1. Review the requested outcome for "Connect the native Calc formula bar view and multiline editor". Expected: the visible result matches ## Summary and stays inside approved scope.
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

Connect the native Calc formula bar view and multiline editor

Connect Formula Bar visibility and Focus Input Line, native expansion and resizing, stored FormulaBarHeight view data, and multiline input to the existing Calc editor and document view.

## Scope

- In scope: Connect Formula Bar visibility and Focus Input Line, native expansion and resizing, stored FormulaBarHeight view data, and multiline input to the existing Calc editor and document view.
- Out of scope: unrelated refactors not required for "Connect the native Calc formula bar view and multiline editor".

## Plan

Connect the original Formula Bar visibility command and FocusInputLine shortcut to the frame child and active edit. Port ScInputBarGroup expansion and the 1-to-25 line height with remembered expanded size, the native resize gesture and a browser multiline edit control that preserves draft and caret. Store FormulaBarHeight in existing native ODS view metadata and browser worker transport. Route modifier Enter to normal plain/rich Calc editing and leave matrix commit, completion, protection and reference selection on their existing paths. Verify relevant pinned inputLine scenarios, view-settings round trip, mounted input and actual Chromium interaction.

## Verify Steps

PLANNER fallback scaffold for "Connect the native Calc formula bar view and multiline editor". Replace with task-specific acceptance checks when PLANNER context is available.

1. Review the requested outcome for "Connect the native Calc formula bar view and multiline editor". Expected: the visible result matches ## Summary and stays inside approved scope.
2. Run the most relevant validation step for this task. Expected: it succeeds without unexpected regressions in touched behavior.
3. Compare the final result against ## Scope and record any residual follow-up in ## Findings. Expected: open edges are explicit rather than implicit.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
