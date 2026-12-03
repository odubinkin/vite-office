---
id: "202612031018-GXF9J7"
title: "Connect the native Calc formula bar view and multiline editor"
result_summary: "Connected the native formula bar child and editor focus, remembered expansion and manual resizing, persisted view height, and multiline Calc cell and formula entry."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 8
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
  state: "ok"
  updated_at: "2026-12-03T10:34:40.791Z"
  updated_by: "CODER"
  note: "80 focused Calc tests passed across 13 files. Chromium validated original child visibility, keyboard focus and caret handoff, pointer resize and retained expansion, rich paragraphs and multiline formula evaluation. ODS and Worker signed-short view height, static checks and scoped provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T10:34:50.037Z"
  updated_by: "EVALUATOR"
  note: "Original formula bar slot state, editor switching, height and paragraph input are connected to production Calc owners."
  evaluated_sha: "17ac4cafde84314576bad1e2d5717962130c2814"
  blueprint_digest: "55932fd5f5869684cc788ac5190c9c14b3fc8f2496ee1a18343403cb83c63449"
  evidence_refs:
    - ".agentplane/tasks/202612031018-GXF9J7/README.md"
    - ".agentplane/tasks/202612031018-GXF9J7/quality/20261203-103450037-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612031018-GXF9J7/quality/20261203-103450037-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612031018-GXF9J7/quality/20261203-103450037-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612031018-GXF9J7/blueprint/resolved-snapshot.json"
    - "output/calc-next/GXF9J7-final-targeted.log"
    - "output/calc-next/GXF9J7-final-chromium.log"
    - "output/calc-next/GXF9J7-provenance.log"
  findings:
    - "Scoped Calc tests passed and Chromium confirmed native interaction after the stale selection regression was corrected."
commit:
  hash: "17ac4cafde84314576bad1e2d5717962130c2814"
  message: "✨ GXF9J7 calc: connect the native formula bar and multiline editing"
comments:
  -
    author: "CODER"
    body: "Start: connect native formula bar visibility, focus, height and multiline input."
  -
    author: "CODER"
    body: "Verified: 80 focused Calc tests, Chromium visibility, editor focus, caret, resize and multiline input, ODS and Worker height persistence, and static and provenance checks passed."
events:
  -
    type: "status"
    at: "2026-12-03T10:19:21.296Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native formula bar visibility, focus, height and multiline input."
  -
    type: "verify"
    at: "2026-12-03T10:34:40.791Z"
    author: "CODER"
    state: "ok"
    note: "80 focused Calc tests passed across 13 files. Chromium validated original child visibility, keyboard focus and caret handoff, pointer resize and retained expansion, rich paragraphs and multiline formula evaluation. ODS and Worker signed-short view height, static checks and scoped provenance passed."
  -
    type: "status"
    at: "2026-12-03T10:36:01.292Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 80 focused Calc tests, Chromium visibility, editor focus, caret, resize and multiline input, ODS and Worker height persistence, and static and provenance checks passed."
doc_version: 3
doc_updated_at: "2026-12-03T10:36:01.293Z"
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
    ### 2026-12-03T10:34:40.791Z — VERIFY — ok

    By: CODER

    Note: 80 focused Calc tests passed across 13 files. Chromium validated original child visibility, keyboard focus and caret handoff, pointer resize and retained expansion, rich paragraphs and multiline formula evaluation. ODS and Worker signed-short view height, static checks and scoped provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T10:34:40.174Z, excerpt_hash=sha256:1caef328e3fe2347d08bd0dd91bb7c10cb90db1dd574891f159f12ab109a072a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612031018-GXF9J7/blueprint/resolved-snapshot.json
    - old_digest: 55932fd5f5869684cc788ac5190c9c14b3fc8f2496ee1a18343403cb83c63449
    - current_digest: 55932fd5f5869684cc788ac5190c9c14b3fc8f2496ee1a18343403cb83c63449
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612031018-GXF9J7

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612031018-GXF9J7
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-{input-mode,edit-clipboard,pointer-selection,presenters,workbench,autoinput,formula-autoinput,formula-pointing,matrix-entry,recalculation,sheet-protection}.test.tsx src/sc/source/ui/view/viewdata.settings.test.ts src/sc/source/filter/xml/ods-document-configuration.test.ts --testTimeout=90000 --maxWorkers=1 --reporter=verbose` from `apps/office`. Result pass. Evidence 80 tests in 13 Calc files, including tdf67346 copy, paste and undo, tdf142031 completion, tdf131326 recalculation, rich paragraph input, modifier Enter for formulas, checked frame visibility and the signed-short ODS and Worker round trip.
    - Command `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort` plus Chromium keyboard, pointer and menu checks. Result pass. Evidence the View menu hides and restores the formula bar, Ctrl+Shift+F2 restores TOP editing at the end of the draft, hiding TOP preserves the inline caret and draft, and the same browser textarea grows from six to eight lines with a captured pointer and restores the last height. A two-paragraph cell retained its text and a multiline formula evaluated to 3.
    - Command `npm run typecheck --workspace @vite-office/office -- --incremental` with scoped ESLint, Prettier, JSDoc, module boundaries, authored file size, runtime semantics, source provenance and `git diff --check`. Result pass. Evidence 20 checked authored paths, 16 matching source provenance records and 36 resolved capability markers.
    - The pinned tdf54197 case requires the Fill Down slot, which is outside this formula-bar task. Carry the original input-line refresh assertion with the Fill Down implementation. Top-view paste keeps the upstream single-line paste policy. Modifier Enter supplies actual paragraphs.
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
### 2026-12-03T10:34:40.791Z — VERIFY — ok

By: CODER

Note: 80 focused Calc tests passed across 13 files. Chromium validated original child visibility, keyboard focus and caret handoff, pointer resize and retained expansion, rich paragraphs and multiline formula evaluation. ODS and Worker signed-short view height, static checks and scoped provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T10:34:40.174Z, excerpt_hash=sha256:1caef328e3fe2347d08bd0dd91bb7c10cb90db1dd574891f159f12ab109a072a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612031018-GXF9J7/blueprint/resolved-snapshot.json
- old_digest: 55932fd5f5869684cc788ac5190c9c14b3fc8f2496ee1a18343403cb83c63449
- current_digest: 55932fd5f5869684cc788ac5190c9c14b3fc8f2496ee1a18343403cb83c63449
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612031018-GXF9J7

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612031018-GXF9J7
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-{input-mode,edit-clipboard,pointer-selection,presenters,workbench,autoinput,formula-autoinput,formula-pointing,matrix-entry,recalculation,sheet-protection}.test.tsx src/sc/source/ui/view/viewdata.settings.test.ts src/sc/source/filter/xml/ods-document-configuration.test.ts --testTimeout=90000 --maxWorkers=1 --reporter=verbose` from `apps/office`. Result pass. Evidence 80 tests in 13 Calc files, including tdf67346 copy, paste and undo, tdf142031 completion, tdf131326 recalculation, rich paragraph input, modifier Enter for formulas, checked frame visibility and the signed-short ODS and Worker round trip.
- Command `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort` plus Chromium keyboard, pointer and menu checks. Result pass. Evidence the View menu hides and restores the formula bar, Ctrl+Shift+F2 restores TOP editing at the end of the draft, hiding TOP preserves the inline caret and draft, and the same browser textarea grows from six to eight lines with a captured pointer and restores the last height. A two-paragraph cell retained its text and a multiline formula evaluated to 3.
- Command `npm run typecheck --workspace @vite-office/office -- --incremental` with scoped ESLint, Prettier, JSDoc, module boundaries, authored file size, runtime semantics, source provenance and `git diff --check`. Result pass. Evidence 20 checked authored paths, 16 matching source provenance records and 36 resolved capability markers.
- The pinned tdf54197 case requires the Fill Down slot, which is outside this formula-bar task. Carry the original input-line refresh assertion with the Fill Down implementation. Top-view paste keeps the upstream single-line paste policy. Modifier Enter supplies actual paragraphs.
