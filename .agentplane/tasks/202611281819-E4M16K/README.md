---
id: "202611281819-E4M16K"
title: "Connect Writer frame and image navigation"
result_summary: "Connected original frame and image categories, tracking and physical directional selection to the Writer Navigator."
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
verify:
  - "Run targeted Writer tests for native fly collection, Navigator categories, tracking, direction and Chromium rendering for anchored objects."
plan_approval:
  state: "approved"
  updated_at: "2026-11-28T18:19:20.414Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-28T18:27:15.381Z"
  updated_by: "CODER"
  note: "50 focused Writer tests, two Chromium scenarios, TypeScript, production build, static checks and scoped provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-28T18:27:15.867Z"
  updated_by: "EVALUATOR"
  note: "Original Writer frame and graphic owners are selectable through Navigator and directional view slots."
  evaluated_sha: "d3570aa7aaa63653cb04f375b94c67afbfcf5263"
  blueprint_digest: "d009d3adfda1d6d78e6ef774aa66d566925c01015b7d75290486e9ae6011424b"
  evidence_refs:
    - ".agentplane/tasks/202611281819-E4M16K/README.md"
    - ".agentplane/tasks/202611281819-E4M16K/quality/20261128-182715867-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611281819-E4M16K/quality/20261128-182715867-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611281819-E4M16K/quality/20261128-182715867-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611281819-E4M16K/blueprint/resolved-snapshot.json"
    - "output/playwright/writer-fly-navigation-verified.log"
    - "output/playwright/writer-fly-navigation-chromium.log"
  findings:
    - "Physical ordering, selected object identity, retained text cursor, persisted tracking and native same-height scan were verified."
commit:
  hash: "d3570aa7aaa63653cb04f375b94c67afbfcf5263"
  message: "🧩 E4M16K code: Connect Writer frame and image navigation"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: Writer frame and image navigation through the native shell, Navigator and actual Chromium document rendering."
events:
  -
    type: "status"
    at: "2026-11-28T18:19:26.511Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-28T18:27:15.381Z"
    author: "CODER"
    state: "ok"
    note: "50 focused Writer tests, two Chromium scenarios, TypeScript, production build, static checks and scoped provenance passed."
  -
    type: "status"
    at: "2026-11-28T18:28:15.752Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer frame and image navigation through the native shell, Navigator and actual Chromium document rendering."
doc_version: 3
doc_updated_at: "2026-11-28T18:28:15.753Z"
doc_updated_by: "CODER"
description: "Project native text frames and images into Writer Navigator with stable object identity, category order, root and tracking preferences. Connect GotoFly-shaped object activation and directional Navigator slots to represented anchored objects and reveal their actual browser paint owner."
sections:
  Summary: |-
    Connect Writer frame and image navigation

    Project native text frames and images into Writer Navigator with stable object identity, category order, root and tracking preferences. Connect GotoFly-shaped object activation and directional Navigator slots to represented anchored objects and reveal their actual browser paint owner.
  Scope: |-
    - In scope: Project native text frames and images into Writer Navigator with stable object identity, category order, root and tracking preferences. Connect GotoFly-shaped object activation and directional Navigator slots to represented anchored objects and reveal their actual browser paint owner.
    - Out of scope: unrelated refactors not required for "Connect Writer frame and image navigation".
  Plan: "Trace native GetFlyFrameFormats, GotoFly, directional fly selection and Navigator native category/tracking defaults. Reuse model identities and existing physical browser frame owners, connect native direction slots and scoped object selection, and check with targeted model and browser tests."
  Verify Steps: "Run focused Navigator, view navigation, fly layout and Writer graphic model tests. Verify native category IDs, anchored object identity, category preferences and directional selection. Run one Chromium scenario with an actual Writer object and recheck existing Navigator behavior. Run TypeScript, production build, resource checks if changed, lint, format, module boundaries and scoped provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-28T18:27:15.381Z — VERIFY — ok

    By: CODER

    Note: 50 focused Writer tests, two Chromium scenarios, TypeScript, production build, static checks and scoped provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T18:27:14.747Z, excerpt_hash=sha256:67ee3edd42e0f5c257a939e53b2f3324618c06cc82d67263f4df53acfca070b2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611281819-E4M16K/blueprint/resolved-snapshot.json
    - old_digest: d009d3adfda1d6d78e6ef774aa66d566925c01015b7d75290486e9ae6011424b
    - current_digest: d009d3adfda1d6d78e6ef774aa66d566925c01015b7d75290486e9ae6011424b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611281819-E4M16K

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611281819-E4M16K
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
    - Command: `vitest run --config vitest.writer.config.ts --maxWorkers 1 --testTimeout 120000 src/sw/source/uibase/uiview/view-navigation.test.ts src/sw/source/uibase/uiview/view.test.ts src/sw/browser/presentation/WriterNavigator.test.tsx src/sw/browser/storage/writer-navigator-configuration-store.test.ts src/sw/browser/editor/native-independent-column-render.test.tsx src/sw/source/core/graphic/ndgrf.test.ts`. Result: pass. Evidence: 50 passed and six optional native search probes skipped in six affected files. Scope: frame and image identity, physical position, same-height native behavior, cursor retention, tracking and preferences, graphic model and frame layout.
    - Command: `playwright test --config output/playwright/writer-checkpoint-recheck.config.ts --project writer --workers 1 --timeout 120000 --output output/playwright/writer-fly-navigation-browser writer-navigator.spec.ts -g 'traverses actual inline images|selects, edits, renames and deletes a table'`. Result: pass. Evidence: two Chromium scenarios passed. Scope: pinned DOCX image fixture, actual object highlight, Next and Previous, Escape, and the existing table flow.
    - Commands: `tsc --noEmit --singleThreaded --incremental`, `vite build`, changed `eslint` and `prettier --check`, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size` and `git diff --check`. Result: pass. Evidence: no TypeScript diagnostics, successful production build and passed static checks. Scoped provenance validated all 12 changed Writer records.
    - Scope: represented anchored Writer text frames and graphics with mounted browser paint owners. OLE, shape groups, object editing dialogs and transformations fall outside this navigation slice. WRITER-795 records the original same-height rescan across fly kinds.
    - Skipped: full test suite. Reason: user asked for affected-module runs only to avoid exhausting the development machine. Risk: unrelated regressions are unmeasured. Approval: user goal instructions.
id_source: "generated"
---
## Summary

Connect Writer frame and image navigation

Project native text frames and images into Writer Navigator with stable object identity, category order, root and tracking preferences. Connect GotoFly-shaped object activation and directional Navigator slots to represented anchored objects and reveal their actual browser paint owner.

## Scope

- In scope: Project native text frames and images into Writer Navigator with stable object identity, category order, root and tracking preferences. Connect GotoFly-shaped object activation and directional Navigator slots to represented anchored objects and reveal their actual browser paint owner.
- Out of scope: unrelated refactors not required for "Connect Writer frame and image navigation".

## Plan

Trace native GetFlyFrameFormats, GotoFly, directional fly selection and Navigator native category/tracking defaults. Reuse model identities and existing physical browser frame owners, connect native direction slots and scoped object selection, and check with targeted model and browser tests.

## Verify Steps

Run focused Navigator, view navigation, fly layout and Writer graphic model tests. Verify native category IDs, anchored object identity, category preferences and directional selection. Run one Chromium scenario with an actual Writer object and recheck existing Navigator behavior. Run TypeScript, production build, resource checks if changed, lint, format, module boundaries and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-28T18:27:15.381Z — VERIFY — ok

By: CODER

Note: 50 focused Writer tests, two Chromium scenarios, TypeScript, production build, static checks and scoped provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T18:27:14.747Z, excerpt_hash=sha256:67ee3edd42e0f5c257a939e53b2f3324618c06cc82d67263f4df53acfca070b2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611281819-E4M16K/blueprint/resolved-snapshot.json
- old_digest: d009d3adfda1d6d78e6ef774aa66d566925c01015b7d75290486e9ae6011424b
- current_digest: d009d3adfda1d6d78e6ef774aa66d566925c01015b7d75290486e9ae6011424b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611281819-E4M16K

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611281819-E4M16K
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

- Command: `vitest run --config vitest.writer.config.ts --maxWorkers 1 --testTimeout 120000 src/sw/source/uibase/uiview/view-navigation.test.ts src/sw/source/uibase/uiview/view.test.ts src/sw/browser/presentation/WriterNavigator.test.tsx src/sw/browser/storage/writer-navigator-configuration-store.test.ts src/sw/browser/editor/native-independent-column-render.test.tsx src/sw/source/core/graphic/ndgrf.test.ts`. Result: pass. Evidence: 50 passed and six optional native search probes skipped in six affected files. Scope: frame and image identity, physical position, same-height native behavior, cursor retention, tracking and preferences, graphic model and frame layout.
- Command: `playwright test --config output/playwright/writer-checkpoint-recheck.config.ts --project writer --workers 1 --timeout 120000 --output output/playwright/writer-fly-navigation-browser writer-navigator.spec.ts -g 'traverses actual inline images|selects, edits, renames and deletes a table'`. Result: pass. Evidence: two Chromium scenarios passed. Scope: pinned DOCX image fixture, actual object highlight, Next and Previous, Escape, and the existing table flow.
- Commands: `tsc --noEmit --singleThreaded --incremental`, `vite build`, changed `eslint` and `prettier --check`, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size` and `git diff --check`. Result: pass. Evidence: no TypeScript diagnostics, successful production build and passed static checks. Scoped provenance validated all 12 changed Writer records.
- Scope: represented anchored Writer text frames and graphics with mounted browser paint owners. OLE, shape groups, object editing dialogs and transformations fall outside this navigation slice. WRITER-795 records the original same-height rescan across fly kinds.
- Skipped: full test suite. Reason: user asked for affected-module runs only to avoid exhausting the development machine. Risk: unrelated regressions are unmeasured. Approval: user goal instructions.
