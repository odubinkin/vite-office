---
id: "202612021710-9SBXP3"
title: "Wire Calc native text transliteration and cycle case"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run scoped Calc, EditEngine, transliteration and menu tests plus static boundary and provenance validation."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T17:11:13.551Z"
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
    body: "Start: Implement the original worksheet and edit-shell transliteration family and transfer its pinned regressions."
events:
  -
    type: "status"
    at: "2026-12-02T17:11:13.937Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Implement the original worksheet and edit-shell transliteration family and transfer its pinned regressions."
doc_version: 3
doc_updated_at: "2026-12-02T17:11:13.937Z"
doc_updated_by: "CODER"
description: "Implement the pinned Format > Text case and width/kana family across worksheet selection and active edit views. Reuse native transliteration bodies, implement title/sentence boundary and offset owners, preserve rich runs, fields, sheet marks, CJK state, native undo/redo and cycle ordering. Transfer pinned Calc and EditEngine regressions and record suspected upstream behavior."
sections:
  Summary: |-
    Wire Calc native text transliteration and cycle case

    Implement the pinned Format > Text case and width/kana family across worksheet selection and active edit views. Reuse native transliteration bodies, implement title/sentence boundary and offset owners, preserve rich runs, fields, sheet marks, CJK state, native undo/redo and cycle ordering. Transfer pinned Calc and EditEngine regressions and record suspected upstream behavior.
  Scope: |-
    - In scope: Implement the pinned Format > Text case and width/kana family across worksheet selection and active edit views. Reuse native transliteration bodies, implement title/sentence boundary and offset owners, preserve rich runs, fields, sheet marks, CJK state, native undo/redo and cycle ordering. Transfer pinned Calc and EditEngine regressions and record suspected upstream behavior.
    - Out of scope: unrelated refactors not required for "Wire Calc native text transliteration and cycle case".
  Plan: "Extend the native transliteration and EditEngine owners for case, width and kana, including locale, source segmentation and offset-aware mutation. Add the original Calc document operation and undo, worksheet/edit dispatch and feature visibility, and pinned source fixtures. Keep scope to text transliteration and its shared dependencies."
  Verify Steps: |-
    1. Run targeted Calc UI and document tests, transferred EditEngine and Calc regressions, and existing affected transliteration/clipboard tests. Verify whole/multi-range edits, protected selection, untouched formulas, rich fields, undo/redo, cycle order, active-editor behavior and CJK visibility.
    2. Check mounted UI and actual menu and accelerator flows in Chromium.
    3. Run office typecheck, scoped lint/format, module boundaries, size, JSDoc, registry provenance and git diff checks. Record upstream quirks and bounded platform gaps.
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

Wire Calc native text transliteration and cycle case

Implement the pinned Format > Text case and width/kana family across worksheet selection and active edit views. Reuse native transliteration bodies, implement title/sentence boundary and offset owners, preserve rich runs, fields, sheet marks, CJK state, native undo/redo and cycle ordering. Transfer pinned Calc and EditEngine regressions and record suspected upstream behavior.

## Scope

- In scope: Implement the pinned Format > Text case and width/kana family across worksheet selection and active edit views. Reuse native transliteration bodies, implement title/sentence boundary and offset owners, preserve rich runs, fields, sheet marks, CJK state, native undo/redo and cycle ordering. Transfer pinned Calc and EditEngine regressions and record suspected upstream behavior.
- Out of scope: unrelated refactors not required for "Wire Calc native text transliteration and cycle case".

## Plan

Extend the native transliteration and EditEngine owners for case, width and kana, including locale, source segmentation and offset-aware mutation. Add the original Calc document operation and undo, worksheet/edit dispatch and feature visibility, and pinned source fixtures. Keep scope to text transliteration and its shared dependencies.

## Verify Steps

1. Run targeted Calc UI and document tests, transferred EditEngine and Calc regressions, and existing affected transliteration/clipboard tests. Verify whole/multi-range edits, protected selection, untouched formulas, rich fields, undo/redo, cycle order, active-editor behavior and CJK visibility.
2. Check mounted UI and actual menu and accelerator flows in Chromium.
3. Run office typecheck, scoped lint/format, module boundaries, size, JSDoc, registry provenance and git diff checks. Record upstream quirks and bounded platform gaps.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
