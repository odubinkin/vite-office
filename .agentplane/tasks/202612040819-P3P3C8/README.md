---
id: "202612040819-P3P3C8"
title: "Connect Calc one- and two-factor ANOVA with live analysis tables and F statistics"
result_summary: "Calc supports the original one- and two-factor ANOVA command with live formulas and compound worksheet history."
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
  updated_at: "2026-12-04T08:19:51.850Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T08:35:31.199Z"
  updated_by: "CODER"
  note: "54 targeted Calc tests passed across 12 affected suites, including both original dialog cases and all 78 new direct worksheet fixture results. Type, lint, resource, boundary, size and provenance checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T08:35:41.886Z"
  updated_by: "EVALUATOR"
  note: "Native ANOVA dialog and worksheet calculation passed the affected suites and repository checks."
  evaluated_sha: "5fed28c31e70671b21731b349adfe62fbe5ac4e6"
  blueprint_digest: "8154f328f38b6ba33f5198c5b8916ddea5d2afb862c3037046cfe8c7a193fb65"
  evidence_refs:
    - ".agentplane/tasks/202612040819-P3P3C8/README.md"
    - ".agentplane/tasks/202612040819-P3P3C8/quality/20261204-083541886-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040819-P3P3C8/quality/20261204-083541886-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040819-P3P3C8/quality/20261204-083541886-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040819-P3P3C8/blueprint/resolved-snapshot.json"
    - "output/calc-next/anova-findings.md"
  findings:
    - "Both pinned UI cases and the selected Fisher and array fixtures pass. CALC-1061 records original mixed cross-sheet references."
commit:
  hash: "5fed28c31e70671b21731b349adfe62fbe5ac4e6"
  message: "✨ P3P3C8 calc: connect native ANOVA report and Fisher statistics"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 54 affected Calc tests and scoped static checks passed."
events:
  -
    type: "status"
    at: "2026-12-04T08:20:01.206Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T08:35:31.199Z"
    author: "CODER"
    state: "ok"
    note: "54 targeted Calc tests passed across 12 affected suites, including both original dialog cases and all 78 new direct worksheet fixture results. Type, lint, resource, boundary, size and provenance checks passed."
  -
    type: "status"
    at: "2026-12-04T08:37:18.382Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 54 affected Calc tests and scoped static checks passed."
doc_version: 3
doc_updated_at: "2026-12-04T08:37:18.383Z"
doc_updated_by: "CODER"
description: "Port the original modeless ANOVA UI, report layouts and formulas, workbook Alpha, native SUMPRODUCT and DEVSQ, and right-tail Fisher distribution and inverse services."
sections:
  Summary: |-
    Connect Calc one- and two-factor ANOVA with live analysis tables and F statistics

    Port the original modeless ANOVA UI, report layouts and formulas, workbook Alpha, native SUMPRODUCT and DEVSQ, and right-tail Fisher distribution and inverse services.
  Scope: |-
    - In scope: Port the original modeless ANOVA UI, report layouts and formulas, workbook Alpha, native SUMPRODUCT and DEVSQ, and right-tail Fisher distribution and inverse services.
    - Out of scope: unrelated refactors not required for "Connect Calc one- and two-factor ANOVA with live analysis tables and F statistics".
  Plan: "Connect the pinned modeless Calc Analysis of Variance command and its single-factor and two-factor-without-replication modes, original range/grouping/Alpha controls, report labels and live formulas with native grouped history. Port the native SUMPRODUCT, DEVSQ, right-tailed FDIST and FINV and shared matrix, beta and inverse calculation responsibilities needed by those report formulas. Preserve source supported cases, defaults and original error behaviors, and record confirmed suspected source defects."
  Verify Steps: |-
    1. Port the pinned original ANOVA dialog regression and tdf76731 F critical fixture. Check full single and two-factor tables, grouping and disabled replication controls, Alpha, cancellation, live dependencies and compound history.
    2. Validate SUMPRODUCT and DEVSQ operand and error behavior and the original Fisher distribution and inverse with selected pinned fixtures and numerical boundary cases.
    3. Run affected Calc tests with one worker, then check types, resources, scoped lint and formatting, JSDoc, boundaries, file size and provenance. Skip the full suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T08:35:31.199Z — VERIFY — ok

    By: CODER

    Note: 54 targeted Calc tests passed across 12 affected suites, including both original dialog cases and all 78 new direct worksheet fixture results. Type, lint, resource, boundary, size and provenance checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T08:35:30.596Z, excerpt_hash=sha256:0d93346f15820f93da3766f68a1d3258905c8f76c4d8b5fc8d970f9957104ca6

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040819-P3P3C8/blueprint/resolved-snapshot.json
    - old_digest: 8154f328f38b6ba33f5198c5b8916ddea5d2afb862c3037046cfe8c7a193fb65
    - current_digest: 8154f328f38b6ba33f5198c5b8916ddea5d2afb862c3037046cfe8c7a193fb65
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040819-P3P3C8

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040819-P3P3C8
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
    - Calc verification passed for 54 distinct tests in 12 affected suites with one Vitest worker and a 1536 MiB Node heap limit. The final 16-case ODF fixture suite passed after retaining the source division formula that supplies a SUMPRODUCT error operand. The other 11 suites passed on the preceding run.
    - Suites: calc-anova, calc-series-statistics, calc-matrix-comparison, calc-descriptive-statistics, interpr3.f-distribution, interpr3.paired, interpr3.descriptive, statistical-aggregate-formula, token, ods-descriptive-statistics, ods-matrix-formulas and Calc ui-resources.
    - Dialog evidence: both pinned ANOVA dialog regressions, the original tdf76731.ods F critical result, full two-factor output without replication, disabled controls, original mixed worksheet references, recalculation and compound history.
    - Formula evidence: 78 newly ported direct operand results from six pinned FODS workbooks, including SUMPRODUCT's division-error operand, and 121 previous results. Array expression evaluation, reference unions and unrelated checker formulas remain outside these fixture projections. Unit tests cover F aliases, limits and tiny tails, and SUMPRODUCT's array element typing and error behavior.
    - Static verification passed: typecheck, scoped ESLint and Prettier, JSDoc, Calc resource generation, module boundaries, file size, scoped provenance and git diff --check. Scoped provenance resolved 67 markers across 20 runtime modules with zero semantic violations.
    - CALC-1061 records the source's mixed cross-sheet references. Rows per sample remains disabled in both source modes. The Help control uses the existing disabled presentation. Full suite skipped per user instruction.
id_source: "generated"
---
## Summary

Connect Calc one- and two-factor ANOVA with live analysis tables and F statistics

Port the original modeless ANOVA UI, report layouts and formulas, workbook Alpha, native SUMPRODUCT and DEVSQ, and right-tail Fisher distribution and inverse services.

## Scope

- In scope: Port the original modeless ANOVA UI, report layouts and formulas, workbook Alpha, native SUMPRODUCT and DEVSQ, and right-tail Fisher distribution and inverse services.
- Out of scope: unrelated refactors not required for "Connect Calc one- and two-factor ANOVA with live analysis tables and F statistics".

## Plan

Connect the pinned modeless Calc Analysis of Variance command and its single-factor and two-factor-without-replication modes, original range/grouping/Alpha controls, report labels and live formulas with native grouped history. Port the native SUMPRODUCT, DEVSQ, right-tailed FDIST and FINV and shared matrix, beta and inverse calculation responsibilities needed by those report formulas. Preserve source supported cases, defaults and original error behaviors, and record confirmed suspected source defects.

## Verify Steps

1. Port the pinned original ANOVA dialog regression and tdf76731 F critical fixture. Check full single and two-factor tables, grouping and disabled replication controls, Alpha, cancellation, live dependencies and compound history.
2. Validate SUMPRODUCT and DEVSQ operand and error behavior and the original Fisher distribution and inverse with selected pinned fixtures and numerical boundary cases.
3. Run affected Calc tests with one worker, then check types, resources, scoped lint and formatting, JSDoc, boundaries, file size and provenance. Skip the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T08:35:31.199Z — VERIFY — ok

By: CODER

Note: 54 targeted Calc tests passed across 12 affected suites, including both original dialog cases and all 78 new direct worksheet fixture results. Type, lint, resource, boundary, size and provenance checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T08:35:30.596Z, excerpt_hash=sha256:0d93346f15820f93da3766f68a1d3258905c8f76c4d8b5fc8d970f9957104ca6

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040819-P3P3C8/blueprint/resolved-snapshot.json
- old_digest: 8154f328f38b6ba33f5198c5b8916ddea5d2afb862c3037046cfe8c7a193fb65
- current_digest: 8154f328f38b6ba33f5198c5b8916ddea5d2afb862c3037046cfe8c7a193fb65
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040819-P3P3C8

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040819-P3P3C8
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

- Calc verification passed for 54 distinct tests in 12 affected suites with one Vitest worker and a 1536 MiB Node heap limit. The final 16-case ODF fixture suite passed after retaining the source division formula that supplies a SUMPRODUCT error operand. The other 11 suites passed on the preceding run.
- Suites: calc-anova, calc-series-statistics, calc-matrix-comparison, calc-descriptive-statistics, interpr3.f-distribution, interpr3.paired, interpr3.descriptive, statistical-aggregate-formula, token, ods-descriptive-statistics, ods-matrix-formulas and Calc ui-resources.
- Dialog evidence: both pinned ANOVA dialog regressions, the original tdf76731.ods F critical result, full two-factor output without replication, disabled controls, original mixed worksheet references, recalculation and compound history.
- Formula evidence: 78 newly ported direct operand results from six pinned FODS workbooks, including SUMPRODUCT's division-error operand, and 121 previous results. Array expression evaluation, reference unions and unrelated checker formulas remain outside these fixture projections. Unit tests cover F aliases, limits and tiny tails, and SUMPRODUCT's array element typing and error behavior.
- Static verification passed: typecheck, scoped ESLint and Prettier, JSDoc, Calc resource generation, module boundaries, file size, scoped provenance and git diff --check. Scoped provenance resolved 67 markers across 20 runtime modules with zero semantic violations.
- CALC-1061 records the source's mixed cross-sheet references. Rows per sample remains disabled in both source modes. The Help control uses the existing disabled presentation. Full suite skipped per user instruction.
