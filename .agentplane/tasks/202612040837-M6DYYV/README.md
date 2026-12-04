---
id: "202612040837-M6DYYV"
title: "Connect Calc F-Test and Z-Test with live two-variable analysis reports"
result_summary: "The native F-Test and Z-Test dialogs write live two-variable reports with worksheet references and compound undo."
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
  updated_at: "2026-12-04T08:37:44.475Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T08:50:29.722Z"
  updated_by: "CODER"
  note: "60 targeted tests passed across 12 Calc suites after fixing selection focus restoration, with all four pinned normal distribution fixture projections and static checks passing."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T08:50:45.275Z"
  updated_by: "EVALUATOR"
  note: "Both original native two-variable dialogs, normal formula fixtures and Calc checks passed."
  evaluated_sha: "be4fd41a1d4c47809974169ca56b3e2ceeb2d53e"
  blueprint_digest: "72ad036e537f142a4d33951536a78cf5f5299769534c75c2cfde42561667c7fa"
  evidence_refs:
    - ".agentplane/tasks/202612040837-M6DYYV/README.md"
    - ".agentplane/tasks/202612040837-M6DYYV/quality/20261204-085045275-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040837-M6DYYV/quality/20261204-085045275-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040837-M6DYYV/quality/20261204-085045275-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040837-M6DYYV/blueprint/resolved-snapshot.json"
    - "output/calc-next/ftzt-findings.md"
  findings:
    - "Both original report scenarios, matrix cell history and shared reference focus pass. CALC-1062 records the original F-Test label mismatch."
commit:
  hash: "be4fd41a1d4c47809974169ca56b3e2ceeb2d53e"
  message: "✨ M6DYYV calc: connect native F-Test and Z-Test reports"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 60 affected Calc tests and scoped static checks passed."
events:
  -
    type: "status"
    at: "2026-12-04T08:37:55.460Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T08:50:29.722Z"
    author: "CODER"
    state: "ok"
    note: "60 targeted tests passed across 12 Calc suites after fixing selection focus restoration, with all four pinned normal distribution fixture projections and static checks passing."
  -
    type: "status"
    at: "2026-12-04T08:51:47.112Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 60 affected Calc tests and scoped static checks passed."
doc_version: 3
doc_updated_at: "2026-12-04T08:51:47.113Z"
doc_updated_by: "CODER"
description: "Connect the pinned modeless two-variable statistical commands, worksheet range selection, original report geometry and formulas with grouped undo, and the standard normal distribution and inverse required for Z-Test."
sections:
  Summary: |-
    Connect Calc F-Test and Z-Test with live two-variable analysis reports

    Connect the pinned modeless two-variable statistical commands, worksheet range selection, original report geometry and formulas with grouped undo, and the standard normal distribution and inverse required for Z-Test.
  Scope: |-
    - In scope: Connect the pinned modeless two-variable statistical commands, worksheet range selection, original report geometry and formulas with grouped undo, and the standard normal distribution and inverse required for Z-Test.
    - Out of scope: unrelated refactors not required for "Connect Calc F-Test and Z-Test with live two-variable analysis reports".
  Plan: "Connect Calc's pinned F-Test and Z-Test commands through the common modeless StatisticsTwoVariableDialog contract. Implement the two input references, output reference, row and column grouping, live worksheet formulas and labels, Z-Test's editable assumptions and single-cell matrix formula, and native compound worksheet history. Reuse the existing Fisher functions and add the original standard normal distribution and inverse entry points and math required by the reports. Keep the source range and formula semantics including confirmed defects. Record provenance and transfer the source dialog and relevant function cases."
  Verify Steps: |-
    1. Port the pinned F-Test and Z-Test browser dialog cases. Verify native grouping, reference input and validity, exact report formulas, editable assumptions, recalculation and compound undo/redo.
    2. Test standard normal distribution and inverse against relevant pinned FODS cases and numerical boundaries in the represented implementation.
    3. Run affected Calc suites with one worker, then typecheck, scoped ESLint and Prettier, JSDoc, Calc resources, module boundaries, file size, scoped provenance and git diff --check. Skip the full suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T08:50:29.722Z — VERIFY — ok

    By: CODER

    Note: 60 targeted tests passed across 12 Calc suites after fixing selection focus restoration, with all four pinned normal distribution fixture projections and static checks passing.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T08:50:29.134Z, excerpt_hash=sha256:f24fcf45675b29f4a05a6c3cbe60df715a90e0a640988939adc5a66c1b129c5a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040837-M6DYYV/blueprint/resolved-snapshot.json
    - old_digest: 72ad036e537f142a4d33951536a78cf5f5299769534c75c2cfde42561667c7fa
    - current_digest: 72ad036e537f142a4d33951536a78cf5f5299769534c75c2cfde42561667c7fa
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040837-M6DYYV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040837-M6DYYV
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
    - Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-two-variable-statistics,calc-anova,calc-series-statistics,calc-matrix-comparison,calc-descriptive-statistics}.test.tsx src/sc/source/core/tool/{interpr3.normal-distribution,interpr3.f-distribution,statistical-aggregate-formula,token}.test.ts src/sc/source/filter/xml/{ods-descriptive-statistics,ods-matrix-formulas}.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`. Repeat the five presentation files with the same runner and options after preserving mounted reference input elements.
    - Result: pass across the final affected runs. The first combined run passed 59 cases and exposed a focus regression after grid selection. Preserving the mounted reference edits fixed the original focus restoration and all 23 presentation tests passed on repetition. The last four-case repeat on the final source also passed.
    - Evidence: 60 distinct tests across 12 touched Calc suites. The original F-Test and Z-Test UI scenarios, cross-sheet row grouping, range picking, sheet-reference validity, live report dependencies and native Undo/Redo including the single-cell array all pass. Four original normal distribution and inverse FODS workbooks contribute 33 direct cases. Unit tests exercise extreme tail accuracy, round trips, original error codes and aliases.
    - Scope: native two-variable statistics lifecycle, formula and array entry owners, reference UI and affected statistics regressions. Projection excludes seven source vectorized matrix cases whose argument expansion lies outside this implementation slice.

    - Commands: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/ftzt-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/ftzt-source-paths.txt`, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/ftzt-provenance.ts`, `git diff --check`.
    - Result: pass. Provenance resolves 69 markers across 20 runtime modules and reports zero semantic violations.
    - Upstream finding: CALC-1062 documents the source reuse of the F<=f inequality in both tail labels. Label text and its original worksheet formulas are preserved.
    - Stack adaptations: the normal cumulative probability uses the equivalent upper incomplete gamma integral via the original Calc series and continued fraction, because JavaScript does not expose the platform erfc used by LibreOffice. Help uses the existing disabled browser presentation.
    - Skipped: full test suite. Reason: user reports it overloads the host and requires one-worker affected validation. Risk: unrelated areas are outside this block's validation. Approval: user.
id_source: "generated"
---
## Summary

Connect Calc F-Test and Z-Test with live two-variable analysis reports

Connect the pinned modeless two-variable statistical commands, worksheet range selection, original report geometry and formulas with grouped undo, and the standard normal distribution and inverse required for Z-Test.

## Scope

- In scope: Connect the pinned modeless two-variable statistical commands, worksheet range selection, original report geometry and formulas with grouped undo, and the standard normal distribution and inverse required for Z-Test.
- Out of scope: unrelated refactors not required for "Connect Calc F-Test and Z-Test with live two-variable analysis reports".

## Plan

Connect Calc's pinned F-Test and Z-Test commands through the common modeless StatisticsTwoVariableDialog contract. Implement the two input references, output reference, row and column grouping, live worksheet formulas and labels, Z-Test's editable assumptions and single-cell matrix formula, and native compound worksheet history. Reuse the existing Fisher functions and add the original standard normal distribution and inverse entry points and math required by the reports. Keep the source range and formula semantics including confirmed defects. Record provenance and transfer the source dialog and relevant function cases.

## Verify Steps

1. Port the pinned F-Test and Z-Test browser dialog cases. Verify native grouping, reference input and validity, exact report formulas, editable assumptions, recalculation and compound undo/redo.
2. Test standard normal distribution and inverse against relevant pinned FODS cases and numerical boundaries in the represented implementation.
3. Run affected Calc suites with one worker, then typecheck, scoped ESLint and Prettier, JSDoc, Calc resources, module boundaries, file size, scoped provenance and git diff --check. Skip the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T08:50:29.722Z — VERIFY — ok

By: CODER

Note: 60 targeted tests passed across 12 Calc suites after fixing selection focus restoration, with all four pinned normal distribution fixture projections and static checks passing.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T08:50:29.134Z, excerpt_hash=sha256:f24fcf45675b29f4a05a6c3cbe60df715a90e0a640988939adc5a66c1b129c5a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040837-M6DYYV/blueprint/resolved-snapshot.json
- old_digest: 72ad036e537f142a4d33951536a78cf5f5299769534c75c2cfde42561667c7fa
- current_digest: 72ad036e537f142a4d33951536a78cf5f5299769534c75c2cfde42561667c7fa
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040837-M6DYYV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040837-M6DYYV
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

- Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-two-variable-statistics,calc-anova,calc-series-statistics,calc-matrix-comparison,calc-descriptive-statistics}.test.tsx src/sc/source/core/tool/{interpr3.normal-distribution,interpr3.f-distribution,statistical-aggregate-formula,token}.test.ts src/sc/source/filter/xml/{ods-descriptive-statistics,ods-matrix-formulas}.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`. Repeat the five presentation files with the same runner and options after preserving mounted reference input elements.
- Result: pass across the final affected runs. The first combined run passed 59 cases and exposed a focus regression after grid selection. Preserving the mounted reference edits fixed the original focus restoration and all 23 presentation tests passed on repetition. The last four-case repeat on the final source also passed.
- Evidence: 60 distinct tests across 12 touched Calc suites. The original F-Test and Z-Test UI scenarios, cross-sheet row grouping, range picking, sheet-reference validity, live report dependencies and native Undo/Redo including the single-cell array all pass. Four original normal distribution and inverse FODS workbooks contribute 33 direct cases. Unit tests exercise extreme tail accuracy, round trips, original error codes and aliases.
- Scope: native two-variable statistics lifecycle, formula and array entry owners, reference UI and affected statistics regressions. Projection excludes seven source vectorized matrix cases whose argument expansion lies outside this implementation slice.

- Commands: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/ftzt-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/ftzt-source-paths.txt`, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/ftzt-provenance.ts`, `git diff --check`.
- Result: pass. Provenance resolves 69 markers across 20 runtime modules and reports zero semantic violations.
- Upstream finding: CALC-1062 documents the source reuse of the F<=f inequality in both tail labels. Label text and its original worksheet formulas are preserved.
- Stack adaptations: the normal cumulative probability uses the equivalent upper incomplete gamma integral via the original Calc series and continued fraction, because JavaScript does not expose the platform erfc used by LibreOffice. Help uses the existing disabled browser presentation.
- Skipped: full test suite. Reason: user reports it overloads the host and requires one-worker affected validation. Risk: unrelated areas are outside this block's validation. Approval: user.
