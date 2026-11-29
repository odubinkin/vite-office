---
id: "202611290834-4NQQ1Y"
title: "Connect Writer frame styles to the Styles sidebar"
result_summary: "Connected native named frame styles to Writer Styles, including selected style state, frame history and Worker and ODT persistence."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
  - "writer"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T08:35:07.198Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T08:55:30.109Z"
  updated_by: "CODER"
  note: "37 targeted Writer tests, 17 shared deck tests and all 9 Chromium frame-properties cases pass. Worker/ODT preserve named frame owners. Production build and static checks pass."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T08:55:47.806Z"
  updated_by: "EVALUATOR"
  note: "The original Writer frame-style family is exposed through the Styles deck and native selected-fly application."
  evaluated_sha: "f7345e2ccfa29a9e16e2625564c041515468b105"
  blueprint_digest: "e2d4a7258c59d6aff53e6f8c0887bdc037d045a6ff4ce3daddd5e03c0da17693"
  evidence_refs:
    - ".agentplane/tasks/202611290834-4NQQ1Y/README.md"
    - ".agentplane/tasks/202611290834-4NQQ1Y/quality/20261129-085547806-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290834-4NQQ1Y/quality/20261129-085547806-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290834-4NQQ1Y/quality/20261129-085547806-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290834-4NQQ1Y/blueprint/resolved-snapshot.json"
    - "37 targeted Writer tests; 17 shared sidebar tests; 9 Chromium frame-properties cases; production build and static checks"
  findings:
    - "The browser exercises the selected style, visible frame layout, Undo and Redo through ordinary activation."
    - "Native tests verify default and custom styles, inclusive resets, original anchor markers and named style owners across Worker and ODT."
commit:
  hash: "f7345e2ccfa29a9e16e2625564c041515468b105"
  message: "🧩 4NQQ1Y code: Connect Writer frame styles to the Styles sidebar"
comments:
  -
    author: "CODER"
    body: "Start: connect the existing Writer frame style pool to the pinned Styles sidebar, native dispatch and named-format transport."
  -
    author: "CODER"
    body: "Verified: 37 Writer, 17 shared deck and all 9 Chromium frame tests passed alongside the production build and static checks."
events:
  -
    type: "status"
    at: "2026-11-29T08:35:14.954Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the existing Writer frame style pool to the pinned Styles sidebar, native dispatch and named-format transport."
  -
    type: "verify"
    at: "2026-11-29T08:55:30.109Z"
    author: "CODER"
    state: "ok"
    note: "37 targeted Writer tests, 17 shared deck tests and all 9 Chromium frame-properties cases pass. Worker/ODT preserve named frame owners. Production build and static checks pass."
  -
    type: "status"
    at: "2026-11-29T08:58:04.068Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 37 Writer, 17 shared deck and all 9 Chromium frame tests passed alongside the production build and static checks."
doc_version: 3
doc_updated_at: "2026-11-29T08:58:04.069Z"
doc_updated_by: "CODER"
description: "Expose the existing document frame-style pool through the native Frame Styles family and normal sidebar selection. Port the native selected-fly style application transaction and preserve named parent identity through history, Worker transport and ODT."
sections:
  Summary: |-
    Connect Writer frame styles to the Styles sidebar

    Expose the existing document frame-style pool through the native Frame Styles family and normal sidebar selection. Port the native selected-fly style application transaction and preserve named parent identity through history, Worker transport and ODT.
  Scope: |-
    - In scope: Expose the existing document frame-style pool through the native Frame Styles family and normal sidebar selection. Port the native selected-fly style application transaction and preserve named parent identity through history, Worker transport and ODT.
    - Out of scope: unrelated refactors not required for "Connect Writer frame styles to the Styles sidebar".
  Plan: "Trace the pinned sidebar family, selected-fly apply and Undo owners. Add the native frame style inventory/query and use the existing Writer dispatch boundary. Implement selected-fly application over actual pooled formats and transfer named styles through existing filter graphs. Present the family in the native sidebar structure and verify the declared focused checks."
  Verify Steps: |-
    1. Use the pinned Styles sidebar frame family and Writer StyleApply contract. Exercise the normal double-click path, current frame style state, no frame selection and read-only behavior.
    2. Verify native style usage and resets, anchor and dimension handling, and one-step Undo/Redo. Reopen Worker and ODT and check the effective values and named style owner. Port applicable LibreOffice frame-style regression assertions.
    3. Run targeted frame/style/filter/UI tests, a browser interaction scenario, production build and touched static checks. Exclude the full suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T08:55:30.109Z — VERIFY — ok

    By: CODER

    Note: 37 targeted Writer tests, 17 shared deck tests and all 9 Chromium frame-properties cases pass. Worker/ODT preserve named frame owners. Production build and static checks pass.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T08:55:29.064Z, excerpt_hash=sha256:c840ef0882c3913496784e041e6ec684988127d8be2e080af106c8dde901e36d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290834-4NQQ1Y/blueprint/resolved-snapshot.json
    - old_digest: e2d4a7258c59d6aff53e6f8c0887bdc037d045a6ff4ce3daddd5e03c0da17693
    - current_digest: e2d4a7258c59d6aff53e6f8c0887bdc037d045a6ff4ce3daddd5e03c0da17693
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290834-4NQQ1Y

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290834-4NQQ1Y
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
  Findings: |-
    ### Pinned source and implementation

    - `sw/source/uibase/app/docst.cxx` and `sw/sdi/_docsh.sdi` provide the selected family state and StyleApply request. `sfx2/sdi/sfx.sdi` supplies the state-only FrameStyle slot, with ID 5543. The sidebar consumes this state, displays the original Frame Styles family and dispatches the authored programmatic name without materializing unused pool styles on a no-selection request.
    - `officecfg/registry/data/org/openoffice/Office/UI/Sidebar.xcu` and `sfx2/uiconfig/ui/templatepanel.ui` place the Styles deck alongside Properties. The browser uses the shared deck rail and a native list control for the represented frame family.
    - `sw/source/core/frmedt/fefly1.cxx`, `sw/source/core/doc/docfly.cxx` and `sw/source/core/undo/undobj1.cxx` define the selected-fly application, inclusive attribute resets, anchor ownership and named format Undo/Redo. The keep-orientation replay behavior is retained and recorded in WRITER-803.
    - The Worker snapshots ordinary named formats before their fly clients. ODT writes the original graphic-style family and automatic style parent names and imports named style owners before automatic formatting. The relevant `testTdf92379` fixture declarations preserve the inherited transparent override and source RGB fill.
    - The represented Styles deck family is Frame Styles. Style creation/editing actions, other families in this deck, and fill-format mode are outside this task.

    ### Verification
    - `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-frame-style-apply.test.ts src/sw/source/core/doc/poolfmt-frame.native.test.ts src/sw/source/uibase/shells/native-frame-properties-dialog.test.ts src/sw/source/filter/xml/odt-frame-anchor.test.ts src/sw/source/filter/xml/odt-inline-text-frame.test.ts src/sw/browser/presentation/writer-view-sidebar-deck.test.tsx src/sw/browser/presentation/writer-view-sidebar-navigation.test.tsx src/sw/browser/presentation/writer-view-sidebar-scroll.test.tsx --maxWorkers 2`: 37 passed. Includes idle and read-only dispatch, inclusive frame resets, native inline markers, Worker and ODT named owners, and tdf92379 frame-style format assertions.
    - `npm run test:shared -w @vite-office/office -- src/sfx2/browser/presentation/SidebarDeck.test.tsx src/sfx2/browser/presentation/SidebarDeck-scroll.test.tsx --maxWorkers 2`: 17 passed. Covers shared deck activation, focus and panel scroll contracts.
    - `npm run build -w @vite-office/office`: production build passed. Touched ESLint/Prettier, source provenance, source tree, Writer WhichIds, dependencies, file size, JSDoc, policy routing and Git whitespace checks passed. AgentPlane Doctor completed without errors and reported the existing managed-hook readiness warning.
    - `npx playwright test -c output/playwright/writer-inline-frame.config.ts apps/office/e2e/writer-frame-properties.spec.ts`: all 9 Chromium cases passed on the production build. The Styles case selects Marginalia through the sidebar, observes the painted width change, and checks that the list and layout follow the native Undo and Redo result.
id_source: "generated"
---
## Summary

Connect Writer frame styles to the Styles sidebar

Expose the existing document frame-style pool through the native Frame Styles family and normal sidebar selection. Port the native selected-fly style application transaction and preserve named parent identity through history, Worker transport and ODT.

## Scope

- In scope: Expose the existing document frame-style pool through the native Frame Styles family and normal sidebar selection. Port the native selected-fly style application transaction and preserve named parent identity through history, Worker transport and ODT.
- Out of scope: unrelated refactors not required for "Connect Writer frame styles to the Styles sidebar".

## Plan

Trace the pinned sidebar family, selected-fly apply and Undo owners. Add the native frame style inventory/query and use the existing Writer dispatch boundary. Implement selected-fly application over actual pooled formats and transfer named styles through existing filter graphs. Present the family in the native sidebar structure and verify the declared focused checks.

## Verify Steps

1. Use the pinned Styles sidebar frame family and Writer StyleApply contract. Exercise the normal double-click path, current frame style state, no frame selection and read-only behavior.
2. Verify native style usage and resets, anchor and dimension handling, and one-step Undo/Redo. Reopen Worker and ODT and check the effective values and named style owner. Port applicable LibreOffice frame-style regression assertions.
3. Run targeted frame/style/filter/UI tests, a browser interaction scenario, production build and touched static checks. Exclude the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T08:55:30.109Z — VERIFY — ok

By: CODER

Note: 37 targeted Writer tests, 17 shared deck tests and all 9 Chromium frame-properties cases pass. Worker/ODT preserve named frame owners. Production build and static checks pass.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T08:55:29.064Z, excerpt_hash=sha256:c840ef0882c3913496784e041e6ec684988127d8be2e080af106c8dde901e36d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290834-4NQQ1Y/blueprint/resolved-snapshot.json
- old_digest: e2d4a7258c59d6aff53e6f8c0887bdc037d045a6ff4ce3daddd5e03c0da17693
- current_digest: e2d4a7258c59d6aff53e6f8c0887bdc037d045a6ff4ce3daddd5e03c0da17693
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290834-4NQQ1Y

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290834-4NQQ1Y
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

### Pinned source and implementation

- `sw/source/uibase/app/docst.cxx` and `sw/sdi/_docsh.sdi` provide the selected family state and StyleApply request. `sfx2/sdi/sfx.sdi` supplies the state-only FrameStyle slot, with ID 5543. The sidebar consumes this state, displays the original Frame Styles family and dispatches the authored programmatic name without materializing unused pool styles on a no-selection request.
- `officecfg/registry/data/org/openoffice/Office/UI/Sidebar.xcu` and `sfx2/uiconfig/ui/templatepanel.ui` place the Styles deck alongside Properties. The browser uses the shared deck rail and a native list control for the represented frame family.
- `sw/source/core/frmedt/fefly1.cxx`, `sw/source/core/doc/docfly.cxx` and `sw/source/core/undo/undobj1.cxx` define the selected-fly application, inclusive attribute resets, anchor ownership and named format Undo/Redo. The keep-orientation replay behavior is retained and recorded in WRITER-803.
- The Worker snapshots ordinary named formats before their fly clients. ODT writes the original graphic-style family and automatic style parent names and imports named style owners before automatic formatting. The relevant `testTdf92379` fixture declarations preserve the inherited transparent override and source RGB fill.
- The represented Styles deck family is Frame Styles. Style creation/editing actions, other families in this deck, and fill-format mode are outside this task.

### Verification
- `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-frame-style-apply.test.ts src/sw/source/core/doc/poolfmt-frame.native.test.ts src/sw/source/uibase/shells/native-frame-properties-dialog.test.ts src/sw/source/filter/xml/odt-frame-anchor.test.ts src/sw/source/filter/xml/odt-inline-text-frame.test.ts src/sw/browser/presentation/writer-view-sidebar-deck.test.tsx src/sw/browser/presentation/writer-view-sidebar-navigation.test.tsx src/sw/browser/presentation/writer-view-sidebar-scroll.test.tsx --maxWorkers 2`: 37 passed. Includes idle and read-only dispatch, inclusive frame resets, native inline markers, Worker and ODT named owners, and tdf92379 frame-style format assertions.
- `npm run test:shared -w @vite-office/office -- src/sfx2/browser/presentation/SidebarDeck.test.tsx src/sfx2/browser/presentation/SidebarDeck-scroll.test.tsx --maxWorkers 2`: 17 passed. Covers shared deck activation, focus and panel scroll contracts.
- `npm run build -w @vite-office/office`: production build passed. Touched ESLint/Prettier, source provenance, source tree, Writer WhichIds, dependencies, file size, JSDoc, policy routing and Git whitespace checks passed. AgentPlane Doctor completed without errors and reported the existing managed-hook readiness warning.
- `npx playwright test -c output/playwright/writer-inline-frame.config.ts apps/office/e2e/writer-frame-properties.spec.ts`: all 9 Chromium cases passed on the production build. The Styles case selects Marginalia through the sidebar, observes the painted width change, and checks that the list and layout follow the native Undo and Redo result.
