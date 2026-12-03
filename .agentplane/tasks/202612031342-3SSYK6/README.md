---
id: "202612031342-3SSYK6"
title: "Connect Calc linked sheet Update and Change Source"
result_summary: "Connected Calc linked-sheet Update and Change Source with results-only transfers and native refresh history."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202612031312-X009XR"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run focused Calc Links, linked sheet, ODS and clipboard tests, including tdf157897."
  - "Run office typecheck, scoped lint and formatting, JSDoc, boundaries, size and source provenance."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T13:42:41.510Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T13:53:41.213Z"
  updated_by: "CODER"
  note: "44 targeted Calc scenarios, the CALC-999 retest, and all scoped static and pinned provenance checks passed. Verified native linked-sheet Update, Change Source, history, and persistent settings."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T13:54:07.663Z"
  updated_by: "EVALUATOR"
  note: "The native linked-sheet Update and Change Source operations run through the actual workbook shell and file readers, with both modes, persistence and history verified."
  evaluated_sha: "2191385ce96cec06468c862c0a977897147799b5"
  blueprint_digest: "92d5de182010e39810a570a6008fa291cdae6ddee1e125d137c7c35e8f08679a"
  evidence_refs:
    - ".agentplane/tasks/202612031342-3SSYK6/README.md"
    - ".agentplane/tasks/202612031342-3SSYK6/quality/20261203-135407663-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612031342-3SSYK6/quality/20261203-135407663-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612031342-3SSYK6/quality/20261203-135407663-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612031342-3SSYK6/blueprint/resolved-snapshot.json"
    - "output/calc-next/refresh-final-tests.log"
    - "output/calc-next/refresh-print-retest.log"
    - "output/calc-next/refresh-provenance.log"
  findings:
    - "Mounted tests cover tdf157897, multiline value-link results, source mismatch, missing-sheet errors, undo and redo, and source metadata on export."
commit:
  hash: "2191385ce96cec06468c862c0a977897147799b5"
  message: "✨ 3SSYK6 calc: connect linked-sheet refresh and change source"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 44 affected Calc cases, native print-range history, static checks and pinned provenance."
events:
  -
    type: "status"
    at: "2026-12-03T13:42:53.588Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-03T13:53:41.213Z"
    author: "CODER"
    state: "ok"
    note: "44 targeted Calc scenarios, the CALC-999 retest, and all scoped static and pinned provenance checks passed. Verified native linked-sheet Update, Change Source, history, and persistent settings."
  -
    type: "status"
    at: "2026-12-03T13:55:19.526Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 44 affected Calc cases, native print-range history, static checks and pinned provenance."
doc_version: 3
doc_updated_at: "2026-12-03T13:55:19.527Z"
doc_updated_by: "CODER"
description: "Enable native linked-sheet actions in Edit Links, use browser-mediated source reopening, port original table-link refresh for both link modes, and record native refresh history and persisted changes."
sections:
  Summary: |-
    Connect Calc linked sheet Update and Change Source

    Enable native linked-sheet actions in Edit Links, use browser-mediated source reopening, port original table-link refresh for both link modes, and record native refresh history and persisted changes.
  Scope: |-
    - In scope: Enable native linked-sheet actions in Edit Links, use browser-mediated source reopening, port original table-link refresh for both link modes, and record native refresh history and persisted changes.
    - Out of scope: unrelated refactors not required for "Connect Calc linked sheet Update and Change Source".
  Plan: "Bind CUI Edit Links Update and Change Source controls for registered table links. Reopen authorized local files through the browser picker and existing detached native readers. Route on-call reload and source replacement through ScTableLink Refresh, preserve sheet identity, CSV automatic name admission and filter parameters, and support both original normal and results-only modes and missing-sheet messages. Record one native ScUndoRefreshLink per source file with deferred redo snapshots and update registered file records. Area-link structural refresh and automatic loading are independent owners."
  Verify Steps: |-
    1. Exercise Update and Modify in the real Edit Links dialog. Verify matching local file acquisition, cancellation, file/source identity, more than one sheet per client, visual state, and link metadata.
    2. Verify original ScTableLink refresh, normal and values-only transfer, missing-sheet behavior, geometry, protection and worksheet identity, undo/redo, and saved linked-sheet state. Exercise the original tdf157897 print-range fixture.
    3. Run focused Calc link, ODS, sheet import and transfer tests, office typecheck, scoped lint/format/JSDoc, module boundaries, authored size, and pinned provenance.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T13:53:41.213Z — VERIFY — ok

    By: CODER

    Note: 44 targeted Calc scenarios, the CALC-999 retest, and all scoped static and pinned provenance checks passed. Verified native linked-sheet Update, Change Source, history, and persistent settings.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T13:53:40.556Z, excerpt_hash=sha256:f3798810aba7e5c7a1894e34ad3b36bcb0b76b67e7e96c1a0f7199b503690432

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612031342-3SSYK6/blueprint/resolved-snapshot.json
    - old_digest: 92d5de182010e39810a570a6008fa291cdae6ddee1e125d137c7c35e8f08679a
    - current_digest: 92d5de182010e39810a570a6008fa291cdae6ddee1e125d137c7c35e8f08679a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612031342-3SSYK6

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612031342-3SSYK6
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
    - Command from apps/office: `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-links.test.tsx src/sc/browser/presentation/calc-sheet-insert.test.tsx src/sc/source/filter/xml/ods-sheet-links.test.ts src/sc/browser/presentation/calc-external-data.test.tsx src/sc/source/core/data/clipboard-copy.test.ts src/sc/source/core/data/clipboard-attribute-copy.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose`. Result pass. Evidence 44 cases in 6 affected modules, including actual Update and Modify on ODS sheets, source lookup failure, referenced value-link cells returning #N/A, multiline results-only transfer, grouped sheet updates, and link undo/redo and persistence.
    - Command from apps/office: `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-links.test.tsx -t 'modifies a linked source' --maxWorkers=1 --testTimeout=90000 --reporter=verbose`. Result pass. Evidence focused replay verifies the source-backed CALC-999 print-range behavior.
    - Commands `npm run typecheck --workspace @vite-office/office -- --incremental`, `npm run check:dependencies`, `npm run check:file-size`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass. Evidence 14 authored source files and 3,583 runtime modules in the boundary scan.
    - Commands `node_modules/.bin/tsx output/calc-next/refresh-provenance.ts` and `node_modules/.bin/tsx output/calc-next/refresh-semantics.ts`. Result pass. Evidence 13 modules and 29 resolved capability markers.
    - Browser refresh opens a fresh authorized local file with Browse. Changing one source preserves a portable relative filename. Changing a group can use the directory-relative filename supplied by the picker. The current operation affects sheet clients. Area-link resize and scheduled updates are separate operations.
id_source: "generated"
---
## Summary

Connect Calc linked sheet Update and Change Source

Enable native linked-sheet actions in Edit Links, use browser-mediated source reopening, port original table-link refresh for both link modes, and record native refresh history and persisted changes.

## Scope

- In scope: Enable native linked-sheet actions in Edit Links, use browser-mediated source reopening, port original table-link refresh for both link modes, and record native refresh history and persisted changes.
- Out of scope: unrelated refactors not required for "Connect Calc linked sheet Update and Change Source".

## Plan

Bind CUI Edit Links Update and Change Source controls for registered table links. Reopen authorized local files through the browser picker and existing detached native readers. Route on-call reload and source replacement through ScTableLink Refresh, preserve sheet identity, CSV automatic name admission and filter parameters, and support both original normal and results-only modes and missing-sheet messages. Record one native ScUndoRefreshLink per source file with deferred redo snapshots and update registered file records. Area-link structural refresh and automatic loading are independent owners.

## Verify Steps

1. Exercise Update and Modify in the real Edit Links dialog. Verify matching local file acquisition, cancellation, file/source identity, more than one sheet per client, visual state, and link metadata.
2. Verify original ScTableLink refresh, normal and values-only transfer, missing-sheet behavior, geometry, protection and worksheet identity, undo/redo, and saved linked-sheet state. Exercise the original tdf157897 print-range fixture.
3. Run focused Calc link, ODS, sheet import and transfer tests, office typecheck, scoped lint/format/JSDoc, module boundaries, authored size, and pinned provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T13:53:41.213Z — VERIFY — ok

By: CODER

Note: 44 targeted Calc scenarios, the CALC-999 retest, and all scoped static and pinned provenance checks passed. Verified native linked-sheet Update, Change Source, history, and persistent settings.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T13:53:40.556Z, excerpt_hash=sha256:f3798810aba7e5c7a1894e34ad3b36bcb0b76b67e7e96c1a0f7199b503690432

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612031342-3SSYK6/blueprint/resolved-snapshot.json
- old_digest: 92d5de182010e39810a570a6008fa291cdae6ddee1e125d137c7c35e8f08679a
- current_digest: 92d5de182010e39810a570a6008fa291cdae6ddee1e125d137c7c35e8f08679a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612031342-3SSYK6

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612031342-3SSYK6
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

- Command from apps/office: `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-links.test.tsx src/sc/browser/presentation/calc-sheet-insert.test.tsx src/sc/source/filter/xml/ods-sheet-links.test.ts src/sc/browser/presentation/calc-external-data.test.tsx src/sc/source/core/data/clipboard-copy.test.ts src/sc/source/core/data/clipboard-attribute-copy.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose`. Result pass. Evidence 44 cases in 6 affected modules, including actual Update and Modify on ODS sheets, source lookup failure, referenced value-link cells returning #N/A, multiline results-only transfer, grouped sheet updates, and link undo/redo and persistence.
- Command from apps/office: `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-links.test.tsx -t 'modifies a linked source' --maxWorkers=1 --testTimeout=90000 --reporter=verbose`. Result pass. Evidence focused replay verifies the source-backed CALC-999 print-range behavior.
- Commands `npm run typecheck --workspace @vite-office/office -- --incremental`, `npm run check:dependencies`, `npm run check:file-size`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass. Evidence 14 authored source files and 3,583 runtime modules in the boundary scan.
- Commands `node_modules/.bin/tsx output/calc-next/refresh-provenance.ts` and `node_modules/.bin/tsx output/calc-next/refresh-semantics.ts`. Result pass. Evidence 13 modules and 29 resolved capability markers.
- Browser refresh opens a fresh authorized local file with Browse. Changing one source preserves a portable relative filename. Changing a group can use the directory-relative filename supplied by the picker. The current operation affects sheet clients. Area-link resize and scheduled updates are separate operations.
