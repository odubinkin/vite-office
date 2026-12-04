---
id: "202612040805-GDWQC6"
title: "Connect Calc Moving Average and Exponential Smoothing with native formula series"
result_summary: "Connected Moving Average and Exponential Smoothing with native series formulas, input trimming, bulk history and live Alpha."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "statistics"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T08:05:51.969Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T08:17:20.542Z"
  updated_by: "CODER"
  note: "67 targeted Calc tests across 11 suites, a 17-case repeat, static checks and 58 provenance markers passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T08:17:30.126Z"
  updated_by: "EVALUATOR"
  note: "Both original Calc series dialogs, bulk formula ownership and editable Alpha are verified."
  evaluated_sha: "0cb5d08737c4b462f80ea5599f51fdf5e41a30c6"
  blueprint_digest: "279d93635043b1b335de1daccdd8afe4b306210d435749331d11cf3176907b1b"
  evidence_refs:
    - ".agentplane/tasks/202612040805-GDWQC6/README.md"
    - ".agentplane/tasks/202612040805-GDWQC6/quality/20261204-081730126-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040805-GDWQC6/quality/20261204-081730126-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040805-GDWQC6/quality/20261204-081730126-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040805-GDWQC6/blueprint/resolved-snapshot.json"
    - "output/calc-next/smoothing-target-final.log"
    - "output/calc-next/smoothing-facade-retest.log"
    - "output/calc-next/smoothing-findings.md"
  findings:
    - "The four pinned dialogs and the original repaint, clipping, and cross-sheet behavior are covered by working regressions."
commit:
  hash: "0cb5d08737c4b462f80ea5599f51fdf5e41a30c6"
  message: "✨ GDWQC6 calc: connect Moving Average and Exponential Smoothing series"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 67 targeted Calc tests in 11 suites, a 17-case repeat, static checks and 58 provenance markers passed."
events:
  -
    type: "status"
    at: "2026-12-04T08:06:00.477Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T08:17:20.542Z"
    author: "CODER"
    state: "ok"
    note: "67 targeted Calc tests across 11 suites, a 17-case repeat, static checks and 58 provenance markers passed."
  -
    type: "status"
    at: "2026-12-04T08:19:17.311Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 67 targeted Calc tests in 11 suites, a 17-case repeat, static checks and 58 provenance markers passed."
doc_version: 3
doc_updated_at: "2026-12-04T08:19:17.312Z"
doc_updated_by: "CODER"
description: "Port the two original modeless series tools, native contiguous formula adoption and history, and the original used-data trimming contract. Preserve live formula output and all pinned dialog regressions."
sections:
  Summary: |-
    Connect Calc Moving Average and Exponential Smoothing with native formula series

    Port the two original modeless series tools, native contiguous formula adoption and history, and the original used-data trimming contract. Preserve live formula output and all pinned dialog regressions.
  Scope: |-
    - In scope: Port the two original modeless series tools, native contiguous formula adoption and history, and the original used-data trimming contract. Preserve live formula output and all pinned dialog regressions.
    - Out of scope: unrelated refactors not required for "Connect Calc Moving Average and Exponential Smoothing with native formula series".
  Plan: "Connect the original Moving Average and Exponential Smoothing Calc commands through the modeless statistical worksheet references and original settings. Port original centered intervals, input trimming to stored contents, recursive smoothing with live Alpha and result references, and exact native labels and border cases. Add original bulk formula column adoption and compound typed history needed by Moving Average. Keep source worksheet operation boundaries and bindings. Port the four pinned UI cases and document any confirmed suspected upstream behavior without altering it."
  Verify Steps: |-
    1. Port both row and column cases from each pinned LibreOffice dialog, including all output cells, default or selected options, Cancel and grouped Undo/Redo.
    2. Exercise editable Alpha, moving window bounds, trimmed versus untrimmed content, output limits, live formula recalculation, and original range geometry.
    3. Verify native typed cell history, dependency ownership and formula column adoption through the real worksheet and affected matrix/clipboard or storage tests.
    4. Run affected tests with one worker, resource freshness, types, scoped lint, formatting, JSDoc, boundaries, file size and provenance checks. Skip the full suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T08:17:20.542Z — VERIFY — ok

    By: CODER

    Note: 67 targeted Calc tests across 11 suites, a 17-case repeat, static checks and 58 provenance markers passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T08:17:19.397Z, excerpt_hash=sha256:af32f26ea9480da7a72870c3fcbbb32c6216581d379ab2317f61d440146cdfe2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040805-GDWQC6/blueprint/resolved-snapshot.json
    - old_digest: 279d93635043b1b335de1daccdd8afe4b306210d435749331d11cf3176907b1b
    - current_digest: 279d93635043b1b335de1daccdd8afe4b306210d435749331d11cf3176907b1b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040805-GDWQC6

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040805-GDWQC6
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
    - Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-series-statistics,calc-descriptive-statistics,calc-matrix-comparison,calc-sampling,calc-random-fill}.test.tsx src/sc/source/core/data/{column3.input,column.structural,clipboard-undo-copy}.test.ts src/sc/source/core/tool/statistical-aggregate-formula.test.ts src/sc/source/filter/xml/ods-matrix-formulas.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`.
    - Result: pass. The three directly affected suite files were repeated after binding the existing table formula-dirty method to its existing implementation for the file size gate.
    - Evidence: 67 distinct Calc tests across 11 affected suites. The 17-case repeat passed. All four pinned dialog cases are ported, along with native trim, actual-data bounds, typed Undo/Redo and recalc, final-row truncation and implicit output-sheet references.
    - Scope: native report formulas and operation gates, original worksheet range and typed storage, numeric history, dialog requests and existing shared statistics UI. Full suite omitted per user instruction.

    - Command: `npm run typecheck`, scoped ESLint and Prettier, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/smoothing-provenance.ts`, and `git diff --check`.
    - Result: pass.
    - Evidence: 21 runtime and provenance modules, 58 resolved source markers, and no runtime semantic violations.
    - Scope: native statistical tool defaults, bounded data trimming, compiled formula block adoption and shared modeless worksheet selection.

    - Upstream findings: CALC-1059 preserves the source Moving Average repaint rectangle ending at the first formula row. CALC-1060 preserves local implicit formula references when output is put on a different sheet.
    - Residual scope: Worksheet redraw follows the actual edited cells, as with existing browser dialogs. The Help control uses the existing disabled presentation.
id_source: "generated"
---
## Summary

Connect Calc Moving Average and Exponential Smoothing with native formula series

Port the two original modeless series tools, native contiguous formula adoption and history, and the original used-data trimming contract. Preserve live formula output and all pinned dialog regressions.

## Scope

- In scope: Port the two original modeless series tools, native contiguous formula adoption and history, and the original used-data trimming contract. Preserve live formula output and all pinned dialog regressions.
- Out of scope: unrelated refactors not required for "Connect Calc Moving Average and Exponential Smoothing with native formula series".

## Plan

Connect the original Moving Average and Exponential Smoothing Calc commands through the modeless statistical worksheet references and original settings. Port original centered intervals, input trimming to stored contents, recursive smoothing with live Alpha and result references, and exact native labels and border cases. Add original bulk formula column adoption and compound typed history needed by Moving Average. Keep source worksheet operation boundaries and bindings. Port the four pinned UI cases and document any confirmed suspected upstream behavior without altering it.

## Verify Steps

1. Port both row and column cases from each pinned LibreOffice dialog, including all output cells, default or selected options, Cancel and grouped Undo/Redo.
2. Exercise editable Alpha, moving window bounds, trimmed versus untrimmed content, output limits, live formula recalculation, and original range geometry.
3. Verify native typed cell history, dependency ownership and formula column adoption through the real worksheet and affected matrix/clipboard or storage tests.
4. Run affected tests with one worker, resource freshness, types, scoped lint, formatting, JSDoc, boundaries, file size and provenance checks. Skip the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T08:17:20.542Z — VERIFY — ok

By: CODER

Note: 67 targeted Calc tests across 11 suites, a 17-case repeat, static checks and 58 provenance markers passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T08:17:19.397Z, excerpt_hash=sha256:af32f26ea9480da7a72870c3fcbbb32c6216581d379ab2317f61d440146cdfe2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040805-GDWQC6/blueprint/resolved-snapshot.json
- old_digest: 279d93635043b1b335de1daccdd8afe4b306210d435749331d11cf3176907b1b
- current_digest: 279d93635043b1b335de1daccdd8afe4b306210d435749331d11cf3176907b1b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040805-GDWQC6

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040805-GDWQC6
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

- Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-series-statistics,calc-descriptive-statistics,calc-matrix-comparison,calc-sampling,calc-random-fill}.test.tsx src/sc/source/core/data/{column3.input,column.structural,clipboard-undo-copy}.test.ts src/sc/source/core/tool/statistical-aggregate-formula.test.ts src/sc/source/filter/xml/ods-matrix-formulas.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`.
- Result: pass. The three directly affected suite files were repeated after binding the existing table formula-dirty method to its existing implementation for the file size gate.
- Evidence: 67 distinct Calc tests across 11 affected suites. The 17-case repeat passed. All four pinned dialog cases are ported, along with native trim, actual-data bounds, typed Undo/Redo and recalc, final-row truncation and implicit output-sheet references.
- Scope: native report formulas and operation gates, original worksheet range and typed storage, numeric history, dialog requests and existing shared statistics UI. Full suite omitted per user instruction.

- Command: `npm run typecheck`, scoped ESLint and Prettier, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/smoothing-provenance.ts`, and `git diff --check`.
- Result: pass.
- Evidence: 21 runtime and provenance modules, 58 resolved source markers, and no runtime semantic violations.
- Scope: native statistical tool defaults, bounded data trimming, compiled formula block adoption and shared modeless worksheet selection.

- Upstream findings: CALC-1059 preserves the source Moving Average repaint rectangle ending at the first formula row. CALC-1060 preserves local implicit formula references when output is put on a different sheet.
- Residual scope: Worksheet redraw follows the actual edited cells, as with existing browser dialogs. The Help control uses the existing disabled presentation.
