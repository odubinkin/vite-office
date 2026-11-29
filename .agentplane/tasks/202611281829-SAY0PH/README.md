---
id: "202611281829-SAY0PH"
title: "Connect Writer Navigator frame and image rename and delete actions"
result_summary: "Connected Navigator frame and image rename, deletion and selection restoration to the existing layout owners."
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
  - "Verify targeted Writer undo and Navigator modules, Chromium object actions, TypeScript, production build, static checks and provenance."
plan_approval:
  state: "approved"
  updated_at: "2026-11-28T18:29:23.602Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-28T18:36:36.602Z"
  updated_by: "CODER"
  note: "847 affected Writer tests, two Chromium scenarios, TypeScript, Vite build, static checks and scoped provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-28T18:36:37.233Z"
  updated_by: "EVALUATOR"
  note: "Navigator frame and image actions use native registered formats and retained fly undo."
  evaluated_sha: "d84ea675e418a5c9caf54f97000a8705a0844ba4"
  blueprint_digest: "488310fbdfc3c7ef2bfe173ce02609282d64f4bca9ed9e0713b426b9ab5ea4a1"
  evidence_refs:
    - ".agentplane/tasks/202611281829-SAY0PH/README.md"
    - ".agentplane/tasks/202611281829-SAY0PH/quality/20261128-183637233-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611281829-SAY0PH/quality/20261128-183637233-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611281829-SAY0PH/quality/20261128-183637233-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611281829-SAY0PH/blueprint/resolved-snapshot.json"
    - "output/playwright/writer-fly-actions-verified.log"
    - "output/playwright/writer-fly-actions-final-chromium.log"
  findings:
    - "Name collisions, protected admission, individual and grouped deletion, native section and selection restoration passed."
commit:
  hash: "d84ea675e418a5c9caf54f97000a8705a0844ba4"
  message: "🧩 SAY0PH code: Connect Writer Navigator fly actions"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: Writer frame and image names, individual and grouped deletion, and selection restoration through native retained history."
events:
  -
    type: "status"
    at: "2026-11-28T18:29:28.210Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-28T18:36:36.602Z"
    author: "CODER"
    state: "ok"
    note: "847 affected Writer tests, two Chromium scenarios, TypeScript, Vite build, static checks and scoped provenance passed."
  -
    type: "status"
    at: "2026-11-28T18:37:45.977Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer frame and image names, individual and grouped deletion, and selection restoration through native retained history."
doc_version: 3
doc_updated_at: "2026-11-28T18:37:45.978Z"
doc_updated_by: "CODER"
description: "Connect native inline rename and individual and category deletion for represented Writer frames and images to existing frame format names and original retained fly removal history. Verify object selection, protection, identity, undo and existing Navigator actions."
sections:
  Summary: |-
    Connect Writer Navigator frame and image rename and delete actions

    Connect native inline rename and individual and category deletion for represented Writer frames and images to existing frame format names and original retained fly removal history. Verify object selection, protection, identity, undo and existing Navigator actions.
  Scope: |-
    - In scope: Connect native inline rename and individual and category deletion for represented Writer frames and images to existing frame format names and original retained fly removal history. Verify object selection, protection, identity, undo and existing Navigator actions.
    - Out of scope: unrelated refactors not required for "Connect Writer Navigator frame and image rename and delete actions".
  Plan: "Trace native Navigator rename and delete actions, shell object delete admission and the document frame-name registry. Reuse the existing inline and floating history and selected-frame identity, wire individual and grouped actions through the shell, and verify affected model and browser flows."
  Verify Steps: "Run affected Navigator, fly history, graphic ownership, text deletion and Writer view tests. Verify native cross-family name conflicts, individual and grouped removal and undo of restored fly sections and inline markers. Run focused Chromium Navigator object actions and the existing table flow. Run TypeScript, production build, affected lint and format, module boundaries, size and scoped provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-28T18:36:36.602Z — VERIFY — ok

    By: CODER

    Note: 847 affected Writer tests, two Chromium scenarios, TypeScript, Vite build, static checks and scoped provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T18:36:35.721Z, excerpt_hash=sha256:d2c6b383cb76415d0742b6b35aa8a0981c381e0fbd3f5331d5d77c813bb22997

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611281829-SAY0PH/blueprint/resolved-snapshot.json
    - old_digest: 488310fbdfc3c7ef2bfe173ce02609282d64f4bca9ed9e0713b426b9ab5ea4a1
    - current_digest: 488310fbdfc3c7ef2bfe173ce02609282d64f4bca9ed9e0713b426b9ab5ea4a1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611281829-SAY0PH

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611281829-SAY0PH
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
    - Command: `vitest run --config vitest.writer.config.ts --maxWorkers 1 --testTimeout 120000 src/sw/source/uibase/uiview/view-navigation.test.ts src/sw/browser/presentation/WriterNavigator.test.tsx src/sw/source/core/graphic/ndgrf.test.ts src/sw/source/uibase/wrtsh/native-cross-node-deletion.test.ts src/sw/source/core/crsr/native-search-replace.test.ts`. Result: pass. Evidence: 847 cases across five affected files. Scope: selected and protected fly admission, mixed-name conflict, original retained format and section identity, grouped deletion, and history and text editing regressions.
    - Command: `playwright test --config output/playwright/writer-fly-actions.config.ts --project writer --workers 1 --timeout 120000 --output output/playwright/writer-fly-actions-browser writer-navigator.spec.ts -g 'traverses actual inline images|selects, edits, renames and deletes a table'`. Result: pass. Evidence: both Chromium scenarios passed. Scope: rename and menu deletion on real imported inline images, restoring native selected frame mode and paint with Undo, category removal and undo, and existing table actions.
    - Commands: `tsc --noEmit --singleThreaded --incremental`, `vite build`, affected `eslint` and `prettier --check`, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size` and `git diff --check`. Result: pass. Evidence: no TypeScript diagnostics, successful Vite build, and passing static logs. Source provenance validated the 12 changed Writer runtime owners.
    - Scope: native floating and inline objects admitted by the currently represented retained fly history. Sections that contain nested objects, structural content such as tables, or registered marks remain outside this deletion route. Frame and graphic properties dialogs remain separate.
    - Skipped: full test suite. Reason: the user directed affected-module runs only to avoid exhausting the development machine. Risk: unrelated regressions are unmeasured. Approval: user goal instructions.
id_source: "generated"
---
## Summary

Connect Writer Navigator frame and image rename and delete actions

Connect native inline rename and individual and category deletion for represented Writer frames and images to existing frame format names and original retained fly removal history. Verify object selection, protection, identity, undo and existing Navigator actions.

## Scope

- In scope: Connect native inline rename and individual and category deletion for represented Writer frames and images to existing frame format names and original retained fly removal history. Verify object selection, protection, identity, undo and existing Navigator actions.
- Out of scope: unrelated refactors not required for "Connect Writer Navigator frame and image rename and delete actions".

## Plan

Trace native Navigator rename and delete actions, shell object delete admission and the document frame-name registry. Reuse the existing inline and floating history and selected-frame identity, wire individual and grouped actions through the shell, and verify affected model and browser flows.

## Verify Steps

Run affected Navigator, fly history, graphic ownership, text deletion and Writer view tests. Verify native cross-family name conflicts, individual and grouped removal and undo of restored fly sections and inline markers. Run focused Chromium Navigator object actions and the existing table flow. Run TypeScript, production build, affected lint and format, module boundaries, size and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-28T18:36:36.602Z — VERIFY — ok

By: CODER

Note: 847 affected Writer tests, two Chromium scenarios, TypeScript, Vite build, static checks and scoped provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T18:36:35.721Z, excerpt_hash=sha256:d2c6b383cb76415d0742b6b35aa8a0981c381e0fbd3f5331d5d77c813bb22997

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611281829-SAY0PH/blueprint/resolved-snapshot.json
- old_digest: 488310fbdfc3c7ef2bfe173ce02609282d64f4bca9ed9e0713b426b9ab5ea4a1
- current_digest: 488310fbdfc3c7ef2bfe173ce02609282d64f4bca9ed9e0713b426b9ab5ea4a1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611281829-SAY0PH

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611281829-SAY0PH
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

- Command: `vitest run --config vitest.writer.config.ts --maxWorkers 1 --testTimeout 120000 src/sw/source/uibase/uiview/view-navigation.test.ts src/sw/browser/presentation/WriterNavigator.test.tsx src/sw/source/core/graphic/ndgrf.test.ts src/sw/source/uibase/wrtsh/native-cross-node-deletion.test.ts src/sw/source/core/crsr/native-search-replace.test.ts`. Result: pass. Evidence: 847 cases across five affected files. Scope: selected and protected fly admission, mixed-name conflict, original retained format and section identity, grouped deletion, and history and text editing regressions.
- Command: `playwright test --config output/playwright/writer-fly-actions.config.ts --project writer --workers 1 --timeout 120000 --output output/playwright/writer-fly-actions-browser writer-navigator.spec.ts -g 'traverses actual inline images|selects, edits, renames and deletes a table'`. Result: pass. Evidence: both Chromium scenarios passed. Scope: rename and menu deletion on real imported inline images, restoring native selected frame mode and paint with Undo, category removal and undo, and existing table actions.
- Commands: `tsc --noEmit --singleThreaded --incremental`, `vite build`, affected `eslint` and `prettier --check`, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size` and `git diff --check`. Result: pass. Evidence: no TypeScript diagnostics, successful Vite build, and passing static logs. Source provenance validated the 12 changed Writer runtime owners.
- Scope: native floating and inline objects admitted by the currently represented retained fly history. Sections that contain nested objects, structural content such as tables, or registered marks remain outside this deletion route. Frame and graphic properties dialogs remain separate.
- Skipped: full test suite. Reason: the user directed affected-module runs only to avoid exhausting the development machine. Risk: unrelated regressions are unmeasured. Approval: user goal instructions.
