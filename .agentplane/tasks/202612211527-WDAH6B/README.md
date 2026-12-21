---
id: "202612211527-WDAH6B"
title: "Match keyboard behavior for connected Writer table resizing"
result_summary: "Aligned Writer table resizing keys with native row and column behavior."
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
  updated_at: "2026-12-21T15:27:10.640Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T15:36:31.204Z"
  updated_by: "CODER"
  note: "Verified 9473e73b4 with 40 focused Writer unit tests, 34 Chrome checks, lint, build, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T15:36:31.685Z"
  updated_by: "EVALUATOR"
  note: "Writer table sizing follows native key direction and preserves undo."
  evaluated_sha: "9473e73b4e6c3fb93ac901a98b20bd9eacd7ea95"
  blueprint_digest: "1552b34bc73da34bf23a9d6a040772b0187bebafe3d00a15c996e84c66790043"
  evidence_refs:
    - ".agentplane/tasks/202612211527-WDAH6B/README.md"
    - ".agentplane/tasks/202612211527-WDAH6B/quality/20261221-153631685-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211527-WDAH6B/quality/20261221-153631685-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211527-WDAH6B/quality/20261221-153631685-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211527-WDAH6B/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-navigation.spec.ts"
    - "apps/office/src/sw/source/core/docnode/native-column-frame-normalization.test.ts"
  findings:
    - "Keyboard and mouse regression checks passed."
commit:
  hash: "9473e73b4e6c3fb93ac901a98b20bd9eacd7ea95"
  message: "🐛 WDAH6B code: match Writer table keyboard sizing and undo"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer table keyboard sizing, selection and history."
  -
    author: "CODER"
    body: "Verified: 40 Writer unit and 34 targeted browser checks passed with typecheck, build and lint."
events:
  -
    type: "status"
    at: "2026-12-21T15:27:10.999Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table keyboard sizing, selection and history."
  -
    type: "verify"
    at: "2026-12-21T15:36:31.204Z"
    author: "CODER"
    state: "ok"
    note: "Verified 9473e73b4 with 40 focused Writer unit tests, 34 Chrome checks, lint, build, types and whitespace."
  -
    type: "status"
    at: "2026-12-21T15:37:40.758Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 40 Writer unit and 34 targeted browser checks passed with typecheck, build and lint."
doc_version: 3
doc_updated_at: "2026-12-21T15:37:40.759Z"
doc_updated_by: "CODER"
description: "Audit mounted Writer row and column sizing against upstream SwEditWin boundary handling and correct keyboard gestures, limits, focus and history. Keep the existing command set and leave dialogs and file workflows unchanged."
sections:
  Summary: |-
    Match keyboard behavior for connected Writer table resizing

    Audit mounted Writer row and column sizing against upstream SwEditWin boundary handling and correct keyboard gestures, limits, focus and history. Keep the existing command set and leave dialogs and file workflows unchanged.
  Scope: |-
    - In scope: Audit mounted Writer row and column sizing against upstream SwEditWin boundary handling and correct keyboard gestures, limits, focus and history. Keep the existing command set and leave dialogs and file workflows unchanged.
    - Out of scope: unrelated refactors not required for "Match keyboard behavior for connected Writer table resizing".
  Plan: "Check Writer table sizing and keyboard boundary behavior against SwEditWin, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer resizing keys and table model paths. Run targeted Writer unit tests and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T15:36:31.204Z — VERIFY — ok

    By: CODER

    Note: Verified 9473e73b4 with 40 focused Writer unit tests, 34 Chrome checks, lint, build, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T15:36:30.574Z, excerpt_hash=sha256:c0b9dbbdc0acf509b17362ff9d062474e9577eb9613b62c8433b8a27d75968ce

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211527-WDAH6B/blueprint/resolved-snapshot.json
    - old_digest: 1552b34bc73da34bf23a9d6a040772b0187bebafe3d00a15c996e84c66790043
    - current_digest: 1552b34bc73da34bf23a9d6a040772b0187bebafe3d00a15c996e84c66790043
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211527-WDAH6B

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211527-WDAH6B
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
  Findings: "Traced SwEditWin::KeyInput, fetab.cxx, tblrwcl.cxx and Writer.xcs. Alt+Right left a 288px column unchanged before the fix. With the default 5mm step it now grows by about 19px. Verified row content limits, adjacent and cell-local sizing, undo and macOS paragraph travel. npm run test:writer -- native-table-pointer.test.ts native-column-frame-normalization.test.ts native-tabrows.test.ts native-table-ruler.test.ts --maxWorkers=1 passed 40. Playwright Chrome writer-table-navigation writer-table-travel writer-native-table-column-drag writer-native-table-row-drag passed 34. Vite build, npm run typecheck, scoped eslint and git diff --check passed. Removed temporary browser config."
id_source: "generated"
---
## Summary

Match keyboard behavior for connected Writer table resizing

Audit mounted Writer row and column sizing against upstream SwEditWin boundary handling and correct keyboard gestures, limits, focus and history. Keep the existing command set and leave dialogs and file workflows unchanged.

## Scope

- In scope: Audit mounted Writer row and column sizing against upstream SwEditWin boundary handling and correct keyboard gestures, limits, focus and history. Keep the existing command set and leave dialogs and file workflows unchanged.
- Out of scope: unrelated refactors not required for "Match keyboard behavior for connected Writer table resizing".

## Plan

Check Writer table sizing and keyboard boundary behavior against SwEditWin, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer resizing keys and table model paths. Run targeted Writer unit tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T15:36:31.204Z — VERIFY — ok

By: CODER

Note: Verified 9473e73b4 with 40 focused Writer unit tests, 34 Chrome checks, lint, build, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T15:36:30.574Z, excerpt_hash=sha256:c0b9dbbdc0acf509b17362ff9d062474e9577eb9613b62c8433b8a27d75968ce

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211527-WDAH6B/blueprint/resolved-snapshot.json
- old_digest: 1552b34bc73da34bf23a9d6a040772b0187bebafe3d00a15c996e84c66790043
- current_digest: 1552b34bc73da34bf23a9d6a040772b0187bebafe3d00a15c996e84c66790043
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211527-WDAH6B

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211527-WDAH6B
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

Traced SwEditWin::KeyInput, fetab.cxx, tblrwcl.cxx and Writer.xcs. Alt+Right left a 288px column unchanged before the fix. With the default 5mm step it now grows by about 19px. Verified row content limits, adjacent and cell-local sizing, undo and macOS paragraph travel. npm run test:writer -- native-table-pointer.test.ts native-column-frame-normalization.test.ts native-tabrows.test.ts native-table-ruler.test.ts --maxWorkers=1 passed 40. Playwright Chrome writer-table-navigation writer-table-travel writer-native-table-column-drag writer-native-table-row-drag passed 34. Vite build, npm run typecheck, scoped eslint and git diff --check passed. Removed temporary browser config.
