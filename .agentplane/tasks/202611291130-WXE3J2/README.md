---
id: "202611291130-WXE3J2"
title: "Connect Calc Delete Sheet command and grouped tab history"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202611291112-VGX1N7"
tags:
  - "code"
verify:
  - "Port the relevant native calcSheetDelete.py interactions; verify empty and occupied sheets, selected groups, typed Index, protected state, reference and ODS restoration with one worker and standard Calc static checks."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T11:31:00.131Z"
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
    body: "Start: bind Remove to native grouped sheet deletion with confirmation and original reference history."
events:
  -
    type: "status"
    at: "2026-11-29T11:31:00.717Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: bind Remove to native grouped sheet deletion with confirmation and original reference history."
doc_version: 3
doc_updated_at: "2026-11-29T11:31:00.717Z"
doc_updated_by: "CODER"
description: "Route native Remove from the Sheet menu and tab context menu. Implement original conditional confirmation, one-based Index, selection and protected sheet rules, and multi-tab undo and reference restoration building on the existing single-tab owner."
sections:
  Summary: |-
    Connect Calc Delete Sheet command and grouped tab history

    Route native Remove from the Sheet menu and tab context menu. Implement original conditional confirmation, one-based Index, selection and protected sheet rules, and multi-tab undo and reference restoration building on the existing single-tab owner.
  Scope: |-
    - In scope: Route native Remove from the Sheet menu and tab context menu. Implement original conditional confirmation, one-based Index, selection and protected sheet rules, and multi-tab undo and reference restoration building on the existing single-tab owner.
    - Out of scope: unrelated refactors not required for "Connect Calc Delete Sheet command and grouped tab history".
  Plan: "Connect Remove to the native Select/Index command state, sparse content/visible attributes confirmation, and sheet menu and tab popup. Extend the existing ScUndoDeleteTab and its reference owner to vector deletion and a single undo entry. Restore ranged state and selected work area and preserve the separate native single-sheet scenario behavior, charted through the original view and document boundaries. Verify source tests for empty, populated, grouped and many-sheet deletion and add critical protected and cross-sheet reference cases. Update source provenance and suspected issues. Pivot warning remains outside scope unless an existing pivot model is present."
  Verify Steps: "Run affected Calc Vitest suites with one worker for typed Index, modal confirm and cancellation, empty and visibly formatted sheets, group deletion and history, visible sheet admission, protected state, formula references and ODS. Run Office types, scoped Prettier, ESLint and JSDoc, routing, dependencies, file size, Calc inventory and pinned provenance."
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

Connect Calc Delete Sheet command and grouped tab history

Route native Remove from the Sheet menu and tab context menu. Implement original conditional confirmation, one-based Index, selection and protected sheet rules, and multi-tab undo and reference restoration building on the existing single-tab owner.

## Scope

- In scope: Route native Remove from the Sheet menu and tab context menu. Implement original conditional confirmation, one-based Index, selection and protected sheet rules, and multi-tab undo and reference restoration building on the existing single-tab owner.
- Out of scope: unrelated refactors not required for "Connect Calc Delete Sheet command and grouped tab history".

## Plan

Connect Remove to the native Select/Index command state, sparse content/visible attributes confirmation, and sheet menu and tab popup. Extend the existing ScUndoDeleteTab and its reference owner to vector deletion and a single undo entry. Restore ranged state and selected work area and preserve the separate native single-sheet scenario behavior, charted through the original view and document boundaries. Verify source tests for empty, populated, grouped and many-sheet deletion and add critical protected and cross-sheet reference cases. Update source provenance and suspected issues. Pivot warning remains outside scope unless an existing pivot model is present.

## Verify Steps

Run affected Calc Vitest suites with one worker for typed Index, modal confirm and cancellation, empty and visibly formatted sheets, group deletion and history, visible sheet admission, protected state, formula references and ODS. Run Office types, scoped Prettier, ESLint and JSDoc, routing, dependencies, file size, Calc inventory and pinned provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
