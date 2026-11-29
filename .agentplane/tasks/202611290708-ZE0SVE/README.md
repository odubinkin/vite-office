---
id: "202611290708-ZE0SVE"
title: "Connect Writer frame deletion and Unfloat Frame Content"
result_summary: "Connected selected floating table deletion and Unfloat Frame Content in Writer."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202611290657-9DY1D8"
tags:
  - "code"
  - "writer"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T07:08:46.666Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T07:17:08.881Z"
  updated_by: "CODER"
  note: "841 focused Writer cases in eight suites, the Chromium floating table deletion/unfloat case, and two resource checks passed. Production build and static gates passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T07:17:26.245Z"
  updated_by: "EVALUATOR"
  note: "Complete table ownership is retained in selected frame deletion and native popup UnfloatFrame moves the supported body section in one history entry."
  evaluated_sha: "d723f76e8b527243ab9137fcde5e514916463c1f"
  blueprint_digest: "e3c37e208dc1cbcdcfdda1f7ba113ac1f8014be3cf0186ecaebfeede140a8817"
  evidence_refs:
    - ".agentplane/tasks/202611290708-ZE0SVE/README.md"
    - ".agentplane/tasks/202611290708-ZE0SVE/quality/20261129-071726245-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290708-ZE0SVE/quality/20261129-071726245-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290708-ZE0SVE/quality/20261129-071726245-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290708-ZE0SVE/blueprint/resolved-snapshot.json"
    - "841 scoped Writer tests, one Chromium workflow, passed two resource checks and the production build and static gates."
  findings:
    - "Original table, text, caret, linked physical continuations and frame selection are covered. The independent overlay history behavior is recorded as WRITER-037."
commit:
  hash: "d723f76e8b527243ab9137fcde5e514916463c1f"
  message: "🧩 ZE0SVE code: Delete and unfloat native Writer frame content"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: native selected frame deletion retains complete tables and Unfloat Frame Content moves the original nodes in one action. 841 targeted Writer cases, Chromium and resource checks passed."
events:
  -
    type: "status"
    at: "2026-11-29T07:08:52.608Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-29T07:17:08.881Z"
    author: "CODER"
    state: "ok"
    note: "841 focused Writer cases in eight suites, the Chromium floating table deletion/unfloat case, and two resource checks passed. Production build and static gates passed."
  -
    type: "status"
    at: "2026-11-29T07:19:24.900Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native selected frame deletion retains complete tables and Unfloat Frame Content moves the original nodes in one action. 841 targeted Writer cases, Chromium and resource checks passed."
doc_version: 3
doc_updated_at: "2026-11-29T07:19:24.901Z"
doc_updated_by: "CODER"
description: "Admit complete table sections in selected frame deletion and restore. Connect the pinned UnfloatFrame context-menu slot to the native node range move and retained frame history. Verify live selection, original table ownership, deletion disposal and undo/redo in Writer and Chromium. Record the source-backed discrepancy in the separate unfloat button action."
sections:
  Summary: |-
    Connect Writer frame deletion and Unfloat Frame Content

    Admit complete table sections in selected frame deletion and restore. Connect the pinned UnfloatFrame context-menu slot to the native node range move and retained frame history. Verify live selection, original table ownership, deletion disposal and undo/redo in Writer and Chromium. Record the source-backed discrepancy in the separate unfloat button action.
  Scope: |-
    - In scope: Admit complete table sections in selected frame deletion and restore. Connect the pinned UnfloatFrame context-menu slot to the native node range move and retained frame history. Verify live selection, original table ownership, deletion disposal and undo/redo in Writer and Chromium. Record the source-backed discrepancy in the separate unfloat button action.
    - Out of scope: unrelated refactors not required for "Connect Writer frame deletion and Unfloat Frame Content".
  Plan: "Admit complete table sections in native fly deletion and correct remaining cursor indices at the anchor. Implement reversible unfloat of supported text and complete tables through native node range movement and frame deletion; register the original popup command. Verify retention and history disposal, port the pinned unfloat regression, cover the browser on a split floating table and record the different upstream overlay button history policy."
  Verify Steps: |-
    1. Delete a selected floating table through the normal keyboard route. Verify the original graph and continuation layout are restored through Undo and released when detached history is discarded.
    2. Use Unfloat Frame Content from the frame context menu and verify the original table moves outside the frame, with reversible selection and node ownership. Cover an original text frame as well.
    3. Run scoped Writer and Chromium layout/history tests, build, resources and static checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T07:17:08.881Z — VERIFY — ok

    By: CODER

    Note: 841 focused Writer cases in eight suites, the Chromium floating table deletion/unfloat case, and two resource checks passed. Production build and static gates passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T07:17:08.278Z, excerpt_hash=sha256:2d728b0109d105e0af657806f09331cf64ba62d2ee80485f360253ada23a478b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290708-ZE0SVE/blueprint/resolved-snapshot.json
    - old_digest: e3c37e208dc1cbcdcfdda1f7ba113ac1f8014be3cf0186ecaebfeede140a8817
    - current_digest: e3c37e208dc1cbcdcfdda1f7ba113ac1f8014be3cf0186ecaebfeede140a8817
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290708-ZE0SVE

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290708-ZE0SVE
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
    ### Implementation

    - Selected frame deletion admits complete table sections through the existing SwUndoDelLayFormat. Live content positions transfer to the surviving anchor. Undo restores the original fly, table, cell nodes and selection. Detached table layout clients are released, while the table graph remains alive until detached history is discarded.
    - The generated Writer frame popup includes the original Unfloat Frame Content command. It moves the original connected text and complete table nodes before the anchor, then retains the empty fly in the same reversible history entry. A mark within the moved content and the native inline anchor marker are covered. The source references are `SwUndoFlyBase::DelFly`, `SwFEShell::UnfloatFlyFrame`, `SwFrameShell::Execute` and `SwCoreFrmedtTest::testSplitFlyUnfloat`.
    - `WRITER-037` records the distinct pinned overlay button path that clears earlier undo history after invoking the grouped unfloat action. The frame popup keeps the grouped behavior expected by the upstream test.
    - The initial model test fixture inherited a paragraph anchor until it supplied the explicit at-character item. The browser case reselects the frame through Navigator before sending editor keyboard input after a toolbar action. The node-neighbor import uses the existing dependency-safe navigation helper.

    ### Verification

    - Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-frame-content-history.test.ts src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-fly-anchor.test.ts src/sw/source/uibase/wrtsh/native-cross-node-deletion.test.ts src/sw/source/uibase/wrtsh/native-table-delete.test.ts src/sw/source/core/layout/native-table-layout-split.test.ts src/sw/browser/editor/native-table-delete.test.tsx src/sw/browser/presentation/WriterMenuBar.test.tsx --maxWorkers 2`. Result: pass. Evidence: 841 cases across eight targeted suites. Scope: original table ownership, retained positions, selection, history disposal, moved marks and markers, cross-node deletion, and surrounding layouts and menus.
    - Command: `./node_modules/.bin/playwright test --config output/playwright/writer-inline-frame.config.ts --project writer --workers 1 --timeout 90000 --output output/playwright/writer-unfloat-results writer-native-table-layout-split.spec.ts --grep 'continues a floating'`. Result: pass. Evidence: one focused Chromium workflow. Scope: deletes a three-page table through Delete, recovers all continuations through Undo, then uses the actual Unfloat Frame Content popup command and exercises Undo/Redo.
    - Commands: `npm run build -w @vite-office/office`, `npm run check:writer-resources`, scoped ESLint and Prettier, `git diff --check`, `npm run check:source-provenance`, `npm run check:source-tree`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:docs`, and `node .agentplane/policy/check-routing.mjs`. Result: pass. Evidence: production Vite build, both resource-model cases, and static gates. Scope: affected owners, generated resources and task routing.

    ### Remaining responsibilities

    The independent overlay action and direct child-frame reanchoring are separate source paths. Selected delete still guards unrepresented nested fly or mark history; unfloat preserves attached marks through the supported node move. The full test suite was excluded under the goal's testing constraint.
id_source: "generated"
---
## Summary

Connect Writer frame deletion and Unfloat Frame Content

Admit complete table sections in selected frame deletion and restore. Connect the pinned UnfloatFrame context-menu slot to the native node range move and retained frame history. Verify live selection, original table ownership, deletion disposal and undo/redo in Writer and Chromium. Record the source-backed discrepancy in the separate unfloat button action.

## Scope

- In scope: Admit complete table sections in selected frame deletion and restore. Connect the pinned UnfloatFrame context-menu slot to the native node range move and retained frame history. Verify live selection, original table ownership, deletion disposal and undo/redo in Writer and Chromium. Record the source-backed discrepancy in the separate unfloat button action.
- Out of scope: unrelated refactors not required for "Connect Writer frame deletion and Unfloat Frame Content".

## Plan

Admit complete table sections in native fly deletion and correct remaining cursor indices at the anchor. Implement reversible unfloat of supported text and complete tables through native node range movement and frame deletion; register the original popup command. Verify retention and history disposal, port the pinned unfloat regression, cover the browser on a split floating table and record the different upstream overlay button history policy.

## Verify Steps

1. Delete a selected floating table through the normal keyboard route. Verify the original graph and continuation layout are restored through Undo and released when detached history is discarded.
2. Use Unfloat Frame Content from the frame context menu and verify the original table moves outside the frame, with reversible selection and node ownership. Cover an original text frame as well.
3. Run scoped Writer and Chromium layout/history tests, build, resources and static checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T07:17:08.881Z — VERIFY — ok

By: CODER

Note: 841 focused Writer cases in eight suites, the Chromium floating table deletion/unfloat case, and two resource checks passed. Production build and static gates passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T07:17:08.278Z, excerpt_hash=sha256:2d728b0109d105e0af657806f09331cf64ba62d2ee80485f360253ada23a478b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290708-ZE0SVE/blueprint/resolved-snapshot.json
- old_digest: e3c37e208dc1cbcdcfdda1f7ba113ac1f8014be3cf0186ecaebfeede140a8817
- current_digest: e3c37e208dc1cbcdcfdda1f7ba113ac1f8014be3cf0186ecaebfeede140a8817
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290708-ZE0SVE

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290708-ZE0SVE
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

### Implementation

- Selected frame deletion admits complete table sections through the existing SwUndoDelLayFormat. Live content positions transfer to the surviving anchor. Undo restores the original fly, table, cell nodes and selection. Detached table layout clients are released, while the table graph remains alive until detached history is discarded.
- The generated Writer frame popup includes the original Unfloat Frame Content command. It moves the original connected text and complete table nodes before the anchor, then retains the empty fly in the same reversible history entry. A mark within the moved content and the native inline anchor marker are covered. The source references are `SwUndoFlyBase::DelFly`, `SwFEShell::UnfloatFlyFrame`, `SwFrameShell::Execute` and `SwCoreFrmedtTest::testSplitFlyUnfloat`.
- `WRITER-037` records the distinct pinned overlay button path that clears earlier undo history after invoking the grouped unfloat action. The frame popup keeps the grouped behavior expected by the upstream test.
- The initial model test fixture inherited a paragraph anchor until it supplied the explicit at-character item. The browser case reselects the frame through Navigator before sending editor keyboard input after a toolbar action. The node-neighbor import uses the existing dependency-safe navigation helper.

### Verification

- Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-frame-content-history.test.ts src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-fly-anchor.test.ts src/sw/source/uibase/wrtsh/native-cross-node-deletion.test.ts src/sw/source/uibase/wrtsh/native-table-delete.test.ts src/sw/source/core/layout/native-table-layout-split.test.ts src/sw/browser/editor/native-table-delete.test.tsx src/sw/browser/presentation/WriterMenuBar.test.tsx --maxWorkers 2`. Result: pass. Evidence: 841 cases across eight targeted suites. Scope: original table ownership, retained positions, selection, history disposal, moved marks and markers, cross-node deletion, and surrounding layouts and menus.
- Command: `./node_modules/.bin/playwright test --config output/playwright/writer-inline-frame.config.ts --project writer --workers 1 --timeout 90000 --output output/playwright/writer-unfloat-results writer-native-table-layout-split.spec.ts --grep 'continues a floating'`. Result: pass. Evidence: one focused Chromium workflow. Scope: deletes a three-page table through Delete, recovers all continuations through Undo, then uses the actual Unfloat Frame Content popup command and exercises Undo/Redo.
- Commands: `npm run build -w @vite-office/office`, `npm run check:writer-resources`, scoped ESLint and Prettier, `git diff --check`, `npm run check:source-provenance`, `npm run check:source-tree`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:docs`, and `node .agentplane/policy/check-routing.mjs`. Result: pass. Evidence: production Vite build, both resource-model cases, and static gates. Scope: affected owners, generated resources and task routing.

### Remaining responsibilities

The independent overlay action and direct child-frame reanchoring are separate source paths. Selected delete still guards unrepresented nested fly or mark history; unfloat preserves attached marks through the supported node move. The full test suite was excluded under the goal's testing constraint.
