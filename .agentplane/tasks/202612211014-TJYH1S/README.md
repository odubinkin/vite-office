---
id: "202612211014-TJYH1S"
title: "Align Calc keyboard navigation across merged and hidden cells"
result_summary: "Aligned formula selection and viewport tracking for Calc keyboard navigation."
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
  updated_at: "2026-12-21T10:15:10.567Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T10:24:57.840Z"
  updated_by: "CODER"
  note: "Verified 56d95b536 with 38 focused tests, 9 Chrome scenarios, typecheck, build, lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T10:24:58.351Z"
  updated_by: "EVALUATOR"
  note: "Calc keyboard navigation follows the formula endpoint and respects data boundaries."
  evaluated_sha: "56d95b5368f2933f95350ac3b839f906534f4a02"
  blueprint_digest: "428aa759b8a1e7269abc5bda1ffce385203914e8429c1a9fe8e72556dee4e0c9"
  evidence_refs:
    - ".agentplane/tasks/202612211014-TJYH1S/README.md"
    - ".agentplane/tasks/202612211014-TJYH1S/quality/20261221-102458351-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211014-TJYH1S/quality/20261221-102458351-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211014-TJYH1S/quality/20261221-102458351-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211014-TJYH1S/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/formula-pointing.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx"
  findings:
    - "Merged axes, hidden neighbors and formula reference motion passed."
commit:
  hash: "56d95b5368f2933f95350ac3b839f906534f4a02"
  message: "🐛 TJYH1S code: preserve Calc keyboard references and follow the moving endpoint"
comments:
  -
    author: "CODER"
    body: "Start: trace existing Calc arrow and selection paths across merged cells and hidden lines."
  -
    author: "CODER"
    body: "Verified: Calc formula arrows and merged cursor movements pass the focused checks with no drift."
events:
  -
    type: "status"
    at: "2026-12-21T10:15:10.929Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace existing Calc arrow and selection paths across merged cells and hidden lines."
  -
    type: "verify"
    at: "2026-12-21T10:24:57.840Z"
    author: "CODER"
    state: "ok"
    note: "Verified 56d95b536 with 38 focused tests, 9 Chrome scenarios, typecheck, build, lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T10:26:08.625Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc formula arrows and merged cursor movements pass the focused checks with no drift."
doc_version: 3
doc_updated_at: "2026-12-21T10:26:08.626Z"
doc_updated_by: "CODER"
description: "Compare the existing arrow and selection paths to pinned Calc cursor handling, reproduce and correct discrepancies for merged and hidden cells, and verify with focused tests."
sections:
  Summary: |-
    Align Calc keyboard navigation across merged and hidden cells

    Compare the existing arrow and selection paths to pinned Calc cursor handling, reproduce and correct discrepancies for merged and hidden cells, and verify with focused tests.
  Scope: |-
    - In scope: Compare the existing arrow and selection paths to pinned Calc cursor handling, reproduce and correct discrepancies for merged and hidden cells, and verify with focused tests.
    - Out of scope: unrelated refactors not required for "Align Calc keyboard navigation across merged and hidden cells".
  Plan: "Trace native and browser movement over merged areas and hidden lines. Test entry, exit, axis changes and selection. Correct existing cursor paths and validate with focused tests."
  Verify Steps: "Inspect native cursor handling. Run targeted Calc cursor and selection unit tests and focused browser navigation checks. Verify scoped ESLint, office types and diff whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T10:24:57.840Z — VERIFY — ok

    By: CODER

    Note: Verified 56d95b536 with 38 focused tests, 9 Chrome scenarios, typecheck, build, lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T10:24:57.000Z, excerpt_hash=sha256:4715f61915ca657b833a793c104bda43f425af08b3ee004a400cc4ee88a9ce70

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211014-TJYH1S/blueprint/resolved-snapshot.json
    - old_digest: 428aa759b8a1e7269abc5bda1ffce385203914e8429c1a9fe8e72556dee4e0c9
    - current_digest: 428aa759b8a1e7269abc5bda1ffce385203914e8429c1a9fe8e72556dee4e0c9
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211014-TJYH1S

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211014-TJYH1S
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
    Scope covers existing Calc keyboard movement, including merged and hidden cells and formula references. Native evidence comes from sc/source/ui/view/tabview2.cxx GetAreaMoveEndPosition and ExpandBlock, tabview3.cxx MoveCursorRel and sc/source/ui/app/inputhdl.cxx KeyInput. Shift keydown previously duplicated references, horizontal movement hid the endpoint and Ctrl+Shift+Right stayed at B1 instead of B1:J1. The browser now follows the endpoint, preserves the edit and supports data boundaries. Existing merge movement passed new checks on both axes.

    Commands run from apps/office include npm run test:calc -- calc-page-cursor.test.tsx calc-pointer-selection.test.tsx calc-cursor-commands.test.tsx tabview2-protection.test.ts formula-pointing.test.ts --maxWorkers=2, npm run typecheck, ../../node_modules/.bin/vite build and ../../node_modules/.bin/eslint on the eight changed files with --max-warnings 0. From the root ran node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list calc/formula-pointing calc/cell-selection --workers=2 with a temporary installed Chrome channel override, removed afterward. Ran git diff --cached --check.
    Result and evidence for 56d95b536 include 38 passing targeted unit tests and 9 passing browser scenarios plus clean type, build, lint and whitespace checks. No full suite run.
id_source: "generated"
---
## Summary

Align Calc keyboard navigation across merged and hidden cells

Compare the existing arrow and selection paths to pinned Calc cursor handling, reproduce and correct discrepancies for merged and hidden cells, and verify with focused tests.

## Scope

- In scope: Compare the existing arrow and selection paths to pinned Calc cursor handling, reproduce and correct discrepancies for merged and hidden cells, and verify with focused tests.
- Out of scope: unrelated refactors not required for "Align Calc keyboard navigation across merged and hidden cells".

## Plan

Trace native and browser movement over merged areas and hidden lines. Test entry, exit, axis changes and selection. Correct existing cursor paths and validate with focused tests.

## Verify Steps

Inspect native cursor handling. Run targeted Calc cursor and selection unit tests and focused browser navigation checks. Verify scoped ESLint, office types and diff whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T10:24:57.840Z — VERIFY — ok

By: CODER

Note: Verified 56d95b536 with 38 focused tests, 9 Chrome scenarios, typecheck, build, lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T10:24:57.000Z, excerpt_hash=sha256:4715f61915ca657b833a793c104bda43f425af08b3ee004a400cc4ee88a9ce70

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211014-TJYH1S/blueprint/resolved-snapshot.json
- old_digest: 428aa759b8a1e7269abc5bda1ffce385203914e8429c1a9fe8e72556dee4e0c9
- current_digest: 428aa759b8a1e7269abc5bda1ffce385203914e8429c1a9fe8e72556dee4e0c9
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211014-TJYH1S

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211014-TJYH1S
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

Scope covers existing Calc keyboard movement, including merged and hidden cells and formula references. Native evidence comes from sc/source/ui/view/tabview2.cxx GetAreaMoveEndPosition and ExpandBlock, tabview3.cxx MoveCursorRel and sc/source/ui/app/inputhdl.cxx KeyInput. Shift keydown previously duplicated references, horizontal movement hid the endpoint and Ctrl+Shift+Right stayed at B1 instead of B1:J1. The browser now follows the endpoint, preserves the edit and supports data boundaries. Existing merge movement passed new checks on both axes.

Commands run from apps/office include npm run test:calc -- calc-page-cursor.test.tsx calc-pointer-selection.test.tsx calc-cursor-commands.test.tsx tabview2-protection.test.ts formula-pointing.test.ts --maxWorkers=2, npm run typecheck, ../../node_modules/.bin/vite build and ../../node_modules/.bin/eslint on the eight changed files with --max-warnings 0. From the root ran node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list calc/formula-pointing calc/cell-selection --workers=2 with a temporary installed Chrome channel override, removed afterward. Ran git diff --cached --check.
Result and evidence for 56d95b536 include 38 passing targeted unit tests and 9 passing browser scenarios plus clean type, build, lint and whitespace checks. No full suite run.
