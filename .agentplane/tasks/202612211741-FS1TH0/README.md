---
id: "202612211741-FS1TH0"
title: "Align Calc Navigator contents keyboard travel and activation"
result_summary: "Aligned Calc contents tree selection, expansion and activation with upstream."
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
  updated_at: "2026-12-21T17:41:41.809Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T17:47:44.379Z"
  updated_by: "CODER"
  note: "Verified eca3c2896 with 31 focused unit tests, 8 Chrome tests and extended pointer replay, build, types and scoped lint."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T17:47:44.865Z"
  updated_by: "EVALUATOR"
  note: "Calc contents tree matches traced activation and travel."
  evaluated_sha: "eca3c2896718c59bb0ccc72bd0a00949415a8ed3"
  blueprint_digest: "26ec3fe9b13c798e4ad9f99c58d11634590fa3a98799f508d11f474b666683bb"
  evidence_refs:
    - ".agentplane/tasks/202612211741-FS1TH0/README.md"
    - ".agentplane/tasks/202612211741-FS1TH0/quality/20261221-174744865-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211741-FS1TH0/quality/20261221-174744865-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211741-FS1TH0/quality/20261221-174744865-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211741-FS1TH0/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/navigator-tree.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-sheet-rename.test.tsx"
  findings:
    - "Single Tab stop and separate activation survived panel reopen in Chrome."
commit:
  hash: "eca3c2896718c59bb0ccc72bd0a00949415a8ed3"
  message: "🐛 FS1TH0 code: align Calc Navigator contents selection and activation with VCL"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc Navigator contents keyboard, category expansion and activation."
  -
    author: "CODER"
    body: "Verified: Calc Navigator tree activation and travel checks passed."
events:
  -
    type: "status"
    at: "2026-12-21T17:41:42.170Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc Navigator contents keyboard, category expansion and activation."
  -
    type: "verify"
    at: "2026-12-21T17:47:44.379Z"
    author: "CODER"
    state: "ok"
    note: "Verified eca3c2896 with 31 focused unit tests, 8 Chrome tests and extended pointer replay, build, types and scoped lint."
  -
    type: "status"
    at: "2026-12-21T17:48:54.025Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc Navigator tree activation and travel checks passed."
doc_version: 3
doc_updated_at: "2026-12-21T17:48:54.025Z"
doc_updated_by: "CODER"
description: "Trace upstream Calc Navigator tree selection and activation for the four connected contents categories. Correct keyboard and pointer discrepancies without exposing new categories or commands."
sections:
  Summary: |-
    Align Calc Navigator contents keyboard travel and activation

    Trace upstream Calc Navigator tree selection and activation for the four connected contents categories. Correct keyboard and pointer discrepancies without exposing new categories or commands.
  Scope: |-
    - In scope: Trace upstream Calc Navigator tree selection and activation for the four connected contents categories. Correct keyboard and pointer discrepancies without exposing new categories or commands.
    - Out of scope: unrelated refactors not required for "Align Calc Navigator contents keyboard travel and activation".
  Plan: "Check Calc Navigator contents keyboard, category expansion and activation against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScContentTree and VCL tree handlers. Run targeted Calc Navigator unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T17:47:44.379Z — VERIFY — ok

    By: CODER

    Note: Verified eca3c2896 with 31 focused unit tests, 8 Chrome tests and extended pointer replay, build, types and scoped lint.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:47:43.726Z, excerpt_hash=sha256:ff39aa461080d5952a8072fbf5708df0df99156435efaf4488f15bbd501846f3

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211741-FS1TH0/blueprint/resolved-snapshot.json
    - old_digest: 26ec3fe9b13c798e4ad9f99c58d11634590fa3a98799f508d11f474b666683bb
    - current_digest: 26ec3fe9b13c798e4ad9f99c58d11634590fa3a98799f508d11f474b666683bb
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211741-FS1TH0

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211741-FS1TH0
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
  Findings: "Compared ScNavigatorSettings in navipi.cxx, ScContentTree::ApplyNavigatorSettings and KeyInputHdl in content.cxx, SalInstanceTreeView::set_sensitive and SvImpLBox::KeyInput. The browser regression initially found four expanded details with separately tabbable buttons. Contents now starts on Sheets, retains expansion and child position and keeps selection separate from activation. Empty roots are dimmed but reachable. Ran npm run test:calc -- calc-links.test.tsx calc-scenarios.test.tsx calc-duplicate-sheet.test.tsx calc-sheet-rename.test.tsx calc-status-bar.test.tsx --maxWorkers=1 (31 passed), npm run typecheck, vite build, scoped ESLint and git diff --check. Playwright calc/navigator-tree shared/sidebar-images calc/status-controls passed 8 Chrome tests. Reran calc/navigator-tree with disclosure, double click and Space assertions. Removed local Chrome config."
id_source: "generated"
---
## Summary

Align Calc Navigator contents keyboard travel and activation

Trace upstream Calc Navigator tree selection and activation for the four connected contents categories. Correct keyboard and pointer discrepancies without exposing new categories or commands.

## Scope

- In scope: Trace upstream Calc Navigator tree selection and activation for the four connected contents categories. Correct keyboard and pointer discrepancies without exposing new categories or commands.
- Out of scope: unrelated refactors not required for "Align Calc Navigator contents keyboard travel and activation".

## Plan

Check Calc Navigator contents keyboard, category expansion and activation against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScContentTree and VCL tree handlers. Run targeted Calc Navigator unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T17:47:44.379Z — VERIFY — ok

By: CODER

Note: Verified eca3c2896 with 31 focused unit tests, 8 Chrome tests and extended pointer replay, build, types and scoped lint.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:47:43.726Z, excerpt_hash=sha256:ff39aa461080d5952a8072fbf5708df0df99156435efaf4488f15bbd501846f3

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211741-FS1TH0/blueprint/resolved-snapshot.json
- old_digest: 26ec3fe9b13c798e4ad9f99c58d11634590fa3a98799f508d11f474b666683bb
- current_digest: 26ec3fe9b13c798e4ad9f99c58d11634590fa3a98799f508d11f474b666683bb
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211741-FS1TH0

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211741-FS1TH0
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

Compared ScNavigatorSettings in navipi.cxx, ScContentTree::ApplyNavigatorSettings and KeyInputHdl in content.cxx, SalInstanceTreeView::set_sensitive and SvImpLBox::KeyInput. The browser regression initially found four expanded details with separately tabbable buttons. Contents now starts on Sheets, retains expansion and child position and keeps selection separate from activation. Empty roots are dimmed but reachable. Ran npm run test:calc -- calc-links.test.tsx calc-scenarios.test.tsx calc-duplicate-sheet.test.tsx calc-sheet-rename.test.tsx calc-status-bar.test.tsx --maxWorkers=1 (31 passed), npm run typecheck, vite build, scoped ESLint and git diff --check. Playwright calc/navigator-tree shared/sidebar-images calc/status-controls passed 8 Chrome tests. Reran calc/navigator-tree with disclosure, double click and Space assertions. Removed local Chrome config.
