---
id: "202612211841-NF3A5S"
title: "Audit rendered toolbar and sidebar controls for residual text icons"
result_summary: "Aligned Calc AutoFilter grid button geometry, query state and press timing with LibreOffice."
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
  updated_at: "2026-12-21T18:41:34.204Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T18:48:01.405Z"
  updated_by: "CODER"
  note: "Verified 27c86c806 with 18 targeted Calc tests and 6 Chrome checks, typecheck, build, scoped lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T18:48:01.894Z"
  updated_by: "EVALUATOR"
  note: "Calc AutoFilter now paints column-specific query state and handles mouse press and keyboard activation."
  evaluated_sha: "27c86c80617d33e369ee0a75d21de2b46ef77f54"
  blueprint_digest: "04661a6554396e50ee873417173ad5a03dba4d62e5f3c51ee295a9d334108643"
  evidence_refs:
    - ".agentplane/tasks/202612211841-NF3A5S/README.md"
    - ".agentplane/tasks/202612211841-NF3A5S/quality/20261221-184801894-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211841-NF3A5S/quality/20261221-184801894-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211841-NF3A5S/quality/20261221-184801894-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211841-NF3A5S/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/autofilter-button.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx"
  findings:
    - "Chrome confirmed the native dimensions, highlighted marker, menu timing, Escape focus and undo. Mounted tests cover multiple fields, narrow RTL and ranked query."
commit:
  hash: "27c86c80617d33e369ee0a75d21de2b46ef77f54"
  message: "🐛 NF3A5S code: draw Calc AutoFilter state and open on header press"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer and Calc rendered toolbar and sidebar image presentation."
  -
    author: "CODER"
    body: "Verified: Calc AutoFilter and toolbar checks passed 18 focused tests and 6 Chrome scenarios."
events:
  -
    type: "status"
    at: "2026-12-21T18:41:34.567Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc rendered toolbar and sidebar image presentation."
  -
    type: "verify"
    at: "2026-12-21T18:48:01.405Z"
    author: "CODER"
    state: "ok"
    note: "Verified 27c86c806 with 18 targeted Calc tests and 6 Chrome checks, typecheck, build, scoped lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T18:49:09.690Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc AutoFilter and toolbar checks passed 18 focused tests and 6 Chrome scenarios."
doc_version: 3
doc_updated_at: "2026-12-21T18:49:09.691Z"
doc_updated_by: "CODER"
description: "Inspect existing Writer and Calc controls in browser and compare text glyphs, icon ownership and labels with upstream UI resources. Repair confirmed discrepancies without adding controls."
sections:
  Summary: |-
    Audit rendered toolbar and sidebar controls for residual text icons

    Inspect existing Writer and Calc controls in browser and compare text glyphs, icon ownership and labels with upstream UI resources. Repair confirmed discrepancies without adding controls.
  Scope: |-
    - In scope: Inspect existing Writer and Calc controls in browser and compare text glyphs, icon ownership and labels with upstream UI resources. Repair confirmed discrepancies without adding controls.
    - Out of scope: unrelated refactors not required for "Audit rendered toolbar and sidebar controls for residual text icons".
  Plan: "Check Writer and Calc rendered toolbar and sidebar image presentation against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace LibreOffice UI resources for buttons rendered with text glyphs. Run targeted icon and presentation tests, inspect rendered Writer and Calc controls in Chrome. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T18:48:01.405Z — VERIFY — ok

    By: CODER

    Note: Verified 27c86c806 with 18 targeted Calc tests and 6 Chrome checks, typecheck, build, scoped lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T18:48:00.758Z, excerpt_hash=sha256:0384bc4421714ef1645083f81d0c926b2f50cf98e3b3259a08c7ded74e33ae5f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211841-NF3A5S/blueprint/resolved-snapshot.json
    - old_digest: 04661a6554396e50ee873417173ad5a03dba4d62e5f3c51ee295a9d334108643
    - current_digest: 04661a6554396e50ee873417173ad5a03dba4d62e5f3c51ee295a9d334108643
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211841-NF3A5S

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211841-NF3A5S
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
  Findings: "Inspected visible button labels in Chrome at 1900x1050 for Writer and Calc. No new text fallback on the main toolbars. Calc header AutoFilter used a static 16 px outline chevron for every state. Compared sc/source/ui/cctrl/dpcontrol.cxx getPopupBoundingBox and drawPopupButton with gridwin4.cxx query flags and gridwin2.cxx DoAutoFilterButton. Chrome reproduced 16 instead of 18 px width and the absent menu while holding the primary button. The drawn triangle now shows an in-place query marker, scales to 25 px at 150 percent, and opens on press. Native CSS system colors represent theme roles. npm run test:calc -- calc-autofilter.test.tsx --maxWorkers=1 passed 18 including RTL and undo. Chrome Playwright calc/autofilter-button calc/standard-toolbar shared/sidebar-images passed 6. Vite build, typecheck, scoped ESLint, Prettier and git diff --check passed. Temporary inspection script and local config removed."
id_source: "generated"
---
## Summary

Audit rendered toolbar and sidebar controls for residual text icons

Inspect existing Writer and Calc controls in browser and compare text glyphs, icon ownership and labels with upstream UI resources. Repair confirmed discrepancies without adding controls.

## Scope

- In scope: Inspect existing Writer and Calc controls in browser and compare text glyphs, icon ownership and labels with upstream UI resources. Repair confirmed discrepancies without adding controls.
- Out of scope: unrelated refactors not required for "Audit rendered toolbar and sidebar controls for residual text icons".

## Plan

Check Writer and Calc rendered toolbar and sidebar image presentation against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace LibreOffice UI resources for buttons rendered with text glyphs. Run targeted icon and presentation tests, inspect rendered Writer and Calc controls in Chrome. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T18:48:01.405Z — VERIFY — ok

By: CODER

Note: Verified 27c86c806 with 18 targeted Calc tests and 6 Chrome checks, typecheck, build, scoped lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T18:48:00.758Z, excerpt_hash=sha256:0384bc4421714ef1645083f81d0c926b2f50cf98e3b3259a08c7ded74e33ae5f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211841-NF3A5S/blueprint/resolved-snapshot.json
- old_digest: 04661a6554396e50ee873417173ad5a03dba4d62e5f3c51ee295a9d334108643
- current_digest: 04661a6554396e50ee873417173ad5a03dba4d62e5f3c51ee295a9d334108643
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211841-NF3A5S

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211841-NF3A5S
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

Inspected visible button labels in Chrome at 1900x1050 for Writer and Calc. No new text fallback on the main toolbars. Calc header AutoFilter used a static 16 px outline chevron for every state. Compared sc/source/ui/cctrl/dpcontrol.cxx getPopupBoundingBox and drawPopupButton with gridwin4.cxx query flags and gridwin2.cxx DoAutoFilterButton. Chrome reproduced 16 instead of 18 px width and the absent menu while holding the primary button. The drawn triangle now shows an in-place query marker, scales to 25 px at 150 percent, and opens on press. Native CSS system colors represent theme roles. npm run test:calc -- calc-autofilter.test.tsx --maxWorkers=1 passed 18 including RTL and undo. Chrome Playwright calc/autofilter-button calc/standard-toolbar shared/sidebar-images passed 6. Vite build, typecheck, scoped ESLint, Prettier and git diff --check passed. Temporary inspection script and local config removed.
