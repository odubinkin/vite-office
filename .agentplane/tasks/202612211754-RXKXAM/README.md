---
id: "202612211754-RXKXAM"
title: "Review Writer comment focus and scrolling"
result_summary: "Aligned Writer annotation placement, travel and return to the field cursor."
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
  updated_at: "2026-12-21T17:54:14.384Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T18:01:47.372Z"
  updated_by: "CODER"
  note: "Verified 60b8f3dbc with 28 unit and 8 Chrome tests, scoped lint, typecheck, build and diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T18:01:47.857Z"
  updated_by: "EVALUATOR"
  note: "Writer comments follow their text frames, keyboard travel and the restored document caret."
  evaluated_sha: "60b8f3dbcbcd397337071e3b37996d4f484d4a94"
  blueprint_digest: "4aea0ad42a1ea3a8017cf3ac38e1d9cc56f555f6ef0abc05712ef606c51cbff6"
  evidence_refs:
    - ".agentplane/tasks/202612211754-RXKXAM/README.md"
    - ".agentplane/tasks/202612211754-RXKXAM/quality/20261221-180147857-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211754-RXKXAM/quality/20261221-180147857-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211754-RXKXAM/quality/20261221-180147857-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211754-RXKXAM/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-comment-travel.spec.ts"
    - "apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx"
  findings:
    - "Split paragraph and crowded page tests confirm active note visibility and document return."
commit:
  hash: "60b8f3dbcbcd397337071e3b37996d4f484d4a94"
  message: "🐛 RXKXAM code: anchor Writer comments to page fragments and restore keyboard travel"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer comment editing, anchor visibility and focus behavior."
  -
    author: "CODER"
    body: "Verified: Writer comment layout and keyboard focus checks passed."
events:
  -
    type: "status"
    at: "2026-12-21T17:54:14.742Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer comment editing, anchor visibility and focus behavior."
  -
    type: "verify"
    at: "2026-12-21T18:01:47.372Z"
    author: "CODER"
    state: "ok"
    note: "Verified 60b8f3dbc with 28 unit and 8 Chrome tests, scoped lint, typecheck, build and diff checks."
  -
    type: "status"
    at: "2026-12-21T18:02:55.828Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer comment layout and keyboard focus checks passed."
doc_version: 3
doc_updated_at: "2026-12-21T18:02:55.829Z"
doc_updated_by: "CODER"
description: "Trace connected Writer comment editing, anchor and focus behavior against upstream. Correct verified discrepancies and cover them with focused regression tests."
sections:
  Summary: |-
    Review Writer comment focus and scrolling

    Trace connected Writer comment editing, anchor and focus behavior against upstream. Correct verified discrepancies and cover them with focused regression tests.
  Scope: |-
    - In scope: Trace connected Writer comment editing, anchor and focus behavior against upstream. Correct verified discrepancies and cover them with focused regression tests.
    - Out of scope: unrelated refactors not required for "Review Writer comment focus and scrolling".
  Plan: "Check Writer comment editing, anchor visibility and focus behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwPostItMgr and annotation key and focus handling. Run targeted Writer comment unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T18:01:47.372Z — VERIFY — ok

    By: CODER

    Note: Verified 60b8f3dbc with 28 unit and 8 Chrome tests, scoped lint, typecheck, build and diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T18:01:46.730Z, excerpt_hash=sha256:f0828127442efed9d2a748852b9677fa6c70664e961c6ccff3b10351307c73c2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211754-RXKXAM/blueprint/resolved-snapshot.json
    - old_digest: 4aea0ad42a1ea3a8017cf3ac38e1d9cc56f555f6ef0abc05712ef606c51cbff6
    - current_digest: 4aea0ad42a1ea3a8017cf3ac38e1d9cc56f555f6ef0abc05712ef606c51cbff6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211754-RXKXAM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211754-RXKXAM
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
  Findings: "Traced SidebarTextControl::KeyInput, SwAnnotationWin::SwitchToPostIt and SwitchToFieldPos, SwPostItMgr::GetNextPostIt, LayoutPostIts, MakeVisible and AutoScroll. Reproduced loss of focus on Ctrl+Alt+PageDown at the last note, then a separate invisible body caret after scrolling away before Ctrl+PageUp. Positioned threads on the actual line and page using native spacing, preserved keyboard focus at boundaries and restored the field caret on return. Ran npm run test:writer -- WriterCommentsSidebar.test.tsx WriterCommentReply.test.tsx WriterCommentFormatAll.test.tsx --maxWorkers=1 (28 passed with jsdom canvas warnings), npm run typecheck, vite build, scoped ESLint and git diff --check. Playwright writer-comment-travel writer-viewport writer-navigator writer-search filtered by comment or annotation passed 8 Chrome tests, including 19 comments on a single page. Removed temporary Chrome config."
id_source: "generated"
---
## Summary

Review Writer comment focus and scrolling

Trace connected Writer comment editing, anchor and focus behavior against upstream. Correct verified discrepancies and cover them with focused regression tests.

## Scope

- In scope: Trace connected Writer comment editing, anchor and focus behavior against upstream. Correct verified discrepancies and cover them with focused regression tests.
- Out of scope: unrelated refactors not required for "Review Writer comment focus and scrolling".

## Plan

Check Writer comment editing, anchor visibility and focus behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwPostItMgr and annotation key and focus handling. Run targeted Writer comment unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T18:01:47.372Z — VERIFY — ok

By: CODER

Note: Verified 60b8f3dbc with 28 unit and 8 Chrome tests, scoped lint, typecheck, build and diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T18:01:46.730Z, excerpt_hash=sha256:f0828127442efed9d2a748852b9677fa6c70664e961c6ccff3b10351307c73c2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211754-RXKXAM/blueprint/resolved-snapshot.json
- old_digest: 4aea0ad42a1ea3a8017cf3ac38e1d9cc56f555f6ef0abc05712ef606c51cbff6
- current_digest: 4aea0ad42a1ea3a8017cf3ac38e1d9cc56f555f6ef0abc05712ef606c51cbff6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211754-RXKXAM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211754-RXKXAM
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

Traced SidebarTextControl::KeyInput, SwAnnotationWin::SwitchToPostIt and SwitchToFieldPos, SwPostItMgr::GetNextPostIt, LayoutPostIts, MakeVisible and AutoScroll. Reproduced loss of focus on Ctrl+Alt+PageDown at the last note, then a separate invisible body caret after scrolling away before Ctrl+PageUp. Positioned threads on the actual line and page using native spacing, preserved keyboard focus at boundaries and restored the field caret on return. Ran npm run test:writer -- WriterCommentsSidebar.test.tsx WriterCommentReply.test.tsx WriterCommentFormatAll.test.tsx --maxWorkers=1 (28 passed with jsdom canvas warnings), npm run typecheck, vite build, scoped ESLint and git diff --check. Playwright writer-comment-travel writer-viewport writer-navigator writer-search filtered by comment or annotation passed 8 Chrome tests, including 19 comments on a single page. Removed temporary Chrome config.
