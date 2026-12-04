---
id: "202612040852-SNVJHN"
title: "Connect Calc Paired t-test with native matrix formulas and Student probabilities"
result_summary: "Calc runs the original paired t-test with live matrix pair selection, Student probabilities and compound worksheet history."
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
  updated_at: "2026-12-04T08:52:27.777Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T09:07:10.211Z"
  updated_by: "CODER"
  note: "100 targeted tests passed in 17 Calc suites, including the pinned paired t report and 196 Student and predicate source results. Static checks and scoped provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T09:07:26.186Z"
  updated_by: "EVALUATOR"
  note: "The original paired t-test report and represented matrix and Student worksheet cases passed."
  evaluated_sha: "809830d7e1874c938c0c64fb203d8b281b7337c8"
  blueprint_digest: "c65ef97dd4edb94485d0c57db5cf1d05f025fde4cf7e50c8b9d5e443251a2032"
  evidence_refs:
    - ".agentplane/tasks/202612040852-SNVJHN/README.md"
    - ".agentplane/tasks/202612040852-SNVJHN/quality/20261204-090726186-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040852-SNVJHN/quality/20261204-090726186-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040852-SNVJHN/quality/20261204-090726186-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040852-SNVJHN/blueprint/resolved-snapshot.json"
    - "output/calc-next/ttest-findings.md"
  findings:
    - "The pinned UI report, matrix conditional regressions and 196 Student and predicate worksheet fixture results passed. CALC-1063 records the source probability label mismatch."
commit:
  hash: "809830d7e1874c938c0c64fb203d8b281b7337c8"
  message: "✨ SNVJHN calc: connect native paired t-test and matrix evaluation"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 100 affected Calc tests and scoped static checks passed."
events:
  -
    type: "status"
    at: "2026-12-04T08:52:38.693Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T09:07:10.211Z"
    author: "CODER"
    state: "ok"
    note: "100 targeted tests passed in 17 Calc suites, including the pinned paired t report and 196 Student and predicate source results. Static checks and scoped provenance passed."
  -
    type: "status"
    at: "2026-12-04T09:08:32.069Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 100 affected Calc tests and scoped static checks passed."
doc_version: 3
doc_updated_at: "2026-12-04T09:08:32.070Z"
doc_updated_by: "CODER"
description: "Connect the original paired two-variable statistics report, live explicit matrix masks and conditional arithmetic, Student distributions, worksheet range selection and compound history."
sections:
  Summary: |-
    Connect Calc Paired t-test with native matrix formulas and Student probabilities

    Connect the original paired two-variable statistics report, live explicit matrix masks and conditional arithmetic, Student distributions, worksheet range selection and compound history.
  Scope: |-
    - In scope: Connect the original paired two-variable statistics report, live explicit matrix masks and conditional arithmetic, Student distributions, worksheet range selection and compound history.
    - Out of scope: unrelated refactors not required for "Connect Calc Paired t-test with native matrix formulas and Student probabilities".
  Plan: "Connect the original modeless Paired t-test using the existing two-variable statistics lifecycle, preserving the original selection, grouping, output layout, live worksheet formulas, editable significance and mean difference, and compound history. Implement the original array condition and branch evaluation responsibilities used by the report's three explicit matrix formulas, including typed range materialization, matrix arithmetic, ISNUMBER and ISODD, and existing SUM, AVERAGE and VAR reducers. Add the pinned Student t right-tail probability and inverse responsibilities and their formula aliases. Preserve original errors, defaults and cross-sheet references. Document confirmed original issues and validate the original report and represented worksheet fixture cases."
  Verify Steps: |-
    1. Port the pinned Paired t-test dialog case and verify all headings and worksheet results, native queue and grouping, typed live recalculation with missing values and errors, exact array mode and compound Undo/Redo.
    2. Verify explicit matrix IF branch selection, nested typed array operators, scalar/array broadcasting, matrix errors and original integer parity behavior. Compare represented Student probability and inverse cases with the pinned FODS fixtures and numerical boundaries.
    3. Run affected Calc tests with one worker, then typecheck, scoped lint and formatting, JSDoc, Calc resources, module boundaries, file size, scoped provenance and git diff --check. Skip the full suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T09:07:10.211Z — VERIFY — ok

    By: CODER

    Note: 100 targeted tests passed in 17 Calc suites, including the pinned paired t report and 196 Student and predicate source results. Static checks and scoped provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T09:07:09.638Z, excerpt_hash=sha256:4fa99fab81b90eaf04f7346284a99a18fd78ef5999de30c7181dd5991f18c8a8

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040852-SNVJHN/blueprint/resolved-snapshot.json
    - old_digest: c65ef97dd4edb94485d0c57db5cf1d05f025fde4cf7e50c8b9d5e443251a2032
    - current_digest: c65ef97dd4edb94485d0c57db5cf1d05f025fde4cf7e50c8b9d5e443251a2032
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040852-SNVJHN

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040852-SNVJHN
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
    - Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-two-variable-statistics,calc-anova,calc-series-statistics,calc-matrix-comparison,calc-descriptive-statistics}.test.tsx src/sc/source/core/tool/{interpr1.jump-matrix,interpr3.normal-distribution,interpr3.f-distribution,implicit-intersection,aggregate-formula,statistical-aggregate-formula,token,scmatrix}.test.ts src/sc/source/filter/xml/{ods-descriptive-statistics,ods-matrix-formulas,ods-formula-grammar}.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`.
    - Result: pass, 100 tests across 17 affected Calc suites.
    - Evidence: the pinned paired worksheet report, editable assumptions, complete source geometry, three fixed array formulas, live exclusion of text/empty/error inputs, and compound undo/redo pass. Core cases cover branch-local errors, nested matrix IF, replication and extent growth, typed predicates and original Student tail and inverse boundaries.
    - Formula fixtures: 169 results from all represented legacy and compatible right- and two-tail Student FODS formula cells and their array followers, plus 27 predicate results from original ISNUMBER and ISODD books. Earlier statistical formula fixture projections also remain green.
    - Scope: Calc statistical report host, original worksheet formulas, typed matrix operands, native coordinate jumps and analysis functions. The matrix conditional implementation covers IF and the represented arithmetic and scalar-parameter Student functions; other matrix jump opcodes are outside this task.

    - Commands: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/ttest-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/ttest-source-paths.txt`, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/ttest-provenance.ts`, and `git diff --check`.
    - Result: pass. Scoped provenance resolves 62 markers and 15 runtime modules with zero semantic violations.
    - Upstream finding: CALC-1063 records the original paired t-test probability rows' inequality text. Calc preserves the source labels and formulas. The Help control uses the existing disabled browser presentation.
    - Skipped: full test suite. Reason: user requires affected tests only to avoid host overload. Risk: unrelated modules were outside this block. Approval: user.
id_source: "generated"
---
## Summary

Connect Calc Paired t-test with native matrix formulas and Student probabilities

Connect the original paired two-variable statistics report, live explicit matrix masks and conditional arithmetic, Student distributions, worksheet range selection and compound history.

## Scope

- In scope: Connect the original paired two-variable statistics report, live explicit matrix masks and conditional arithmetic, Student distributions, worksheet range selection and compound history.
- Out of scope: unrelated refactors not required for "Connect Calc Paired t-test with native matrix formulas and Student probabilities".

## Plan

Connect the original modeless Paired t-test using the existing two-variable statistics lifecycle, preserving the original selection, grouping, output layout, live worksheet formulas, editable significance and mean difference, and compound history. Implement the original array condition and branch evaluation responsibilities used by the report's three explicit matrix formulas, including typed range materialization, matrix arithmetic, ISNUMBER and ISODD, and existing SUM, AVERAGE and VAR reducers. Add the pinned Student t right-tail probability and inverse responsibilities and their formula aliases. Preserve original errors, defaults and cross-sheet references. Document confirmed original issues and validate the original report and represented worksheet fixture cases.

## Verify Steps

1. Port the pinned Paired t-test dialog case and verify all headings and worksheet results, native queue and grouping, typed live recalculation with missing values and errors, exact array mode and compound Undo/Redo.
2. Verify explicit matrix IF branch selection, nested typed array operators, scalar/array broadcasting, matrix errors and original integer parity behavior. Compare represented Student probability and inverse cases with the pinned FODS fixtures and numerical boundaries.
3. Run affected Calc tests with one worker, then typecheck, scoped lint and formatting, JSDoc, Calc resources, module boundaries, file size, scoped provenance and git diff --check. Skip the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T09:07:10.211Z — VERIFY — ok

By: CODER

Note: 100 targeted tests passed in 17 Calc suites, including the pinned paired t report and 196 Student and predicate source results. Static checks and scoped provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T09:07:09.638Z, excerpt_hash=sha256:4fa99fab81b90eaf04f7346284a99a18fd78ef5999de30c7181dd5991f18c8a8

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040852-SNVJHN/blueprint/resolved-snapshot.json
- old_digest: c65ef97dd4edb94485d0c57db5cf1d05f025fde4cf7e50c8b9d5e443251a2032
- current_digest: c65ef97dd4edb94485d0c57db5cf1d05f025fde4cf7e50c8b9d5e443251a2032
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040852-SNVJHN

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040852-SNVJHN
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

- Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-two-variable-statistics,calc-anova,calc-series-statistics,calc-matrix-comparison,calc-descriptive-statistics}.test.tsx src/sc/source/core/tool/{interpr1.jump-matrix,interpr3.normal-distribution,interpr3.f-distribution,implicit-intersection,aggregate-formula,statistical-aggregate-formula,token,scmatrix}.test.ts src/sc/source/filter/xml/{ods-descriptive-statistics,ods-matrix-formulas,ods-formula-grammar}.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`.
- Result: pass, 100 tests across 17 affected Calc suites.
- Evidence: the pinned paired worksheet report, editable assumptions, complete source geometry, three fixed array formulas, live exclusion of text/empty/error inputs, and compound undo/redo pass. Core cases cover branch-local errors, nested matrix IF, replication and extent growth, typed predicates and original Student tail and inverse boundaries.
- Formula fixtures: 169 results from all represented legacy and compatible right- and two-tail Student FODS formula cells and their array followers, plus 27 predicate results from original ISNUMBER and ISODD books. Earlier statistical formula fixture projections also remain green.
- Scope: Calc statistical report host, original worksheet formulas, typed matrix operands, native coordinate jumps and analysis functions. The matrix conditional implementation covers IF and the represented arithmetic and scalar-parameter Student functions; other matrix jump opcodes are outside this task.

- Commands: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/ttest-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/ttest-source-paths.txt`, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/ttest-provenance.ts`, and `git diff --check`.
- Result: pass. Scoped provenance resolves 62 markers and 15 runtime modules with zero semantic violations.
- Upstream finding: CALC-1063 records the original paired t-test probability rows' inequality text. Calc preserves the source labels and formulas. The Help control uses the existing disabled browser presentation.
- Skipped: full test suite. Reason: user requires affected tests only to avoid host overload. Risk: unrelated modules were outside this block. Approval: user.
