---
id: "202611290657-H32BNG"
title: "Connect Calc Clear Cells commands and selective deletion dialog"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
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
doc_updated_at: "2026-11-29T07:16:37.271Z"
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
  Findings: |-
    Connected SID_DELETE and SID_DELETE_CONTENTS to the original Calc view's marked-range and cursor delete operations. The pinned dialog's Select All and category state, typed Flags item, named UNO dispatch, Backspace, Delete, Sheet menu and cell context menu use the normal frame and its modal lifecycle. Cancel leaves the preceding accepted checkbox selection intact. Deletion tests preserve filtered rows and worksheet protection. The original deletion history restores notes, cell attributes and native Detective drawings.

    The column snapshot now recognizes selective number and date masks using the existing format classifier, preserves compiled formulas in Undo, and maps numeric formula results for ordinary column copies. Table deletion removes conditional-format ranges with cell attributes. Cut and Paste now copies conditional formats from the actual clipboard sheet through ScTable::CopyConditionalFormat and reinstalls destination keys. CALC-910 records the pinned drawing-layer TODO about removal of Detective objects. The port covers the current worksheet and represented Detective drawing model. Independent shape families, complete matrix and change-tracking behavior and the native Help service remain outside the represented slice.

    No complete test run was started. Only the named Calc test files were run with one worker.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --maxWorkers 1 src/sc/browser/presentation/{calc-clear-contents,calc-clear-format,calc-conditional-format,calc-cell-protection,calc-workbench,calc-cut,calc-detective-fill,calc-cell-clipboard}.test.tsx src/sc/source/core/data/{clipboard-undo-copy,conditional-copy}.test.ts src/sc/source/ui/view/{comment-delete,paste-block,paste-editability,tabview2-protection}.test.ts
      Result: initial failure followed by a passing focused repeat. Evidence: 13 adjacent modules fully passed and a single named Flags scenario initially reached the default deletion mask. The final repeat consumes the named Flags parameter through the shared cell string argument binding.
    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --maxWorkers 1 src/sc/browser/presentation/calc-clear-contents.test.tsx src/sc/source/ui/view/{comment-delete,comment-visibility}.test.ts
      Result: pass. Evidence: 14 tests in 3 modules, exit 0. Scope: final native and named arguments, deletion and Undo/Redo, sheet protection, filtered selection and existing note behavior.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:calc-resources, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, and git diff --check.
      Result: pass. Evidence: 18 applicable changed runtime owners validated, 489 generated commands checked, 21 changed source files passed JSDoc, and all scoped static checks passed.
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

Connected SID_DELETE and SID_DELETE_CONTENTS to the original Calc view's marked-range and cursor delete operations. The pinned dialog's Select All and category state, typed Flags item, named UNO dispatch, Backspace, Delete, Sheet menu and cell context menu use the normal frame and its modal lifecycle. Cancel leaves the preceding accepted checkbox selection intact. Deletion tests preserve filtered rows and worksheet protection. The original deletion history restores notes, cell attributes and native Detective drawings.

The column snapshot now recognizes selective number and date masks using the existing format classifier, preserves compiled formulas in Undo, and maps numeric formula results for ordinary column copies. Table deletion removes conditional-format ranges with cell attributes. Cut and Paste now copies conditional formats from the actual clipboard sheet through ScTable::CopyConditionalFormat and reinstalls destination keys. CALC-910 records the pinned drawing-layer TODO about removal of Detective objects. The port covers the current worksheet and represented Detective drawing model. Independent shape families, complete matrix and change-tracking behavior and the native Help service remain outside the represented slice.

No complete test run was started. Only the named Calc test files were run with one worker.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --maxWorkers 1 src/sc/browser/presentation/{calc-clear-contents,calc-clear-format,calc-conditional-format,calc-cell-protection,calc-workbench,calc-cut,calc-detective-fill,calc-cell-clipboard}.test.tsx src/sc/source/core/data/{clipboard-undo-copy,conditional-copy}.test.ts src/sc/source/ui/view/{comment-delete,paste-block,paste-editability,tabview2-protection}.test.ts
  Result: initial failure followed by a passing focused repeat. Evidence: 13 adjacent modules fully passed and a single named Flags scenario initially reached the default deletion mask. The final repeat consumes the named Flags parameter through the shared cell string argument binding.
- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --maxWorkers 1 src/sc/browser/presentation/calc-clear-contents.test.tsx src/sc/source/ui/view/{comment-delete,comment-visibility}.test.ts
  Result: pass. Evidence: 14 tests in 3 modules, exit 0. Scope: final native and named arguments, deletion and Undo/Redo, sheet protection, filtered selection and existing note behavior.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:calc-resources, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, and git diff --check.
  Result: pass. Evidence: 18 applicable changed runtime owners validated, 489 generated commands checked, 21 changed source files passed JSDoc, and all scoped static checks passed.
