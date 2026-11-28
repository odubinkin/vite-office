---
id: "202611281839-P7VP35"
title: "Connect native Writer wrap commands for selected frames and images"
result_summary: "Connected selected fly Wrap, opacity, contour and first-paragraph slot state and commands."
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
  - "Run focused Writer frame, graphic, view and command resource tests, Chromium wrap menu flow, TypeScript, build and scoped static and provenance checks."
plan_approval:
  state: "approved"
  updated_at: "2026-11-28T18:39:20.148Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-28T18:49:12.852Z"
  updated_by: "CODER"
  note: "33 affected Writer tests, two Chromium scenarios, two Writer resource tests, TypeScript, Vite build, static checks and scoped provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-28T18:49:13.304Z"
  updated_by: "EVALUATOR"
  note: "Native frame and graphic Wrap slots are driven by the selected fly and existing format history."
  evaluated_sha: "25eca92d202eefff8c1dcbd970211b47cdbe7053"
  blueprint_digest: "f99220cd2fafb30578822e3dd9d825252c283fed19007a335c25a4ef3b06ec62"
  evidence_refs:
    - ".agentplane/tasks/202611281839-P7VP35/README.md"
    - ".agentplane/tasks/202611281839-P7VP35/quality/20261128-184913304-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611281839-P7VP35/quality/20261128-184913304-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611281839-P7VP35/quality/20261128-184913304-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611281839-P7VP35/blueprint/resolved-snapshot.json"
    - "output/playwright/writer-wrap-verified.log"
    - "output/playwright/writer-wrap-final-chromium.log"
  findings:
    - "Original popup order, item transitions, protection admission, native selected-object Undo/Redo and real rendered image height were verified."
commit:
  hash: "25eca92d202eefff8c1dcbd970211b47cdbe7053"
  message: "🧩 P7VP35 code: Connect Writer selected-object wrap commands"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: selected Writer frame and graphic Wrap commands through native menu resources and original attribute history."
events:
  -
    type: "status"
    at: "2026-11-28T18:39:25.828Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-28T18:49:12.852Z"
    author: "CODER"
    state: "ok"
    note: "33 affected Writer tests, two Chromium scenarios, two Writer resource tests, TypeScript, Vite build, static checks and scoped provenance passed."
  -
    type: "status"
    at: "2026-11-28T18:50:13.413Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: selected Writer frame and graphic Wrap commands through native menu resources and original attribute history."
doc_version: 3
doc_updated_at: "2026-11-28T18:50:13.414Z"
doc_updated_by: "CODER"
description: "Expose the native Writer wrap mode, background, contour and first-paragraph commands through generated menus and selected frame state. Reuse the existing SwFormatSurround, RES_OPAQUE and document format history."
sections:
  Summary: |-
    Connect native Writer wrap commands for selected frames and images

    Expose the native Writer wrap mode, background, contour and first-paragraph commands through generated menus and selected frame state. Reuse the existing SwFormatSurround, RES_OPAQUE and document format history.
  Scope: |-
    - In scope: Expose the native Writer wrap mode, background, contour and first-paragraph commands through generated menus and selected frame state. Reuse the existing SwFormatSurround, RES_OPAQUE and document format history.
    - Out of scope: unrelated refactors not required for "Connect native Writer wrap commands for selected frames and images".
  Plan: "Trace SwBaseShell wrap command and state switches. Connect native selected-frame items and existing format undo to the represented menu surfaces, then verify model and browser behavior. Preserve existing browser layout capabilities."
  Verify Steps: "Run affected Writer frame layout, graphic model, frame commands and Navigator unit tests. Verify all represented wrap commands, inline/protection admission, original output items, Undo/Redo and generated resource order. Run one focused Chromium flow for an actual floating image. Run TypeScript, production build, Writer resources, lint, format, module boundaries, size and scoped provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-28T18:49:12.852Z — VERIFY — ok

    By: CODER

    Note: 33 affected Writer tests, two Chromium scenarios, two Writer resource tests, TypeScript, Vite build, static checks and scoped provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T18:49:12.325Z, excerpt_hash=sha256:b7eef7fcf0c2f945e9fefb9e8f84b3058c4693a0a5e4158720e3f3843a236a44

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611281839-P7VP35/blueprint/resolved-snapshot.json
    - old_digest: f99220cd2fafb30578822e3dd9d825252c283fed19007a335c25a4ef3b06ec62
    - current_digest: f99220cd2fafb30578822e3dd9d825252c283fed19007a335c25a4ef3b06ec62
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611281839-P7VP35

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611281839-P7VP35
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
    - Command: `vitest run --config vitest.writer.config.ts --maxWorkers 1 --testTimeout 120000 src/sw/source/uibase/shells/native-frame-wrap.test.ts src/sw/source/uibase/uiview/native-popup-resource-owner.test.ts src/sw/source/core/graphic/ndgrf.test.ts src/sw/source/core/undo/native-format-attr-capture.test.ts src/sw/source/uibase/uiview/view-navigation.test.ts src/sw/source/uibase/shells/textsh1.test.ts`. Result: pass. Evidence: 33 tests across six affected files. The strengthened two-case native Wrap fixture independently passed after adding protection and direct mode assertions.
    - Command: `playwright test --config output/playwright/writer-wrap.config.ts --project writer --workers 1 --timeout 45000 --output output/playwright/writer-wrap-browser writer-navigator.spec.ts -g 'selected image Wrap|traverses actual inline images'`. Result: pass. Evidence: two Chromium scenarios. Scope: selected image D​OCX fixture, native keyboard popup, Wrap checked state, layout update and Undo, and existing image navigation and manipulation.
    - Commands: `tsc --noEmit --singleThreaded --incremental`, `vite build`, scoped `eslint` and `prettier --check`, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:writer-resources` and `git diff --check`. Result: pass. Evidence: TypeScript, Vite, two resource tests and static checks passed. Scoped provenance passed for all eight changed Writer modules.
    - Scope: represented frame/graphic Wrap slot state and direct format model. Full text exclusion geometry for contour and first-paragraph modes and the Contour editor are outside the current browser layout. WRITER-796 and WRITER-797 document native background toggle and name-based undo behavior.
    - Skipped: full test suite. Reason: user requires affected-module runs only to avoid overloading the development machine. Risk: unrelated regressions are unmeasured. Approval: user goal instructions.
id_source: "generated"
---
## Summary

Connect native Writer wrap commands for selected frames and images

Expose the native Writer wrap mode, background, contour and first-paragraph commands through generated menus and selected frame state. Reuse the existing SwFormatSurround, RES_OPAQUE and document format history.

## Scope

- In scope: Expose the native Writer wrap mode, background, contour and first-paragraph commands through generated menus and selected frame state. Reuse the existing SwFormatSurround, RES_OPAQUE and document format history.
- Out of scope: unrelated refactors not required for "Connect native Writer wrap commands for selected frames and images".

## Plan

Trace SwBaseShell wrap command and state switches. Connect native selected-frame items and existing format undo to the represented menu surfaces, then verify model and browser behavior. Preserve existing browser layout capabilities.

## Verify Steps

Run affected Writer frame layout, graphic model, frame commands and Navigator unit tests. Verify all represented wrap commands, inline/protection admission, original output items, Undo/Redo and generated resource order. Run one focused Chromium flow for an actual floating image. Run TypeScript, production build, Writer resources, lint, format, module boundaries, size and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-28T18:49:12.852Z — VERIFY — ok

By: CODER

Note: 33 affected Writer tests, two Chromium scenarios, two Writer resource tests, TypeScript, Vite build, static checks and scoped provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T18:49:12.325Z, excerpt_hash=sha256:b7eef7fcf0c2f945e9fefb9e8f84b3058c4693a0a5e4158720e3f3843a236a44

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611281839-P7VP35/blueprint/resolved-snapshot.json
- old_digest: f99220cd2fafb30578822e3dd9d825252c283fed19007a335c25a4ef3b06ec62
- current_digest: f99220cd2fafb30578822e3dd9d825252c283fed19007a335c25a4ef3b06ec62
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611281839-P7VP35

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611281839-P7VP35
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

- Command: `vitest run --config vitest.writer.config.ts --maxWorkers 1 --testTimeout 120000 src/sw/source/uibase/shells/native-frame-wrap.test.ts src/sw/source/uibase/uiview/native-popup-resource-owner.test.ts src/sw/source/core/graphic/ndgrf.test.ts src/sw/source/core/undo/native-format-attr-capture.test.ts src/sw/source/uibase/uiview/view-navigation.test.ts src/sw/source/uibase/shells/textsh1.test.ts`. Result: pass. Evidence: 33 tests across six affected files. The strengthened two-case native Wrap fixture independently passed after adding protection and direct mode assertions.
- Command: `playwright test --config output/playwright/writer-wrap.config.ts --project writer --workers 1 --timeout 45000 --output output/playwright/writer-wrap-browser writer-navigator.spec.ts -g 'selected image Wrap|traverses actual inline images'`. Result: pass. Evidence: two Chromium scenarios. Scope: selected image D​OCX fixture, native keyboard popup, Wrap checked state, layout update and Undo, and existing image navigation and manipulation.
- Commands: `tsc --noEmit --singleThreaded --incremental`, `vite build`, scoped `eslint` and `prettier --check`, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:writer-resources` and `git diff --check`. Result: pass. Evidence: TypeScript, Vite, two resource tests and static checks passed. Scoped provenance passed for all eight changed Writer modules.
- Scope: represented frame/graphic Wrap slot state and direct format model. Full text exclusion geometry for contour and first-paragraph modes and the Contour editor are outside the current browser layout. WRITER-796 and WRITER-797 document native background toggle and name-based undo behavior.
- Skipped: full test suite. Reason: user requires affected-module runs only to avoid overloading the development machine. Risk: unrelated regressions are unmeasured. Approval: user goal instructions.
