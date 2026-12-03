---
id: "202612031312-X009XR"
title: "Connect Calc Insert Sheet From File and linked sheet import"
result_summary: "Connected Calc Insert Sheet From File, sheet transfer, original import undo and redo, and persistent native sheet links."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202612031246-2ASG80"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run affected Calc Insert Sheet, sheet import, formula reference, ODS and Worker tests."
  - "Run office typecheck, scoped ESLint, Prettier, JSDoc, source provenance, size and dependency checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T13:12:29.622Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T13:39:12.742Z"
  updated_by: "CODER"
  note: "37 distinct affected Calc cases passed across the full targeted run and final retest. Verified native file insertion, sheet transfer with formulas and source caches, history, unlink, ODS and Worker state. Static checks and pinned provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T13:39:33.647Z"
  updated_by: "EVALUATOR"
  note: "The native file dialog and sheet transfer are exercised with real source sheets, named and external formulas, link persistence, and original undo and redo behavior."
  evaluated_sha: "30d0268743a23a7983505b2a2a61fb47d4093c0a"
  blueprint_digest: "d82a50facb6620f1461bd32c89617f3917f490437a2779e093e9d87bfafa3a07"
  evidence_refs:
    - ".agentplane/tasks/202612031312-X009XR/README.md"
    - ".agentplane/tasks/202612031312-X009XR/quality/20261203-133933647-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612031312-X009XR/quality/20261203-133933647-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612031312-X009XR/quality/20261203-133933647-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612031312-X009XR/blueprint/resolved-snapshot.json"
    - "output/calc-next/sheet-source-targeted.log"
    - "output/calc-next/sheet-source-final-retest.log"
    - "output/calc-next/sheet-source-provenance.log"
  findings:
    - "Mounted import preserves selected sheet order and the source formula and geometry owners. The tdf157897 transfer regression verifies repeat print ranges."
commit:
  hash: "30d0268743a23a7983505b2a2a61fb47d4093c0a"
  message: "✨ X009XR calc: connect native sheet import and linked sheets"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 37 distinct affected Calc cases, static checks and pinned source provenance."
events:
  -
    type: "status"
    at: "2026-12-03T13:12:39.695Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-03T13:39:12.742Z"
    author: "CODER"
    state: "ok"
    note: "37 distinct affected Calc cases passed across the full targeted run and final retest. Verified native file insertion, sheet transfer with formulas and source caches, history, unlink, ODS and Worker state. Static checks and pinned provenance passed."
  -
    type: "status"
    at: "2026-12-03T13:40:31.663Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 37 distinct affected Calc cases, static checks and pinned source provenance."
doc_version: 3
doc_updated_at: "2026-12-03T13:40:31.664Z"
doc_updated_by: "CODER"
description: "Connect the native Insert Sheet From File slot and dialog branch, detached file loading, cross-document sheet payload and source links, and native import history."
sections:
  Summary: |-
    Connect Calc Insert Sheet From File and linked sheet import

    Connect the native Insert Sheet From File slot and dialog branch, detached file loading, cross-document sheet payload and source links, and native import history.
  Scope: |-
    - In scope: Connect the native Insert Sheet From File slot and dialog branch, detached file loading, cross-document sheet payload and source links, and native import history.
    - Out of scope: unrelated refactors not required for "Connect Calc Insert Sheet From File and linked sheet import".
  Plan: "Connect FID_INS_TABLE_EXT and ScInsertTableDlg file mode beside the existing blank-sheet controls. Share detached ODS, XLSX and CSV loading with External Data. Port ScViewFunc::ImportTables and ScDocument::TransferTab at their native boundaries using the existing table copy, format exchange, reference, geometry, and link metadata owners. Support source-order multi-sheet import, optional link registration, and ScUndoImportTab. Reuse existing browser storage contracts and verify source references, dialog behavior and history against pinned sources. Repeated linked-source refresh requires a separate source update operation."
  Verify Steps: |-
    1. Exercise Insert Sheet and Insert Sheet From File through mounted Calc with a local spreadsheet, including browse, default state, source order, multiple selected sheets, position, name collisions, and cancellation. Check protection and sheet limits at dispatch.
    2. Verify the native transfer owner on real documents, including cell values and formulas, portable references and names, attributes and number formats, sheet geometry, selected source link metadata, original import history, and ODS and Worker round trips.
    3. Run focused Calc tests for the changed modules, office typecheck, scoped lint, formatting and JSDoc, authored size, module boundaries, and pinned source provenance.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T13:39:12.742Z — VERIFY — ok

    By: CODER

    Note: 37 distinct affected Calc cases passed across the full targeted run and final retest. Verified native file insertion, sheet transfer with formulas and source caches, history, unlink, ODS and Worker state. Static checks and pinned provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T13:39:12.119Z, excerpt_hash=sha256:7539b1bedafc78e83ebddbab0deb338735704bb9df2ecf7033d8c18896705044

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612031312-X009XR/blueprint/resolved-snapshot.json
    - old_digest: d82a50facb6620f1461bd32c89617f3917f490437a2779e093e9d87bfafa3a07
    - current_digest: d82a50facb6620f1461bd32c89617f3917f490437a2779e093e9d87bfafa3a07
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612031312-X009XR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612031312-X009XR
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
    - Command from apps/office: `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-sheet-insert.test.tsx src/sc/browser/presentation/calc-workbook-protection.test.tsx src/sc/browser/presentation/calc-links.test.tsx src/sc/source/filter/xml/ods-sheet-links.test.ts src/sc/source/core/data/clipboard-copy.test.ts src/sc/browser/presentation/calc-external-data.test.tsx src/sc/source/core/tool/external-reference-formula.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose`. Result pass. Evidence 36 affected cases across 7 modules.
    - Command from apps/office: `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-sheet-insert.test.tsx src/sc/source/filter/xml/ods-sheet-links.test.ts src/sc/source/core/tool/external-reference-formula.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose`. Result pass. Evidence 12 cases in the final rerun. Scope final mounted import, linked-sheet and external operand cases, including the pinned tdf157897 repeat-transfer print range. The mounted test covers source order, relative, named and external references, geometry, source links in ODS/Worker, confirmed unlink, undo and redo.
    - Command `npm run typecheck --workspace @vite-office/office -- --incremental` and scoped ESLint, Prettier, JSDoc, authored size, module boundaries and `git diff --check`. Result pass. Evidence 23 authored paths and 3,580 runtime sources.
    - Commands `node_modules/.bin/tsx output/calc-next/sheet-source-provenance.ts` and `node_modules/.bin/tsx output/calc-next/sheet-source-semantics.ts`. Result pass. Evidence 20 modules and 43 resolved capability markers.
    - A base comparison reproduced the old external concatenation test's expectation mismatch. The pinned contextual matrix string overload formats the numeric first element. Corrected the test and CALC-748 description after checking the overload called by the interpreter.
    - CALC-998 documents the source link descriptor omitted by native import redo. The implementation follows the original redo behavior. Browser file acquisition uses Browse to gain file access and stores a portable relative filename. Repeated source-file refresh is outside this import slice.
id_source: "generated"
---
## Summary

Connect Calc Insert Sheet From File and linked sheet import

Connect the native Insert Sheet From File slot and dialog branch, detached file loading, cross-document sheet payload and source links, and native import history.

## Scope

- In scope: Connect the native Insert Sheet From File slot and dialog branch, detached file loading, cross-document sheet payload and source links, and native import history.
- Out of scope: unrelated refactors not required for "Connect Calc Insert Sheet From File and linked sheet import".

## Plan

Connect FID_INS_TABLE_EXT and ScInsertTableDlg file mode beside the existing blank-sheet controls. Share detached ODS, XLSX and CSV loading with External Data. Port ScViewFunc::ImportTables and ScDocument::TransferTab at their native boundaries using the existing table copy, format exchange, reference, geometry, and link metadata owners. Support source-order multi-sheet import, optional link registration, and ScUndoImportTab. Reuse existing browser storage contracts and verify source references, dialog behavior and history against pinned sources. Repeated linked-source refresh requires a separate source update operation.

## Verify Steps

1. Exercise Insert Sheet and Insert Sheet From File through mounted Calc with a local spreadsheet, including browse, default state, source order, multiple selected sheets, position, name collisions, and cancellation. Check protection and sheet limits at dispatch.
2. Verify the native transfer owner on real documents, including cell values and formulas, portable references and names, attributes and number formats, sheet geometry, selected source link metadata, original import history, and ODS and Worker round trips.
3. Run focused Calc tests for the changed modules, office typecheck, scoped lint, formatting and JSDoc, authored size, module boundaries, and pinned source provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T13:39:12.742Z — VERIFY — ok

By: CODER

Note: 37 distinct affected Calc cases passed across the full targeted run and final retest. Verified native file insertion, sheet transfer with formulas and source caches, history, unlink, ODS and Worker state. Static checks and pinned provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T13:39:12.119Z, excerpt_hash=sha256:7539b1bedafc78e83ebddbab0deb338735704bb9df2ecf7033d8c18896705044

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612031312-X009XR/blueprint/resolved-snapshot.json
- old_digest: d82a50facb6620f1461bd32c89617f3917f490437a2779e093e9d87bfafa3a07
- current_digest: d82a50facb6620f1461bd32c89617f3917f490437a2779e093e9d87bfafa3a07
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612031312-X009XR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612031312-X009XR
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

- Command from apps/office: `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-sheet-insert.test.tsx src/sc/browser/presentation/calc-workbook-protection.test.tsx src/sc/browser/presentation/calc-links.test.tsx src/sc/source/filter/xml/ods-sheet-links.test.ts src/sc/source/core/data/clipboard-copy.test.ts src/sc/browser/presentation/calc-external-data.test.tsx src/sc/source/core/tool/external-reference-formula.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose`. Result pass. Evidence 36 affected cases across 7 modules.
- Command from apps/office: `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-sheet-insert.test.tsx src/sc/source/filter/xml/ods-sheet-links.test.ts src/sc/source/core/tool/external-reference-formula.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose`. Result pass. Evidence 12 cases in the final rerun. Scope final mounted import, linked-sheet and external operand cases, including the pinned tdf157897 repeat-transfer print range. The mounted test covers source order, relative, named and external references, geometry, source links in ODS/Worker, confirmed unlink, undo and redo.
- Command `npm run typecheck --workspace @vite-office/office -- --incremental` and scoped ESLint, Prettier, JSDoc, authored size, module boundaries and `git diff --check`. Result pass. Evidence 23 authored paths and 3,580 runtime sources.
- Commands `node_modules/.bin/tsx output/calc-next/sheet-source-provenance.ts` and `node_modules/.bin/tsx output/calc-next/sheet-source-semantics.ts`. Result pass. Evidence 20 modules and 43 resolved capability markers.
- A base comparison reproduced the old external concatenation test's expectation mismatch. The pinned contextual matrix string overload formats the numeric first element. Corrected the test and CALC-748 description after checking the overload called by the interpreter.
- CALC-998 documents the source link descriptor omitted by native import redo. The implementation follows the original redo behavior. Browser file acquisition uses Browse to gain file access and stores a portable relative filename. Repeated source-file refresh is outside this import slice.
