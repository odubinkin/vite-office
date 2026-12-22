---
id: "202612220943-DE7V57"
title: "Audit Calc hidden row and column cursor travel"
result_summary: "Aligned Calc formula page following with ScTabView."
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
  updated_at: "2026-12-22T09:43:24.987Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T09:53:59.924Z"
  updated_by: "CODER"
  note: "Verified af38e1aaf and adjacent 5f58427ea with 39 Calc tests, 10 formula scenarios in Chrome, build, types, scoped lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T09:54:25.894Z"
  updated_by: "EVALUATOR"
  note: "Calc formula page motion aligns from the editing cursor across hidden rows and columns."
  evaluated_sha: "9d1e6130d2964a68b159607eb51bfe08e267361c"
  blueprint_digest: "1e01e37ff336ef19209c8c94b3473cafef967f58e73c0badc1c90b32d5a48887"
  evidence_refs:
    - ".agentplane/tasks/202612220943-DE7V57/README.md"
    - ".agentplane/tasks/202612220943-DE7V57/quality/20261222-095425894-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220943-DE7V57/quality/20261222-095425894-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220943-DE7V57/quality/20261222-095425894-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220943-DE7V57/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/controller/calc-reference-input.ts"
    - "apps/office/e2e/calc/formula-pointing.spec.ts"
  findings:
    - "Endpoint position matches the screen origin of the editing cell."
commit:
  hash: "9d1e6130d2964a68b159607eb51bfe08e267361c"
  message: "🧩 DE7V57 task: record Calc formula page checks"
comments:
  -
    author: "CODER"
    body: "Start: compare hidden-axis travel and selection with ScTabView."
  -
    author: "CODER"
    body: "Verified: 39 targeted tests, 10 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T09:43:25.346Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare hidden-axis travel and selection with ScTabView."
  -
    type: "verify"
    at: "2026-12-22T09:53:59.924Z"
    author: "CODER"
    state: "ok"
    note: "Verified af38e1aaf and adjacent 5f58427ea with 39 Calc tests, 10 formula scenarios in Chrome, build, types, scoped lint and whitespace."
  -
    type: "status"
    at: "2026-12-22T09:56:17.595Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 39 targeted tests, 10 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T09:56:17.596Z"
doc_updated_by: "CODER"
description: "Trace Calc movement and selection with hidden dimensions and merged cells against ScTabView. Correct connected navigation only."
sections:
  Summary: |-
    Audit Calc hidden row and column cursor travel

    Trace Calc movement and selection with hidden dimensions and merged cells against ScTabView. Correct connected navigation only.
  Scope: |-
    - In scope: Trace Calc movement and selection with hidden dimensions and merged cells against ScTabView. Correct connected navigation only.
    - Out of scope: unrelated refactors not required for "Audit Calc hidden row and column cursor travel".
  Plan: "Compare hidden-axis travel and selection with ScTabView, reproduce differences, fix connected behavior and verify using focused regressions. Preserve dialog, open and save behavior."
  Verify Steps: "Trace native ScTabView movement. Run targeted Calc tests and Chrome checks, scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T09:53:59.924Z — VERIFY — ok

    By: CODER

    Note: Verified af38e1aaf and adjacent 5f58427ea with 39 Calc tests, 10 formula scenarios in Chrome, build, types, scoped lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T09:53:59.318Z, excerpt_hash=sha256:ca40a03d6d9220b336b51a9026d98bf8f43b28a1d02b5745a1dff97636051aac

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220943-DE7V57/blueprint/resolved-snapshot.json
    - old_digest: 1e01e37ff336ef19209c8c94b3473cafef967f58e73c0badc1c90b32d5a48887
    - current_digest: 1e01e37ff336ef19209c8c94b3473cafef967f58e73c0badc1c90b32d5a48887
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220943-DE7V57

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220943-DE7V57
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
    ScTabView::GetPageMoveEndPosition takes the reference end while AlignToCursor uses the editing cell for SC_FOLLOW_FIX. Browser tests reproduced a 68px error across three hidden rows with both PageDown and Shift+PageDown. The adjacent numeric replacement selection failure was corrected in 5F6TGA.
    Command: cd apps/office && npm run test:calc -- formula-pointing.test tabview2-protection.test calc-input-modification.test inputhdl.test
    Result: pass. Evidence: 39 tests. Scope: reference motion through hidden rows and columns and protection.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --workers=1 --reporter=list calc/formula-pointing.spec calc/alignment.spec -g 'formula-pointing|horizontal draft|replacement alignment|uneven drafts'
    Result: pass. Evidence: 10 formula tests in the 19 passing Chrome scenarios. Scope: selection and fixed viewport during input.
id_source: "generated"
---
## Summary

Audit Calc hidden row and column cursor travel

Trace Calc movement and selection with hidden dimensions and merged cells against ScTabView. Correct connected navigation only.

## Scope

- In scope: Trace Calc movement and selection with hidden dimensions and merged cells against ScTabView. Correct connected navigation only.
- Out of scope: unrelated refactors not required for "Audit Calc hidden row and column cursor travel".

## Plan

Compare hidden-axis travel and selection with ScTabView, reproduce differences, fix connected behavior and verify using focused regressions. Preserve dialog, open and save behavior.

## Verify Steps

Trace native ScTabView movement. Run targeted Calc tests and Chrome checks, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T09:53:59.924Z — VERIFY — ok

By: CODER

Note: Verified af38e1aaf and adjacent 5f58427ea with 39 Calc tests, 10 formula scenarios in Chrome, build, types, scoped lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T09:53:59.318Z, excerpt_hash=sha256:ca40a03d6d9220b336b51a9026d98bf8f43b28a1d02b5745a1dff97636051aac

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220943-DE7V57/blueprint/resolved-snapshot.json
- old_digest: 1e01e37ff336ef19209c8c94b3473cafef967f58e73c0badc1c90b32d5a48887
- current_digest: 1e01e37ff336ef19209c8c94b3473cafef967f58e73c0badc1c90b32d5a48887
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220943-DE7V57

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220943-DE7V57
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

ScTabView::GetPageMoveEndPosition takes the reference end while AlignToCursor uses the editing cell for SC_FOLLOW_FIX. Browser tests reproduced a 68px error across three hidden rows with both PageDown and Shift+PageDown. The adjacent numeric replacement selection failure was corrected in 5F6TGA.
Command: cd apps/office && npm run test:calc -- formula-pointing.test tabview2-protection.test calc-input-modification.test inputhdl.test
Result: pass. Evidence: 39 tests. Scope: reference motion through hidden rows and columns and protection.
Command: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --workers=1 --reporter=list calc/formula-pointing.spec calc/alignment.spec -g 'formula-pointing|horizontal draft|replacement alignment|uneven drafts'
Result: pass. Evidence: 10 formula tests in the 19 passing Chrome scenarios. Scope: selection and fixed viewport during input.
