---
id: "202611290636-3CZTAN"
title: "Connect Calc Cut and same-workbook move paste"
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
  updated_at: "2026-11-29T06:36:35.874Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-11-29T06:36:43.160Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T06:54:39.130Z"
doc_updated_by: "CODER"
description: "Port native cut clipboard ownership, deletion history and supported same-workbook move paste with reference updates and undo. Bind Cut command and grid clipboard event. Preserve upstream clipboard defaults and browser-only transport. Cover the represented single selected sheet, ordinary cell types and normal rectangular paste."
sections:
  Summary: |-
    Connect Calc Cut and same-workbook move paste

    Port native cut clipboard ownership, deletion history and supported same-workbook move paste with reference updates and undo. Bind Cut command and grid clipboard event. Preserve upstream clipboard defaults and browser-only transport. Cover the represented single selected sheet, ordinary cell types and normal rectangular paste.
  Scope: |-
    - In scope: Port native cut clipboard ownership, deletion history and supported same-workbook move paste with reference updates and undo. Bind Cut command and grid clipboard event. Preserve upstream clipboard defaults and browser-only transport. Cover the represented single selected sheet, ordinary cell types and normal rectangular paste.
    - Out of scope: unrelated refactors not required for "Connect Calc Cut and same-workbook move paste".
  Plan: "Port CutToClip with a real clipboard document and ScUndoCut, then admit native move paste through clipboard copy and document/formula/token reference-update owners. Preserve existing copy semantics, use the source pool identity for same-workbook moves, collect old and new formula references in Undo/Redo storage and retain the Cut and Move history boundary. Route the native Cut slot and browser cut event with admission and stale-write checks. Cover ordinary data, formulas and represented cell attributes in single selected worksheets, including cross-sheet movement, protection, skipped stale operations and unchanged writer IO. Record explicit unsupported clipboard lanes and relevant evidence."
  Verify Steps: "Read native cut, paste, reference translation and undo at the pinned source. Run affected clipboard, formula-reference, history, editability and Detective tests with one worker. Cover successful and rejected Cut, valid native move in both directions across sheets, old/new relative and absolute references, stationary formulas referring to moved cells, Undo/Redo, asynchronous browser clipboard failure, tab/group limits, and regressions tdf150219 and tdf153790. Run Office types, scoped lint/format/JSDoc, file size, dependencies, routing, inventory and source provenance. Do not run the full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    Ported the pinned CutToClip, same-pool CopyBlockFromClip dispatch, token move update, and Cut/Paste undo paths for a single editable rectangular selection on one selected sheet. Cut writes the browser clipboard before deleting its source. Default paste uses the retained session identity, relocates cell formula references across sheets, keeps Detective operation anchors, and retains the source deletion and destination paste as independent history actions. Undo preserves changed formula positions, notes and the destination format list. The pinned tdf150219 and tdf153790 scenarios are exercised through actual browser grid events. CALC-909 records the preserved range-containment behavior for partially intersecting range references.

    Compatibility limits: the browser's plain-text-only fallback does not identify the original workbook, and unsupported lanes include grouped/disjoint or merged/matrix sources, nondefault Cut paste flags, transpose, and complete named/database/validation/drawing reference owners. Workbook persistence and recovery are outside this task.

    Evidence: targeted Calc clipboard, formula references, editability, history, conditional formatting and Detective tests with one worker (13 files, 118 tests); focused cut and Detective repeat (2 files, 9 tests). Office TypeScript, scoped ESLint, Prettier and JSDoc, dependency and authored file size checks, policy routing, Calc registry inventory and scoped source provenance and semantics. The full test suite was not run.
id_source: "generated"
---
## Summary

Connect Calc Cut and same-workbook move paste

Port native cut clipboard ownership, deletion history and supported same-workbook move paste with reference updates and undo. Bind Cut command and grid clipboard event. Preserve upstream clipboard defaults and browser-only transport. Cover the represented single selected sheet, ordinary cell types and normal rectangular paste.

## Scope

- In scope: Port native cut clipboard ownership, deletion history and supported same-workbook move paste with reference updates and undo. Bind Cut command and grid clipboard event. Preserve upstream clipboard defaults and browser-only transport. Cover the represented single selected sheet, ordinary cell types and normal rectangular paste.
- Out of scope: unrelated refactors not required for "Connect Calc Cut and same-workbook move paste".

## Plan

Port CutToClip with a real clipboard document and ScUndoCut, then admit native move paste through clipboard copy and document/formula/token reference-update owners. Preserve existing copy semantics, use the source pool identity for same-workbook moves, collect old and new formula references in Undo/Redo storage and retain the Cut and Move history boundary. Route the native Cut slot and browser cut event with admission and stale-write checks. Cover ordinary data, formulas and represented cell attributes in single selected worksheets, including cross-sheet movement, protection, skipped stale operations and unchanged writer IO. Record explicit unsupported clipboard lanes and relevant evidence.

## Verify Steps

Read native cut, paste, reference translation and undo at the pinned source. Run affected clipboard, formula-reference, history, editability and Detective tests with one worker. Cover successful and rejected Cut, valid native move in both directions across sheets, old/new relative and absolute references, stationary formulas referring to moved cells, Undo/Redo, asynchronous browser clipboard failure, tab/group limits, and regressions tdf150219 and tdf153790. Run Office types, scoped lint/format/JSDoc, file size, dependencies, routing, inventory and source provenance. Do not run the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

Ported the pinned CutToClip, same-pool CopyBlockFromClip dispatch, token move update, and Cut/Paste undo paths for a single editable rectangular selection on one selected sheet. Cut writes the browser clipboard before deleting its source. Default paste uses the retained session identity, relocates cell formula references across sheets, keeps Detective operation anchors, and retains the source deletion and destination paste as independent history actions. Undo preserves changed formula positions, notes and the destination format list. The pinned tdf150219 and tdf153790 scenarios are exercised through actual browser grid events. CALC-909 records the preserved range-containment behavior for partially intersecting range references.

Compatibility limits: the browser's plain-text-only fallback does not identify the original workbook, and unsupported lanes include grouped/disjoint or merged/matrix sources, nondefault Cut paste flags, transpose, and complete named/database/validation/drawing reference owners. Workbook persistence and recovery are outside this task.

Evidence: targeted Calc clipboard, formula references, editability, history, conditional formatting and Detective tests with one worker (13 files, 118 tests); focused cut and Detective repeat (2 files, 9 tests). Office TypeScript, scoped ESLint, Prettier and JSDoc, dependency and authored file size checks, policy routing, Calc registry inventory and scoped source provenance and semantics. The full test suite was not run.
