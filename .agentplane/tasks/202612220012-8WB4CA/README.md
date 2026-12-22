---
id: "202612220012-8WB4CA"
title: "Align Writer horizontal selection scrolling at clipped page edges"
result_summary: "Aligned Writer leftward selection scrolling with the page print margin."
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
  updated_at: "2026-12-22T00:12:38.756Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T00:16:47.201Z"
  updated_by: "CODER"
  note: "Verified 7372600b5 with 76 focused tests, 12 Chrome scenarios, typecheck and lint."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T00:16:47.689Z"
  updated_by: "EVALUATOR"
  note: "Writer now constrains leftward reveal using the destination page margin."
  evaluated_sha: "7372600b516f6c466463c4be0306a73593d0013f"
  blueprint_digest: "7e38ad3377386bb08a28e485f7b83ddc73f9082381f7715a4d5c4b32f7727728"
  evidence_refs:
    - ".agentplane/tasks/202612220012-8WB4CA/README.md"
    - ".agentplane/tasks/202612220012-8WB4CA/quality/20261222-001647689-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220012-8WB4CA/quality/20261222-001647689-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220012-8WB4CA/quality/20261222-001647689-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220012-8WB4CA/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-horizontal-selection.spec.ts"
    - "apps/office/src/sw/browser/presentation/writer-cursor-reveal.test.ts"
  findings:
    - "Left and right text drag, Home, reentry, release and search checks pass."
commit:
  hash: "7372600b516f6c466463c4be0306a73593d0013f"
  message: "🐛 8WB4CA code: respect Writer print margins when revealing clipped text"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer text selection at horizontally clipped page edges."
  -
    author: "CODER"
    body: "Verified: Verified Home, horizontal drag and search in 76 focused tests and 12 Chrome cases with typecheck and lint."
events:
  -
    type: "status"
    at: "2026-12-22T00:12:39.113Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer text selection at horizontally clipped page edges."
  -
    type: "verify"
    at: "2026-12-22T00:16:47.201Z"
    author: "CODER"
    state: "ok"
    note: "Verified 7372600b5 with 76 focused tests, 12 Chrome scenarios, typecheck and lint."
  -
    type: "status"
    at: "2026-12-22T00:17:55.284Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified Home, horizontal drag and search in 76 focused tests and 12 Chrome cases with typecheck and lint."
doc_version: 3
doc_updated_at: "2026-12-22T00:17:55.285Z"
doc_updated_by: "CODER"
description: "Verify existing Writer selection drags at side edges and correct native viewport projection, reversal and release."
sections:
  Summary: |-
    Align Writer horizontal selection scrolling at clipped page edges

    Verify existing Writer selection drags at side edges and correct native viewport projection, reversal and release.
  Scope: |-
    - In scope: Verify existing Writer selection drags at side edges and correct native viewport projection, reversal and release.
    - Out of scope: unrelated refactors not required for "Align Writer horizontal selection scrolling at clipped page edges".
  Plan: "Check Writer text selection at horizontally clipped page edges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwEditWin TimerHandler and SwView CalcPt horizontal and vertical projection. Run targeted Writer drag unit tests and Chrome clipped viewport checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T00:16:47.201Z — VERIFY — ok

    By: CODER

    Note: Verified 7372600b5 with 76 focused tests, 12 Chrome scenarios, typecheck and lint.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:16:46.560Z, excerpt_hash=sha256:76a5fe375c2fb1b5b5ec1603b5189306f976eb22ed90ed31678b693df620e31d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220012-8WB4CA/blueprint/resolved-snapshot.json
    - old_digest: 7e38ad3377386bb08a28e485f7b83ddc73f9082381f7715a4d5c4b32f7727728
    - current_digest: 7e38ad3377386bb08a28e485f7b83ddc73f9082381f7715a4d5c4b32f7727728
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220012-8WB4CA

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220012-8WB4CA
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
  Findings: "SwView::CalcPt and GetLeftMargin in sw/source/uibase/uiview/viewport.cxx limit horizontal reveal by PagePrt and nLeftOfst (-370 twips). sw/inc/view.hxx also defines nScrollX (30), used as a minimum clearance for protruding text. The canvas page position accounts for document border. Initial Chrome left origin errors were 113.33 px on Home and 78.33 px on a left drag. Right travel already passed. After the change both errors are below 3 px. Verified reversal, reentry and release at 490 px viewport width and 150 percent geometry in Vitest. npm run test:writer -- writer-cursor-reveal.test writer-selection-drag.test writer-geometry.test native-table-mouse.test native-table-frame-reuse.test native-table-frame-lifetime.test writer-selection.test --maxWorkers=1 passed 76 tests. Vite build and Playwright writer-horizontal-selection.spec writer-repeated-click.spec writer-viewport.spec writer-search-toolbar.spec filtered to horizontally clipped, stationary, distant, clipped caret and new empty paragraph passed 12 Chrome checks. Temporary config removed. Scoped Prettier, ESLint, npm run typecheck and git diff --cached --check passed."
id_source: "generated"
---
## Summary

Align Writer horizontal selection scrolling at clipped page edges

Verify existing Writer selection drags at side edges and correct native viewport projection, reversal and release.

## Scope

- In scope: Verify existing Writer selection drags at side edges and correct native viewport projection, reversal and release.
- Out of scope: unrelated refactors not required for "Align Writer horizontal selection scrolling at clipped page edges".

## Plan

Check Writer text selection at horizontally clipped page edges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwEditWin TimerHandler and SwView CalcPt horizontal and vertical projection. Run targeted Writer drag unit tests and Chrome clipped viewport checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T00:16:47.201Z — VERIFY — ok

By: CODER

Note: Verified 7372600b5 with 76 focused tests, 12 Chrome scenarios, typecheck and lint.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:16:46.560Z, excerpt_hash=sha256:76a5fe375c2fb1b5b5ec1603b5189306f976eb22ed90ed31678b693df620e31d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220012-8WB4CA/blueprint/resolved-snapshot.json
- old_digest: 7e38ad3377386bb08a28e485f7b83ddc73f9082381f7715a4d5c4b32f7727728
- current_digest: 7e38ad3377386bb08a28e485f7b83ddc73f9082381f7715a4d5c4b32f7727728
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220012-8WB4CA

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220012-8WB4CA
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

SwView::CalcPt and GetLeftMargin in sw/source/uibase/uiview/viewport.cxx limit horizontal reveal by PagePrt and nLeftOfst (-370 twips). sw/inc/view.hxx also defines nScrollX (30), used as a minimum clearance for protruding text. The canvas page position accounts for document border. Initial Chrome left origin errors were 113.33 px on Home and 78.33 px on a left drag. Right travel already passed. After the change both errors are below 3 px. Verified reversal, reentry and release at 490 px viewport width and 150 percent geometry in Vitest. npm run test:writer -- writer-cursor-reveal.test writer-selection-drag.test writer-geometry.test native-table-mouse.test native-table-frame-reuse.test native-table-frame-lifetime.test writer-selection.test --maxWorkers=1 passed 76 tests. Vite build and Playwright writer-horizontal-selection.spec writer-repeated-click.spec writer-viewport.spec writer-search-toolbar.spec filtered to horizontally clipped, stationary, distant, clipped caret and new empty paragraph passed 12 Chrome checks. Temporary config removed. Scoped Prettier, ESLint, npm run typecheck and git diff --cached --check passed.
