---
id: "202612220644-NC0XJD"
title: "Keep Asian vertical text in Calc in-cell editing"
result_summary: "Aligned Calc vertical writing and physical arrow movement."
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
  updated_at: "2026-12-22T06:44:29.702Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T06:49:55.966Z"
  updated_by: "CODER"
  note: "Verified 4bcc5cfdb with 26 targeted Calc tests, 14 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T06:49:56.462Z"
  updated_by: "EVALUATOR"
  note: "Asian vertical cells retain orientation during in-cell edits."
  evaluated_sha: "4bcc5cfdba044d69c5bd4f77fd6e2009016dd4d6"
  blueprint_digest: "f17150be2c4ae68cb94f9b752710697bfd1c39b3605bacc4a3b2b3dce8bd0324"
  evidence_refs:
    - ".agentplane/tasks/202612220644-NC0XJD/README.md"
    - ".agentplane/tasks/202612220644-NC0XJD/quality/20261222-064956462-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220644-NC0XJD/quality/20261222-064956462-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220644-NC0XJD/quality/20261222-064956462-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220644-NC0XJD/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-text-fit.spec.ts"
    - "apps/office/src/sc/browser/presentation/cell-input-selection.ts"
    - "apps/office/src/sc/browser/presentation/ScGridWindow.tsx"
  findings:
    - "Verified all four physical arrows and vertical growth with real text and adjacent horizontal cases."
commit:
  hash: "4bcc5cfdba044d69c5bd4f77fd6e2009016dd4d6"
  message: "🐛 NC0XJD code: preserve Asian vertical writing and arrow travel in Calc edits"
comments:
  -
    author: "CODER"
    body: "Start: compare Calc vertical editing with upstream."
  -
    author: "CODER"
    body: "Verified: 26 targeted tests, 14 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T06:44:30.057Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc vertical editing with upstream."
  -
    type: "verify"
    at: "2026-12-22T06:49:55.966Z"
    author: "CODER"
    state: "ok"
    note: "Verified 4bcc5cfdb with 26 targeted Calc tests, 14 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T06:51:04.107Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 26 targeted tests, 14 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T06:51:04.107Z"
doc_updated_by: "CODER"
description: "Check live editing, growth and arrow travel for existing Asian vertical cell formatting against upstream. Leave dialogs unchanged."
sections:
  Summary: |-
    Keep Asian vertical text in Calc in-cell editing

    Check live editing, growth and arrow travel for existing Asian vertical cell formatting against upstream. Leave dialogs unchanged.
  Scope: |-
    - In scope: Check live editing, growth and arrow travel for existing Asian vertical cell formatting against upstream. Leave dialogs unchanged.
    - Out of scope: unrelated refactors not required for "Keep Asian vertical text in Calc in-cell editing".
  Plan: "Match the live Calc edit view for already connected Asian vertical text. Verify orientation, caret movement and bounds against upstream. Leave non-Asian stacking, dialog and file behavior intact."
  Verify Steps: "Trace vertical EditEngine and Calc edit view path. Verify existing vertical formatting during F2, input, arrows and cancellation in Chrome, targeted Calc tests, scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T06:49:55.966Z — VERIFY — ok

    By: CODER

    Note: Verified 4bcc5cfdb with 26 targeted Calc tests, 14 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:49:55.337Z, excerpt_hash=sha256:a85d755579d18260e4f3f995f3e4ea48a874adf7d6c82fdf63d25e68cfde8745

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220644-NC0XJD/blueprint/resolved-snapshot.json
    - old_digest: f17150be2c4ae68cb94f9b752710697bfd1c39b3605bacc4a3b2b3dce8bd0324
    - current_digest: f17150be2c4ae68cb94f9b752710697bfd1c39b3605bacc4a3b2b3dce8bd0324
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220644-NC0XJD

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220644-NC0XJD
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
  Findings: "ScInputHandler enables vertical EditEngine only for stacked Asian text. ImpEditEngine and KeyEvent::LogicalTextDirectionality map physical arrows to characters and lines. Initial Chrome F2 was horizontal. After changing orientation only, ArrowDown jumped from offset 0 to 4. Explicit logical travel now matches the tested character, Shift and two-line edits. Confirmed Escape, Enter and Undo and preserved ordinary stacking. Removed temporary Chrome configuration."
id_source: "generated"
---
## Summary

Keep Asian vertical text in Calc in-cell editing

Check live editing, growth and arrow travel for existing Asian vertical cell formatting against upstream. Leave dialogs unchanged.

## Scope

- In scope: Check live editing, growth and arrow travel for existing Asian vertical cell formatting against upstream. Leave dialogs unchanged.
- Out of scope: unrelated refactors not required for "Keep Asian vertical text in Calc in-cell editing".

## Plan

Match the live Calc edit view for already connected Asian vertical text. Verify orientation, caret movement and bounds against upstream. Leave non-Asian stacking, dialog and file behavior intact.

## Verify Steps

Trace vertical EditEngine and Calc edit view path. Verify existing vertical formatting during F2, input, arrows and cancellation in Chrome, targeted Calc tests, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T06:49:55.966Z — VERIFY — ok

By: CODER

Note: Verified 4bcc5cfdb with 26 targeted Calc tests, 14 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:49:55.337Z, excerpt_hash=sha256:a85d755579d18260e4f3f995f3e4ea48a874adf7d6c82fdf63d25e68cfde8745

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220644-NC0XJD/blueprint/resolved-snapshot.json
- old_digest: f17150be2c4ae68cb94f9b752710697bfd1c39b3605bacc4a3b2b3dce8bd0324
- current_digest: f17150be2c4ae68cb94f9b752710697bfd1c39b3605bacc4a3b2b3dce8bd0324
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220644-NC0XJD

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220644-NC0XJD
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

ScInputHandler enables vertical EditEngine only for stacked Asian text. ImpEditEngine and KeyEvent::LogicalTextDirectionality map physical arrows to characters and lines. Initial Chrome F2 was horizontal. After changing orientation only, ArrowDown jumped from offset 0 to 4. Explicit logical travel now matches the tested character, Shift and two-line edits. Confirmed Escape, Enter and Undo and preserved ordinary stacking. Removed temporary Chrome configuration.
