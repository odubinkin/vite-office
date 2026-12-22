---
id: "202612221002-JQ13SP"
title: "Audit Writer viewport recovery in long table edits"
result_summary: "Aligned Writer table viewport with SwCursorShell for cells that fit."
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
  updated_at: "2026-12-22T10:03:03.237Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T10:10:13.568Z"
  updated_by: "CODER"
  note: "Verified f890f91fe with 56 targeted tests, 24 distinct Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T10:10:14.130Z"
  updated_by: "EVALUATOR"
  note: "Writer scrolls selected cells into view along both axes."
  evaluated_sha: "f890f91fe33348c325d23816ee000531207404c5"
  blueprint_digest: "81d36f8e6b3faf41d4300f8eaf87a7051032cc6fac66506d3c29bd6f7eb92c9c"
  evidence_refs:
    - ".agentplane/tasks/202612221002-JQ13SP/README.md"
    - ".agentplane/tasks/202612221002-JQ13SP/quality/20261222-101014130-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612221002-JQ13SP/quality/20261222-101014130-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612221002-JQ13SP/quality/20261222-101014130-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612221002-JQ13SP/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts"
  findings:
    - "The active table cursor was measured as a character rectangle. Ordinary travel still uses the caret."
commit:
  hash: "f890f91fe33348c325d23816ee000531207404c5"
  message: "🐛 JQ13SP code: reveal the active Writer table cell during selection"
comments:
  -
    author: "CODER"
    body: "Start: compare Writer cursor reveal during long table editing and history."
  -
    author: "CODER"
    body: "Verified: 56 targeted tests, 24 distinct Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T10:03:03.594Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer cursor reveal during long table editing and history."
  -
    type: "verify"
    at: "2026-12-22T10:10:13.568Z"
    author: "CODER"
    state: "ok"
    note: "Verified f890f91fe with 56 targeted tests, 24 distinct Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T10:11:14.294Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 56 targeted tests, 24 distinct Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T10:11:14.295Z"
doc_updated_by: "CODER"
description: "Compare cursor reveal in long table paragraphs during editing and history with Writer upstream and correct connected paths."
sections:
  Summary: |-
    Audit Writer viewport recovery in long table edits

    Compare cursor reveal in long table paragraphs during editing and history with Writer upstream and correct connected paths.
  Scope: |-
    - In scope: Compare cursor reveal in long table paragraphs during editing and history with Writer upstream and correct connected paths.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport recovery in long table edits".
  Plan: "Compare Writer viewport recovery for edits and undo in long table paragraphs with upstream. Reproduce mismatches and fix connected behavior. Preserve existing file and dialog behavior."
  Verify Steps: "Trace native cursor visibility and viewport paths. Run targeted Writer tests and Chrome editing scenarios, scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T10:10:13.568Z — VERIFY — ok

    By: CODER

    Note: Verified f890f91fe with 56 targeted tests, 24 distinct Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T10:10:12.908Z, excerpt_hash=sha256:45f8a33771566bdd257743c9692f70bb5cdc6ff736e4662d1abe96d78f80390f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612221002-JQ13SP/blueprint/resolved-snapshot.json
    - old_digest: 81d36f8e6b3faf41d4300f8eaf87a7051032cc6fac66506d3c29bd6f7eb92c9c
    - current_digest: 81d36f8e6b3faf41d4300f8eaf87a7051032cc6fac66506d3c29bd6f7eb92c9c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612221002-JQ13SP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612221002-JQ13SP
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
  Findings: "Compared SwCursorShell::UpdateCursor and MakeSelVisible with browser projection. Chrome initially showed 40.46 percent of the selected cell after Shift+Down. Use the selected cell frame on axes where it fits and the text endpoint on oversized axes to preserve wrapped endpoint travel. Temporary Chrome configuration removed. Command: npm run test:writer -- writer-cursor-reveal.test writer-geometry.test native-table-traversal.test native-table-selection.test. Result: pass. Evidence: 56 tests plus 24 distinct Chrome checks across writer-table-travel and writer-viewport, Vite build, typecheck, scoped ESLint and git diff --cached --check. Scope: active cell scrolling, undo and redo, horizontal and vertical travel."
id_source: "generated"
---
## Summary

Audit Writer viewport recovery in long table edits

Compare cursor reveal in long table paragraphs during editing and history with Writer upstream and correct connected paths.

## Scope

- In scope: Compare cursor reveal in long table paragraphs during editing and history with Writer upstream and correct connected paths.
- Out of scope: unrelated refactors not required for "Audit Writer viewport recovery in long table edits".

## Plan

Compare Writer viewport recovery for edits and undo in long table paragraphs with upstream. Reproduce mismatches and fix connected behavior. Preserve existing file and dialog behavior.

## Verify Steps

Trace native cursor visibility and viewport paths. Run targeted Writer tests and Chrome editing scenarios, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T10:10:13.568Z — VERIFY — ok

By: CODER

Note: Verified f890f91fe with 56 targeted tests, 24 distinct Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T10:10:12.908Z, excerpt_hash=sha256:45f8a33771566bdd257743c9692f70bb5cdc6ff736e4662d1abe96d78f80390f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612221002-JQ13SP/blueprint/resolved-snapshot.json
- old_digest: 81d36f8e6b3faf41d4300f8eaf87a7051032cc6fac66506d3c29bd6f7eb92c9c
- current_digest: 81d36f8e6b3faf41d4300f8eaf87a7051032cc6fac66506d3c29bd6f7eb92c9c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612221002-JQ13SP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612221002-JQ13SP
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

Compared SwCursorShell::UpdateCursor and MakeSelVisible with browser projection. Chrome initially showed 40.46 percent of the selected cell after Shift+Down. Use the selected cell frame on axes where it fits and the text endpoint on oversized axes to preserve wrapped endpoint travel. Temporary Chrome configuration removed. Command: npm run test:writer -- writer-cursor-reveal.test writer-geometry.test native-table-traversal.test native-table-selection.test. Result: pass. Evidence: 56 tests plus 24 distinct Chrome checks across writer-table-travel and writer-viewport, Vite build, typecheck, scoped ESLint and git diff --cached --check. Scope: active cell scrolling, undo and redo, horizontal and vertical travel.
