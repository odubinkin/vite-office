---
id: "202612221011-FE69HX"
title: "Match Writer oversized table cursor scrolling"
result_summary: "Aligned oversized Writer cell scrolling with SwView."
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
  updated_at: "2026-12-22T10:11:48.966Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T10:16:07.210Z"
  updated_by: "CODER"
  note: "Verified 9d755c8dd with 101 targeted tests, 18 distinct Chrome scenarios after rerun, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T10:16:07.743Z"
  updated_by: "EVALUATOR"
  note: "Oversized selected cells follow SwView scroll ranges."
  evaluated_sha: "9d755c8ddc711f8c41d26193e07ce84d426460e0"
  blueprint_digest: "5945f383d2230fb5394fe904e626d0a133adae888a11db5cb825e484d27b3bd5"
  evidence_refs:
    - ".agentplane/tasks/202612221011-FE69HX/README.md"
    - ".agentplane/tasks/202612221011-FE69HX/quality/20261222-101607743-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612221011-FE69HX/quality/20261222-101607743-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612221011-FE69HX/quality/20261222-101607743-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612221011-FE69HX/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts"
  findings:
    - "Text endpoint and selected frame have separate visibility rules."
commit:
  hash: "9d755c8ddc711f8c41d26193e07ce84d426460e0"
  message: "🐛 FE69HX code: align oversized Writer selections to the cell origin"
comments:
  -
    author: "CODER"
    body: "Start: compare oversized Writer table cursor placement with upstream."
  -
    author: "CODER"
    body: "Verified: 101 targeted tests, 18 distinct Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T10:11:49.322Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare oversized Writer table cursor placement with upstream."
  -
    type: "verify"
    at: "2026-12-22T10:16:07.210Z"
    author: "CODER"
    state: "ok"
    note: "Verified 9d755c8dd with 101 targeted tests, 18 distinct Chrome scenarios after rerun, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T10:17:26.908Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 101 targeted tests, 18 distinct Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T10:17:26.908Z"
doc_updated_by: "CODER"
description: "Verify and correct oversized cell cursor positioning and cross-axis margins against SwView and SwCursorShell."
sections:
  Summary: |-
    Match Writer oversized table cursor scrolling

    Verify and correct oversized cell cursor positioning and cross-axis margins against SwView and SwCursorShell.
  Scope: |-
    - In scope: Verify and correct oversized cell cursor positioning and cross-axis margins against SwView and SwCursorShell.
    - Out of scope: unrelated refactors not required for "Match Writer oversized table cursor scrolling".
  Plan: "Compare oversized Writer table cursor placement with upstream, reproduce mismatches, correct connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwView CalcPt and SwCursorShell table frame selection. Run targeted Writer tests and Chrome scenarios, lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T10:16:07.210Z — VERIFY — ok

    By: CODER

    Note: Verified 9d755c8dd with 101 targeted tests, 18 distinct Chrome scenarios after rerun, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T10:16:06.509Z, excerpt_hash=sha256:3a31d322ff08ee604e1e80f845f3c9451807a3741343bf2dfccb2ba960091dee

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612221011-FE69HX/blueprint/resolved-snapshot.json
    - old_digest: 5945f383d2230fb5394fe904e626d0a133adae888a11db5cb825e484d27b3bd5
    - current_digest: 5945f383d2230fb5394fe904e626d0a133adae888a11db5cb825e484d27b3bd5
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612221011-FE69HX

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612221011-FE69HX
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
  Findings: "SwCursorShell::UpdateCursor returns after revealing the cell frame. SwView::Scroll clamps oversized dimensions and supplies paired half-space margins to CalcPt. Baseline Chrome frame gap was 164.78 pixels. Check text point separately from viewport for upward and rejected movement. Command: npm run test:writer -- writer-cursor-reveal.test writer-geometry.test native-table-traversal.test native-table-selection.test native-table-mouse.test. Result: pass. Evidence: 101 tests and 18 distinct Chrome checks in writer-table-travel after correcting reverse travel expectations, Vite build, typecheck, scoped ESLint and git diff --cached --check. Scope: keyboard and drag table scrolling. Temporary config removed."
id_source: "generated"
---
## Summary

Match Writer oversized table cursor scrolling

Verify and correct oversized cell cursor positioning and cross-axis margins against SwView and SwCursorShell.

## Scope

- In scope: Verify and correct oversized cell cursor positioning and cross-axis margins against SwView and SwCursorShell.
- Out of scope: unrelated refactors not required for "Match Writer oversized table cursor scrolling".

## Plan

Compare oversized Writer table cursor placement with upstream, reproduce mismatches, correct connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwView CalcPt and SwCursorShell table frame selection. Run targeted Writer tests and Chrome scenarios, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T10:16:07.210Z — VERIFY — ok

By: CODER

Note: Verified 9d755c8dd with 101 targeted tests, 18 distinct Chrome scenarios after rerun, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T10:16:06.509Z, excerpt_hash=sha256:3a31d322ff08ee604e1e80f845f3c9451807a3741343bf2dfccb2ba960091dee

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612221011-FE69HX/blueprint/resolved-snapshot.json
- old_digest: 5945f383d2230fb5394fe904e626d0a133adae888a11db5cb825e484d27b3bd5
- current_digest: 5945f383d2230fb5394fe904e626d0a133adae888a11db5cb825e484d27b3bd5
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612221011-FE69HX

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612221011-FE69HX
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

SwCursorShell::UpdateCursor returns after revealing the cell frame. SwView::Scroll clamps oversized dimensions and supplies paired half-space margins to CalcPt. Baseline Chrome frame gap was 164.78 pixels. Check text point separately from viewport for upward and rejected movement. Command: npm run test:writer -- writer-cursor-reveal.test writer-geometry.test native-table-traversal.test native-table-selection.test native-table-mouse.test. Result: pass. Evidence: 101 tests and 18 distinct Chrome checks in writer-table-travel after correcting reverse travel expectations, Vite build, typecheck, scoped ESLint and git diff --cached --check. Scope: keyboard and drag table scrolling. Temporary config removed.
