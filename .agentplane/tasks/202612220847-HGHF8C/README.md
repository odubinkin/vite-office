---
id: "202612220847-HGHF8C"
title: "Preserve physical Writer table headline during arrow travel"
result_summary: "Aligned Writer arrow navigation in repeated table headlines."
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
  updated_at: "2026-12-22T08:47:58.753Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T08:54:01.403Z"
  updated_by: "CODER"
  note: "Verified e5467f66e with 81 targeted tests, 20 Chrome scenarios, Vite build, scoped lint, types and whitespace. Rebuilt and reran both physical headline arrow tests after adding the story edge guard."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T08:54:01.907Z"
  updated_by: "EVALUATOR"
  note: "Writer arrow travel uses logical cell order and retains the active copy of repeated headings."
  evaluated_sha: "e5467f66edaaefcdae6723b381a2d0d26c0b1e6f"
  blueprint_digest: "01facbec5de601ce424fe474bdacb604fe5dee0a38eb6b517921fc75a8ce8087"
  evidence_refs:
    - ".agentplane/tasks/202612220847-HGHF8C/README.md"
    - ".agentplane/tasks/202612220847-HGHF8C/quality/20261222-085401907-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220847-HGHF8C/quality/20261222-085401907-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220847-HGHF8C/quality/20261222-085401907-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220847-HGHF8C/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-geometry.test.ts"
  findings:
    - "Both directions now stay on the active page. Shift returns to the mark."
commit:
  hash: "e5467f66edaaefcdae6723b381a2d0d26c0b1e6f"
  message: "🐛 HGHF8C code: follow Writer table node order from repeated headlines on arrow travel"
comments:
  -
    author: "CODER"
    body: "Start: compare Writer keyboard selection across repeated table cells with upstream."
  -
    author: "CODER"
    body: "Verified: 81 targeted tests, 20 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T08:47:59.115Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer keyboard selection across repeated table cells with upstream."
  -
    type: "verify"
    at: "2026-12-22T08:54:01.403Z"
    author: "CODER"
    state: "ok"
    note: "Verified e5467f66e with 81 targeted tests, 20 Chrome scenarios, Vite build, scoped lint, types and whitespace. Rebuilt and reran both physical headline arrow tests after adding the story edge guard."
  -
    type: "status"
    at: "2026-12-22T08:55:11.246Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 81 targeted tests, 20 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T08:55:11.247Z"
doc_updated_by: "CODER"
description: "Compare existing Writer keyboard navigation and selection across repeated table cells with upstream and repair page jumps."
sections:
  Summary: |-
    Preserve physical Writer table headline during arrow travel

    Compare existing Writer keyboard navigation and selection across repeated table cells with upstream and repair page jumps.
  Scope: |-
    - In scope: Compare existing Writer keyboard navigation and selection across repeated table cells with upstream and repair page jumps.
    - Out of scope: unrelated refactors not required for "Preserve physical Writer table headline during arrow travel".
  Plan: "Compare arrow traversal of repeated Writer table headings with upstream, reproduce mismatches, correct connected geometry and selection paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace upstream cursor frame selection. Run targeted Writer keyboard tests and Chrome checks, lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T08:54:01.403Z — VERIFY — ok

    By: CODER

    Note: Verified e5467f66e with 81 targeted tests, 20 Chrome scenarios, Vite build, scoped lint, types and whitespace. Rebuilt and reran both physical headline arrow tests after adding the story edge guard.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T08:54:00.737Z, excerpt_hash=sha256:578a1f937a5d69f7796ca1358ceda3b19ede3ba8f36f00ecb27f32a9790a0e4d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220847-HGHF8C/blueprint/resolved-snapshot.json
    - old_digest: 01facbec5de601ce424fe474bdacb604fe5dee0a38eb6b517921fc75a8ce8087
    - current_digest: 01facbec5de601ce424fe474bdacb604fe5dee0a38eb6b517921fc75a8ce8087
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220847-HGHF8C

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220847-HGHF8C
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
  Findings: "SwCursor::LeftRight walks document nodes, SwCursorShell::UpdateCursor resolves the closest frame and returns a rejected selection to its mark. Follow headlines previously moved to R45C0 or R44C1 rather than adjacent header cells. Traverse logical nodes, prefer same-table copies, consume the story boundary and restore the anchor after refused crossings. Both Chrome directions originally failed, then exposed incorrect Shift restoration. Covered Control, Shift, reversal, row restrictions, exit to the first data row and two repeated rows. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Preserve physical Writer table headline during arrow travel

Compare existing Writer keyboard navigation and selection across repeated table cells with upstream and repair page jumps.

## Scope

- In scope: Compare existing Writer keyboard navigation and selection across repeated table cells with upstream and repair page jumps.
- Out of scope: unrelated refactors not required for "Preserve physical Writer table headline during arrow travel".

## Plan

Compare arrow traversal of repeated Writer table headings with upstream, reproduce mismatches, correct connected geometry and selection paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace upstream cursor frame selection. Run targeted Writer keyboard tests and Chrome checks, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T08:54:01.403Z — VERIFY — ok

By: CODER

Note: Verified e5467f66e with 81 targeted tests, 20 Chrome scenarios, Vite build, scoped lint, types and whitespace. Rebuilt and reran both physical headline arrow tests after adding the story edge guard.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T08:54:00.737Z, excerpt_hash=sha256:578a1f937a5d69f7796ca1358ceda3b19ede3ba8f36f00ecb27f32a9790a0e4d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220847-HGHF8C/blueprint/resolved-snapshot.json
- old_digest: 01facbec5de601ce424fe474bdacb604fe5dee0a38eb6b517921fc75a8ce8087
- current_digest: 01facbec5de601ce424fe474bdacb604fe5dee0a38eb6b517921fc75a8ce8087
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220847-HGHF8C

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220847-HGHF8C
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

SwCursor::LeftRight walks document nodes, SwCursorShell::UpdateCursor resolves the closest frame and returns a rejected selection to its mark. Follow headlines previously moved to R45C0 or R44C1 rather than adjacent header cells. Traverse logical nodes, prefer same-table copies, consume the story boundary and restore the anchor after refused crossings. Both Chrome directions originally failed, then exposed incorrect Shift restoration. Covered Control, Shift, reversal, row restrictions, exit to the first data row and two repeated rows. Temporary Chrome configuration removed.
