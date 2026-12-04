---
id: "202612040733-ZXGDVK"
title: "Connect Calc Descriptive Statistics and live statistical worksheet formulas"
result_summary: "Connected native Descriptive Statistics with live formulas, grouped history and the source Statistics submenu."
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
  updated_at: "2026-12-04T07:35:38.790Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T07:50:16.034Z"
  updated_by: "CODER"
  note: "36 targeted Calc tests in 11 suites, 5 Writer resource tests, 90 pinned FODS evaluations, static checks and 68 source markers passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T07:50:27.416Z"
  updated_by: "EVALUATOR"
  note: "Native Descriptive Statistics output, live formulas and grouped history are verified within the approved Calc scope."
  evaluated_sha: "7dc360ef40cbdc0cb2a5424955edfe9e537abf2f"
  blueprint_digest: "df625f7a531bc699e831958162fe56af590c7f1352f0525a33cb0001ac1df1d9"
  evidence_refs:
    - ".agentplane/tasks/202612040733-ZXGDVK/README.md"
    - ".agentplane/tasks/202612040733-ZXGDVK/quality/20261204-075027416-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040733-ZXGDVK/quality/20261204-075027416-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040733-ZXGDVK/quality/20261204-075027416-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040733-ZXGDVK/blueprint/resolved-snapshot.json"
    - "output/calc-next/descriptive-target-final.log"
    - "output/calc-next/descriptive-resource-retest.log"
    - "output/calc-next/descriptive-findings.md"
  findings:
    - "The pinned complete dialog case and 90 direct statistical fixture results pass. Array IF and DATE inside a literal still require separate formula services."
commit:
  hash: "7dc360ef40cbdc0cb2a5424955edfe9e537abf2f"
  message: "✨ ZXGDVK calc: connect Descriptive Statistics and live worksheet formulas"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 36 targeted Calc cases in 11 suites, five shared resource cases, 90 pinned FODS results, 68 provenance markers and static checks passed."
events:
  -
    type: "status"
    at: "2026-12-04T07:35:42.967Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T07:50:16.034Z"
    author: "CODER"
    state: "ok"
    note: "36 targeted Calc tests in 11 suites, 5 Writer resource tests, 90 pinned FODS evaluations, static checks and 68 source markers passed."
  -
    type: "status"
    at: "2026-12-04T07:51:41.917Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 36 targeted Calc cases in 11 suites, five shared resource cases, 90 pinned FODS results, 68 provenance markers and static checks passed."
doc_version: 3
doc_updated_at: "2026-12-04T07:51:41.918Z"
doc_updated_by: "CODER"
description: "Implement the original modeless Descriptive Statistics command and its input/output ranges, grouping and native labeled formula output. Connect the missing native statistic opcodes through the original compiler and interpreter owners. Preserve grouped worksheet history and verify pinned numerical and UI cases with targeted tests."
sections:
  Summary: |-
    Connect Calc Descriptive Statistics and live statistical worksheet formulas

    Implement the original modeless Descriptive Statistics command and its input/output ranges, grouping and native labeled formula output. Connect the missing native statistic opcodes through the original compiler and interpreter owners. Preserve grouped worksheet history and verify pinned numerical and UI cases with targeted tests.
  Scope: |-
    - In scope: Implement the original modeless Descriptive Statistics command and its input/output ranges, grouping and native labeled formula output. Connect the missing native statistic opcodes through the original compiler and interpreter owners. Preserve grouped worksheet history and verify pinned numerical and UI cases with targeted tests.
    - Out of scope: unrelated refactors not required for "Connect Calc Descriptive Statistics and live statistical worksheet formulas".
  Plan: "Connect the pinned LibreOffice Descriptive Statistics command and modeless dialog to Calc's shared worksheet reference controls. Write the original labeled table with live formulas and one native undo action. Port the companion MODE, MEDIAN, QUARTILE, KURT and SKEW calculations to the corresponding interpreter and compiler contracts. Register scoped provenance and document any confirmed suspected upstream defects while preserving behavior."
  Verify Steps: |-
    1. Port the pinned Calc Descriptive Statistics UI test and check address selection, grouping, headers, live formulas and compound undo.
    2. Run affected interpreter, command and UI suites with one worker, including numerical and error cases for the new function opcodes.
    3. Verify types, scoped lint, formatting, provenance, runtime and capability evidence, resources, dependencies, file sizes and clean task closeout. Run no full suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T07:50:16.034Z — VERIFY — ok

    By: CODER

    Note: 36 targeted Calc tests in 11 suites, 5 Writer resource tests, 90 pinned FODS evaluations, static checks and 68 source markers passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T07:50:15.414Z, excerpt_hash=sha256:531d99202556a68355e998b56f46b5efe0a35dcaae051c5193c4ad33b9839faf

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040733-ZXGDVK/blueprint/resolved-snapshot.json
    - old_digest: df625f7a531bc699e831958162fe56af590c7f1352f0525a33cb0001ac1df1d9
    - current_digest: df625f7a531bc699e831958162fe56af590c7f1352f0525a33cb0001ac1df1d9
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040733-ZXGDVK

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040733-ZXGDVK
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
    - Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-descriptive-statistics,calc-sampling,calc-random-fill}.test.tsx src/sc/source/core/tool/{interpr3.descriptive,statistical-aggregate-formula,lookup-formula,interpr1.conditional,token}.test.ts src/sc/source/filter/xml/{ods-descriptive-statistics,ods-matrix-formulas}.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`. Repeated the previously failed resource case with the same options and `src/sc/uiconfig/scalc/ui-resources.test.tsx -t 'retains the complete standardbar'`.
    - Result: pass after one stale standardbar test expectation was updated for the three previously connected Sort commands.
    - Evidence: 36 distinct Calc tests across 11 suites, including the complete pinned dialog case and 90 direct formula results from the five pinned statistical FODS books. The additional UI cases cover reference picking, output cropping, cross-sheet live recalculation, grouping, rich headings and grouped Undo/Redo. Production toolbar items were identical to the prior revision.
    - Scope: Calc statistical windows, native formula and matrix operands, Calc menu projection and source resources. Full suite omitted per user instruction.

    - Command: `npm run typecheck`, scoped ESLint and Prettier, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:writer-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/descriptive-provenance.ts`, and `git diff --check`.
    - Result: pass.
    - Evidence: Five additional Writer resource tooling tests passed. Twenty runtime and provenance modules, 68 resolved source markers and zero runtime semantic violations.
    - Scope: original generated Statistics popup, shared resource graph and formula compiler, native report building, rich-text cell history and browser controls.

    - Upstream finding: CALC-1056 preserves the output label write order when the output overlaps the input.
    - Residual scope: The FODS test reuses cached cells from unrelated formulas. Three MEDIAN cases use array IF and one puts DATE inside an array constant. Those depend on formula services outside this block. Browser Help uses the existing disabled control. Commands without an implementation retain the existing menu visibility policy.
id_source: "generated"
---
## Summary

Connect Calc Descriptive Statistics and live statistical worksheet formulas

Implement the original modeless Descriptive Statistics command and its input/output ranges, grouping and native labeled formula output. Connect the missing native statistic opcodes through the original compiler and interpreter owners. Preserve grouped worksheet history and verify pinned numerical and UI cases with targeted tests.

## Scope

- In scope: Implement the original modeless Descriptive Statistics command and its input/output ranges, grouping and native labeled formula output. Connect the missing native statistic opcodes through the original compiler and interpreter owners. Preserve grouped worksheet history and verify pinned numerical and UI cases with targeted tests.
- Out of scope: unrelated refactors not required for "Connect Calc Descriptive Statistics and live statistical worksheet formulas".

## Plan

Connect the pinned LibreOffice Descriptive Statistics command and modeless dialog to Calc's shared worksheet reference controls. Write the original labeled table with live formulas and one native undo action. Port the companion MODE, MEDIAN, QUARTILE, KURT and SKEW calculations to the corresponding interpreter and compiler contracts. Register scoped provenance and document any confirmed suspected upstream defects while preserving behavior.

## Verify Steps

1. Port the pinned Calc Descriptive Statistics UI test and check address selection, grouping, headers, live formulas and compound undo.
2. Run affected interpreter, command and UI suites with one worker, including numerical and error cases for the new function opcodes.
3. Verify types, scoped lint, formatting, provenance, runtime and capability evidence, resources, dependencies, file sizes and clean task closeout. Run no full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T07:50:16.034Z — VERIFY — ok

By: CODER

Note: 36 targeted Calc tests in 11 suites, 5 Writer resource tests, 90 pinned FODS evaluations, static checks and 68 source markers passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T07:50:15.414Z, excerpt_hash=sha256:531d99202556a68355e998b56f46b5efe0a35dcaae051c5193c4ad33b9839faf

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040733-ZXGDVK/blueprint/resolved-snapshot.json
- old_digest: df625f7a531bc699e831958162fe56af590c7f1352f0525a33cb0001ac1df1d9
- current_digest: df625f7a531bc699e831958162fe56af590c7f1352f0525a33cb0001ac1df1d9
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040733-ZXGDVK

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040733-ZXGDVK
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

- Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-descriptive-statistics,calc-sampling,calc-random-fill}.test.tsx src/sc/source/core/tool/{interpr3.descriptive,statistical-aggregate-formula,lookup-formula,interpr1.conditional,token}.test.ts src/sc/source/filter/xml/{ods-descriptive-statistics,ods-matrix-formulas}.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`. Repeated the previously failed resource case with the same options and `src/sc/uiconfig/scalc/ui-resources.test.tsx -t 'retains the complete standardbar'`.
- Result: pass after one stale standardbar test expectation was updated for the three previously connected Sort commands.
- Evidence: 36 distinct Calc tests across 11 suites, including the complete pinned dialog case and 90 direct formula results from the five pinned statistical FODS books. The additional UI cases cover reference picking, output cropping, cross-sheet live recalculation, grouping, rich headings and grouped Undo/Redo. Production toolbar items were identical to the prior revision.
- Scope: Calc statistical windows, native formula and matrix operands, Calc menu projection and source resources. Full suite omitted per user instruction.

- Command: `npm run typecheck`, scoped ESLint and Prettier, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:writer-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/descriptive-provenance.ts`, and `git diff --check`.
- Result: pass.
- Evidence: Five additional Writer resource tooling tests passed. Twenty runtime and provenance modules, 68 resolved source markers and zero runtime semantic violations.
- Scope: original generated Statistics popup, shared resource graph and formula compiler, native report building, rich-text cell history and browser controls.

- Upstream finding: CALC-1056 preserves the output label write order when the output overlaps the input.
- Residual scope: The FODS test reuses cached cells from unrelated formulas. Three MEDIAN cases use array IF and one puts DATE inside an array constant. Those depend on formula services outside this block. Browser Help uses the existing disabled control. Commands without an implementation retain the existing menu visibility policy.
