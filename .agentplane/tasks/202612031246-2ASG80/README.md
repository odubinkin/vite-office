---
id: "202612031246-2ASG80"
title: "Connect Calc External Data insertion to native area links"
result_summary: "Connected Calc External Data insertion, clipboard format migration and persistable native area links."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202612031228-RMXR8Z"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run office typecheck, scoped formatting, documentation, lint, source provenance and module boundary checks."
  - "Run targeted mounted External Data and existing Links tests plus native clipboard, Worker and ODS coverage."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T12:47:34.170Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T13:08:16.528Z"
  updated_by: "CODER"
  note: "53 targeted Calc tests and 32 shared formatter tests passed. Verified native External Data insertion, numeric formats, history and persistence. Typecheck, formatting, lint, JSDoc, module boundaries, authored size and pinned provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T13:08:36.850Z"
  updated_by: "EVALUATOR"
  note: "The approved initial area-link insertion slice is exercised through the native slot, source readers, cross-workbook clipboard and independent history."
  evaluated_sha: "389862ad00154421f63ce2b1ea6bc8f759001790"
  blueprint_digest: "5e2c034b375745ec53257621fc93d5252c91f712591180d618e27036df3c2e35"
  evidence_refs:
    - ".agentplane/tasks/202612031246-2ASG80/README.md"
    - ".agentplane/tasks/202612031246-2ASG80/quality/20261203-130836850-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612031246-2ASG80/quality/20261203-130836850-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612031246-2ASG80/quality/20261203-130836850-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612031246-2ASG80/blueprint/resolved-snapshot.json"
    - "output/calc-next/area-source-targeted.log"
    - "output/calc-next/area-source-shared-tests.log"
    - "output/calc-next/area-source-provenance.log"
  findings:
    - "Mounted regressions verify all three file types, named and CSV source selection, number format collisions and original clipboard and link persistence."
commit:
  hash: "389862ad00154421f63ce2b1ea6bc8f759001790"
  message: "✨ 2ASG80 calc: connect native External Data insertion"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 53 targeted Calc and 32 shared formatter tests, static checks and pinned provenance."
events:
  -
    type: "status"
    at: "2026-12-03T12:47:56.940Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-03T13:08:16.528Z"
    author: "CODER"
    state: "ok"
    note: "53 targeted Calc tests and 32 shared formatter tests passed. Verified native External Data insertion, numeric formats, history and persistence. Typecheck, formatting, lint, JSDoc, module boundaries, authored size and pinned provenance passed."
  -
    type: "status"
    at: "2026-12-03T13:09:51.589Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 53 targeted Calc and 32 shared formatter tests, static checks and pinned provenance."
doc_version: 3
doc_updated_at: "2026-12-03T13:09:51.589Z"
doc_updated_by: "CODER"
description: "Port the External Data dialog, detached local ODS XLSX and CSV source loading, native source range discovery and resolution, first link insertion without cell shifts, clipboard data and attribute transfer, and separate native insertion and update history."
sections:
  Summary: |-
    Connect Calc External Data insertion to native area links

    Port the External Data dialog, detached local ODS XLSX and CSV source loading, native source range discovery and resolution, first link insertion without cell shifts, clipboard data and attribute transfer, and separate native insertion and update history.
  Scope: |-
    - In scope: Port the External Data dialog, detached local ODS XLSX and CSV source loading, native source range discovery and resolution, first link insertion without cell shifts, clipboard data and attribute transfer, and separate native insertion and update history.
    - Out of scope: unrelated refactors not required for "Connect Calc External Data insertion to native area links".
  Plan: "Connect original SID_EXTERNAL_SOURCE, ScLinkedAreaDlg and the native first-insertion path for cursor and equal-size destinations. Borrow a detached source ScDocShell and file picker for ODS, XLSX, and CSV. Preserve native ordered names, database ranges and CSV_all, resolve selection to placed rectangles separated by one blank row, and reuse source clipboard data and attributes. Port initial registration and fixed-geometry metadata/data history into the original area-link ownership, with ODS and Worker persistence. Structural range resizing, repeated source refresh and interval scheduling remain separate native operations."
  Verify Steps: |-
    1. Exercise External Data through its native worksheet slot in mounted Calc. Verify Browse, source discovery in native order, range selection, cancellation and errors, and changed sheet content.
    2. Verify initial area-link insertion and population, selected source ordering, separator rows, original data and attributes, link registration and independent undo/redo. Check ODS and Worker state with existing links.
    3. Run focused Calc source, clipboard and Links tests. Run office typecheck, scoped lint, formatting and JSDoc, module boundaries, size and provenance checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T13:08:16.528Z — VERIFY — ok

    By: CODER

    Note: 53 targeted Calc tests and 32 shared formatter tests passed. Verified native External Data insertion, numeric formats, history and persistence. Typecheck, formatting, lint, JSDoc, module boundaries, authored size and pinned provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T13:08:15.783Z, excerpt_hash=sha256:946e18b311cf40893f8da485087e6a8b4c2976bfde77bca245d874059527dc3b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612031246-2ASG80/blueprint/resolved-snapshot.json
    - old_digest: 5e2c034b375745ec53257621fc93d5252c91f712591180d618e27036df3c2e35
    - current_digest: 5e2c034b375745ec53257621fc93d5252c91f712591180d618e27036df3c2e35
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612031246-2ASG80

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612031246-2ASG80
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
    - Command `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-external-data.test.tsx src/sc/browser/presentation/calc-links.test.tsx src/sc/source/filter/xml/ods-area-links.test.ts src/sc/source/core/data/clipboard-copy.test.ts src/sc/source/core/data/clipboard-attribute-copy.test.ts src/sc/source/core/data/clipboard-context.test.ts src/sc/source/ui/view/paste-block.test.ts src/sc/source/ui/docshell/docsh.csv-encoding.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose` from `apps/office`. Result pass. Evidence 53 Calc cases including actual ODS, XLSX and CSV selection, native CSV regression tdf114995, ordered names, separator row, custom number format key conflict, independent data and registration history, and ODS and Worker state.
    - Command `../../node_modules/.bin/vitest run --config vitest.shared.config.ts src/svl/source/numbers/zforlist.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose` from `apps/office`. Result pass. Evidence 32 shared formatter cases.
    - Commands `npm run typecheck --workspace @vite-office/office -- --incremental`, `npm run check:dependencies`, `npm run check:file-size`, scoped ESLint, Prettier, JSDoc, and `git diff --check`. Result pass. Evidence 22 authored source paths and 3,571 scanned runtime sources.
    - Commands `node_modules/.bin/tsx output/calc-next/area-source-provenance.ts` and `node_modules/.bin/tsx output/calc-next/area-source-semantics.ts`. Result pass. Evidence 18 scoped provenance modules and 38 resolved capability markers.
    - Browser file acquisition preserves a relative filename. External Data supports initial copy to a cursor or equal-size marked range. Repeat refresh, resizing that shifts cells, Change Source and interval scheduling are outside this slice. Recorded CALC-997 for the original formatter locale overflow branch.
id_source: "generated"
---
## Summary

Connect Calc External Data insertion to native area links

Port the External Data dialog, detached local ODS XLSX and CSV source loading, native source range discovery and resolution, first link insertion without cell shifts, clipboard data and attribute transfer, and separate native insertion and update history.

## Scope

- In scope: Port the External Data dialog, detached local ODS XLSX and CSV source loading, native source range discovery and resolution, first link insertion without cell shifts, clipboard data and attribute transfer, and separate native insertion and update history.
- Out of scope: unrelated refactors not required for "Connect Calc External Data insertion to native area links".

## Plan

Connect original SID_EXTERNAL_SOURCE, ScLinkedAreaDlg and the native first-insertion path for cursor and equal-size destinations. Borrow a detached source ScDocShell and file picker for ODS, XLSX, and CSV. Preserve native ordered names, database ranges and CSV_all, resolve selection to placed rectangles separated by one blank row, and reuse source clipboard data and attributes. Port initial registration and fixed-geometry metadata/data history into the original area-link ownership, with ODS and Worker persistence. Structural range resizing, repeated source refresh and interval scheduling remain separate native operations.

## Verify Steps

1. Exercise External Data through its native worksheet slot in mounted Calc. Verify Browse, source discovery in native order, range selection, cancellation and errors, and changed sheet content.
2. Verify initial area-link insertion and population, selected source ordering, separator rows, original data and attributes, link registration and independent undo/redo. Check ODS and Worker state with existing links.
3. Run focused Calc source, clipboard and Links tests. Run office typecheck, scoped lint, formatting and JSDoc, module boundaries, size and provenance checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T13:08:16.528Z — VERIFY — ok

By: CODER

Note: 53 targeted Calc tests and 32 shared formatter tests passed. Verified native External Data insertion, numeric formats, history and persistence. Typecheck, formatting, lint, JSDoc, module boundaries, authored size and pinned provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T13:08:15.783Z, excerpt_hash=sha256:946e18b311cf40893f8da485087e6a8b4c2976bfde77bca245d874059527dc3b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612031246-2ASG80/blueprint/resolved-snapshot.json
- old_digest: 5e2c034b375745ec53257621fc93d5252c91f712591180d618e27036df3c2e35
- current_digest: 5e2c034b375745ec53257621fc93d5252c91f712591180d618e27036df3c2e35
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612031246-2ASG80

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612031246-2ASG80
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

- Command `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-external-data.test.tsx src/sc/browser/presentation/calc-links.test.tsx src/sc/source/filter/xml/ods-area-links.test.ts src/sc/source/core/data/clipboard-copy.test.ts src/sc/source/core/data/clipboard-attribute-copy.test.ts src/sc/source/core/data/clipboard-context.test.ts src/sc/source/ui/view/paste-block.test.ts src/sc/source/ui/docshell/docsh.csv-encoding.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose` from `apps/office`. Result pass. Evidence 53 Calc cases including actual ODS, XLSX and CSV selection, native CSV regression tdf114995, ordered names, separator row, custom number format key conflict, independent data and registration history, and ODS and Worker state.
- Command `../../node_modules/.bin/vitest run --config vitest.shared.config.ts src/svl/source/numbers/zforlist.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose` from `apps/office`. Result pass. Evidence 32 shared formatter cases.
- Commands `npm run typecheck --workspace @vite-office/office -- --incremental`, `npm run check:dependencies`, `npm run check:file-size`, scoped ESLint, Prettier, JSDoc, and `git diff --check`. Result pass. Evidence 22 authored source paths and 3,571 scanned runtime sources.
- Commands `node_modules/.bin/tsx output/calc-next/area-source-provenance.ts` and `node_modules/.bin/tsx output/calc-next/area-source-semantics.ts`. Result pass. Evidence 18 scoped provenance modules and 38 resolved capability markers.
- Browser file acquisition preserves a relative filename. External Data supports initial copy to a cursor or equal-size marked range. Repeat refresh, resizing that shifts cells, Change Source and interval scheduling are outside this slice. Recorded CALC-997 for the original formatter locale overflow branch.
