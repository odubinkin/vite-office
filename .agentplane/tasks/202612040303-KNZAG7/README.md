---
id: "202612040303-KNZAG7"
title: "Enable native Calc Paste Special shift-cell modes"
result_summary: "connected Calc Paste Special Down and Right to structural shifts, clipboard and history"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 11
origin:
  system: "manual"
depends_on:
  - "202612040246-GFGC6A"
tags:
  - "calc"
  - "clipboard"
  - "structural-editing"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T03:04:44.236Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T03:18:40.345Z"
  updated_by: "CODER"
  note: "126 tests across 14 targeted Calc suites passed, including eight shift cases and the pinned tdf65856 and tdf69750 fixtures. Typecheck, pinned resources, scoped lint, format, JSDoc, boundaries, file size, provenance and diff checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T03:18:41.805Z"
  updated_by: "EVALUATOR"
  note: "Native Paste Special Down and Right, MoveMode, original regression fixtures, combined native history and owned clipboard Repeat verified."
  evaluated_sha: "e7b52a3b008ce73144862d9d09fe5b7b234c8c87"
  blueprint_digest: "2c8d96b60c96762ada943d53ab5fdb5404d5c7b517a2cdc2726b7c00536795e3"
  evidence_refs:
    - ".agentplane/tasks/202612040303-KNZAG7/README.md"
    - ".agentplane/tasks/202612040303-KNZAG7/quality/20261204-031841805-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040303-KNZAG7/quality/20261204-031841805-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040303-KNZAG7/quality/20261204-031841805-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040303-KNZAG7/blueprint/resolved-snapshot.json"
    - "output/calc-next/pasteshift-final-calc.log"
    - "output/calc-next/pasteshift-provenance.log"
  findings:
    - "126 targeted tests pass. Source graph and capability evidence resolve original dialog options, move admission, clipboard order and retained repeat behavior. CALC-1017 and CALC-1018 are recorded together with their preserving tests."
commit:
  hash: "e7b52a3b008ce73144862d9d09fe5b7b234c8c87"
  message: "✨ KNZAG7 calc: enable native Paste Special cell shifts"
comments:
  -
    author: "CODER"
    body: "Start: connect original Paste Special shift choices and bounded clipboard insertion with native combined history."
  -
    author: "CODER"
    body: "Verified: original Paste Special shift controls, typed MoveMode, retained clipboard repeat and native compound history across 126 targeted tests."
events:
  -
    type: "status"
    at: "2026-12-04T03:05:15.255Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect original Paste Special shift choices and bounded clipboard insertion with native combined history."
  -
    type: "verify"
    at: "2026-12-04T03:18:40.345Z"
    author: "CODER"
    state: "ok"
    note: "126 tests across 14 targeted Calc suites passed, including eight shift cases and the pinned tdf65856 and tdf69750 fixtures. Typecheck, pinned resources, scoped lint, format, JSDoc, boundaries, file size, provenance and diff checks passed."
  -
    type: "status"
    at: "2026-12-04T03:20:11.608Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: original Paste Special shift controls, typed MoveMode, retained clipboard repeat and native compound history across 126 targeted tests."
doc_version: 3
doc_updated_at: "2026-12-04T03:20:11.609Z"
doc_updated_by: "CODER"
description: "Connect the original Paste Special Down and Right shift modes to the existing browser dialog, clipboard transfer and structural document operations with native eligibility and combined undo."
sections:
  Summary: |-
    Enable native Calc Paste Special shift-cell modes

    Connect the original Paste Special Down and Right shift modes to the existing browser dialog, clipboard transfer and structural document operations with native eligibility and combined undo.
  Scope: "Enable source Paste Special Down and Right for native owned cell clips. Preserve original per-mode availability, remembered choice and preset reset. Route insertion and paste through common sheet and clipboard owners with one history action and original reference, transpose, protection and cut rules. Keep established browser file transport and DDE link policy."
  Plan: "Trace the pinned source dialog state, slot conditions, clipping and structural/clipboard history. Enable the original radio controls with native edge admission and destruction-time settings. Apply the native bounded structural mode before pasting through the existing clip owner and integrate history and repeat with actual clipboard state. Add source-guided targeted regressions and run the declared checks."
  Verify Steps: "1. Exercise focused browser and model regressions for both shift directions, original capacity and intersecting cut restrictions, preset/cancel state, marked or filtered geometry, combined Undo and Redo, clipboard references and transpose. 2. Rerun affected clipboard, multi-range, structural and modal contracts. 3. Verify typecheck, pinned resources, scoped lint, Prettier, JSDoc, size, boundaries, provenance and diff."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T03:18:40.345Z — VERIFY — ok

    By: CODER

    Note: 126 tests across 14 targeted Calc suites passed, including eight shift cases and the pinned tdf65856 and tdf69750 fixtures. Typecheck, pinned resources, scoped lint, format, JSDoc, boundaries, file size, provenance and diff checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T03:18:39.478Z, excerpt_hash=sha256:8bc683770338a9b77ad7f51e91bc7a5ec5fffd055fe2add0a6df05b2825772cb

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040303-KNZAG7/blueprint/resolved-snapshot.json
    - old_digest: 2c8d96b60c96762ada943d53ab5fdb5404d5c7b517a2cdc2726b7c00536795e3
    - current_digest: 2c8d96b60c96762ada943d53ab5fdb5404d5c7b517a2cdc2726b7c00536795e3
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040303-KNZAG7

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040303-KNZAG7
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the implementation commit to restore overwrite-only Paste Special. Both structural cell shifts and regular paste remain independently testable. No file migration or publication is involved."
  Findings: |-
    Paste Special now enables the original Don't shift, Down and Right radios according to the active workbook, clipboard and native cut/edge checks. Presets clear the cell move option. The existing workbench records the move choice across accept and cancel. The original Insert Contents slot accepts typed Flags, arithmetic and boolean options, and MoveMode for the represented directions.

    The clipboard owner prepares the selected rectangle and routes bounded insertion to ScDocFunc before copying cells. The existing Sfx list action retains the two native phases as one history item whereas the desktop source attaches ScUndoPaste to the insertion action. Undo and redo run the phases in inverse and original order, and the Repeat slot applies the retained paste options to the currently owned clipboard. The browser clipboard path now lives in a dedicated file with the original asynchronous replacement and larger-source warning flow.

    CALC-1017 records the same-coordinate cut overlap check on different worksheets. CALC-1018 records the use of untransposed width and height for dialog sensitivity. Both checks follow the pinned source. The tdf65856 and tdf69750 ports load the original ODS fixtures and assert original values, shifted formula representations and remembered Right state. Eight focused tests cover those cases and native typed moves, repeat, admission and compound undo and redo.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-paste-shift calc-cell-clipboard calc-arithmetic-paste calc-paste-link calc-disjoint-copy calc-disjoint-paste calc-filtered-clipboard calc-merged-clipboard calc-matrix-clipboard calc-clipboard-text-import calc-edit-clipboard calc-cell-shift-dialog clipboard-undo-copy document.reference-shift`.
    - Result: pass.
    - Evidence: 126 tests in 14 affected files in `output/calc-next/pasteshift-final-calc.log`.
    - Scope: native cell, filtered, disjoint, matrix, arithmetic, reference and edit clipboard, text import, structural movement and scoped history.

    - Command: `npm run typecheck`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, scoped ESLint, Prettier, JSDoc, runtime and source provenance, and `git diff --check`.
    - Result: pass.
    - Evidence: `output/calc-next/pasteshift-{typecheck,resources,boundaries,size,lint,format-final,jsdoc,provenance}.log`; 13 runtime records and five capability records resolve 165 markers with zero semantic violations. Pinned graph matches are in `output/calc-next/pasteshift-upstream-graph.log`.
    - Scope: affected authored sources, active runtime and provenance records, native resource generation and fixed-size modules.

    Desktop drawings, DDE connections and live Change Tracking retain their separate source owners. Only targeted suites ran.
id_source: "generated"
---
## Summary

Enable native Calc Paste Special shift-cell modes

Connect the original Paste Special Down and Right shift modes to the existing browser dialog, clipboard transfer and structural document operations with native eligibility and combined undo.

## Scope

Enable source Paste Special Down and Right for native owned cell clips. Preserve original per-mode availability, remembered choice and preset reset. Route insertion and paste through common sheet and clipboard owners with one history action and original reference, transpose, protection and cut rules. Keep established browser file transport and DDE link policy.

## Plan

Trace the pinned source dialog state, slot conditions, clipping and structural/clipboard history. Enable the original radio controls with native edge admission and destruction-time settings. Apply the native bounded structural mode before pasting through the existing clip owner and integrate history and repeat with actual clipboard state. Add source-guided targeted regressions and run the declared checks.

## Verify Steps

1. Exercise focused browser and model regressions for both shift directions, original capacity and intersecting cut restrictions, preset/cancel state, marked or filtered geometry, combined Undo and Redo, clipboard references and transpose. 2. Rerun affected clipboard, multi-range, structural and modal contracts. 3. Verify typecheck, pinned resources, scoped lint, Prettier, JSDoc, size, boundaries, provenance and diff.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T03:18:40.345Z — VERIFY — ok

By: CODER

Note: 126 tests across 14 targeted Calc suites passed, including eight shift cases and the pinned tdf65856 and tdf69750 fixtures. Typecheck, pinned resources, scoped lint, format, JSDoc, boundaries, file size, provenance and diff checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T03:18:39.478Z, excerpt_hash=sha256:8bc683770338a9b77ad7f51e91bc7a5ec5fffd055fe2add0a6df05b2825772cb

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040303-KNZAG7/blueprint/resolved-snapshot.json
- old_digest: 2c8d96b60c96762ada943d53ab5fdb5404d5c7b517a2cdc2726b7c00536795e3
- current_digest: 2c8d96b60c96762ada943d53ab5fdb5404d5c7b517a2cdc2726b7c00536795e3
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040303-KNZAG7

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040303-KNZAG7
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the implementation commit to restore overwrite-only Paste Special. Both structural cell shifts and regular paste remain independently testable. No file migration or publication is involved.

## Findings

Paste Special now enables the original Don't shift, Down and Right radios according to the active workbook, clipboard and native cut/edge checks. Presets clear the cell move option. The existing workbench records the move choice across accept and cancel. The original Insert Contents slot accepts typed Flags, arithmetic and boolean options, and MoveMode for the represented directions.

The clipboard owner prepares the selected rectangle and routes bounded insertion to ScDocFunc before copying cells. The existing Sfx list action retains the two native phases as one history item whereas the desktop source attaches ScUndoPaste to the insertion action. Undo and redo run the phases in inverse and original order, and the Repeat slot applies the retained paste options to the currently owned clipboard. The browser clipboard path now lives in a dedicated file with the original asynchronous replacement and larger-source warning flow.

CALC-1017 records the same-coordinate cut overlap check on different worksheets. CALC-1018 records the use of untransposed width and height for dialog sensitivity. Both checks follow the pinned source. The tdf65856 and tdf69750 ports load the original ODS fixtures and assert original values, shifted formula representations and remembered Right state. Eight focused tests cover those cases and native typed moves, repeat, admission and compound undo and redo.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-paste-shift calc-cell-clipboard calc-arithmetic-paste calc-paste-link calc-disjoint-copy calc-disjoint-paste calc-filtered-clipboard calc-merged-clipboard calc-matrix-clipboard calc-clipboard-text-import calc-edit-clipboard calc-cell-shift-dialog clipboard-undo-copy document.reference-shift`.
- Result: pass.
- Evidence: 126 tests in 14 affected files in `output/calc-next/pasteshift-final-calc.log`.
- Scope: native cell, filtered, disjoint, matrix, arithmetic, reference and edit clipboard, text import, structural movement and scoped history.

- Command: `npm run typecheck`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, scoped ESLint, Prettier, JSDoc, runtime and source provenance, and `git diff --check`.
- Result: pass.
- Evidence: `output/calc-next/pasteshift-{typecheck,resources,boundaries,size,lint,format-final,jsdoc,provenance}.log`; 13 runtime records and five capability records resolve 165 markers with zero semantic violations. Pinned graph matches are in `output/calc-next/pasteshift-upstream-graph.log`.
- Scope: affected authored sources, active runtime and provenance records, native resource generation and fixed-size modules.

Desktop drawings, DDE connections and live Change Tracking retain their separate source owners. Only targeted suites ran.
