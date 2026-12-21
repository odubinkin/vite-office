---
id: "202612211228-ENXV03"
title: "Keep Calc conditional formatting icons available without a reference checkout"
result_summary: "Packaged 56 native bitmaps and corrected Calc conditional icon scaling."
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
  updated_at: "2026-12-21T12:28:11.464Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T12:33:07.527Z"
  updated_by: "CODER"
  note: "Verified b5d5b252f with isolated build, five Chrome checks, 22 Calc unit checks, bitmap identity and type/lint checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T12:33:08.021Z"
  updated_by: "EVALUATOR"
  note: "All conditional bitmap assets ship with the browser project."
  evaluated_sha: "b5d5b252f541705f04200f1e74d2c34767d3fa9b"
  blueprint_digest: "6526ab4c9b73718458fd5c1cff207b09b9dc319a1abefe816626b714b37ef1df"
  evidence_refs:
    - ".agentplane/tasks/202612211228-ENXV03/README.md"
    - ".agentplane/tasks/202612211228-ENXV03/quality/20261221-123308021-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211228-ENXV03/quality/20261221-123308021-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211228-ENXV03/quality/20261221-123308021-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211228-ENXV03/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/ods-icon-sets.spec.ts"
    - "apps/office/src/sc/browser/presentation/ScCellIconSet.test.tsx"
  findings:
    - "Isolated build now displays and updates Calc icons at both 100 and 110 percent zoom."
commit:
  hash: "b5d5b252f541705f04200f1e74d2c34767d3fa9b"
  message: "🐛 ENXV03 code: package Calc conditional icons and scale them with the worksheet"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc conditional format icon mapping and build resources."
  -
    author: "CODER"
    body: "Verified: Calc conditional icons and worksheet scaling pass the targeted isolated build and browser checks."
events:
  -
    type: "status"
    at: "2026-12-21T12:28:11.829Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc conditional format icon mapping and build resources."
  -
    type: "verify"
    at: "2026-12-21T12:33:07.527Z"
    author: "CODER"
    state: "ok"
    note: "Verified b5d5b252f with isolated build, five Chrome checks, 22 Calc unit checks, bitmap identity and type/lint checks."
  -
    type: "status"
    at: "2026-12-21T12:34:19.957Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc conditional icons and worksheet scaling pass the targeted isolated build and browser checks."
doc_version: 3
doc_updated_at: "2026-12-21T12:34:19.959Z"
doc_updated_by: "CODER"
description: "Validate existing conditional icon bitmap mapping and painting against Calc. Restore missing resources in the tracked browser build and verify real ODS painting without vendor in the build context."
sections:
  Summary: |-
    Keep Calc conditional formatting icons available without a reference checkout

    Validate existing conditional icon bitmap mapping and painting against Calc. Restore missing resources in the tracked browser build and verify real ODS painting without vendor in the build context.
  Scope: |-
    - In scope: Validate existing conditional icon bitmap mapping and painting against Calc. Restore missing resources in the tracked browser build and verify real ODS painting without vendor in the build context.
    - Out of scope: unrelated refactors not required for "Keep Calc conditional formatting icons available without a reference checkout".
  Plan: "Check Calc conditional formatting icon sets and packaging against upstream resources, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc icon set resource mappings. Run targeted Calc conditional formatting unit checks and ODS browser checks using a build without vendor. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T12:33:07.527Z — VERIFY — ok

    By: CODER

    Note: Verified b5d5b252f with isolated build, five Chrome checks, 22 Calc unit checks, bitmap identity and type/lint checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:33:06.818Z, excerpt_hash=sha256:273e8888b1b8cf0005b6a03de0e228a88d18a0805f1324ffcb02c1b527214410

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211228-ENXV03/blueprint/resolved-snapshot.json
    - old_digest: 6526ab4c9b73718458fd5c1cff207b09b9dc319a1abefe816626b714b37ef1df
    - current_digest: 6526ab4c9b73718458fd5c1cff207b09b9dc319a1abefe816626b714b37ef1df
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211228-ENXV03

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211228-ENXV03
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
  Findings: "Scope: existing Calc conditional icon sets. Evidence: compared all 22 sets and 81 indexed slots against sc/source/core/data/colorscale.cxx and sc/inc/bitmaps.hlst and verified all 56 PNG files byte-for-byte. The initial isolated git archive build omitted the A1 arrow in tdf64401.ods. Result: b5d5b252f passed npm run test:calc -- ScCellIconSet.test.tsx calc-conditional-format.test.tsx ods-icon-sets.test.ts calc-zoom.test.tsx --maxWorkers=2 (22 checks), typecheck, scoped ESLint and git diff --check. Built Vite production from tracked apps/office, third_party, root package.json, .gitignore, tsconfig.base.json and staged files with no vendor directory. node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list calc/ods-icon-sets shared/toolbar-navigation --workers=2 passed five checks against that build, including worksheet zoom and threshold editing. Temporary config and isolated outputs removed."
id_source: "generated"
---
## Summary

Keep Calc conditional formatting icons available without a reference checkout

Validate existing conditional icon bitmap mapping and painting against Calc. Restore missing resources in the tracked browser build and verify real ODS painting without vendor in the build context.

## Scope

- In scope: Validate existing conditional icon bitmap mapping and painting against Calc. Restore missing resources in the tracked browser build and verify real ODS painting without vendor in the build context.
- Out of scope: unrelated refactors not required for "Keep Calc conditional formatting icons available without a reference checkout".

## Plan

Check Calc conditional formatting icon sets and packaging against upstream resources, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc icon set resource mappings. Run targeted Calc conditional formatting unit checks and ODS browser checks using a build without vendor. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T12:33:07.527Z — VERIFY — ok

By: CODER

Note: Verified b5d5b252f with isolated build, five Chrome checks, 22 Calc unit checks, bitmap identity and type/lint checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:33:06.818Z, excerpt_hash=sha256:273e8888b1b8cf0005b6a03de0e228a88d18a0805f1324ffcb02c1b527214410

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211228-ENXV03/blueprint/resolved-snapshot.json
- old_digest: 6526ab4c9b73718458fd5c1cff207b09b9dc319a1abefe816626b714b37ef1df
- current_digest: 6526ab4c9b73718458fd5c1cff207b09b9dc319a1abefe816626b714b37ef1df
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211228-ENXV03

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211228-ENXV03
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

Scope: existing Calc conditional icon sets. Evidence: compared all 22 sets and 81 indexed slots against sc/source/core/data/colorscale.cxx and sc/inc/bitmaps.hlst and verified all 56 PNG files byte-for-byte. The initial isolated git archive build omitted the A1 arrow in tdf64401.ods. Result: b5d5b252f passed npm run test:calc -- ScCellIconSet.test.tsx calc-conditional-format.test.tsx ods-icon-sets.test.ts calc-zoom.test.tsx --maxWorkers=2 (22 checks), typecheck, scoped ESLint and git diff --check. Built Vite production from tracked apps/office, third_party, root package.json, .gitignore, tsconfig.base.json and staged files with no vendor directory. node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list calc/ods-icon-sets shared/toolbar-navigation --workers=2 passed five checks against that build, including worksheet zoom and threshold editing. Temporary config and isolated outputs removed.
