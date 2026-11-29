---
id: "202611290458-VRPANE"
title: "Connect Writer Wrap tab for selected frames and images"
result_summary: "Connected the original TextWrap menu slot, Wrap page controls, formatting item exchange and document history."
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
  - "Run focused native model and dialog tests, Writer resources, browser coverage, TypeScript, build and static checks."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T04:59:02.855Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T05:09:15.805Z"
  updated_by: "CODER"
  note: "42 focused Writer tests, one pinned overlap regression, four Chromium scenarios, two resource tests, both type checks, the build, lint and provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T05:09:16.304Z"
  updated_by: "EVALUATOR"
  note: "Native TextWrap applies the selected fly Wrap settings and spacing through a single native item history operation."
  evaluated_sha: "6f0a0888696a94efc37806e1c591658435b3a700"
  blueprint_digest: "a73f848fc7eece68bb0544142b0225f138f2728aa57c5c2a4c473a4a4cc7bd29"
  evidence_refs:
    - ".agentplane/tasks/202611290458-VRPANE/README.md"
    - ".agentplane/tasks/202611290458-VRPANE/quality/20261129-050916304-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290458-VRPANE/quality/20261129-050916304-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290458-VRPANE/quality/20261129-050916304-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290458-VRPANE/blueprint/resolved-snapshot.json"
    - "apps/office/src/sw/source/uibase/shells/native-frame-wrap-dialog.test.ts"
    - "apps/office/e2e/writer-navigator.spec.ts"
  findings:
    - "The output item set reproduces source checkbox state, retains untouched spacing items and refuses a stale selected format."
commit:
  hash: "6f0a0888696a94efc37806e1c591658435b3a700"
  message: "🧩 VRPANE code: Connect the Writer Wrap page for frames and images"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: targeted Writer tests and real Frame and Image Wrap page Chromium flows passed, including native history and retained item output."
events:
  -
    type: "status"
    at: "2026-11-29T04:59:07.762Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-29T05:09:15.805Z"
    author: "CODER"
    state: "ok"
    note: "42 focused Writer tests, one pinned overlap regression, four Chromium scenarios, two resource tests, both type checks, the build, lint and provenance passed."
  -
    type: "status"
    at: "2026-11-29T05:10:17.238Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: targeted Writer tests and real Frame and Image Wrap page Chromium flows passed, including native history and retained item output."
doc_version: 3
doc_updated_at: "2026-11-29T05:10:17.239Z"
doc_updated_by: "CODER"
description: "Expose the native Format > Wrap > TextWrap route and its Settings, Spacing and Options for selected fly frames and graphics. Apply native surround, opacity, spacing and overlap items together through the existing undo owner."
sections:
  Summary: |-
    Connect Writer Wrap tab for selected frames and images

    Expose the native Format > Wrap > TextWrap route and its Settings, Spacing and Options for selected fly frames and graphics. Apply native surround, opacity, spacing and overlap items together through the existing undo owner.
  Scope: |-
    - In scope: Expose the native Format > Wrap > TextWrap route and its Settings, Spacing and Options for selected fly frames and graphics. Apply native surround, opacity, spacing and overlap items together through the existing undo owner.
    - Out of scope: unrelated refactors not required for "Connect Writer Wrap tab for selected frames and images".
  Plan: |-
    1. Map the original TextWrap slot, Wrap tab controls and frame/graphic admission.
    2. Use Sfx dialog item exchange for the native Wrap page and apply output to the retained selected fly with one undo action.
    3. Verify core items, dialog behavior, menu hierarchy and browser effects with targeted checks.
  Verify Steps: "Run focused Wrap dialog, native selected-frame slots, fly paint and generated resource tests. Exercise Format > Wrap dialog in Chromium for a selected fly. Verify acceptance, cancellation, mode-dependent controls, native item output and Undo. Run both type checks, build, scoped lint/format, dependency and provenance checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T05:09:15.805Z — VERIFY — ok

    By: CODER

    Note: 42 focused Writer tests, one pinned overlap regression, four Chromium scenarios, two resource tests, both type checks, the build, lint and provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:09:15.248Z, excerpt_hash=sha256:d06726afcf8871bd9691944bb7fb9fe0271435a539193a99a3b03bae7f757123

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290458-VRPANE/blueprint/resolved-snapshot.json
    - old_digest: a73f848fc7eece68bb0544142b0225f138f2728aa57c5c2a4c473a4a4cc7bd29
    - current_digest: a73f848fc7eece68bb0544142b0225f138f2728aa57c5c2a4c473a4a4cc7bd29
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290458-VRPANE

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290458-VRPANE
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
    - Command: from apps/office, `../../node_modules/.bin/vitest run --config vitest.writer.config.ts --maxWorkers 1 --testTimeout 120000 src/sw/source/uibase/shells/native-frame-{wrap-dialog,wrap,alignment}.test.ts src/sw/browser/editor/native-context-menu.test.tsx src/sw/browser/presentation/{native-command-popup.test.tsx,WriterPageStyleDialog.test.tsx} src/sw/source/core/objectpositioning/anchoredobjectposition.test.ts`. Result: pass. Evidence: 42 tests in seven files. Scope: native dialog admission and item exchange, selection lifetime, combined Undo/Redo, WRITER-798, adjacent frame and popup state.
    - Command: from apps/office, `../../node_modules/.bin/vitest run --config vitest.writer.config.ts --maxWorkers 1 --testTimeout 120000 src/sw/source/filter/ww8/docxexport.drawing.test.ts -t 'preserves their overlap policy'`. Result: pass. Evidence: one upstream-derived tdf134114 regression passed. Scope: retained original AllowOverlap and wrap/spacing through ODT and DOCX.
    - Command: `./node_modules/.bin/playwright test --config output/playwright/writer-wrap-dialog.config.ts --project writer --workers 1 --timeout 45000 --output output/playwright/writer-wrap-dialog-close-results writer-navigator.spec.ts -g 'opens the native Wrap page|selected image Wrap|aligns a selected text frame'`. Result: three passes; initial text-frame check expected 24 pixels from an input that the configured centimetre control normalized to 24.2 pixels. Retest of the corrected text-frame assertion: same command with `--output output/playwright/writer-wrap-dialog-frame-results` and `-g 'native Wrap page for a text frame'`. Expected half inch, exactly representable in centimetres. Scope: authentic Format > Wrap placement, control focus and reset, typed and stepped metrics, cancellation, applied geometry, Undo and adjacent context-menu slots.
    - Commands: from apps/office, `../../node_modules/.bin/tsc --noEmit --singleThreaded --incremental --tsBuildInfoFile ../../output/playwright/writer-fly-navigation.tsbuildinfo` and `../../node_modules/.bin/vite build`. Repository root: `npm run typecheck:tools`, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-provenance`, `npm run check:writer-resources`, changed-file ESLint and Prettier, `git diff --check`, `ap doctor` and `node .agentplane/policy/check-routing.mjs`. Result: pass. Evidence: two Writer resource-model tests, 3302 source provenance records and zero static errors. Doctor reported an existing hook-shim readiness warning.
    - This is the native TextWrap entry into the represented Wrap page. Other Frame/Image property tabs, the DrawPage shape/textbox pairing in upstream tdf142847, and the full native physical positioning and contour layout are outside this slice. Browser spacing uses represented page/frame bounds and native opposite-edge coupling. The full application test suite was excluded by the user.
id_source: "generated"
---
## Summary

Connect Writer Wrap tab for selected frames and images

Expose the native Format > Wrap > TextWrap route and its Settings, Spacing and Options for selected fly frames and graphics. Apply native surround, opacity, spacing and overlap items together through the existing undo owner.

## Scope

- In scope: Expose the native Format > Wrap > TextWrap route and its Settings, Spacing and Options for selected fly frames and graphics. Apply native surround, opacity, spacing and overlap items together through the existing undo owner.
- Out of scope: unrelated refactors not required for "Connect Writer Wrap tab for selected frames and images".

## Plan

1. Map the original TextWrap slot, Wrap tab controls and frame/graphic admission.
2. Use Sfx dialog item exchange for the native Wrap page and apply output to the retained selected fly with one undo action.
3. Verify core items, dialog behavior, menu hierarchy and browser effects with targeted checks.

## Verify Steps

Run focused Wrap dialog, native selected-frame slots, fly paint and generated resource tests. Exercise Format > Wrap dialog in Chromium for a selected fly. Verify acceptance, cancellation, mode-dependent controls, native item output and Undo. Run both type checks, build, scoped lint/format, dependency and provenance checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T05:09:15.805Z — VERIFY — ok

By: CODER

Note: 42 focused Writer tests, one pinned overlap regression, four Chromium scenarios, two resource tests, both type checks, the build, lint and provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:09:15.248Z, excerpt_hash=sha256:d06726afcf8871bd9691944bb7fb9fe0271435a539193a99a3b03bae7f757123

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290458-VRPANE/blueprint/resolved-snapshot.json
- old_digest: a73f848fc7eece68bb0544142b0225f138f2728aa57c5c2a4c473a4a4cc7bd29
- current_digest: a73f848fc7eece68bb0544142b0225f138f2728aa57c5c2a4c473a4a4cc7bd29
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290458-VRPANE

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290458-VRPANE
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

- Command: from apps/office, `../../node_modules/.bin/vitest run --config vitest.writer.config.ts --maxWorkers 1 --testTimeout 120000 src/sw/source/uibase/shells/native-frame-{wrap-dialog,wrap,alignment}.test.ts src/sw/browser/editor/native-context-menu.test.tsx src/sw/browser/presentation/{native-command-popup.test.tsx,WriterPageStyleDialog.test.tsx} src/sw/source/core/objectpositioning/anchoredobjectposition.test.ts`. Result: pass. Evidence: 42 tests in seven files. Scope: native dialog admission and item exchange, selection lifetime, combined Undo/Redo, WRITER-798, adjacent frame and popup state.
- Command: from apps/office, `../../node_modules/.bin/vitest run --config vitest.writer.config.ts --maxWorkers 1 --testTimeout 120000 src/sw/source/filter/ww8/docxexport.drawing.test.ts -t 'preserves their overlap policy'`. Result: pass. Evidence: one upstream-derived tdf134114 regression passed. Scope: retained original AllowOverlap and wrap/spacing through ODT and DOCX.
- Command: `./node_modules/.bin/playwright test --config output/playwright/writer-wrap-dialog.config.ts --project writer --workers 1 --timeout 45000 --output output/playwright/writer-wrap-dialog-close-results writer-navigator.spec.ts -g 'opens the native Wrap page|selected image Wrap|aligns a selected text frame'`. Result: three passes; initial text-frame check expected 24 pixels from an input that the configured centimetre control normalized to 24.2 pixels. Retest of the corrected text-frame assertion: same command with `--output output/playwright/writer-wrap-dialog-frame-results` and `-g 'native Wrap page for a text frame'`. Expected half inch, exactly representable in centimetres. Scope: authentic Format > Wrap placement, control focus and reset, typed and stepped metrics, cancellation, applied geometry, Undo and adjacent context-menu slots.
- Commands: from apps/office, `../../node_modules/.bin/tsc --noEmit --singleThreaded --incremental --tsBuildInfoFile ../../output/playwright/writer-fly-navigation.tsbuildinfo` and `../../node_modules/.bin/vite build`. Repository root: `npm run typecheck:tools`, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-provenance`, `npm run check:writer-resources`, changed-file ESLint and Prettier, `git diff --check`, `ap doctor` and `node .agentplane/policy/check-routing.mjs`. Result: pass. Evidence: two Writer resource-model tests, 3302 source provenance records and zero static errors. Doctor reported an existing hook-shim readiness warning.
- This is the native TextWrap entry into the represented Wrap page. Other Frame/Image property tabs, the DrawPage shape/textbox pairing in upstream tdf142847, and the full native physical positioning and contour layout are outside this slice. Browser spacing uses represented page/frame bounds and native opposite-edge coupling. The full application test suite was excluded by the user.
