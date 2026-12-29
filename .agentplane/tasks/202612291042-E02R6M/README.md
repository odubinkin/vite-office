---
id: "202612291042-E02R6M"
title: "Audit Calc formula reference cursor movement and merge transitions"
result_summary: "Paint Calc formula references through the full merged endpoint"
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
  updated_at: "2026-12-29T10:42:55.453Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T10:47:25.152Z"
  updated_by: "CODER"
  note: "Passed 63 targeted Calc tests across 8 files, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T10:47:26.176Z"
  updated_by: "EVALUATOR"
  note: "Paint Calc formula references through the full merged endpoint"
  evaluated_sha: "61d85b10a6c43ceb222e8d9becf595ad11fb6096"
  blueprint_digest: "c011eeead1a2102d18d737e6c2259de1eb8f4bb72fa0f40f1667fa73ca937346"
  evidence_refs:
    - ".agentplane/tasks/202612291042-E02R6M/README.md"
    - ".agentplane/tasks/202612291042-E02R6M/quality/20261229-104726176-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291042-E02R6M/quality/20261229-104726176-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291042-E02R6M/quality/20261229-104726176-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291042-E02R6M/blueprint/resolved-snapshot.json"
    - "61d85b10a6c43ceb222e8d9becf595ad11fb6096"
  findings:
    - "Passed 63 targeted Calc tests across 8 files, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "61d85b10a6c43ceb222e8d9becf595ad11fb6096"
  message: "🐛 E02R6M code: Paint Calc formula references through the full merged endpoint"
comments:
  -
    author: "CODER"
    body: "Start: trace Calc table command selection boundaries using pinned sources and targeted regressions."
  -
    author: "CODER"
    body: "Verified: Passed 63 targeted Calc tests across 8 files, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T10:42:56.578Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Calc table command selection boundaries using pinned sources and targeted regressions."
  -
    type: "verify"
    at: "2026-12-29T10:47:25.152Z"
    author: "CODER"
    state: "ok"
    note: "Passed 63 targeted Calc tests across 8 files, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T10:49:00.087Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 63 targeted Calc tests across 8 files, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T10:49:00.088Z"
doc_updated_by: "CODER"
description: "Verify existing Calc formula reference keyboard movement and state transitions against pinned Calc sources. Correct confirmed cursor discrepancies and test through connected commands."
sections:
  Summary: |-
    Audit Calc formula reference cursor movement and merge transitions

    Verify existing Calc formula reference keyboard movement and state transitions against pinned Calc sources. Correct confirmed cursor discrepancies and test through connected commands.
  Scope: |-
    - In scope: Verify existing Calc formula reference keyboard movement and state transitions against pinned Calc sources. Correct confirmed cursor discrepancies and test through connected commands.
    - Out of scope: unrelated refactors not required for "Audit Calc formula reference cursor movement and merge transitions".
  Plan: "Trace formula navigation through Calc commands, reproduce reference cursor discrepancies, correct affected range handling and add targeted regression coverage."
  Verify Steps: "Compare against pinned Calc selection handling. Run targeted Calc regression tests for reference input and cursor movement, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T10:47:25.152Z — VERIFY — ok

    By: CODER

    Note: Passed 63 targeted Calc tests across 8 files, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T10:47:24.102Z, excerpt_hash=sha256:5556a9e20d5136f343ae8035255ca809e35cd516b964f8dcddb22b014fb9ed72

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291042-E02R6M/blueprint/resolved-snapshot.json
    - old_digest: c011eeead1a2102d18d737e6c2259de1eb8f4bb72fa0f40f1667fa73ca937346
    - current_digest: c011eeead1a2102d18d737e6c2259de1eb8f4bb72fa0f40f1667fa73ca937346
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291042-E02R6M

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291042-E02R6M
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
    Command: cd apps/office && npm run test:calc -- calc-formula-pointing.test formula-pointing.test tabview2-protection.test reference-input.test calc-pointer-selection.test calc-selection-mode.test calc-range-finder.test inputhdl.rangefinder.test --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/calc-grid-axis.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScRangeFinderOverlay.tsx apps/office/src/sc/browser/presentation/calc-formula-pointing.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/calc-grid-axis.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScRangeFinderOverlay.tsx apps/office/src/sc/browser/presentation/calc-formula-pointing.test.tsx
    Result: pass
    Evidence: Pinned gridwin4.cxx uses DrawRefMark for active input and range finder marks. output.cxx orders coordinates and extends the merged end before painting. Before correction the mounted keyboard test failed on the right border in LTR and left in RTL. D4:E5 now paints all four edges while the formula remains =D4. Reversing with Shift paints C4:E5, retains logical endpoint C4 and keeps the editing cursor in C4.
    Scope: Calc reference rendering for existing input and range finder overlays. No changes to stored formulas or navigation commands.
id_source: "generated"
---
## Summary

Audit Calc formula reference cursor movement and merge transitions

Verify existing Calc formula reference keyboard movement and state transitions against pinned Calc sources. Correct confirmed cursor discrepancies and test through connected commands.

## Scope

- In scope: Verify existing Calc formula reference keyboard movement and state transitions against pinned Calc sources. Correct confirmed cursor discrepancies and test through connected commands.
- Out of scope: unrelated refactors not required for "Audit Calc formula reference cursor movement and merge transitions".

## Plan

Trace formula navigation through Calc commands, reproduce reference cursor discrepancies, correct affected range handling and add targeted regression coverage.

## Verify Steps

Compare against pinned Calc selection handling. Run targeted Calc regression tests for reference input and cursor movement, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T10:47:25.152Z — VERIFY — ok

By: CODER

Note: Passed 63 targeted Calc tests across 8 files, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T10:47:24.102Z, excerpt_hash=sha256:5556a9e20d5136f343ae8035255ca809e35cd516b964f8dcddb22b014fb9ed72

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291042-E02R6M/blueprint/resolved-snapshot.json
- old_digest: c011eeead1a2102d18d737e6c2259de1eb8f4bb72fa0f40f1667fa73ca937346
- current_digest: c011eeead1a2102d18d737e6c2259de1eb8f4bb72fa0f40f1667fa73ca937346
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291042-E02R6M

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291042-E02R6M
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

Command: cd apps/office && npm run test:calc -- calc-formula-pointing.test formula-pointing.test tabview2-protection.test reference-input.test calc-pointer-selection.test calc-selection-mode.test calc-range-finder.test inputhdl.rangefinder.test --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/calc-grid-axis.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScRangeFinderOverlay.tsx apps/office/src/sc/browser/presentation/calc-formula-pointing.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/calc-grid-axis.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScRangeFinderOverlay.tsx apps/office/src/sc/browser/presentation/calc-formula-pointing.test.tsx
Result: pass
Evidence: Pinned gridwin4.cxx uses DrawRefMark for active input and range finder marks. output.cxx orders coordinates and extends the merged end before painting. Before correction the mounted keyboard test failed on the right border in LTR and left in RTL. D4:E5 now paints all four edges while the formula remains =D4. Reversing with Shift paints C4:E5, retains logical endpoint C4 and keeps the editing cursor in C4.
Scope: Calc reference rendering for existing input and range finder overlays. No changes to stored formulas or navigation commands.
