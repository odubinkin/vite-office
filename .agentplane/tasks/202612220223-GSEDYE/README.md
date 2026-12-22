---
id: "202612220223-GSEDYE"
title: "Audit Writer page travel in vertical table text"
result_summary: "Aligned vertical Writer caret projection for page travel and reveal."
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
  updated_at: "2026-12-22T02:24:05.365Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T02:28:04.427Z"
  updated_by: "CODER"
  note: "Verified aea4cc4fa with 40 targeted tests and 14 Chrome scenarios, build, types, lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T02:28:04.921Z"
  updated_by: "EVALUATOR"
  note: "Writer screen moves now use vertical and bottom-up insertion bars."
  evaluated_sha: "aea4cc4fa01a38c9be8c33c0711eadc2a90736bf"
  blueprint_digest: "61d5b02d82567142314b6ceb211e0ac7c65ba0ee88a5067c09abd1a0e0a9cd5d"
  evidence_refs:
    - ".agentplane/tasks/202612220223-GSEDYE/README.md"
    - ".agentplane/tasks/202612220223-GSEDYE/quality/20261222-022804921-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220223-GSEDYE/quality/20261222-022804921-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220223-GSEDYE/quality/20261222-022804921-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220223-GSEDYE/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/presentation/writer-cursor-reveal.test.ts"
  findings:
    - "PageDown and PageUp preserve the original insertion offset and empty-cell focus in Chrome."
commit:
  hash: "aea4cc4fa01a38c9be8c33c0711eadc2a90736bf"
  message: "🐛 GSEDYE code: honor vertical Writer caret geometry during screen travel and reveal"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer PageUp and PageDown in vertical and bottom-up table cells."
  -
    author: "CODER"
    body: "Verified: Verified 40 targeted Writer tests, 14 Chrome cases, build, typecheck, lint and whitespace."
events:
  -
    type: "status"
    at: "2026-12-22T02:24:05.724Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer PageUp and PageDown in vertical and bottom-up table cells."
  -
    type: "verify"
    at: "2026-12-22T02:28:04.427Z"
    author: "CODER"
    state: "ok"
    note: "Verified aea4cc4fa with 40 targeted tests and 14 Chrome scenarios, build, types, lint and whitespace."
  -
    type: "status"
    at: "2026-12-22T02:29:14.175Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified 40 targeted Writer tests, 14 Chrome cases, build, typecheck, lint and whitespace."
doc_version: 3
doc_updated_at: "2026-12-22T02:29:14.176Z"
doc_updated_by: "CODER"
description: "Compare existing screen navigation and caret placement in vertical Writer cells with upstream, including bottom-up text. Preserve dialog and file behavior."
sections:
  Summary: |-
    Audit Writer page travel in vertical table text

    Compare existing screen navigation and caret placement in vertical Writer cells with upstream, including bottom-up text. Preserve dialog and file behavior.
  Scope: |-
    - In scope: Compare existing screen navigation and caret placement in vertical Writer cells with upstream, including bottom-up text. Preserve dialog and file behavior.
    - Out of scope: unrelated refactors not required for "Audit Writer page travel in vertical table text".
  Plan: "Check Writer PageUp and PageDown in vertical and bottom-up table cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer layout hit testing and SwWrtShell page travel. Run targeted Writer text geometry and Chrome table travel checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T02:28:04.427Z — VERIFY — ok

    By: CODER

    Note: Verified aea4cc4fa with 40 targeted tests and 14 Chrome scenarios, build, types, lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T02:28:03.815Z, excerpt_hash=sha256:dde9d55605321e49a4c3256e1315fb334d24c0dcd22125296b0ffebe4d74182a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220223-GSEDYE/blueprint/resolved-snapshot.json
    - old_digest: 61d5b02d82567142314b6ceb211e0ac7c65ba0ee88a5067c09abd1a0e0a9cd5d
    - current_digest: 61d5b02d82567142314b6ceb211e0ac7c65ba0ee88a5067c09abd1a0e0a9cd5d
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220223-GSEDYE

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220223-GSEDYE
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
  Findings: "SwTextFrame::GetCharRect in frmcrsr.cxx converts the caret to the vertical frame axes before SwWrtShell::PushCursor in move.cxx uses its center. The browser discarded nonzero-width, zero-height insertion bars. Both vertical-rl and sideways-lr stayed at AB00 on PageDown. Retained horizontal insertion bars and projected empty paragraph indentation, alignment and zoom onto the inline axis. Both directions now advance and return to the insertion offset, including after clearing the cell. Ran npm run test:writer -- native-line-margin.test writer-cursor-reveal.test writer-geometry.test --maxWorkers=1 (40 passed), vite build, npm run typecheck, scoped ESLint and git diff --cached --check. Installed Chrome via temporary config (removed) ran writer-table-travel.spec writer-table-navigation.spec writer-viewport.spec -g 'physical arrows follow|screen travel|empty paragraph scrolls|vertical cells|bottom-up cells' (14 passed)."
id_source: "generated"
---
## Summary

Audit Writer page travel in vertical table text

Compare existing screen navigation and caret placement in vertical Writer cells with upstream, including bottom-up text. Preserve dialog and file behavior.

## Scope

- In scope: Compare existing screen navigation and caret placement in vertical Writer cells with upstream, including bottom-up text. Preserve dialog and file behavior.
- Out of scope: unrelated refactors not required for "Audit Writer page travel in vertical table text".

## Plan

Check Writer PageUp and PageDown in vertical and bottom-up table cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer layout hit testing and SwWrtShell page travel. Run targeted Writer text geometry and Chrome table travel checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T02:28:04.427Z — VERIFY — ok

By: CODER

Note: Verified aea4cc4fa with 40 targeted tests and 14 Chrome scenarios, build, types, lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T02:28:03.815Z, excerpt_hash=sha256:dde9d55605321e49a4c3256e1315fb334d24c0dcd22125296b0ffebe4d74182a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220223-GSEDYE/blueprint/resolved-snapshot.json
- old_digest: 61d5b02d82567142314b6ceb211e0ac7c65ba0ee88a5067c09abd1a0e0a9cd5d
- current_digest: 61d5b02d82567142314b6ceb211e0ac7c65ba0ee88a5067c09abd1a0e0a9cd5d
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220223-GSEDYE

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220223-GSEDYE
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

SwTextFrame::GetCharRect in frmcrsr.cxx converts the caret to the vertical frame axes before SwWrtShell::PushCursor in move.cxx uses its center. The browser discarded nonzero-width, zero-height insertion bars. Both vertical-rl and sideways-lr stayed at AB00 on PageDown. Retained horizontal insertion bars and projected empty paragraph indentation, alignment and zoom onto the inline axis. Both directions now advance and return to the insertion offset, including after clearing the cell. Ran npm run test:writer -- native-line-margin.test writer-cursor-reveal.test writer-geometry.test --maxWorkers=1 (40 passed), vite build, npm run typecheck, scoped ESLint and git diff --cached --check. Installed Chrome via temporary config (removed) ran writer-table-travel.spec writer-table-navigation.spec writer-viewport.spec -g 'physical arrows follow|screen travel|empty paragraph scrolls|vertical cells|bottom-up cells' (14 passed).
