---
id: "202611290939-CCYWSD"
title: "Connect Calc data bar and icon set commands and settings"
result_summary: "Connected native conditional Data Bar and Icon Set commands and data bar options."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "conditional-format"
  - "ui"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T09:39:26.226Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T09:49:21.918Z"
  updated_by: "CODER"
  note: "63 affected Calc tests passed in 10 files with one worker. Office types, scoped lint, formatting, JSDoc, module boundaries, file sizes, routing, Calc inventory and provenance passed. The original Data Bar and Icon Set scenarios and retained options are covered."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T09:49:23.092Z"
  updated_by: "EVALUATOR"
  note: "Native conditional Data Bar and Icon Set direct dialogs and subsidiary settings pass the approved scope."
  evaluated_sha: "355ca89e8c644526a24b576355e3db6630cfe0cf"
  blueprint_digest: "7fde1147fe5d54b219bb103dc25b486461b3d58a0acaaf14556da5aeeccc9623"
  evidence_refs:
    - ".agentplane/tasks/202611290939-CCYWSD/README.md"
    - ".agentplane/tasks/202611290939-CCYWSD/quality/20261129-094923092-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290939-CCYWSD/quality/20261129-094923092-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290939-CCYWSD/quality/20261129-094923092-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290939-CCYWSD/blueprint/resolved-snapshot.json"
    - "63 focused Calc tests passed in 10 files and six runtime owners passed scoped provenance"
  findings:
    - "Pinned tdf105351 and Icon Set UI workflows passed. Original settings validation, cancellation, Undo/Redo, ODS and existing calculation behavior passed; preset galleries and overlap prompts are recorded as separate gaps."
commit:
  hash: "355ca89e8c644526a24b576355e3db6630cfe0cf"
  message: "🧩 CCYWSD code: connect Calc data bar and icon set editors"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: Calc Data Bar and Icon Set dialogs, subsidiary data bar settings, history and document persistence passed 63 focused tests and static checks."
events:
  -
    type: "status"
    at: "2026-11-29T09:39:33.729Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-29T09:49:21.918Z"
    author: "CODER"
    state: "ok"
    note: "63 affected Calc tests passed in 10 files with one worker. Office types, scoped lint, formatting, JSDoc, module boundaries, file sizes, routing, Calc inventory and provenance passed. The original Data Bar and Icon Set scenarios and retained options are covered."
  -
    type: "status"
    at: "2026-11-29T09:50:50.519Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc Data Bar and Icon Set dialogs, subsidiary data bar settings, history and document persistence passed 63 focused tests and static checks."
doc_version: 3
doc_updated_at: "2026-11-29T09:50:50.519Z"
doc_updated_by: "CODER"
description: "Expose the native conditional format slots and data bar options dialog, using existing thresholds and persisted rule owners. Port affected upstream UI tests."
sections:
  Summary: |-
    Connect Calc data bar and icon set commands and settings

    Expose the native conditional format slots and data bar options dialog, using existing thresholds and persisted rule owners. Port affected upstream UI tests.
  Scope: "Calc native Data Bar and Icon Set conditional-format dialog slots, native threshold page behavior, and the data bar subsidiary Options dialog with length, axis, positive and negative colors, fill style and value display. Reuse existing model, persistence and history. Include affected UI/core tests, registry and pinned source observations if found."
  Plan: "Use pinned cell shell routing and conditional-format entries. Port data bar options using native thresholds and appearance values. Expose editor from original native slots and preserve existing document history and persistence. Port affected upstream scenarios."
  Verify Steps: "Port original tdf105351 data bar options and iconSet UI workflows through real UNO dispatch. Verify settings acceptance and cancel, live model, Undo/Redo and original ODS roundtrip. Run affected conditional-format and ODS tests with one worker plus Office typecheck, scoped ESLint, Prettier, JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T09:49:21.918Z — VERIFY — ok

    By: CODER

    Note: 63 affected Calc tests passed in 10 files with one worker. Office types, scoped lint, formatting, JSDoc, module boundaries, file sizes, routing, Calc inventory and provenance passed. The original Data Bar and Icon Set scenarios and retained options are covered.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T09:49:09.352Z, excerpt_hash=sha256:65fbf671321093fb70b7c24aeafc3cecee63d5e98fa0b6e012a0d472ede92010

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290939-CCYWSD/blueprint/resolved-snapshot.json
    - old_digest: 7fde1147fe5d54b219bb103dc25b486461b3d58a0acaaf14556da5aeeccc9623
    - current_digest: 7fde1147fe5d54b219bb103dc25b486461b3d58a0acaaf14556da5aeeccc9623
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290939-CCYWSD

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290939-CCYWSD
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
    The direct Data Bar and Icon Set UNO commands open the original All Cells editor with the corresponding rule type. The icon set choice rebuilds the native threshold rows and uses the existing bitmaps for previews. More Options opens the original Data Bar entry, colors, axis, lengths, and visibility groups as a subsidiary dialog. The workbook formatter interprets numeric values, and the original warning closes independently of the options editor. Cancel discards the subsidiary draft, and the original conditional-format operation owns accepted rule history.

    Adapted the pinned tdf105351 and iconSet UI tests. The 4 Gray Arrows test checks the native internal enum, which the pinned UNO projection maps to public value 11. Existing CALC-839 and CALC-844 document native data-bar equality and icon editor resets. Parameterized quick-apply galleries and the overlap prompt are outside these direct-dialog changes. Only affected modules ran with one worker.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-conditional-format,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-data-bars,ods-icon-sets,ods-statistical-conditions,ods-legacy-conditions}.test.ts src/sc/source/core/data/{fillinfo,conditio.entry,conditional-copy}.test.ts src/sc/source/filter/oox/condformatbuffer.colorscale.test.ts
      Result: pass. Evidence: 63 tests in 10 files. Scope: direct browser workflows, staged options, warning, Undo/Redo, conditional rule behavior and affected ODS and XLSX readers.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped ESLint and Prettier, JSDoc, source provenance and semantics, git diff --check.
      Result: pass. Evidence: 7 authored sources passed scoped JSDoc, 6 runtime owners passed provenance and the Calc inventory reported zero semantic violations.
id_source: "generated"
---
## Summary

Connect Calc data bar and icon set commands and settings

Expose the native conditional format slots and data bar options dialog, using existing thresholds and persisted rule owners. Port affected upstream UI tests.

## Scope

Calc native Data Bar and Icon Set conditional-format dialog slots, native threshold page behavior, and the data bar subsidiary Options dialog with length, axis, positive and negative colors, fill style and value display. Reuse existing model, persistence and history. Include affected UI/core tests, registry and pinned source observations if found.

## Plan

Use pinned cell shell routing and conditional-format entries. Port data bar options using native thresholds and appearance values. Expose editor from original native slots and preserve existing document history and persistence. Port affected upstream scenarios.

## Verify Steps

Port original tdf105351 data bar options and iconSet UI workflows through real UNO dispatch. Verify settings acceptance and cancel, live model, Undo/Redo and original ODS roundtrip. Run affected conditional-format and ODS tests with one worker plus Office typecheck, scoped ESLint, Prettier, JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T09:49:21.918Z — VERIFY — ok

By: CODER

Note: 63 affected Calc tests passed in 10 files with one worker. Office types, scoped lint, formatting, JSDoc, module boundaries, file sizes, routing, Calc inventory and provenance passed. The original Data Bar and Icon Set scenarios and retained options are covered.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T09:49:09.352Z, excerpt_hash=sha256:65fbf671321093fb70b7c24aeafc3cecee63d5e98fa0b6e012a0d472ede92010

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290939-CCYWSD/blueprint/resolved-snapshot.json
- old_digest: 7fde1147fe5d54b219bb103dc25b486461b3d58a0acaaf14556da5aeeccc9623
- current_digest: 7fde1147fe5d54b219bb103dc25b486461b3d58a0acaaf14556da5aeeccc9623
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290939-CCYWSD

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290939-CCYWSD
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

The direct Data Bar and Icon Set UNO commands open the original All Cells editor with the corresponding rule type. The icon set choice rebuilds the native threshold rows and uses the existing bitmaps for previews. More Options opens the original Data Bar entry, colors, axis, lengths, and visibility groups as a subsidiary dialog. The workbook formatter interprets numeric values, and the original warning closes independently of the options editor. Cancel discards the subsidiary draft, and the original conditional-format operation owns accepted rule history.

Adapted the pinned tdf105351 and iconSet UI tests. The 4 Gray Arrows test checks the native internal enum, which the pinned UNO projection maps to public value 11. Existing CALC-839 and CALC-844 document native data-bar equality and icon editor resets. Parameterized quick-apply galleries and the overlap prompt are outside these direct-dialog changes. Only affected modules ran with one worker.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-conditional-format,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-data-bars,ods-icon-sets,ods-statistical-conditions,ods-legacy-conditions}.test.ts src/sc/source/core/data/{fillinfo,conditio.entry,conditional-copy}.test.ts src/sc/source/filter/oox/condformatbuffer.colorscale.test.ts
  Result: pass. Evidence: 63 tests in 10 files. Scope: direct browser workflows, staged options, warning, Undo/Redo, conditional rule behavior and affected ODS and XLSX readers.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped ESLint and Prettier, JSDoc, source provenance and semantics, git diff --check.
  Result: pass. Evidence: 7 authored sources passed scoped JSDoc, 6 runtime owners passed provenance and the Calc inventory reported zero semantic violations.
