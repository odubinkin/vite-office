---
id: "202612211734-FQD930"
title: "Audit remaining Writer and Calc toolbar images and text fallbacks"
result_summary: "Restored Colibre deck and Navigator images and preserved collapsed Navigator categories."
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
  updated_at: "2026-12-21T17:34:35.399Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T17:40:11.801Z"
  updated_by: "CODER"
  note: "Verified 0e7400963 with 38 targeted unit checks, 25 Chrome cases, SVG comparisons, build, typecheck, lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T17:40:12.287Z"
  updated_by: "EVALUATOR"
  note: "Connected Navigator and deck controls use bundled Colibre images and retain contents state."
  evaluated_sha: "0e740096353a9c30f86e70bad99cedf8d21e619d"
  blueprint_digest: "71f5adb6a401422bd586ab09b21e8a4032d3c11eee466e762e585deedecbee93"
  evidence_refs:
    - ".agentplane/tasks/202612211734-FQD930/README.md"
    - ".agentplane/tasks/202612211734-FQD930/quality/20261221-174012287-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211734-FQD930/quality/20261221-174012287-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211734-FQD930/quality/20261221-174012287-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211734-FQD930/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/sidebar-images.spec.ts"
    - "apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx"
  findings:
    - "Three failing browser checks now verify rendered images in both suites and the Scenarios toggle."
commit:
  hash: "0e740096353a9c30f86e70bad99cedf8d21e619d"
  message: "🐛 FQD930 code: restore Colibre sidebar and Calc Navigator images and retain tree state"
comments:
  -
    author: "CODER"
    body: "Start: inspect remaining Writer and Calc toolbar symbols and text fallbacks."
  -
    author: "CODER"
    body: "Verified: Sidebar and Calc Navigator stock images, keyboard and state checks passed."
events:
  -
    type: "status"
    at: "2026-12-21T17:34:35.758Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect remaining Writer and Calc toolbar symbols and text fallbacks."
  -
    type: "verify"
    at: "2026-12-21T17:40:11.801Z"
    author: "CODER"
    state: "ok"
    note: "Verified 0e7400963 with 38 targeted unit checks, 25 Chrome cases, SVG comparisons, build, typecheck, lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T17:41:20.435Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Sidebar and Calc Navigator stock images, keyboard and state checks passed."
doc_version: 3
doc_updated_at: "2026-12-21T17:41:20.435Z"
doc_updated_by: "CODER"
description: "Compare connected toolbar controls and visible text and symbol fallbacks against upstream toolbar definitions and stock images. Correct existing presentation and verify rendered controls without changing dialogs or file workflows."
sections:
  Summary: |-
    Audit remaining Writer and Calc toolbar images and text fallbacks

    Compare connected toolbar controls and visible text and symbol fallbacks against upstream toolbar definitions and stock images. Correct existing presentation and verify rendered controls without changing dialogs or file workflows.
  Scope: |-
    - In scope: Compare connected toolbar controls and visible text and symbol fallbacks against upstream toolbar definitions and stock images. Correct existing presentation and verify rendered controls without changing dialogs or file workflows.
    - Out of scope: unrelated refactors not required for "Audit remaining Writer and Calc toolbar images and text fallbacks".
  Plan: "Check remaining Writer and Calc toolbar symbols and text fallbacks against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL and module toolbar definitions and images. Run targeted toolbar unit and browser checks for the affected controls. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T17:40:11.801Z — VERIFY — ok

    By: CODER

    Note: Verified 0e7400963 with 38 targeted unit checks, 25 Chrome cases, SVG comparisons, build, typecheck, lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:40:11.163Z, excerpt_hash=sha256:564db74dfac0fc712abd37af98dee4cf1ab53fb118cb5cc7e103b00a7ce5e090

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211734-FQD930/blueprint/resolved-snapshot.json
    - old_digest: 71f5adb6a401422bd586ab09b21e8a4032d3c11eee466e762e585deedecbee93
    - current_digest: 71f5adb6a401422bd586ab09b21e8a4032d3c11eee466e762e585deedecbee93
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211734-FQD930

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211734-FQD930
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
  Findings: "Traced Calc navigatorpanel.ui na07, navipi/content.cxx roots, bitmaps.hlst, navipi.cxx ShowScenarios and ShowList, Sidebar.xcu and DeckTitleBar.cxx through Colibre links.txt. Verified all seven added SVGs byte-for-byte with cmp. Before the patch both deck image tests failed and the Scenarios button had visible text. After Vite build, Playwright shared/sidebar-images writer-sidebar-deck calc/status-controls passed 25 Chrome checks including actual SVG decoding, sizes, keyboard activation and retained category state. Temporary Chrome config removed. Ran targeted test:shared SidebarDeck and SidebarDeck-scroll (17), test:calc calc-scenarios, calc-functions-sidebar and calc-status-bar (18), test:writer writer-view-sidebar-deck (3), npm run typecheck, scoped Prettier and ESLint and git diff --cached --check."
id_source: "generated"
---
## Summary

Audit remaining Writer and Calc toolbar images and text fallbacks

Compare connected toolbar controls and visible text and symbol fallbacks against upstream toolbar definitions and stock images. Correct existing presentation and verify rendered controls without changing dialogs or file workflows.

## Scope

- In scope: Compare connected toolbar controls and visible text and symbol fallbacks against upstream toolbar definitions and stock images. Correct existing presentation and verify rendered controls without changing dialogs or file workflows.
- Out of scope: unrelated refactors not required for "Audit remaining Writer and Calc toolbar images and text fallbacks".

## Plan

Check remaining Writer and Calc toolbar symbols and text fallbacks against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL and module toolbar definitions and images. Run targeted toolbar unit and browser checks for the affected controls. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T17:40:11.801Z — VERIFY — ok

By: CODER

Note: Verified 0e7400963 with 38 targeted unit checks, 25 Chrome cases, SVG comparisons, build, typecheck, lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:40:11.163Z, excerpt_hash=sha256:564db74dfac0fc712abd37af98dee4cf1ab53fb118cb5cc7e103b00a7ce5e090

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211734-FQD930/blueprint/resolved-snapshot.json
- old_digest: 71f5adb6a401422bd586ab09b21e8a4032d3c11eee466e762e585deedecbee93
- current_digest: 71f5adb6a401422bd586ab09b21e8a4032d3c11eee466e762e585deedecbee93
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211734-FQD930

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211734-FQD930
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

Traced Calc navigatorpanel.ui na07, navipi/content.cxx roots, bitmaps.hlst, navipi.cxx ShowScenarios and ShowList, Sidebar.xcu and DeckTitleBar.cxx through Colibre links.txt. Verified all seven added SVGs byte-for-byte with cmp. Before the patch both deck image tests failed and the Scenarios button had visible text. After Vite build, Playwright shared/sidebar-images writer-sidebar-deck calc/status-controls passed 25 Chrome checks including actual SVG decoding, sizes, keyboard activation and retained category state. Temporary Chrome config removed. Ran targeted test:shared SidebarDeck and SidebarDeck-scroll (17), test:calc calc-scenarios, calc-functions-sidebar and calc-status-bar (18), test:writer writer-view-sidebar-deck (3), npm run typecheck, scoped Prettier and ESLint and git diff --cached --check.
