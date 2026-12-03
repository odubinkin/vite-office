---
id: "202612030739-RGGE33"
title: "Connect Calc tracked change comments"
result_summary: "Connected tracked change comments to Calc Edit and restored native ODS comment space import."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T07:39:58.329Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T07:49:36.911Z"
  updated_by: "CODER"
  note: "14 unique focused tests passed, including the mounted upstream workbook and native comment travel, cancellation, typed dispatch, Worker transfer and ODS reopen. Typecheck, lint, formatting, JSDoc, boundaries, size, provenance and diff verified."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T07:49:38.132Z"
  updated_by: "EVALUATOR"
  note: "Native tracked change comment dispatch, dialog travel and persistence verified for loaded Calc workbooks."
  evaluated_sha: "5064f5d2152089733cb778c2cf75dd74ce34c524"
  blueprint_digest: "b2d57e7f761bbcae1a8d0c0ffc14652c3d84b8266dddb5bceee969a3f565bb3d"
  evidence_refs:
    - ".agentplane/tasks/202612030739-RGGE33/README.md"
    - ".agentplane/tasks/202612030739-RGGE33/quality/20261203-074938132-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612030739-RGGE33/quality/20261203-074938132-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612030739-RGGE33/quality/20261203-074938132-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612030739-RGGE33/blueprint/resolved-snapshot.json"
    - "output/calc-next/RGGE33-final-tests.log"
    - "output/calc-next/RGGE33-travel-final.log"
    - "output/calc-next/RGGE33-provenance.log"
  findings:
    - "Focused source and mounted tests show original lookup, comment commit, native cancel behavior and ODS space handling."
commit:
  hash: "5064f5d2152089733cb778c2cf75dd74ce34c524"
  message: "✨ RGGE33 calc: connect tracked change comments"
comments:
  -
    author: "CODER"
    body: "Start: Connect original tracked change comments to the existing loaded Calc action model."
  -
    author: "CODER"
    body: "Verified: 14 focused tests cover native comment dispatch and travel, ODS and Worker roundtrip, view filtering and change geometry."
events:
  -
    type: "status"
    at: "2026-12-03T07:39:58.705Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect original tracked change comments to the existing loaded Calc action model."
  -
    type: "verify"
    at: "2026-12-03T07:49:36.911Z"
    author: "CODER"
    state: "ok"
    note: "14 unique focused tests passed, including the mounted upstream workbook and native comment travel, cancellation, typed dispatch, Worker transfer and ODS reopen. Typecheck, lint, formatting, JSDoc, boundaries, size, provenance and diff verified."
  -
    type: "status"
    at: "2026-12-03T07:50:36.994Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 14 focused tests cover native comment dispatch and travel, ODS and Worker roundtrip, view filtering and change geometry."
doc_version: 3
doc_updated_at: "2026-12-03T07:50:36.994Z"
doc_updated_by: "CODER"
description: "Expose existing change actions and their comments through the original Edit Track Changes slot and native comment dialog, including navigation and ODS persistence."
sections:
  Summary: |-
    Connect Calc tracked change comments

    Expose existing change actions and their comments through the original Edit Track Changes slot and native comment dialog, including navigation and ODS persistence.
  Scope: |-
    - In scope: Expose existing change actions and their comments through the original Edit Track Changes slot and native comment dialog, including navigation and ODS persistence.
    - Out of scope: unrelated refactors not required for "Connect Calc tracked change comments".
  Plan: "Port native cursor lookup, change action visibility, comment mutation and dialog navigation for loaded tracked changes. Reuse existing Calc display criteria, change track and ODS codec. Add the native typed slot, browser comment dialog, focused UI and ODS coverage, and registry evidence. Keep native commit-on-navigation and no dedicated undo."
  Verify Steps: |-
    1. Run focused Calc tracked change comment, highlighting, ODS and codec tests on one worker.
    2. Verify command, navigation and cancellation in the mounted Calc UI with an upstream fixture.
    3. Run office typechecking, scoped lint, formatting, JSDoc, boundaries, file-size, provenance and git diff checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T07:49:36.911Z — VERIFY — ok

    By: CODER

    Note: 14 unique focused tests passed, including the mounted upstream workbook and native comment travel, cancellation, typed dispatch, Worker transfer and ODS reopen. Typecheck, lint, formatting, JSDoc, boundaries, size, provenance and diff verified.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T07:49:36.323Z, excerpt_hash=sha256:5aaaee2157522572e2316e0f3fac5b574871995b96deab3166cc68a1233b664d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030739-RGGE33/blueprint/resolved-snapshot.json
    - old_digest: b2d57e7f761bbcae1a8d0c0ffc14652c3d84b8266dddb5bceee969a3f565bb3d
    - current_digest: b2d57e7f761bbcae1a8d0c0ffc14652c3d84b8266dddb5bceee969a3f565bb3d
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612030739-RGGE33

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612030739-RGGE33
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
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-change-comment,calc-show-changes}.test.tsx src/sc/source/filter/xml/ods-tracked-cell-content.test.ts src/sc/source/ui/view/tabview3.test.ts --testTimeout=90000 --maxWorkers=1 --reporter=verbose. Reran only calc-change-comment.test.tsx after adding explicit Previous and repeated Next assertions.
      Result: pass.
      Evidence: 14 unique tests across four files. The mounted source fixture exercises cursor admission, real typed dispatch, move origin precedence, view criteria, navigation with cursor selection, cancel, OK, saved generation, Worker transfer and ODS reopen.
    - Command: npm run typecheck --workspace @vite-office/office -- --incremental --tsBuildInfoFile "$PWD/output/calc-next/typecheck.tsbuildinfo"; xargs node_modules/.bin/eslint < output/calc-next/RGGE33-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/RGGE33-paths.txt; node output/calc-next/RGGE33-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/RGGE33-provenance.ts; node_modules/.bin/tsx output/calc-next/RGGE33-semantics.ts; git diff --check.
      Result: pass.
      Evidence: 15 authored files, 14 runtime records and 34 source and test markers resolved across the new capability.
    - Initial mounting exposed a cross-realm typed buffer mismatch in the fixture helper. The follow-up exposed the original Calc plain-content implementation's missing text:s branch in this port. The corrected import expands native space markup and retains the original treatment of inline line breaks and tabs.
    - Navigation keeps already applied comments on Cancel (CALC-989). The native ODS import drops inline tab and line break elements (CALC-990).
    - Scope: Existing browser-loaded change history and represented ODS and Worker I/O. Desktop shared-document and read-only review services are outside this path.
id_source: "generated"
---
## Summary

Connect Calc tracked change comments

Expose existing change actions and their comments through the original Edit Track Changes slot and native comment dialog, including navigation and ODS persistence.

## Scope

- In scope: Expose existing change actions and their comments through the original Edit Track Changes slot and native comment dialog, including navigation and ODS persistence.
- Out of scope: unrelated refactors not required for "Connect Calc tracked change comments".

## Plan

Port native cursor lookup, change action visibility, comment mutation and dialog navigation for loaded tracked changes. Reuse existing Calc display criteria, change track and ODS codec. Add the native typed slot, browser comment dialog, focused UI and ODS coverage, and registry evidence. Keep native commit-on-navigation and no dedicated undo.

## Verify Steps

1. Run focused Calc tracked change comment, highlighting, ODS and codec tests on one worker.
2. Verify command, navigation and cancellation in the mounted Calc UI with an upstream fixture.
3. Run office typechecking, scoped lint, formatting, JSDoc, boundaries, file-size, provenance and git diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T07:49:36.911Z — VERIFY — ok

By: CODER

Note: 14 unique focused tests passed, including the mounted upstream workbook and native comment travel, cancellation, typed dispatch, Worker transfer and ODS reopen. Typecheck, lint, formatting, JSDoc, boundaries, size, provenance and diff verified.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T07:49:36.323Z, excerpt_hash=sha256:5aaaee2157522572e2316e0f3fac5b574871995b96deab3166cc68a1233b664d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030739-RGGE33/blueprint/resolved-snapshot.json
- old_digest: b2d57e7f761bbcae1a8d0c0ffc14652c3d84b8266dddb5bceee969a3f565bb3d
- current_digest: b2d57e7f761bbcae1a8d0c0ffc14652c3d84b8266dddb5bceee969a3f565bb3d
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612030739-RGGE33

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612030739-RGGE33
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

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-change-comment,calc-show-changes}.test.tsx src/sc/source/filter/xml/ods-tracked-cell-content.test.ts src/sc/source/ui/view/tabview3.test.ts --testTimeout=90000 --maxWorkers=1 --reporter=verbose. Reran only calc-change-comment.test.tsx after adding explicit Previous and repeated Next assertions.
  Result: pass.
  Evidence: 14 unique tests across four files. The mounted source fixture exercises cursor admission, real typed dispatch, move origin precedence, view criteria, navigation with cursor selection, cancel, OK, saved generation, Worker transfer and ODS reopen.
- Command: npm run typecheck --workspace @vite-office/office -- --incremental --tsBuildInfoFile "$PWD/output/calc-next/typecheck.tsbuildinfo"; xargs node_modules/.bin/eslint < output/calc-next/RGGE33-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/RGGE33-paths.txt; node output/calc-next/RGGE33-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/RGGE33-provenance.ts; node_modules/.bin/tsx output/calc-next/RGGE33-semantics.ts; git diff --check.
  Result: pass.
  Evidence: 15 authored files, 14 runtime records and 34 source and test markers resolved across the new capability.
- Initial mounting exposed a cross-realm typed buffer mismatch in the fixture helper. The follow-up exposed the original Calc plain-content implementation's missing text:s branch in this port. The corrected import expands native space markup and retains the original treatment of inline line breaks and tabs.
- Navigation keeps already applied comments on Cancel (CALC-989). The native ODS import drops inline tab and line break elements (CALC-990).
- Scope: Existing browser-loaded change history and represented ODS and Worker I/O. Desktop shared-document and read-only review services are outside this path.
