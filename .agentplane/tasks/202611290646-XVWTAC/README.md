---
id: "202611290646-XVWTAC"
title: "Convert selected Writer tables into native floating frames"
result_summary: "Connected native whole-table floating frame insertion and the Frame split setting."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202611290635-YCQFW4"
tags:
  - "code"
  - "writer"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T06:46:34.503Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T06:53:56.018Z"
  updated_by: "CODER"
  note: "22 targeted Writer cases and 3 Chromium cases passed. Production build, lint, formatting, provenance, boundary, file size, documentation, and routing checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T06:54:13.678Z"
  updated_by: "EVALUATOR"
  note: "Verified whole table InsertFrame conversion, native size and border defaults, original table identity in Undo/Redo, and the eligible split item in Properties and ODT."
  evaluated_sha: "98809d08eef1d5f2aacd2f444ac6380048b81a80"
  blueprint_digest: "82dab8c9f7a33ced12ec04618737c0fdaca9858096efc8e4f9e3c94de9b02194"
  evidence_refs:
    - ".agentplane/tasks/202611290646-XVWTAC/README.md"
    - ".agentplane/tasks/202611290646-XVWTAC/quality/20261129-065413678-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290646-XVWTAC/quality/20261129-065413678-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290646-XVWTAC/quality/20261129-065413678-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290646-XVWTAC/blueprint/resolved-snapshot.json"
    - "22 Writer cases, 3 Chromium cases, successful build and static checks."
  findings:
    - "The pinned floating-table settings regression passes through a real Chromium menu workflow and focused native history tests."
commit:
  hash: "98809d08eef1d5f2aacd2f444ac6380048b81a80"
  message: "🧩 XVWTAC code: Move selected Writer tables into native floating frames"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: Writer converts the complete selected table, retains its original owners across Undo/Redo, and persists the native split item. 22 Writer and 3 Chromium cases passed."
events:
  -
    type: "status"
    at: "2026-11-29T06:46:51.033Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-29T06:53:56.018Z"
    author: "CODER"
    state: "ok"
    note: "22 targeted Writer cases and 3 Chromium cases passed. Production build, lint, formatting, provenance, boundary, file size, documentation, and routing checks passed."
  -
    type: "status"
    at: "2026-11-29T06:55:22.309Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer converts the complete selected table, retains its original owners across Undo/Redo, and persists the native split item. 22 Writer and 3 Chromium cases passed."
doc_version: 3
doc_updated_at: "2026-11-29T06:55:22.310Z"
doc_updated_by: "CODER"
description: "Connect the whole-table InsertFrame branch to the shared Frame dialog. Preserve original table and cell ownership through the native node move and one undo action. Expose source-backed frame split item admission, width, and border defaults and port the upstream floating-table dialog regression."
sections:
  Summary: |-
    Convert selected Writer tables into native floating frames

    Connect the whole-table InsertFrame branch to the shared Frame dialog. Preserve original table and cell ownership through the native node move and one undo action. Expose source-backed frame split item admission, width, and border defaults and port the upstream floating-table dialog regression.
  Scope: |-
    - In scope: Connect the whole-table InsertFrame branch to the shared Frame dialog. Preserve original table and cell ownership through the native node move and one undo action. Expose source-backed frame split item admission, width, and border defaults and port the upstream floating-table dialog regression.
    - Out of scope: unrelated refactors not required for "Convert selected Writer tables into native floating frames".
  Plan: "Recognize the native whole-table selection in InsertFrame, seed the original size and clear outer borders, and use the existing complete-node move to preserve table/cell ownership across one insertion history entry. Share the source-backed split format control with eligible selected frame Properties. Port LibreOffice floating-table dialog expectations and cover the actual menu and ODT roundtrip. Verify touched modules only."
  Verify Steps: |-
    1. Convert a whole selected Writer table through Insert > Frame. Verify table width, empty outer frame borders, paragraph anchor, and split setting state.
    2. Verify source table and cell identity over Undo/Redo, check split flag on an eligible existing frame and after ODT roundtrip.
    3. Run focused Writer tests and Chromium, production build, and applicable static checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T06:53:56.018Z — VERIFY — ok

    By: CODER

    Note: 22 targeted Writer cases and 3 Chromium cases passed. Production build, lint, formatting, provenance, boundary, file size, documentation, and routing checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T06:53:55.083Z, excerpt_hash=sha256:10515c7e391716b956f797b609421c006e5b090c4a8b4a4068bde2e0f11a09c3

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290646-XVWTAC/blueprint/resolved-snapshot.json
    - old_digest: 82dab8c9f7a33ced12ec04618737c0fdaca9858096efc8e4f9e3c94de9b02194
    - current_digest: 82dab8c9f7a33ced12ec04618737c0fdaca9858096efc8e4f9e3c94de9b02194
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290646-XVWTAC

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290646-XVWTAC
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

    - The native whole-table selection now uses its own frame-size item and a blank outer border item in the Insert Frame request. The dialog offers the split setting and enables it with the native paragraph-anchor condition.
    - Insertion moves the original complete SwTableNode, removes the fly's seeded paragraph and puts the anchor outside the table. Undo returns the same table, cell and text owners to the original story, including the original selection. Redo restores the same frame and table. An added anchor paragraph for a terminal table is retained while the action is undone.
    - Selected Frame Properties reads and writes the same pooled split item for a frame containing one table. ODT roundtrip retains the split item and original table content. References: `SwFlyFrameAttrMgr::SingleTableSelected`, `SwFlyFrameAttrMgr::SetFrameSizeFromTable`, `SwDoc::MakeFlyAndMove`, `SwFEShell::NewFlyFrame` and `SwFramePage` in pinned LibreOffice. The pinned test_insert_floating_table expectations are exercised through the Writer and browser tests.

    ### Verification

    - Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-frame-properties-dialog.test.ts src/sw/source/uibase/shells/native-frame-wrap-dialog.test.ts src/sw/source/uibase/shells/native-fly-anchor.test.ts src/sw/source/uibase/wrtsh/native-table-format-lifecycle-history.test.ts src/sw/source/filter/xml/odt-inline-text-frame.test.ts src/sw/source/writerfilter/rtftok/rtf-floating-table.test.ts src/sw/browser/editor/native-text-frame-owner.test.tsx --maxWorkers 2`. Result: pass. Evidence: 22 cases in 8 files. Scope: table width, original ownership, terminal-table anchor, split setting through existing Frame Properties history, ODT, and related frame/table regressions.
    - Command: `./node_modules/.bin/playwright test --config output/playwright/writer-inline-frame.config.ts --project writer --workers 1 --timeout 60000 --output output/playwright/writer-float-table-results writer-frame-properties.spec.ts`. Result: pass. Evidence: three Chromium cases. Scope: real Table > Select > Select Table and Insert > Frame routes, split control sensitivity, blank outer border, and Undo/Redo. The exploratory browser run used the top-level Table label instead of the Select Table command; the corrected case checks the selected-cell state before dispatch.
    - Commands: `npm run build -w @vite-office/office`, scoped ESLint and Prettier, `git diff --check`, `npm run check:source-provenance`, `npm run check:source-tree`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:docs`, and `node .agentplane/policy/check-routing.mjs`. Result: pass. Evidence: production Vite build, 3310 provenance records, successful static gates. Scope: production compilation, touched source and records, boundaries and routing.

    ### Remaining native responsibilities

    The physical continuation of floating tables across pages remains a separate layout responsibility. The split control in this task edits and persists the native split item. Partial-table copies and the native shape-textbox and frame-chain exclusions remain outside the represented selection and layout owners. The whole-project test suite was excluded under the goal's test constraint.
id_source: "generated"
---
## Summary

Convert selected Writer tables into native floating frames

Connect the whole-table InsertFrame branch to the shared Frame dialog. Preserve original table and cell ownership through the native node move and one undo action. Expose source-backed frame split item admission, width, and border defaults and port the upstream floating-table dialog regression.

## Scope

- In scope: Connect the whole-table InsertFrame branch to the shared Frame dialog. Preserve original table and cell ownership through the native node move and one undo action. Expose source-backed frame split item admission, width, and border defaults and port the upstream floating-table dialog regression.
- Out of scope: unrelated refactors not required for "Convert selected Writer tables into native floating frames".

## Plan

Recognize the native whole-table selection in InsertFrame, seed the original size and clear outer borders, and use the existing complete-node move to preserve table/cell ownership across one insertion history entry. Share the source-backed split format control with eligible selected frame Properties. Port LibreOffice floating-table dialog expectations and cover the actual menu and ODT roundtrip. Verify touched modules only.

## Verify Steps

1. Convert a whole selected Writer table through Insert > Frame. Verify table width, empty outer frame borders, paragraph anchor, and split setting state.
2. Verify source table and cell identity over Undo/Redo, check split flag on an eligible existing frame and after ODT roundtrip.
3. Run focused Writer tests and Chromium, production build, and applicable static checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T06:53:56.018Z — VERIFY — ok

By: CODER

Note: 22 targeted Writer cases and 3 Chromium cases passed. Production build, lint, formatting, provenance, boundary, file size, documentation, and routing checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T06:53:55.083Z, excerpt_hash=sha256:10515c7e391716b956f797b609421c006e5b090c4a8b4a4068bde2e0f11a09c3

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290646-XVWTAC/blueprint/resolved-snapshot.json
- old_digest: 82dab8c9f7a33ced12ec04618737c0fdaca9858096efc8e4f9e3c94de9b02194
- current_digest: 82dab8c9f7a33ced12ec04618737c0fdaca9858096efc8e4f9e3c94de9b02194
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290646-XVWTAC

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290646-XVWTAC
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

- The native whole-table selection now uses its own frame-size item and a blank outer border item in the Insert Frame request. The dialog offers the split setting and enables it with the native paragraph-anchor condition.
- Insertion moves the original complete SwTableNode, removes the fly's seeded paragraph and puts the anchor outside the table. Undo returns the same table, cell and text owners to the original story, including the original selection. Redo restores the same frame and table. An added anchor paragraph for a terminal table is retained while the action is undone.
- Selected Frame Properties reads and writes the same pooled split item for a frame containing one table. ODT roundtrip retains the split item and original table content. References: `SwFlyFrameAttrMgr::SingleTableSelected`, `SwFlyFrameAttrMgr::SetFrameSizeFromTable`, `SwDoc::MakeFlyAndMove`, `SwFEShell::NewFlyFrame` and `SwFramePage` in pinned LibreOffice. The pinned test_insert_floating_table expectations are exercised through the Writer and browser tests.

### Verification

- Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-frame-properties-dialog.test.ts src/sw/source/uibase/shells/native-frame-wrap-dialog.test.ts src/sw/source/uibase/shells/native-fly-anchor.test.ts src/sw/source/uibase/wrtsh/native-table-format-lifecycle-history.test.ts src/sw/source/filter/xml/odt-inline-text-frame.test.ts src/sw/source/writerfilter/rtftok/rtf-floating-table.test.ts src/sw/browser/editor/native-text-frame-owner.test.tsx --maxWorkers 2`. Result: pass. Evidence: 22 cases in 8 files. Scope: table width, original ownership, terminal-table anchor, split setting through existing Frame Properties history, ODT, and related frame/table regressions.
- Command: `./node_modules/.bin/playwright test --config output/playwright/writer-inline-frame.config.ts --project writer --workers 1 --timeout 60000 --output output/playwright/writer-float-table-results writer-frame-properties.spec.ts`. Result: pass. Evidence: three Chromium cases. Scope: real Table > Select > Select Table and Insert > Frame routes, split control sensitivity, blank outer border, and Undo/Redo. The exploratory browser run used the top-level Table label instead of the Select Table command; the corrected case checks the selected-cell state before dispatch.
- Commands: `npm run build -w @vite-office/office`, scoped ESLint and Prettier, `git diff --check`, `npm run check:source-provenance`, `npm run check:source-tree`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:docs`, and `node .agentplane/policy/check-routing.mjs`. Result: pass. Evidence: production Vite build, 3310 provenance records, successful static gates. Scope: production compilation, touched source and records, boundaries and routing.

### Remaining native responsibilities

The physical continuation of floating tables across pages remains a separate layout responsibility. The split control in this task edits and persists the native split item. Partial-table copies and the native shape-textbox and frame-chain exclusions remain outside the represented selection and layout owners. The whole-project test suite was excluded under the goal's test constraint.
