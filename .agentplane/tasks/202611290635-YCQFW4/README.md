---
id: "202611290635-YCQFW4"
title: "Connect Writer text frame insertion to the native Frame dialog"
result_summary: "Connected Writer Insert Frame with native defaults, content transfer, and Undo/Redo."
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
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T06:36:00.162Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T06:43:28.144Z"
  updated_by: "CODER"
  note: "32 focused Writer cases, 6 Chromium cases and 2 generated resource tests passed. Production build, scoped lint, formatting, provenance, boundaries, file size, documentation and policy routing passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T06:43:49.523Z"
  updated_by: "EVALUATOR"
  note: "Verified the represented InsertFrame command through native defaults, item-set exchange, same-paragraph content transfer and original frame history."
  evaluated_sha: "fc16096b4551a38bdcd450ae8ae297a0e95913cc"
  blueprint_digest: "f08441221b1802ae3ac02d699864eea2880a7d8023e5af9a48515ed8e9832bd6"
  evidence_refs:
    - ".agentplane/tasks/202611290635-YCQFW4/README.md"
    - ".agentplane/tasks/202611290635-YCQFW4/quality/20261129-064349523-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290635-YCQFW4/quality/20261129-064349523-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290635-YCQFW4/quality/20261129-064349523-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290635-YCQFW4/blueprint/resolved-snapshot.json"
    - "32 targeted Writer tests, 6 Chromium tests, 2 resource tests; production build and static checks"
  findings:
    - "Both pinned simple-frame default regressions are covered. Chromium confirms the generated Insert menu route, cancel, selection and one Undo/Redo."
commit:
  hash: "fc16096b4551a38bdcd450ae8ae297a0e95913cc"
  message: "🧩 YCQFW4 code: Connect native Writer text frame insertion"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: Writer Insert Frame uses the native notebook, pooled size and anchor defaults, native same-paragraph selection transfer and one reversible fly insertion. 32 focused Writer, 6 Chromium and 2 resource cases passed."
events:
  -
    type: "status"
    at: "2026-11-29T06:36:03.403Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-29T06:43:28.144Z"
    author: "CODER"
    state: "ok"
    note: "32 focused Writer cases, 6 Chromium cases and 2 generated resource tests passed. Production build, scoped lint, formatting, provenance, boundaries, file size, documentation and policy routing passed."
  -
    type: "status"
    at: "2026-11-29T06:44:58.802Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer Insert Frame uses the native notebook, pooled size and anchor defaults, native same-paragraph selection transfer and one reversible fly insertion. 32 focused Writer, 6 Chromium and 2 resource cases passed."
doc_version: 3
doc_updated_at: "2026-11-29T06:44:58.803Z"
doc_updated_by: "CODER"
description: "Wire InsertFrame through the shared Frame dialog, pooled frame defaults, supported native text selection transfer, and reversible layout ownership. Port the pinned dialog default regressions and verify the menu route."
sections:
  Summary: |-
    Connect Writer text frame insertion to the native Frame dialog

    Wire InsertFrame through the shared Frame dialog, pooled frame defaults, supported native text selection transfer, and reversible layout ownership. Port the pinned dialog default regressions and verify the menu route.
  Scope: |-
    - In scope: Wire InsertFrame through the shared Frame dialog, pooled frame defaults, supported native text selection transfer, and reversible layout ownership. Port the pinned dialog default regressions and verify the menu route.
    - Out of scope: unrelated refactors not required for "Connect Writer text frame insertion to the native Frame dialog".
  Plan: "Reuse the native FrameDialog from the InsertFrame text slot. Seed the pooled 20 mm by 5 mm minimum and To Character anchor. Wire native frame insertion and editable same-paragraph transfer with one Writer history entry. Exercise the upstream default regressions and the generated Insert menu via targeted tests."
  Verify Steps: |-
    1. Use the generated Insert menu to open Frame, cancel without a change, and accept the default 2 cm width and To Character anchor.
    2. Verify selection transfer with the original formatting and cursor direction, and undo/redo the same frame identity. Exercise represented insertion arguments and disabled states.
    3. Run targeted Writer frame tests, resource parity, production build, and scoped lint/provenance checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T06:43:28.144Z — VERIFY — ok

    By: CODER

    Note: 32 focused Writer cases, 6 Chromium cases and 2 generated resource tests passed. Production build, scoped lint, formatting, provenance, boundaries, file size, documentation and policy routing passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T06:43:27.576Z, excerpt_hash=sha256:7d0ffd6702471b677615bf540cfec124b91322632887edbd8575f3f9339980ea

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290635-YCQFW4/blueprint/resolved-snapshot.json
    - old_digest: f08441221b1802ae3ac02d699864eea2880a7d8023e5af9a48515ed8e9832bd6
    - current_digest: f08441221b1802ae3ac02d699864eea2880a7d8023e5af9a48515ed8e9832bd6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290635-YCQFW4

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290635-YCQFW4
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
    ### Implementation and pinned source

    - The generated Insert > Frame submenu exposes FN_INSERT_FRAME from the original menubar and SDI resources. Its dialog branch reuses the Frame notebook and seeds 20 mm by 5 mm minimum geometry, the pooled Frame style, and the To Character anchor.
    - Pinned references: `sw/source/uibase/shells/textsh.cxx` (FN_INSERT_FRAME and CreateInsertFrameItemSet), `sw/source/uibase/frmdlg/frmmgr.cxx` (new frame items), `sw/source/core/frmedt/fefly1.cxx` (NewFlyFrame), and `sw/source/core/undo/undobj1.cxx` (SwUndoInsLayFormat).
    - Writer keeps the original frame format and section across a single insertion history entry. A supported same-node selection moves with its hints and Undo restores the original selection direction. The retained fly history accepts the original text section for inline text frames.
    - The first exploratory invocation used the root Vitest environment, which omitted Writer bootstrap. The same cases passed through the Writer project configuration after correcting integral mm conversion and inline fly retention.

    ### Evidence

    - Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-frame-properties-dialog.test.ts src/sw/source/uibase/shells/native-frame-wrap-dialog.test.ts src/sw/source/uibase/shells/native-fly-anchor.test.ts src/sw/browser/editor/native-text-frame-owner.test.tsx src/sw/source/filter/xml/odt-inline-text-frame.test.ts src/sw/source/filter/xml/odt-frame-anchor.test.ts src/sw/source/filter/xml/odt-frame-bitmap.test.ts src/sw/browser/presentation/WriterMenuBar.test.tsx --maxWorkers 2`. Result: pass. Evidence: 32 tests across 9 files. Scope: native defaults, read-only state, original frame and selection history, ODT and surrounding frame/menu behavior.
    - Command: `./node_modules/.bin/playwright test --config output/playwright/writer-inline-frame.config.ts --project writer --workers 1 --timeout 50000 --output output/playwright/writer-insert-frame-results writer-frame-properties.spec.ts writer-fly-anchor.spec.ts`. Result: pass. Evidence: 6 Chromium cases. Scope: Insert > Frame, cancel, default anchor, selected insertion and Undo/Redo, existing Properties and Anchor routes.
    - Commands: `npm run check:writer-resources`, `npm run build -w @vite-office/office`, scoped ESLint and Prettier, `git diff --check`, `npm run check:source-provenance`, `npm run check:source-tree`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:docs`, and `node .agentplane/policy/check-routing.mjs`. Result: pass. Evidence: the generated resource model passed both tests, the production build succeeded, and 3310 runtime modules passed provenance validation. Scope: touched owners and resources, static compatibility and task routing.

    ### Remaining native branches

    Floating table conversion, multi-node or multi-range moves, moves involving registered mark endpoints or anchored objects, page anchoring, interactive creation by dragging, and automatic captions remain separate source paths. The pinned test_insert_floating_table belongs with native table conversion. The global test suite was excluded per the goal's testing constraint.
id_source: "generated"
---
## Summary

Connect Writer text frame insertion to the native Frame dialog

Wire InsertFrame through the shared Frame dialog, pooled frame defaults, supported native text selection transfer, and reversible layout ownership. Port the pinned dialog default regressions and verify the menu route.

## Scope

- In scope: Wire InsertFrame through the shared Frame dialog, pooled frame defaults, supported native text selection transfer, and reversible layout ownership. Port the pinned dialog default regressions and verify the menu route.
- Out of scope: unrelated refactors not required for "Connect Writer text frame insertion to the native Frame dialog".

## Plan

Reuse the native FrameDialog from the InsertFrame text slot. Seed the pooled 20 mm by 5 mm minimum and To Character anchor. Wire native frame insertion and editable same-paragraph transfer with one Writer history entry. Exercise the upstream default regressions and the generated Insert menu via targeted tests.

## Verify Steps

1. Use the generated Insert menu to open Frame, cancel without a change, and accept the default 2 cm width and To Character anchor.
2. Verify selection transfer with the original formatting and cursor direction, and undo/redo the same frame identity. Exercise represented insertion arguments and disabled states.
3. Run targeted Writer frame tests, resource parity, production build, and scoped lint/provenance checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T06:43:28.144Z — VERIFY — ok

By: CODER

Note: 32 focused Writer cases, 6 Chromium cases and 2 generated resource tests passed. Production build, scoped lint, formatting, provenance, boundaries, file size, documentation and policy routing passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T06:43:27.576Z, excerpt_hash=sha256:7d0ffd6702471b677615bf540cfec124b91322632887edbd8575f3f9339980ea

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290635-YCQFW4/blueprint/resolved-snapshot.json
- old_digest: f08441221b1802ae3ac02d699864eea2880a7d8023e5af9a48515ed8e9832bd6
- current_digest: f08441221b1802ae3ac02d699864eea2880a7d8023e5af9a48515ed8e9832bd6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290635-YCQFW4

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290635-YCQFW4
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

### Implementation and pinned source

- The generated Insert > Frame submenu exposes FN_INSERT_FRAME from the original menubar and SDI resources. Its dialog branch reuses the Frame notebook and seeds 20 mm by 5 mm minimum geometry, the pooled Frame style, and the To Character anchor.
- Pinned references: `sw/source/uibase/shells/textsh.cxx` (FN_INSERT_FRAME and CreateInsertFrameItemSet), `sw/source/uibase/frmdlg/frmmgr.cxx` (new frame items), `sw/source/core/frmedt/fefly1.cxx` (NewFlyFrame), and `sw/source/core/undo/undobj1.cxx` (SwUndoInsLayFormat).
- Writer keeps the original frame format and section across a single insertion history entry. A supported same-node selection moves with its hints and Undo restores the original selection direction. The retained fly history accepts the original text section for inline text frames.
- The first exploratory invocation used the root Vitest environment, which omitted Writer bootstrap. The same cases passed through the Writer project configuration after correcting integral mm conversion and inline fly retention.

### Evidence

- Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-frame-properties-dialog.test.ts src/sw/source/uibase/shells/native-frame-wrap-dialog.test.ts src/sw/source/uibase/shells/native-fly-anchor.test.ts src/sw/browser/editor/native-text-frame-owner.test.tsx src/sw/source/filter/xml/odt-inline-text-frame.test.ts src/sw/source/filter/xml/odt-frame-anchor.test.ts src/sw/source/filter/xml/odt-frame-bitmap.test.ts src/sw/browser/presentation/WriterMenuBar.test.tsx --maxWorkers 2`. Result: pass. Evidence: 32 tests across 9 files. Scope: native defaults, read-only state, original frame and selection history, ODT and surrounding frame/menu behavior.
- Command: `./node_modules/.bin/playwright test --config output/playwright/writer-inline-frame.config.ts --project writer --workers 1 --timeout 50000 --output output/playwright/writer-insert-frame-results writer-frame-properties.spec.ts writer-fly-anchor.spec.ts`. Result: pass. Evidence: 6 Chromium cases. Scope: Insert > Frame, cancel, default anchor, selected insertion and Undo/Redo, existing Properties and Anchor routes.
- Commands: `npm run check:writer-resources`, `npm run build -w @vite-office/office`, scoped ESLint and Prettier, `git diff --check`, `npm run check:source-provenance`, `npm run check:source-tree`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:docs`, and `node .agentplane/policy/check-routing.mjs`. Result: pass. Evidence: the generated resource model passed both tests, the production build succeeded, and 3310 runtime modules passed provenance validation. Scope: touched owners and resources, static compatibility and task routing.

### Remaining native branches

Floating table conversion, multi-node or multi-range moves, moves involving registered mark endpoints or anchored objects, page anchoring, interactive creation by dragging, and automatic captions remain separate source paths. The pinned test_insert_floating_table belongs with native table conversion. The global test suite was excluded per the goal's testing constraint.
