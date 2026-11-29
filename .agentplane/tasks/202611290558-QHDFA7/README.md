---
id: "202611290558-QHDFA7"
title: "Connect Writer Find and Replace to native inline and nested frame text"
result_summary: "Find and Replace includes connected native inline and nested frame text, with protected ancestry, correct browser highlights and grouped undo."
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
  updated_at: "2026-11-29T05:58:23.740Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T06:07:00.225Z"
  updated_by: "CODER"
  note: "Targeted Writer search and editing tests, ECMAScript regex cases, three pinned Chromium scenarios, TypeScript build and scoped static checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T06:07:01.808Z"
  updated_by: "EVALUATOR"
  note: "Native inline and nested Writer frame text is searched and replaced through the existing view commands."
  evaluated_sha: "a7c7f82e73c9d04c5e854ebe9c5dfec2f452f87c"
  blueprint_digest: "20e9d681f08758e84ac8d1cf6ed32307345ed05e16f8f2fd52b3aa0fc1c471ce"
  evidence_refs:
    - ".agentplane/tasks/202611290558-QHDFA7/README.md"
    - ".agentplane/tasks/202611290558-QHDFA7/quality/20261129-060701808-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290558-QHDFA7/quality/20261129-060701808-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290558-QHDFA7/quality/20261129-060701808-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290558-QHDFA7/blueprint/resolved-snapshot.json"
    - "apps/office/src/sw/source/uibase/uiview/view-fly-search.test.ts"
    - "apps/office/e2e/writer-search.spec.ts"
  findings:
    - "Find and Find All resolve original anchor ancestry and highlight native frame ranges; replacement preserves owner protection and grouped undo."
commit:
  hash: "a7c7f82e73c9d04c5e854ebe9c5dfec2f452f87c"
  message: "🧩 QHDFA7 code: Search native inline and nested Writer frame text"
comments:
  -
    author: "CODER"
    body: "Start: admit original frame owners during native search and verify mounted Find and Replace."
  -
    author: "CODER"
    body: "Verified: targeted Writer view/cursor/browser tests, ECMAScript regex tests, pinned Chromium frame selection, wrap and replacement, production build and scoped static gates passed."
events:
  -
    type: "status"
    at: "2026-11-29T05:58:34.483Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: admit original frame owners during native search and verify mounted Find and Replace."
  -
    type: "verify"
    at: "2026-11-29T06:07:00.225Z"
    author: "CODER"
    state: "ok"
    note: "Targeted Writer search and editing tests, ECMAScript regex cases, three pinned Chromium scenarios, TypeScript build and scoped static checks passed."
  -
    type: "status"
    at: "2026-11-29T06:08:38.047Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: targeted Writer view/cursor/browser tests, ECMAScript regex tests, pinned Chromium frame selection, wrap and replacement, production build and scoped static gates passed."
doc_version: 3
doc_updated_at: "2026-11-29T06:08:38.048Z"
doc_updated_by: "CODER"
description: "Resolve represented Writer fly text through original anchor ownership, preserving body and active page-story traversal, and verify Find and Replace, protected ancestors, browser selection and undo through pinned native search and nested-frame fixtures."
sections:
  Summary: |-
    Connect Writer Find and Replace to native inline and nested frame text

    Resolve represented Writer fly text through original anchor ownership, preserving body and active page-story traversal, and verify Find and Replace, protected ancestors, browser selection and undo through pinned native search and nested-frame fixtures.
  Scope: |-
    - In scope: Resolve represented Writer fly text through original anchor ownership, preserving body and active page-story traversal, and verify Find and Replace, protected ancestors, browser selection and undo through pinned native search and nested-frame fixtures.
    - Out of scope: unrelated refactors not required for "Connect Writer Find and Replace to native inline and nested frame text".
  Plan: "1. Resolve visible Writer text-owner ancestry for paragraph, at-character, inline marker and to-frame anchors against the core document, including active page stories and protected descendants. 2. Adapt existing view search, cursor selection and browser highlight only where needed for forward and reverse wrap, Find All, selection-scoped and protected atomic replacements. 3. Port pinned text-frame search regressions and exercise original ODT inline and nested frames in mounted browser commands with targeted verification."
  Verify Steps: "Run affected Writer view, core cursor/find, browser selection and inline/nested layout unit tests. Run focused Chromium search cases for pinned search and nested fly documents, including repeat, highlight and replace with undo. Run TypeScript production build, changed-file ESLint/Prettier, JSDoc, module boundaries, file-size, source tree and provenance. No full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T06:07:00.225Z — VERIFY — ok

    By: CODER

    Note: Targeted Writer search and editing tests, ECMAScript regex cases, three pinned Chromium scenarios, TypeScript build and scoped static checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T06:06:57.924Z, excerpt_hash=sha256:2f434fc0e15a665805856708b743bf340e14ba609d6a68c8de66dd70131a9a86

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290558-QHDFA7/blueprint/resolved-snapshot.json
    - old_digest: 20e9d681f08758e84ac8d1cf6ed32307345ed05e16f8f2fd52b3aa0fc1c471ce
    - current_digest: 20e9d681f08758e84ac8d1cf6ed32307345ed05e16f8f2fd52b3aa0fc1c471ce
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290558-QHDFA7

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290558-QHDFA7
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

    - Search resolves native text fly ancestry through actual paragraph positions, inline fly markers and frame-section anchors. The view retains its native body and extra-area selection passes and admits only registered page stories. Per-request section resolution shares results among paragraphs, guards cycles, and reads the live body boundary during replacement.
    - The persistent Writer cursor and browser range projection now find and paint rendered inline and frame-bound text. The replacement commands continue to consult original table and frame protection along the whole ancestor chain. The source engine and ECMAScript regex adapter are unchanged.
    - Ports the relevant view and selection cases from pinned testTdf163949, testSearchTextFrame, and testSearchTextFrameWrapAround. The mounted tests also exercise textframes.odt and tdf169651.odt from the pinned repository. No new suspected upstream issue was identified in the represented search scope.

    ### Verification

    - Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/uiview/view-fly-search.test.ts src/sw/source/uibase/uiview/view-note-search.test.ts src/sw/source/uibase/uiview/view.test.ts src/sw/source/core/crsr/findtxt.test.ts src/sw/source/core/crsr/native-search-contract-boundaries.test.ts src/sw/source/core/crsr/native-search-ring-ownership.test.ts src/sw/source/core/crsr/native-search-replace.test.ts src/sw/browser/presentation/WriterSearch.test.tsx src/sw/browser/presentation/WriterSearchFormatting.test.tsx src/sw/browser/editor/writer-selection.test.ts src/sw/browser/editor/native-text-frame-owner.test.tsx --maxWorkers 2`. Result: pass. Evidence: 154 tests passed in 11 files and 12 optional native ICU probe cases were skipped by their existing feature check. Scope: related core cursor, view, browser selection, layout, formatting and search commands.
    - Command: `npm run test:writer -w @vite-office/office -- src/sw/browser/presentation/WriterSearchRegex.test.tsx --maxWorkers 1`. Result: pass. Evidence: 8 cases passed. Scope: the regular-expression path with the browser’s ECMAScript engine.
    - Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/uiview/view-fly-search.test.ts src/sw/source/uibase/uiview/view.test.ts src/sw/source/core/crsr/findtxt.test.ts --maxWorkers 1`. Result: pass. Evidence: 37 cases passed and the same 12 optional probe cases were skipped. The dedicated view-fly-search.test.ts was rerun after adding selection-scoped replacement and Undo assertions; all 4 cases passed.
    - Command: `./node_modules/.bin/playwright test --config output/playwright/writer-inline-frame.config.ts --project writer --workers 1 --timeout 60000 --output output/playwright/writer-search-fly-final-results writer-search.spec.ts -g 'pinned'`. Result: pass. Evidence: 3 Chromium cases. Scope: the pinned text frame remains selected after wrapping, three separate fly sections receive Find All highlights, inline and nested frame replacement is painted, and Undo restores the original text.
    - Commands: `npm run build -w @vite-office/office`, `npm run typecheck:tools`, changed-file ESLint and Prettier, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, `npm run check:source-provenance`, `node .agentplane/policy/check-routing.mjs`, and `git diff --check`. Result: pass. Scope: production build, authored source gates, module boundaries and provenance.
id_source: "generated"
---
## Summary

Connect Writer Find and Replace to native inline and nested frame text

Resolve represented Writer fly text through original anchor ownership, preserving body and active page-story traversal, and verify Find and Replace, protected ancestors, browser selection and undo through pinned native search and nested-frame fixtures.

## Scope

- In scope: Resolve represented Writer fly text through original anchor ownership, preserving body and active page-story traversal, and verify Find and Replace, protected ancestors, browser selection and undo through pinned native search and nested-frame fixtures.
- Out of scope: unrelated refactors not required for "Connect Writer Find and Replace to native inline and nested frame text".

## Plan

1. Resolve visible Writer text-owner ancestry for paragraph, at-character, inline marker and to-frame anchors against the core document, including active page stories and protected descendants. 2. Adapt existing view search, cursor selection and browser highlight only where needed for forward and reverse wrap, Find All, selection-scoped and protected atomic replacements. 3. Port pinned text-frame search regressions and exercise original ODT inline and nested frames in mounted browser commands with targeted verification.

## Verify Steps

Run affected Writer view, core cursor/find, browser selection and inline/nested layout unit tests. Run focused Chromium search cases for pinned search and nested fly documents, including repeat, highlight and replace with undo. Run TypeScript production build, changed-file ESLint/Prettier, JSDoc, module boundaries, file-size, source tree and provenance. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T06:07:00.225Z — VERIFY — ok

By: CODER

Note: Targeted Writer search and editing tests, ECMAScript regex cases, three pinned Chromium scenarios, TypeScript build and scoped static checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T06:06:57.924Z, excerpt_hash=sha256:2f434fc0e15a665805856708b743bf340e14ba609d6a68c8de66dd70131a9a86

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290558-QHDFA7/blueprint/resolved-snapshot.json
- old_digest: 20e9d681f08758e84ac8d1cf6ed32307345ed05e16f8f2fd52b3aa0fc1c471ce
- current_digest: 20e9d681f08758e84ac8d1cf6ed32307345ed05e16f8f2fd52b3aa0fc1c471ce
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290558-QHDFA7

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290558-QHDFA7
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

- Search resolves native text fly ancestry through actual paragraph positions, inline fly markers and frame-section anchors. The view retains its native body and extra-area selection passes and admits only registered page stories. Per-request section resolution shares results among paragraphs, guards cycles, and reads the live body boundary during replacement.
- The persistent Writer cursor and browser range projection now find and paint rendered inline and frame-bound text. The replacement commands continue to consult original table and frame protection along the whole ancestor chain. The source engine and ECMAScript regex adapter are unchanged.
- Ports the relevant view and selection cases from pinned testTdf163949, testSearchTextFrame, and testSearchTextFrameWrapAround. The mounted tests also exercise textframes.odt and tdf169651.odt from the pinned repository. No new suspected upstream issue was identified in the represented search scope.

### Verification

- Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/uiview/view-fly-search.test.ts src/sw/source/uibase/uiview/view-note-search.test.ts src/sw/source/uibase/uiview/view.test.ts src/sw/source/core/crsr/findtxt.test.ts src/sw/source/core/crsr/native-search-contract-boundaries.test.ts src/sw/source/core/crsr/native-search-ring-ownership.test.ts src/sw/source/core/crsr/native-search-replace.test.ts src/sw/browser/presentation/WriterSearch.test.tsx src/sw/browser/presentation/WriterSearchFormatting.test.tsx src/sw/browser/editor/writer-selection.test.ts src/sw/browser/editor/native-text-frame-owner.test.tsx --maxWorkers 2`. Result: pass. Evidence: 154 tests passed in 11 files and 12 optional native ICU probe cases were skipped by their existing feature check. Scope: related core cursor, view, browser selection, layout, formatting and search commands.
- Command: `npm run test:writer -w @vite-office/office -- src/sw/browser/presentation/WriterSearchRegex.test.tsx --maxWorkers 1`. Result: pass. Evidence: 8 cases passed. Scope: the regular-expression path with the browser’s ECMAScript engine.
- Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/uiview/view-fly-search.test.ts src/sw/source/uibase/uiview/view.test.ts src/sw/source/core/crsr/findtxt.test.ts --maxWorkers 1`. Result: pass. Evidence: 37 cases passed and the same 12 optional probe cases were skipped. The dedicated view-fly-search.test.ts was rerun after adding selection-scoped replacement and Undo assertions; all 4 cases passed.
- Command: `./node_modules/.bin/playwright test --config output/playwright/writer-inline-frame.config.ts --project writer --workers 1 --timeout 60000 --output output/playwright/writer-search-fly-final-results writer-search.spec.ts -g 'pinned'`. Result: pass. Evidence: 3 Chromium cases. Scope: the pinned text frame remains selected after wrapping, three separate fly sections receive Find All highlights, inline and nested frame replacement is painted, and Undo restores the original text.
- Commands: `npm run build -w @vite-office/office`, `npm run typecheck:tools`, changed-file ESLint and Prettier, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, `npm run check:source-provenance`, `node .agentplane/policy/check-routing.mjs`, and `git diff --check`. Result: pass. Scope: production build, authored source gates, module boundaries and provenance.
