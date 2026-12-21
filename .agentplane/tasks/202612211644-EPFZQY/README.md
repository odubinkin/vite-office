---
id: "202612211644-EPFZQY"
title: "Audit Writer table selection reversal and boundaries"
result_summary: "Aligned Writer Shift arrow table boundaries, text-edge fallback and selection reversal."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-21T16:44:46.748Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T16:54:21.071Z"
  updated_by: "CODER"
  note: "Verified 9e4698ffe with 35 focused Writer tests and 28 Chrome scenarios, build, typecheck, scoped lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T16:54:21.557Z"
  updated_by: "EVALUATOR"
  note: "Writer Shift travel respects table boundaries and reversal."
  evaluated_sha: "9e4698ffe590dd284d014628210fb5860ce0393c"
  blueprint_digest: "a074792a53a20a2ec329e2a4b1ae41ec5c52349fcd013248756eb83594b9530a"
  evidence_refs:
    - ".agentplane/tasks/202612211644-EPFZQY/README.md"
    - ".agentplane/tasks/202612211644-EPFZQY/quality/20261221-165421557-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211644-EPFZQY/quality/20261221-165421557-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211644-EPFZQY/quality/20261221-165421557-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211644-EPFZQY/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-table-selection.test.ts"
  findings:
    - "Both axes retain the anchor cell on reversal. Ordinary and Escape movement, mouse reversal, adjacent and nested tables and vertical text remain covered."
commit:
  hash: "9e4698ffe590dd284d014628210fb5860ce0393c"
  message: "🐛 EPFZQY code: preserve Writer box selections and respect Shift arrow table boundaries"
comments:
  -
    author: "CODER"
    body: "Start: inspect connected Writer table selection paths."
  -
    author: "CODER"
    body: "Verified: 35 focused Writer unit tests, 28 Chrome checks, build, typecheck, scoped lint and whitespace checks passed."
events:
  -
    type: "status"
    at: "2026-12-21T16:44:47.120Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect connected Writer table selection paths."
  -
    type: "verify"
    at: "2026-12-21T16:54:21.071Z"
    author: "CODER"
    state: "ok"
    note: "Verified 9e4698ffe with 35 focused Writer tests and 28 Chrome scenarios, build, typecheck, scoped lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T16:55:32.796Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 35 focused Writer unit tests, 28 Chrome checks, build, typecheck, scoped lint and whitespace checks passed."
doc_version: 3
doc_updated_at: "2026-12-21T16:55:32.797Z"
doc_updated_by: "CODER"
description: "Compare connected keyboard selection in Writer tables against native Writer, including extension, reversal, boundaries and interaction with cell text. Correct existing paths only. Exclude dialog and file workflows."
sections:
  Summary: |-
    Audit Writer table selection reversal and boundaries

    Compare connected keyboard selection in Writer tables against native Writer, including extension, reversal, boundaries and interaction with cell text. Correct existing paths only. Exclude dialog and file workflows.
  Scope: |-
    - In scope: Compare connected keyboard selection in Writer tables against native Writer, including extension, reversal, boundaries and interaction with cell text. Correct existing paths only. Exclude dialog and file workflows.
    - Out of scope: unrelated refactors not required for "Audit Writer table selection reversal and boundaries".
  Plan: "Check Writer table keyboard selection, reversal and boundaries against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer table cursor and selection handlers. Run targeted Writer table unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T16:54:21.071Z — VERIFY — ok

    By: CODER

    Note: Verified 9e4698ffe with 35 focused Writer tests and 28 Chrome scenarios, build, typecheck, scoped lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T16:54:20.435Z, excerpt_hash=sha256:a33d1d4042f00fbd0b1aa3adc47ad745268bdb52bc56adcc62480c608a13f06a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211644-EPFZQY/blueprint/resolved-snapshot.json
    - old_digest: a074792a53a20a2ec329e2a4b1ae41ec5c52349fcd013248756eb83594b9530a
    - current_digest: a074792a53a20a2ec329e2a4b1ae41ec5c52349fcd013248756eb83594b9530a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211644-EPFZQY

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211644-EPFZQY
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
  Findings: "Compared swcrsr.cxx SwCursor::IsSelOvr with Toggle and ChangePos, UpDown text-edge fallback and crsrsh.cxx UpdateCursor table ownership. Before correction Shift+Right entered Alpha00 from body text and Shift+Left escaped the first cell. Reversing a vertical box selection left zero boxes and blocked Up did not select to offset zero. Now adjacent tables are skipped as a unit, table marks stay local and a coincident DOM point preserves the native single-box mark until release. Passed npm run test:writer -- native-table-selection.test.ts native-table-selection-ownership.test.ts native-table-cursor-rings.test.tsx native-table-selection-commands.test.tsx writer-geometry.test.ts --maxWorkers=1 (35), Vite build, 27 focused Chrome checks in writer-native-table-selection, writer-table-navigation and writer-table-travel plus the mouse drag reversal test (28 total, temporary config removed), npm run typecheck, scoped ESLint and git diff --check."
id_source: "generated"
---
## Summary

Audit Writer table selection reversal and boundaries

Compare connected keyboard selection in Writer tables against native Writer, including extension, reversal, boundaries and interaction with cell text. Correct existing paths only. Exclude dialog and file workflows.

## Scope

- In scope: Compare connected keyboard selection in Writer tables against native Writer, including extension, reversal, boundaries and interaction with cell text. Correct existing paths only. Exclude dialog and file workflows.
- Out of scope: unrelated refactors not required for "Audit Writer table selection reversal and boundaries".

## Plan

Check Writer table keyboard selection, reversal and boundaries against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer table cursor and selection handlers. Run targeted Writer table unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T16:54:21.071Z — VERIFY — ok

By: CODER

Note: Verified 9e4698ffe with 35 focused Writer tests and 28 Chrome scenarios, build, typecheck, scoped lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T16:54:20.435Z, excerpt_hash=sha256:a33d1d4042f00fbd0b1aa3adc47ad745268bdb52bc56adcc62480c608a13f06a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211644-EPFZQY/blueprint/resolved-snapshot.json
- old_digest: a074792a53a20a2ec329e2a4b1ae41ec5c52349fcd013248756eb83594b9530a
- current_digest: a074792a53a20a2ec329e2a4b1ae41ec5c52349fcd013248756eb83594b9530a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211644-EPFZQY

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211644-EPFZQY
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

Compared swcrsr.cxx SwCursor::IsSelOvr with Toggle and ChangePos, UpDown text-edge fallback and crsrsh.cxx UpdateCursor table ownership. Before correction Shift+Right entered Alpha00 from body text and Shift+Left escaped the first cell. Reversing a vertical box selection left zero boxes and blocked Up did not select to offset zero. Now adjacent tables are skipped as a unit, table marks stay local and a coincident DOM point preserves the native single-box mark until release. Passed npm run test:writer -- native-table-selection.test.ts native-table-selection-ownership.test.ts native-table-cursor-rings.test.tsx native-table-selection-commands.test.tsx writer-geometry.test.ts --maxWorkers=1 (35), Vite build, 27 focused Chrome checks in writer-native-table-selection, writer-table-navigation and writer-table-travel plus the mouse drag reversal test (28 total, temporary config removed), npm run typecheck, scoped ESLint and git diff --check.
