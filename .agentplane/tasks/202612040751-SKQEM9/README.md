---
id: "202612040751-SKQEM9"
title: "Connect Calc Correlation and Covariance comparison dialogs and live paired statistics"
result_summary: "Connected native Correlation and Covariance, shared modeless reports with live paired formulas and display precision."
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
  updated_at: "2026-12-04T07:52:11.862Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T08:04:01.865Z"
  updated_by: "CODER"
  note: "49 targeted Calc tests and 34 shared format tests passed, including 31 pinned FODS results. Static scope and 65 provenance markers verified."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T08:04:03.479Z"
  updated_by: "EVALUATOR"
  note: "Both source modeless reports, their typed paired formulas and shared number format rounding are verified."
  evaluated_sha: "edf70f45d4ea8eaabfccfae249b52d13c11da069"
  blueprint_digest: "9000df1e3c9eb856da725b96cf95c5e2e10fdcff3693036da4876e263a9b9e60"
  evidence_refs:
    - ".agentplane/tasks/202612040751-SKQEM9/README.md"
    - ".agentplane/tasks/202612040751-SKQEM9/quality/20261204-080403479-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040751-SKQEM9/quality/20261204-080403479-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040751-SKQEM9/quality/20261204-080403479-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040751-SKQEM9/blueprint/resolved-snapshot.json"
    - "output/calc-next/matrix-compare-target-final.log"
    - "output/calc-next/matrix-compare-shared-tests.log"
    - "output/calc-next/matrix-compare-findings.md"
  findings:
    - "All four pinned dialog cases, 31 pinned FODS results and two preserved source edge behaviors are covered."
commit:
  hash: "edf70f45d4ea8eaabfccfae249b52d13c11da069"
  message: "✨ SKQEM9 calc: connect Correlation and Covariance reports and paired formulas"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 49 targeted Calc tests, 34 shared format tests, 31 pinned FODS results and 65 provenance markers passed."
events:
  -
    type: "status"
    at: "2026-12-04T07:52:19.494Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T08:04:01.865Z"
    author: "CODER"
    state: "ok"
    note: "49 targeted Calc tests and 34 shared format tests passed, including 31 pinned FODS results. Static scope and 65 provenance markers verified."
  -
    type: "status"
    at: "2026-12-04T08:05:16.395Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 49 targeted Calc tests, 34 shared format tests, 31 pinned FODS results and 65 provenance markers passed."
doc_version: 3
doc_updated_at: "2026-12-04T08:05:16.396Z"
doc_updated_by: "CODER"
description: "Port the original matrix comparison generator, its two modeless dialogs, and paired worksheet calculations with live dependencies, grouped history and pinned regression cases."
sections:
  Summary: |-
    Connect Calc Correlation and Covariance comparison dialogs and live paired statistics

    Port the original matrix comparison generator, its two modeless dialogs, and paired worksheet calculations with live dependencies, grouped history and pinned regression cases.
  Scope: |-
    - In scope: Port the original matrix comparison generator, its two modeless dialogs, and paired worksheet calculations with live dependencies, grouped history and pinned regression cases.
    - Out of scope: unrelated refactors not required for "Connect Calc Correlation and Covariance comparison dialogs and live paired statistics".
  Plan: "Connect the two pinned modeless Statistics submenu commands, Correlation and Covariance, through the shared statistical reference and grouping controls. Port the native MatrixComparisonGenerator's labeled lower triangle and compound history. Register and evaluate CORREL, PEARSON, COVAR, COVARIANCE.P and COVARIANCE.S through Calc's typed worksheet and matrix operand path and the original paired observation algorithm. Port the four source dialog cases and the workshop-relevant pinned function fixtures. Document preserved suspected source defects and record scoped evidence."
  Verify Steps: |-
    1. Reproduce both row and column cases from each pinned dialog, including native menu dispatch, all original result cells, header order, cancellation, and compound Undo/Redo.
    2. Validate live recalculation, same-shape coordinate pairing, matrix/range operands, missing values, error handling, minimum observations and cancellation-resistant arithmetic.
    3. Match the source reference behavior for an output on another sheet. Record suspected upstream behavior without changing it.
    4. Run only affected Calc suites with one worker, then scoped lint, formatting, JSDoc, type, module boundary, resource, size and provenance checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T08:04:01.865Z — VERIFY — ok

    By: CODER

    Note: 49 targeted Calc tests and 34 shared format tests passed, including 31 pinned FODS results. Static scope and 65 provenance markers verified.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T08:03:41.109Z, excerpt_hash=sha256:e96c3c98da892a053266ace3f9fe93f9b00870bb1e3586e173fbbd7959bf446f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040751-SKQEM9/blueprint/resolved-snapshot.json
    - old_digest: 9000df1e3c9eb856da725b96cf95c5e2e10fdcff3693036da4876e263a9b9e60
    - current_digest: 9000df1e3c9eb856da725b96cf95c5e2e10fdcff3693036da4876e263a9b9e60
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040751-SKQEM9

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040751-SKQEM9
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
    - Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-matrix-comparison,calc-descriptive-statistics,calc-sampling,calc-options}.test.tsx src/sc/source/core/tool/{interpr3.paired,interpr3.descriptive,statistical-aggregate-formula,external-reference-formula}.test.ts src/sc/source/filter/xml/{ods-descriptive-statistics,ods-matrix-formulas}.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`.
    - Result: pass.
    - Evidence: 49 tests across 11 affected Calc suites. All four pinned comparison dialog cases and all 31 direct function cells in their five pinned FODS workbooks passed. The previous report test also passed. The initial cross-sheet regression expectation was corrected to retain the source space in the formula template.
    - Scope: native comparison dialogs, formula pairing, worksheet history, matrix and external data admission, shared menu projection and original workbook precision.

    - Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1024 ../../node_modules/.bin/vitest run --config vitest.shared.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/svl/source/numbers/zforlist.test.ts src/svl/source/numbers/zforlist.picture.test.ts`.
    - Result: pass.
    - Evidence: 34 tests across two shared number-format suites.
    - Scope: shared number-format section metadata, fractions, built-in format precision and display digit helpers.

    - Command: `npm run typecheck`, scoped ESLint and Prettier for the paths in `output/calc-next/matrix-compare-source-paths.txt`, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/matrix-compare-provenance.ts`, and `git diff --check`.
    - Result: pass.
    - Evidence: 22 runtime and provenance modules, 65 resolved source markers and zero runtime semantic violations.
    - Scope: paired calculations, original worksheet matrix conversion and precision, two statistical children, and shared browser dialog lifecycle. Full suite omitted per user instruction.

    - Upstream findings: CALC-1057 preserves comparison formulas' implicit output-sheet references. CALC-1058 preserves the underflow of the product of individually admissible variances in CORREL.
    - Residual scope: the common matrix conversion uses existing portable storage and recognizes a supplied trim-to-data flag. Compiler generation of those flags and per-token native matrix reuse remain outside this block. The browser Help control uses the existing disabled presentation.
id_source: "generated"
---
## Summary

Connect Calc Correlation and Covariance comparison dialogs and live paired statistics

Port the original matrix comparison generator, its two modeless dialogs, and paired worksheet calculations with live dependencies, grouped history and pinned regression cases.

## Scope

- In scope: Port the original matrix comparison generator, its two modeless dialogs, and paired worksheet calculations with live dependencies, grouped history and pinned regression cases.
- Out of scope: unrelated refactors not required for "Connect Calc Correlation and Covariance comparison dialogs and live paired statistics".

## Plan

Connect the two pinned modeless Statistics submenu commands, Correlation and Covariance, through the shared statistical reference and grouping controls. Port the native MatrixComparisonGenerator's labeled lower triangle and compound history. Register and evaluate CORREL, PEARSON, COVAR, COVARIANCE.P and COVARIANCE.S through Calc's typed worksheet and matrix operand path and the original paired observation algorithm. Port the four source dialog cases and the workshop-relevant pinned function fixtures. Document preserved suspected source defects and record scoped evidence.

## Verify Steps

1. Reproduce both row and column cases from each pinned dialog, including native menu dispatch, all original result cells, header order, cancellation, and compound Undo/Redo.
2. Validate live recalculation, same-shape coordinate pairing, matrix/range operands, missing values, error handling, minimum observations and cancellation-resistant arithmetic.
3. Match the source reference behavior for an output on another sheet. Record suspected upstream behavior without changing it.
4. Run only affected Calc suites with one worker, then scoped lint, formatting, JSDoc, type, module boundary, resource, size and provenance checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T08:04:01.865Z — VERIFY — ok

By: CODER

Note: 49 targeted Calc tests and 34 shared format tests passed, including 31 pinned FODS results. Static scope and 65 provenance markers verified.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T08:03:41.109Z, excerpt_hash=sha256:e96c3c98da892a053266ace3f9fe93f9b00870bb1e3586e173fbbd7959bf446f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040751-SKQEM9/blueprint/resolved-snapshot.json
- old_digest: 9000df1e3c9eb856da725b96cf95c5e2e10fdcff3693036da4876e263a9b9e60
- current_digest: 9000df1e3c9eb856da725b96cf95c5e2e10fdcff3693036da4876e263a9b9e60
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040751-SKQEM9

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040751-SKQEM9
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

- Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-matrix-comparison,calc-descriptive-statistics,calc-sampling,calc-options}.test.tsx src/sc/source/core/tool/{interpr3.paired,interpr3.descriptive,statistical-aggregate-formula,external-reference-formula}.test.ts src/sc/source/filter/xml/{ods-descriptive-statistics,ods-matrix-formulas}.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`.
- Result: pass.
- Evidence: 49 tests across 11 affected Calc suites. All four pinned comparison dialog cases and all 31 direct function cells in their five pinned FODS workbooks passed. The previous report test also passed. The initial cross-sheet regression expectation was corrected to retain the source space in the formula template.
- Scope: native comparison dialogs, formula pairing, worksheet history, matrix and external data admission, shared menu projection and original workbook precision.

- Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1024 ../../node_modules/.bin/vitest run --config vitest.shared.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/svl/source/numbers/zforlist.test.ts src/svl/source/numbers/zforlist.picture.test.ts`.
- Result: pass.
- Evidence: 34 tests across two shared number-format suites.
- Scope: shared number-format section metadata, fractions, built-in format precision and display digit helpers.

- Command: `npm run typecheck`, scoped ESLint and Prettier for the paths in `output/calc-next/matrix-compare-source-paths.txt`, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/matrix-compare-provenance.ts`, and `git diff --check`.
- Result: pass.
- Evidence: 22 runtime and provenance modules, 65 resolved source markers and zero runtime semantic violations.
- Scope: paired calculations, original worksheet matrix conversion and precision, two statistical children, and shared browser dialog lifecycle. Full suite omitted per user instruction.

- Upstream findings: CALC-1057 preserves comparison formulas' implicit output-sheet references. CALC-1058 preserves the underflow of the product of individually admissible variances in CORREL.
- Residual scope: the common matrix conversion uses existing portable storage and recognizes a supplied trim-to-data flag. Compiler generation of those flags and per-token native matrix reuse remain outside this block. The browser Help control uses the existing disabled presentation.
