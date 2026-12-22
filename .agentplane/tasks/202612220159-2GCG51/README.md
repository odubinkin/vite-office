---
id: "202612220159-2GCG51"
title: "Audit Calc selected block drag behavior"
result_summary: "Aligned Calc selected block drop feedback and pane-local scrolling."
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
  updated_at: "2026-12-22T01:59:57.155Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T02:03:36.817Z"
  updated_by: "CODER"
  note: "Verified 56eef9d6e with eight targeted Calc tests and three Chrome scenarios, build, lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T02:03:37.418Z"
  updated_by: "EVALUATOR"
  note: "Block drag hit testing now follows local pane scrolling."
  evaluated_sha: "56eef9d6eed8eebc685997287ac616d4e96fb3b2"
  blueprint_digest: "9b2fc62f0fcf0c671c2cabfb565a426a579bccfa01f44d87c90e397c211770b5"
  evidence_refs:
    - ".agentplane/tasks/202612220159-2GCG51/README.md"
    - ".agentplane/tasks/202612220159-2GCG51/quality/20261222-020337418-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220159-2GCG51/quality/20261222-020337418-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220159-2GCG51/quality/20261222-020337418-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220159-2GCG51/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/xlsx-split-grid.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-block-drag.test.tsx"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
  findings:
    - "Frame and copied cell agree. Frozen and split pane boundaries honor local edge bands and Escape stops repetition."
commit:
  hash: "56eef9d6eed8eebc685997287ac616d4e96fb3b2"
  message: "🐛 2GCG51 code: scroll the hovered Calc pane before placing block drop feedback"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc selected block dragging, modifiers, edge scrolling and completion."
  -
    author: "CODER"
    body: "Verified: Verified eight Calc tests, three Chrome cases, build, typecheck, scoped lint and whitespace."
events:
  -
    type: "status"
    at: "2026-12-22T01:59:57.537Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc selected block dragging, modifiers, edge scrolling and completion."
  -
    type: "verify"
    at: "2026-12-22T02:03:36.817Z"
    author: "CODER"
    state: "ok"
    note: "Verified 56eef9d6e with eight targeted Calc tests and three Chrome scenarios, build, lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T02:04:45.238Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified eight Calc tests, three Chrome cases, build, typecheck, scoped lint and whitespace."
doc_version: 3
doc_updated_at: "2026-12-22T02:04:45.239Z"
doc_updated_by: "CODER"
description: "Compare existing selected block dragging, copy modifiers, scrolling, drop and cancellation with upstream. Preserve file and dialog behavior."
sections:
  Summary: |-
    Audit Calc selected block drag behavior

    Compare existing selected block dragging, copy modifiers, scrolling, drop and cancellation with upstream. Preserve file and dialog behavior.
  Scope: |-
    - In scope: Compare existing selected block dragging, copy modifiers, scrolling, drop and cancellation with upstream. Preserve file and dialog behavior.
    - Out of scope: unrelated refactors not required for "Audit Calc selected block drag behavior".
  Plan: "Check Calc selected block dragging, modifiers, edge scrolling and completion against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace ScGridWindow drag and drop handlers and selection engine. Run targeted Calc drag unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T02:03:36.817Z — VERIFY — ok

    By: CODER

    Note: Verified 56eef9d6e with eight targeted Calc tests and three Chrome scenarios, build, lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T02:03:36.176Z, excerpt_hash=sha256:a25393df20834c4215a3a478f5b7ed86e276d83babcf7c6abcfcb11ecfc2edcc

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220159-2GCG51/blueprint/resolved-snapshot.json
    - old_digest: 9b2fc62f0fcf0c671c2cabfb565a426a579bccfa01f44d87c90e397c211770b5
    - current_digest: 9b2fc62f0fcf0c671c2cabfb565a426a579bccfa01f44d87c90e397c211770b5
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220159-2GCG51

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220159-2GCG51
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
  Findings: "ScGridWindow::AcceptDrop in gridwin.cxx runs DropScroll before AcceptPrivateDrop except on an entire worksheet. The 20px sensitive edges belong to the local window when its extent exceeds 60px. ScViewFunctionSet::BeginDrag in select.cxx retains the source handle. Previously the frame appeared at 464px instead of 481px, Chrome measured frame bottom 629 at pointer y 644, and the moving pane stayed at row index 3 instead of returning to 2 below frozen rows. Reused synchronous scroll measurement for the hovered pane and rejected divider hits. Ran npm run test:calc -- calc-block-drag.test --maxWorkers=1 (8 passed), vite build, npm run typecheck, scoped ESLint and git diff --cached --check. Temporary Chrome configuration removed after cell-selection.spec -g 'block drop frame|drag scrolling' and xlsx-split-grid.spec -g 'dragged block' (3 passed)."
id_source: "generated"
---
## Summary

Audit Calc selected block drag behavior

Compare existing selected block dragging, copy modifiers, scrolling, drop and cancellation with upstream. Preserve file and dialog behavior.

## Scope

- In scope: Compare existing selected block dragging, copy modifiers, scrolling, drop and cancellation with upstream. Preserve file and dialog behavior.
- Out of scope: unrelated refactors not required for "Audit Calc selected block drag behavior".

## Plan

Check Calc selected block dragging, modifiers, edge scrolling and completion against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace ScGridWindow drag and drop handlers and selection engine. Run targeted Calc drag unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T02:03:36.817Z — VERIFY — ok

By: CODER

Note: Verified 56eef9d6e with eight targeted Calc tests and three Chrome scenarios, build, lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T02:03:36.176Z, excerpt_hash=sha256:a25393df20834c4215a3a478f5b7ed86e276d83babcf7c6abcfcb11ecfc2edcc

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220159-2GCG51/blueprint/resolved-snapshot.json
- old_digest: 9b2fc62f0fcf0c671c2cabfb565a426a579bccfa01f44d87c90e397c211770b5
- current_digest: 9b2fc62f0fcf0c671c2cabfb565a426a579bccfa01f44d87c90e397c211770b5
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220159-2GCG51

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220159-2GCG51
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

ScGridWindow::AcceptDrop in gridwin.cxx runs DropScroll before AcceptPrivateDrop except on an entire worksheet. The 20px sensitive edges belong to the local window when its extent exceeds 60px. ScViewFunctionSet::BeginDrag in select.cxx retains the source handle. Previously the frame appeared at 464px instead of 481px, Chrome measured frame bottom 629 at pointer y 644, and the moving pane stayed at row index 3 instead of returning to 2 below frozen rows. Reused synchronous scroll measurement for the hovered pane and rejected divider hits. Ran npm run test:calc -- calc-block-drag.test --maxWorkers=1 (8 passed), vite build, npm run typecheck, scoped ESLint and git diff --cached --check. Temporary Chrome configuration removed after cell-selection.spec -g 'block drop frame|drag scrolling' and xlsx-split-grid.spec -g 'dragged block' (3 passed).
