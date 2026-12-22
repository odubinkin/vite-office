---
id: "202612220707-PWNR4F"
title: "Follow Writer tracked table changes and cell formatting on later pages"
result_summary: "Aligned Writer viewport after tracked deletes and table formatting."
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
  updated_at: "2026-12-22T07:08:01.690Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T07:19:23.534Z"
  updated_by: "CODER"
  note: "Verified 2e26ed18f with 74 targeted Writer tests, 16 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T07:19:24.035Z"
  updated_by: "EVALUATOR"
  note: "Writer follows tracked deletes and table formatting on later pages."
  evaluated_sha: "2e26ed18f036d4c7b2afb40c750165b85c7e1373"
  blueprint_digest: "b4ad3633f5262847807a5a2d35a82e4e2dda3ac545943fa1921e78c8dd9fff1b"
  evidence_refs:
    - ".agentplane/tasks/202612220707-PWNR4F/README.md"
    - ".agentplane/tasks/202612220707-PWNR4F/quality/20261222-071924035-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220707-PWNR4F/quality/20261222-071924035-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220707-PWNR4F/quality/20261222-071924035-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220707-PWNR4F/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-viewport.spec.ts"
    - "apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts"
  findings:
    - "Six Chrome baseline failures fixed, resize retained."
commit:
  hash: "2e26ed18f036d4c7b2afb40c750165b85c7e1373"
  message: "🐛 PWNR4F code: reveal tracked deletions and table formatting in Writer"
comments:
  -
    author: "CODER"
    body: "Start: compare tracked table and cell format cursor updates with upstream."
  -
    author: "CODER"
    body: "Verified: 74 targeted tests, 16 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T07:08:02.049Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare tracked table and cell format cursor updates with upstream."
  -
    type: "verify"
    at: "2026-12-22T07:19:23.534Z"
    author: "CODER"
    state: "ok"
    note: "Verified 2e26ed18f with 74 targeted Writer tests, 16 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T07:20:47.065Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 74 targeted tests, 16 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T07:20:47.066Z"
doc_updated_by: "CODER"
description: "Audit Writer viewport for connected table changes retaining cell count, including recorded deletes and cell toolbar formatting with history."
sections:
  Summary: |-
    Follow Writer tracked table changes and cell formatting on later pages

    Audit Writer viewport for connected table changes retaining cell count, including recorded deletes and cell toolbar formatting with history.
  Scope: |-
    - In scope: Audit Writer viewport for connected table changes retaining cell count, including recorded deletes and cell toolbar formatting with history.
    - Out of scope: unrelated refactors not required for "Follow Writer tracked table changes and cell formatting on later pages".
  Plan: "Compare Writer caret reveal after tracked table deletion and formatting with native EndAction. Reproduce differences in connected controls, correct verified mismatches and cover history and passive scrolling. Preserve file and dialog behavior."
  Verify Steps: "Trace upstream table deletion, formatting and cursor updates. Exercise later-page tracked deletes and table formatting with history in Chrome, targeted Writer tests, scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T07:19:23.534Z — VERIFY — ok

    By: CODER

    Note: Verified 2e26ed18f with 74 targeted Writer tests, 16 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T07:19:22.890Z, excerpt_hash=sha256:ba0283da366ab36ef14008eedcc6311733422a7697535895fed2914ad3a5fc77

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220707-PWNR4F/blueprint/resolved-snapshot.json
    - old_digest: b4ad3633f5262847807a5a2d35a82e4e2dda3ac545943fa1921e78c8dd9fff1b
    - current_digest: b4ad3633f5262847807a5a2d35a82e4e2dda3ac545943fa1921e78c8dd9fff1b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220707-PWNR4F

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220707-PWNR4F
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
  Findings: "SwFEShell::DeleteRow, DeleteCol, SetBoxAlign, SetBoxBackground and table flow changes call EndAllActionAndCall. Non-idle EndAction requests SCROLLWIN. Six Chrome baselines stayed at zero intersection on later pages. Compare active table and cell attributes and structural redlines as well as box counts, excluding resize geometry. Measure adjacent text when Chrome reports an empty paragraph boundary rect for strikeout runs. Checked history and Accept All. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Follow Writer tracked table changes and cell formatting on later pages

Audit Writer viewport for connected table changes retaining cell count, including recorded deletes and cell toolbar formatting with history.

## Scope

- In scope: Audit Writer viewport for connected table changes retaining cell count, including recorded deletes and cell toolbar formatting with history.
- Out of scope: unrelated refactors not required for "Follow Writer tracked table changes and cell formatting on later pages".

## Plan

Compare Writer caret reveal after tracked table deletion and formatting with native EndAction. Reproduce differences in connected controls, correct verified mismatches and cover history and passive scrolling. Preserve file and dialog behavior.

## Verify Steps

Trace upstream table deletion, formatting and cursor updates. Exercise later-page tracked deletes and table formatting with history in Chrome, targeted Writer tests, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T07:19:23.534Z — VERIFY — ok

By: CODER

Note: Verified 2e26ed18f with 74 targeted Writer tests, 16 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T07:19:22.890Z, excerpt_hash=sha256:ba0283da366ab36ef14008eedcc6311733422a7697535895fed2914ad3a5fc77

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220707-PWNR4F/blueprint/resolved-snapshot.json
- old_digest: b4ad3633f5262847807a5a2d35a82e4e2dda3ac545943fa1921e78c8dd9fff1b
- current_digest: b4ad3633f5262847807a5a2d35a82e4e2dda3ac545943fa1921e78c8dd9fff1b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220707-PWNR4F

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220707-PWNR4F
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

SwFEShell::DeleteRow, DeleteCol, SetBoxAlign, SetBoxBackground and table flow changes call EndAllActionAndCall. Non-idle EndAction requests SCROLLWIN. Six Chrome baselines stayed at zero intersection on later pages. Compare active table and cell attributes and structural redlines as well as box counts, excluding resize geometry. Measure adjacent text when Chrome reports an empty paragraph boundary rect for strikeout runs. Checked history and Accept All. Temporary Chrome configuration removed.
