---
id: "202612040908-0X86QW"
title: "Connect Calc Chi-Square Test of Independence with native contingency formulas"
result_summary: "Calc supports the original Chi-Square Test of Independence with live contingency formulas, normal worksheet output and compound undo."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "statistics"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T09:09:06.111Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T09:23:45.594Z"
  updated_by: "CODER"
  note: "114 Calc and nine shared compiler cases passed in scoped verification. Both rerun cases including the temporarily unavailable pinned matrix fixture passed, along with 333 source fixture values and all static checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T09:23:59.167Z"
  updated_by: "EVALUATOR"
  note: "The original Chi-Square report and affected Calc and shared compiler checks passed."
  evaluated_sha: "6a467779b5f9ec8f369c4094fc0dc8a98905301e"
  blueprint_digest: "89165286d586f1c1fb8c3c0d385d8a2f4b80d67359c93b6c6a313537966db9c5"
  evidence_refs:
    - ".agentplane/tasks/202612040908-0X86QW/README.md"
    - ".agentplane/tasks/202612040908-0X86QW/quality/20261204-092359167-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040908-0X86QW/quality/20261204-092359167-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040908-0X86QW/quality/20261204-092359167-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040908-0X86QW/blueprint/resolved-snapshot.json"
    - "output/calc-next/chi-findings.md"
  findings:
    - "The pinned UI report and 333 source workbook results passed. CALC-1064 records the original single-vector report dimension behavior."
commit:
  hash: "6a467779b5f9ec8f369c4094fc0dc8a98905301e"
  message: "✨ 0X86QW calc: connect native Chi-Square contingency report"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 123 affected Calc and shared compiler tests passed, including pinned contingency and matrix cases."
events:
  -
    type: "status"
    at: "2026-12-04T09:09:16.375Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T09:23:45.594Z"
    author: "CODER"
    state: "ok"
    note: "114 Calc and nine shared compiler cases passed in scoped verification. Both rerun cases including the temporarily unavailable pinned matrix fixture passed, along with 333 source fixture values and all static checks."
  -
    type: "status"
    at: "2026-12-04T09:25:21.910Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 123 affected Calc and shared compiler tests passed, including pinned contingency and matrix cases."
doc_version: 3
doc_updated_at: "2026-12-04T09:25:21.912Z"
doc_updated_by: "CODER"
description: "Connect the pinned source worksheet report, native reference axes and matrix arithmetic, expected frequencies, right-tailed chi-square probability and inverse, and grouped worksheet history."
sections:
  Summary: |-
    Connect Calc Chi-Square Test of Independence with native contingency formulas

    Connect the pinned source worksheet report, native reference axes and matrix arithmetic, expected frequencies, right-tailed chi-square probability and inverse, and grouped worksheet history.
  Scope: |-
    - In scope: Connect the pinned source worksheet report, native reference axes and matrix arithmetic, expected frequencies, right-tailed chi-square probability and inverse, and grouped worksheet history.
    - Out of scope: unrelated refactors not required for "Connect Calc Chi-Square Test of Independence with native contingency formulas".
  Plan: "Connect Calc's original modeless Test of Independence (Chi-Square) command using the live input/output dialog contract, original radio controls and report cells, editable Alpha and compound edit history. Preserve the exact source worksheet formulas and add the required ROW/COLUMN array coordinates, ROWS/COLUMNS, TRANSPOSE, MMULT, CHITEST and CHIINV native contracts and relevant right-tail aliases. Reuse the original matrix branch, normalized gamma and inverse owners. Implement the source parameter-class force-array propagation needed to evaluate the unmodified expected-count expression in a normal worksheet formula. Port the source dialog, formula and matrix fixtures for the represented operations and record any confirmed original issues."
  Verify Steps: |-
    1. Port the pinned Chi-Square dialog case and check original layout, grouping, range picker, validity, live worksheet formulas, significance editing, cross-sheet output and compound Undo/Redo.
    2. Verify the required original matrix dimensions, typed transpose, multiplication, compiled array context, matched expected and observed inputs, Fisher-independent chi-square probability and inverse behavior through pinned source formula and matrix fixtures.
    3. Run affected Calc suites with one worker, then typecheck, scoped ESLint and Prettier, JSDoc, Calc resources, module boundaries, file size, scoped provenance and git diff --check. Skip the full suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T09:23:45.594Z — VERIFY — ok

    By: CODER

    Note: 114 Calc and nine shared compiler cases passed in scoped verification. Both rerun cases including the temporarily unavailable pinned matrix fixture passed, along with 333 source fixture values and all static checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T09:23:44.852Z, excerpt_hash=sha256:3272564661632e79d013ba80a99e6414a99e3ea82e31254e40495407e94f70ed

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040908-0X86QW/blueprint/resolved-snapshot.json
    - old_digest: 89165286d586f1c1fb8c3c0d385d8a2f4b80d67359c93b6c6a313537966db9c5
    - current_digest: 89165286d586f1c1fb8c3c0d385d8a2f4b80d67359c93b6c6a313537966db9c5
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040908-0X86QW

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040908-0X86QW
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
    - Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/formula/source/core/api/{compiler-arithmetic,compiler-output}.test.ts src/sc/browser/presentation/{calc-two-variable-statistics,calc-anova,calc-matrix-comparison,calc-descriptive-statistics}.test.tsx src/sc/source/core/tool/{interpr5.contingency-matrix,interpr1.jump-matrix,compiler-format-type,compiler.external,implicit-intersection,aggregate-formula,statistical-aggregate-formula,scmatrix,scmatrix-values,scmatrix-storage,scmatrix-facade,token}.test.ts src/sc/source/filter/xml/{ods-descriptive-statistics,ods-matrix-formulas,ods-formula-grammar}.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`. Repeat the two report and matrix fixture files using the same runner with filter `-t "preserves the original matrix.ods geometry|ports the pinned Chi-Square"`. Run the two shared compiler files separately with the same options and `--config vitest.shared.config.ts`.
    - Result: pass, 114 distinct Calc tests across 20 files and nine shared compiler tests across two files. The first Calc run had 113 passes and one missing local pinned matrix fixture. The pinned checkout returned at 9bc445578, and the affected matrix fixture and the final independent report assertion passed in the two-case repeat.
    - Evidence: the original Calc Chi-Square Test of Independence report produces the pinned statistic 91.687005584173 and critical value 21.026069817483. Range selection, grouping controls, normal worksheet formula mode, cross-sheet data, significance editing, live contingency changes, and compound Undo/Redo pass.
    - Fixture evidence: 333 newly asserted results across twelve source workbooks. They cover legacy and compatible chi-square functions, typed transpose and matrix product, row and column coordinate vectors, and dimension functions. The COLUMNS joined-reference case remains outside the represented range-list grammar.
    - Scope: native expected-count matrix formula, classification of represented forced-array arguments, worksheet reference axes, independent chi-square probability and inverse.

    - Commands: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/chi-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/chi-source-paths.txt`, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/chi-provenance.ts`, `git diff --check`.
    - Result: pass. Scoped provenance resolves 72 markers across 18 runtime modules with zero semantic violations.
    - Upstream finding: CALC-1064 records the original single-vector report dimension mismatch. The report displays zero degrees of freedom while CHITEST computes the vector length minus one. Calc preserves the original report and errors. The Help control uses the existing disabled browser presentation.
    - Skipped: full suite. Reason: user requires affected tests only to avoid machine overload. Risk: unrelated suites were outside the verification scope. Approval: user.
id_source: "generated"
---
## Summary

Connect Calc Chi-Square Test of Independence with native contingency formulas

Connect the pinned source worksheet report, native reference axes and matrix arithmetic, expected frequencies, right-tailed chi-square probability and inverse, and grouped worksheet history.

## Scope

- In scope: Connect the pinned source worksheet report, native reference axes and matrix arithmetic, expected frequencies, right-tailed chi-square probability and inverse, and grouped worksheet history.
- Out of scope: unrelated refactors not required for "Connect Calc Chi-Square Test of Independence with native contingency formulas".

## Plan

Connect Calc's original modeless Test of Independence (Chi-Square) command using the live input/output dialog contract, original radio controls and report cells, editable Alpha and compound edit history. Preserve the exact source worksheet formulas and add the required ROW/COLUMN array coordinates, ROWS/COLUMNS, TRANSPOSE, MMULT, CHITEST and CHIINV native contracts and relevant right-tail aliases. Reuse the original matrix branch, normalized gamma and inverse owners. Implement the source parameter-class force-array propagation needed to evaluate the unmodified expected-count expression in a normal worksheet formula. Port the source dialog, formula and matrix fixtures for the represented operations and record any confirmed original issues.

## Verify Steps

1. Port the pinned Chi-Square dialog case and check original layout, grouping, range picker, validity, live worksheet formulas, significance editing, cross-sheet output and compound Undo/Redo.
2. Verify the required original matrix dimensions, typed transpose, multiplication, compiled array context, matched expected and observed inputs, Fisher-independent chi-square probability and inverse behavior through pinned source formula and matrix fixtures.
3. Run affected Calc suites with one worker, then typecheck, scoped ESLint and Prettier, JSDoc, Calc resources, module boundaries, file size, scoped provenance and git diff --check. Skip the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T09:23:45.594Z — VERIFY — ok

By: CODER

Note: 114 Calc and nine shared compiler cases passed in scoped verification. Both rerun cases including the temporarily unavailable pinned matrix fixture passed, along with 333 source fixture values and all static checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T09:23:44.852Z, excerpt_hash=sha256:3272564661632e79d013ba80a99e6414a99e3ea82e31254e40495407e94f70ed

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040908-0X86QW/blueprint/resolved-snapshot.json
- old_digest: 89165286d586f1c1fb8c3c0d385d8a2f4b80d67359c93b6c6a313537966db9c5
- current_digest: 89165286d586f1c1fb8c3c0d385d8a2f4b80d67359c93b6c6a313537966db9c5
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040908-0X86QW

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040908-0X86QW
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

- Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/formula/source/core/api/{compiler-arithmetic,compiler-output}.test.ts src/sc/browser/presentation/{calc-two-variable-statistics,calc-anova,calc-matrix-comparison,calc-descriptive-statistics}.test.tsx src/sc/source/core/tool/{interpr5.contingency-matrix,interpr1.jump-matrix,compiler-format-type,compiler.external,implicit-intersection,aggregate-formula,statistical-aggregate-formula,scmatrix,scmatrix-values,scmatrix-storage,scmatrix-facade,token}.test.ts src/sc/source/filter/xml/{ods-descriptive-statistics,ods-matrix-formulas,ods-formula-grammar}.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`. Repeat the two report and matrix fixture files using the same runner with filter `-t "preserves the original matrix.ods geometry|ports the pinned Chi-Square"`. Run the two shared compiler files separately with the same options and `--config vitest.shared.config.ts`.
- Result: pass, 114 distinct Calc tests across 20 files and nine shared compiler tests across two files. The first Calc run had 113 passes and one missing local pinned matrix fixture. The pinned checkout returned at 9bc445578, and the affected matrix fixture and the final independent report assertion passed in the two-case repeat.
- Evidence: the original Calc Chi-Square Test of Independence report produces the pinned statistic 91.687005584173 and critical value 21.026069817483. Range selection, grouping controls, normal worksheet formula mode, cross-sheet data, significance editing, live contingency changes, and compound Undo/Redo pass.
- Fixture evidence: 333 newly asserted results across twelve source workbooks. They cover legacy and compatible chi-square functions, typed transpose and matrix product, row and column coordinate vectors, and dimension functions. The COLUMNS joined-reference case remains outside the represented range-list grammar.
- Scope: native expected-count matrix formula, classification of represented forced-array arguments, worksheet reference axes, independent chi-square probability and inverse.

- Commands: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/chi-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/chi-source-paths.txt`, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/chi-provenance.ts`, `git diff --check`.
- Result: pass. Scoped provenance resolves 72 markers across 18 runtime modules with zero semantic violations.
- Upstream finding: CALC-1064 records the original single-vector report dimension mismatch. The report displays zero degrees of freedom while CHITEST computes the vector length minus one. Calc preserves the original report and errors. The Help control uses the existing disabled browser presentation.
- Skipped: full suite. Reason: user requires affected tests only to avoid machine overload. Risk: unrelated suites were outside the verification scope. Approval: user.
