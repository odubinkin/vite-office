---
id: "202611290657-H32BNG"
title: "Connect Calc Clear Cells commands and selective deletion dialog"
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
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T06:58:11.514Z"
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
    body: "Start: connect the native Calc clear-contents slots and selective deletion dialog."
events:
  -
    type: "status"
    at: "2026-11-29T06:58:11.925Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native Calc clear-contents slots and selective deletion dialog."
doc_version: 3
doc_updated_at: "2026-11-29T06:58:11.925Z"
doc_updated_by: "CODER"
description: "Wire native SID_DELETE and SID_DELETE_CONTENTS to existing marked-range and cursor deletion owners. Port the pinned Delete Contents dialog structure, default and accepted-session checkbox state, typed Flags parameter and keyboard/menu routing. Verify selective deletion, protection, cancellation and Undo/Redo."
sections:
  Summary: |-
    Connect Calc Clear Cells commands and selective deletion dialog

    Wire native SID_DELETE and SID_DELETE_CONTENTS to existing marked-range and cursor deletion owners. Port the pinned Delete Contents dialog structure, default and accepted-session checkbox state, typed Flags parameter and keyboard/menu routing. Verify selective deletion, protection, cancellation and Undo/Redo.
  Scope: |-
    - In scope: Wire native SID_DELETE and SID_DELETE_CONTENTS to existing marked-range and cursor deletion owners. Port the pinned Delete Contents dialog structure, default and accepted-session checkbox state, typed Flags parameter and keyboard/menu routing. Verify selective deletion, protection, cancellation and Undo/Redo.
    - Out of scope: unrelated refactors not required for "Connect Calc Clear Cells commands and selective deletion dialog".
  Plan: "Connect the native direct contents clear slot and the native Clear Cells dialog slot using the existing Sfx request and delete-operation owners. Port the upstream dialog layout, checked defaults, retained accepted choices, Flags decoding, protection and event admission. Reuse the current Calc browser dialog infrastructure and have the accepted command call native marked-range or cursor deletion with Undo/Redo. Correct defects exposed by selective clearing in existing copy/delete/history owners. Support all represented cell data, notes, formats and document drawing deletion supported by the current model; record unsupported independent drawing types without synthetic providers. Cover shortcut, menu and context-menu entry, typed argument, all and individual flags, protected selection and undo; use pinned clearCells.py scenarios."
  Verify Steps: "Read pinned cellsh1.cxx, delcodlg.cxx, deletecontents.ui, the two native deletion operations and sc/qa/uitest/calc_tests3/clearCells.py. Run only targeted Calc browser Clear Cells and related deletion, clipboard, protection and history tests with one worker. Check defaults, all toggle, selection persistence only on accepted dialogs, cancellation, typed Flags, text/number/date/formula/note/format separation, protection and Undo/Redo. Run Office types, scoped ESLint/Prettier/JSDoc, module boundaries, file size, policy routing, Calc inventory and scoped source provenance. Do not run the full suite."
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

Connect Calc Clear Cells commands and selective deletion dialog

Wire native SID_DELETE and SID_DELETE_CONTENTS to existing marked-range and cursor deletion owners. Port the pinned Delete Contents dialog structure, default and accepted-session checkbox state, typed Flags parameter and keyboard/menu routing. Verify selective deletion, protection, cancellation and Undo/Redo.

## Scope

- In scope: Wire native SID_DELETE and SID_DELETE_CONTENTS to existing marked-range and cursor deletion owners. Port the pinned Delete Contents dialog structure, default and accepted-session checkbox state, typed Flags parameter and keyboard/menu routing. Verify selective deletion, protection, cancellation and Undo/Redo.
- Out of scope: unrelated refactors not required for "Connect Calc Clear Cells commands and selective deletion dialog".

## Plan

Connect the native direct contents clear slot and the native Clear Cells dialog slot using the existing Sfx request and delete-operation owners. Port the upstream dialog layout, checked defaults, retained accepted choices, Flags decoding, protection and event admission. Reuse the current Calc browser dialog infrastructure and have the accepted command call native marked-range or cursor deletion with Undo/Redo. Correct defects exposed by selective clearing in existing copy/delete/history owners. Support all represented cell data, notes, formats and document drawing deletion supported by the current model; record unsupported independent drawing types without synthetic providers. Cover shortcut, menu and context-menu entry, typed argument, all and individual flags, protected selection and undo; use pinned clearCells.py scenarios.

## Verify Steps

Read pinned cellsh1.cxx, delcodlg.cxx, deletecontents.ui, the two native deletion operations and sc/qa/uitest/calc_tests3/clearCells.py. Run only targeted Calc browser Clear Cells and related deletion, clipboard, protection and history tests with one worker. Check defaults, all toggle, selection persistence only on accepted dialogs, cancellation, typed Flags, text/number/date/formula/note/format separation, protection and Undo/Redo. Run Office types, scoped ESLint/Prettier/JSDoc, module boundaries, file size, policy routing, Calc inventory and scoped source provenance. Do not run the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
