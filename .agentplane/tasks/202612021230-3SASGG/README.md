---
id: "202612021230-3SASGG"
title: "Connect the Calc formula bar AutoSum menu"
result_summary: "Connected all native Calc formula bar AutoSum menu entries and their statistical and subtotal execution."
status: "DONE"
priority: "high"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T12:31:12.307Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T12:54:55.670Z"
  updated_by: "CODER"
  note: "105 unique focused Calc/shared scenarios across 15 files pass across complementary runs; the final rerun covers both affected suites after fixing native matrix error order. Code, provenance, inventory, resources, size, and routing checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T12:54:57.053Z"
  updated_by: "EVALUATOR"
  note: "All eleven original AutoSum actions are connected to the worksheet, with native scalar, range, matrix and SUBTOTAL results across the represented operand slice."
  evaluated_sha: "8d868fb94768219d0eee60c82a723f0c3d4a5219"
  blueprint_digest: "922716ecf22f5e50ef852a7591eca9d0c1f970207fe2faeec785988912eadd38"
  evidence_refs:
    - ".agentplane/tasks/202612021230-3SASGG/README.md"
    - ".agentplane/tasks/202612021230-3SASGG/quality/20261202-125457053-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021230-3SASGG/quality/20261202-125457053-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021230-3SASGG/quality/20261202-125457053-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021230-3SASGG/blueprint/resolved-snapshot.json"
    - "105 unique focused scenarios across 15 suites; final 6/6 mounted and statistical regressions, office typecheck, scoped provenance and semantics, and Calc/shared parity inventory."
  findings:
    - "Mounted tests exercise the popup and caret, the pinned workbook covers ordinary and filtered AutoSum, and the final rerun verifies the native matrix argument order. Reference-list array behavior and statistical result format propagation remain outside this slice."
commit:
  hash: "8d868fb94768219d0eee60c82a723f0c3d4a5219"
  message: "🧩 3SASGG code: connect the Calc formula bar AutoSum menu"
comments:
  -
    author: "CODER"
    body: "Start: connect all native formula bar AutoSum actions and their required aggregate interpreter paths."
  -
    author: "CODER"
    body: "Verified: 105 unique focused tests plus static, resource, provenance, and Calc/shared inventory checks."
events:
  -
    type: "status"
    at: "2026-12-02T12:31:12.915Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect all native formula bar AutoSum actions and their required aggregate interpreter paths."
  -
    type: "verify"
    at: "2026-12-02T12:54:55.670Z"
    author: "CODER"
    state: "ok"
    note: "105 unique focused Calc/shared scenarios across 15 files pass across complementary runs; the final rerun covers both affected suites after fixing native matrix error order. Code, provenance, inventory, resources, size, and routing checks passed."
  -
    type: "status"
    at: "2026-12-02T12:56:24.448Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 105 unique focused tests plus static, resource, provenance, and Calc/shared inventory checks."
doc_version: 3
doc_updated_at: "2026-12-02T12:56:24.449Z"
doc_updated_by: "CODER"
description: "Expose every native formula bar aggregate through the existing AutoSum view path, including regular and filtered subtotal selections, and port the missing aggregate interpreter owners."
sections:
  Summary: |-
    Connect the Calc formula bar AutoSum menu

    Expose every native formula bar aggregate through the existing AutoSum view path, including regular and filtered subtotal selections, and port the missing aggregate interpreter owners.
  Scope: |-
    - In scope: Expose every native formula bar aggregate through the existing AutoSum view path, including regular and filtered subtotal selections, and port the missing aggregate interpreter owners.
    - Out of scope: unrelated refactors not required for "Connect the Calc formula bar AutoSum menu".
  Plan: |-
    1. Read pinned inputwin, autosum.ui, viewfun2 and aggregate interpreter source. Model the source menu identities and expose the existing DoAutoSum flow via the input line with its normal focus/selection behavior.
    2. Port the missing interpreter functions with their native shared count, min/max, variance/deviation and SUBTOTAL paths using existing value iterators, matrix, flags, errors and arithmetic. Preserve the existing direct Sum command.
    3. Verify focused mounted, source formula, matrix and filtered range regressions, provenance and repository code guards. Finish through Graphify and AgentPlane.
  Verify Steps: "Run one-worker affected Calc formula bar, AutoSum, interpreter aggregate, compiler/parser, subtotal/range and filter suites. Verify menu source order and IDs, primary Sum, keyboard/focus, formula text and output for all eleven choices, sample/population and empty/error/string cases, filtered SUBTOTAL selectors and preexisting Sum/Average/Product paths. Verify typecheck, scoped lint, format, authored JSDoc, pinned provenance, runtime semantics, Calc parity/resources, size, boundaries, and routing. Do not run the full test suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T12:54:55.670Z — VERIFY — ok

    By: CODER

    Note: 105 unique focused Calc/shared scenarios across 15 files pass across complementary runs; the final rerun covers both affected suites after fixing native matrix error order. Code, provenance, inventory, resources, size, and routing checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T12:54:54.431Z, excerpt_hash=sha256:5e527b3837964fcaba30b80a0d3fd30c903530be6e4de8207391a0f7b9d288bc

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021230-3SASGG/blueprint/resolved-snapshot.json
    - old_digest: 922716ecf22f5e50ef852a7591eca9d0c1f970207fe2faeec785988912eadd38
    - current_digest: 922716ecf22f5e50ef852a7591eca9d0c1f970207fe2faeec785988912eadd38
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021230-3SASGG

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021230-3SASGG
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
    Connected the eleven entries of the pinned autosum.ui resource to the original ScTabViewShell::DoAutoSum flow from the split formula-bar button. The primary action remains Sum. The shared browser popup provides menu focus, selection, and dismissal. Empty/cursor paths enter the input line with native caret offsets and marked ranges write the calculated formulas. Native compiler/token paths admit the statistical opcodes and the interpreter uses their corresponding ordinary and SUBTOTAL operations.

    Ported all original ordinary and filtered scenarios in the pinned autosum.ods fixture, including formula spelling and its previous filtered ODS round-trip verification. The existing fixture preserves cached trigonometric data for unrelated cells. The source statistical regressions port native scalar COUNT and direct MIN cases and cover matrix errors, filtered/hidden rows and nested subtotals. The represented operand slice covers ordinary scalar/range/matrix data. Reference-list arrays, text-as-zero variants, and statistical result formatter metadata remain outside this slice. CALC-948, CALC-949, and CALC-950 record retained upstream caret, single-reference visibility, and matrix-error operand order.

    No full suite was run.

    Verification evidence

    - Command: from apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --project shared --maxWorkers 1 src/sc/browser/presentation/calc-autosum-menu.test.tsx src/sc/browser/presentation/calc-workbench.test.tsx src/sc/browser/presentation/calc-presenters.test.tsx src/sc/browser/presentation/calc-autofilter.test.tsx src/sc/browser/controller/autosum-availability.test.ts src/sc/browser/workflows/calc-aggregate-ods.test.ts src/sc/source/core/tool/statistical-aggregate-formula.test.ts src/sc/source/core/tool/aggregate-formula.test.ts src/sc/source/core/tool/range-formula.test.ts src/sc/source/core/tool/scmatrix-values.test.ts src/sc/source/filter/xml/ods-subtotal-autosum.test.ts src/sc/source/ui/view/native-autosum.test.ts src/formula/source/core/api/compiler-arithmetic.test.ts src/formula/source/core/api/compiler-output.test.ts src/formula/inc/native-token.test.ts`.
    - Result: initial fail on one matrix operand-order case; 104 passed, 1 failed across 15 files. The initial test caught an early error assignment in matrix MIN/MAX. The browser and unrelated aggregate paths passed.
    - Command: from apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-autosum-menu.test.tsx src/sc/source/core/tool/statistical-aggregate-formula.test.ts`.
    - Result: pass on the final source, 6 tests in 2 files. Includes the formerly failing matrix case and both mounted menu scenarios. Together the runs cover 105 unique scenarios across 15 files. The final positional matrix result follows the pinned stack order.
    - Command: `npm run typecheck -w @vite-office/office`, `xargs node_modules/.bin/eslint --max-warnings 0 < output/calc-next/3SASGG-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/3SASGG-paths.txt`, `node output/calc-next/3SASGG-jsdoc.mjs`, `node_modules/.bin/tsx output/calc-next/3SASGG-provenance.ts`, `node_modules/.bin/tsx output/calc-next/3SASGG-semantics.ts`, `npm run inventory:parity:calc`, `npm run inventory:parity:shared`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, `node .agentplane/policy/check-routing.mjs`, `git diff --cached --check`.
    - Result: pass. Evidence: 14 authored files with valid JSDoc, 11 scoped runtime provenance records, no new semantic violations, valid Calc/Shared inventories, 3462 runtime sources satisfying module boundaries, and valid 489-command/11-menu Calc source resources.
id_source: "generated"
---
## Summary

Connect the Calc formula bar AutoSum menu

Expose every native formula bar aggregate through the existing AutoSum view path, including regular and filtered subtotal selections, and port the missing aggregate interpreter owners.

## Scope

- In scope: Expose every native formula bar aggregate through the existing AutoSum view path, including regular and filtered subtotal selections, and port the missing aggregate interpreter owners.
- Out of scope: unrelated refactors not required for "Connect the Calc formula bar AutoSum menu".

## Plan

1. Read pinned inputwin, autosum.ui, viewfun2 and aggregate interpreter source. Model the source menu identities and expose the existing DoAutoSum flow via the input line with its normal focus/selection behavior.
2. Port the missing interpreter functions with their native shared count, min/max, variance/deviation and SUBTOTAL paths using existing value iterators, matrix, flags, errors and arithmetic. Preserve the existing direct Sum command.
3. Verify focused mounted, source formula, matrix and filtered range regressions, provenance and repository code guards. Finish through Graphify and AgentPlane.

## Verify Steps

Run one-worker affected Calc formula bar, AutoSum, interpreter aggregate, compiler/parser, subtotal/range and filter suites. Verify menu source order and IDs, primary Sum, keyboard/focus, formula text and output for all eleven choices, sample/population and empty/error/string cases, filtered SUBTOTAL selectors and preexisting Sum/Average/Product paths. Verify typecheck, scoped lint, format, authored JSDoc, pinned provenance, runtime semantics, Calc parity/resources, size, boundaries, and routing. Do not run the full test suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T12:54:55.670Z — VERIFY — ok

By: CODER

Note: 105 unique focused Calc/shared scenarios across 15 files pass across complementary runs; the final rerun covers both affected suites after fixing native matrix error order. Code, provenance, inventory, resources, size, and routing checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T12:54:54.431Z, excerpt_hash=sha256:5e527b3837964fcaba30b80a0d3fd30c903530be6e4de8207391a0f7b9d288bc

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021230-3SASGG/blueprint/resolved-snapshot.json
- old_digest: 922716ecf22f5e50ef852a7591eca9d0c1f970207fe2faeec785988912eadd38
- current_digest: 922716ecf22f5e50ef852a7591eca9d0c1f970207fe2faeec785988912eadd38
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021230-3SASGG

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021230-3SASGG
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

Connected the eleven entries of the pinned autosum.ui resource to the original ScTabViewShell::DoAutoSum flow from the split formula-bar button. The primary action remains Sum. The shared browser popup provides menu focus, selection, and dismissal. Empty/cursor paths enter the input line with native caret offsets and marked ranges write the calculated formulas. Native compiler/token paths admit the statistical opcodes and the interpreter uses their corresponding ordinary and SUBTOTAL operations.

Ported all original ordinary and filtered scenarios in the pinned autosum.ods fixture, including formula spelling and its previous filtered ODS round-trip verification. The existing fixture preserves cached trigonometric data for unrelated cells. The source statistical regressions port native scalar COUNT and direct MIN cases and cover matrix errors, filtered/hidden rows and nested subtotals. The represented operand slice covers ordinary scalar/range/matrix data. Reference-list arrays, text-as-zero variants, and statistical result formatter metadata remain outside this slice. CALC-948, CALC-949, and CALC-950 record retained upstream caret, single-reference visibility, and matrix-error operand order.

No full suite was run.

Verification evidence

- Command: from apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --project shared --maxWorkers 1 src/sc/browser/presentation/calc-autosum-menu.test.tsx src/sc/browser/presentation/calc-workbench.test.tsx src/sc/browser/presentation/calc-presenters.test.tsx src/sc/browser/presentation/calc-autofilter.test.tsx src/sc/browser/controller/autosum-availability.test.ts src/sc/browser/workflows/calc-aggregate-ods.test.ts src/sc/source/core/tool/statistical-aggregate-formula.test.ts src/sc/source/core/tool/aggregate-formula.test.ts src/sc/source/core/tool/range-formula.test.ts src/sc/source/core/tool/scmatrix-values.test.ts src/sc/source/filter/xml/ods-subtotal-autosum.test.ts src/sc/source/ui/view/native-autosum.test.ts src/formula/source/core/api/compiler-arithmetic.test.ts src/formula/source/core/api/compiler-output.test.ts src/formula/inc/native-token.test.ts`.
- Result: initial fail on one matrix operand-order case; 104 passed, 1 failed across 15 files. The initial test caught an early error assignment in matrix MIN/MAX. The browser and unrelated aggregate paths passed.
- Command: from apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-autosum-menu.test.tsx src/sc/source/core/tool/statistical-aggregate-formula.test.ts`.
- Result: pass on the final source, 6 tests in 2 files. Includes the formerly failing matrix case and both mounted menu scenarios. Together the runs cover 105 unique scenarios across 15 files. The final positional matrix result follows the pinned stack order.
- Command: `npm run typecheck -w @vite-office/office`, `xargs node_modules/.bin/eslint --max-warnings 0 < output/calc-next/3SASGG-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/3SASGG-paths.txt`, `node output/calc-next/3SASGG-jsdoc.mjs`, `node_modules/.bin/tsx output/calc-next/3SASGG-provenance.ts`, `node_modules/.bin/tsx output/calc-next/3SASGG-semantics.ts`, `npm run inventory:parity:calc`, `npm run inventory:parity:shared`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, `node .agentplane/policy/check-routing.mjs`, `git diff --cached --check`.
- Result: pass. Evidence: 14 authored files with valid JSDoc, 11 scoped runtime provenance records, no new semantic violations, valid Calc/Shared inventories, 3462 runtime sources satisfying module boundaries, and valid 489-command/11-menu Calc source resources.
