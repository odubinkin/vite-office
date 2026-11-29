---
id: "202611290744-CXQCB1"
title: "Connect Writer page-bound text frames and default click insertion"
result_summary: "Connected page-bound Writer text frames through drawing, layout, undo, Worker and ODT, with the native click fallback."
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
  updated_at: "2026-11-29T07:44:28.263Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T07:54:33.572Z"
  updated_by: "CODER"
  note: "Passed 39 focused Writer tests, 6 Chromium scenarios including the pinned upstream relayout case, production build, lint, formatting, provenance, dependency limits, file sizes, JSDoc and routing."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T07:54:52.251Z"
  updated_by: "EVALUATOR"
  note: "Writer connects the explicit physical-page text anchor through interactive creation, layout, Worker transfer, ODT and history."
  evaluated_sha: "8f08772abcf1323a2e88162d80a0e7fd2c8f3eea"
  blueprint_digest: "fa7414b599275c3f4d6f26de3a0bde0b94332124f355ef28ff605b595a5ee7a6"
  evidence_refs:
    - ".agentplane/tasks/202611290744-CXQCB1/README.md"
    - ".agentplane/tasks/202611290744-CXQCB1/quality/20261129-075452251-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290744-CXQCB1/quality/20261129-075452251-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290744-CXQCB1/quality/20261129-075452251-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290744-CXQCB1/blueprint/resolved-snapshot.json"
  findings:
    - "Verified real menu click placement with stored 999-twip extents and original page ownership. The pinned page-four frame retains its rectangle after body relayout."
commit:
  hash: "8f08772abcf1323a2e88162d80a0e7fd2c8f3eea"
  message: "🧩 CXQCB1 code: Connect Writer page-bound text frames"
comments:
  -
    author: "CODER"
    body: "Start: connect physical-page fly ownership through interactive Writer insertion, rendering, history and ODT."
  -
    author: "CODER"
    body: "Verified: 39 focused Writer tests, 6 Chromium scenarios, production build and all scoped static checks passed."
events:
  -
    type: "status"
    at: "2026-11-29T07:44:33.036Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect physical-page fly ownership through interactive Writer insertion, rendering, history and ODT."
  -
    type: "verify"
    at: "2026-11-29T07:54:33.572Z"
    author: "CODER"
    state: "ok"
    note: "Passed 39 focused Writer tests, 6 Chromium scenarios including the pinned upstream relayout case, production build, lint, formatting, provenance, dependency limits, file sizes, JSDoc and routing."
  -
    type: "status"
    at: "2026-11-29T07:56:53.021Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 39 focused Writer tests, 6 Chromium scenarios, production build and all scoped static checks passed."
doc_version: 3
doc_updated_at: "2026-11-29T07:56:53.026Z"
doc_updated_by: "CODER"
description: "Connect the existing native physical-page anchor to laid-out Writer text frames, interactive drawing fallback, native click defaults, frame undo and ODT round-trip. Preserve paragraph placement and existing file workflows."
sections:
  Summary: |-
    Connect Writer page-bound text frames and default click insertion

    Connect the existing native physical-page anchor to laid-out Writer text frames, interactive drawing fallback, native click defaults, frame undo and ODT round-trip. Preserve paragraph placement and existing file workflows.
  Scope: |-
    - In scope: Connect the existing native physical-page anchor to laid-out Writer text frames, interactive drawing fallback, native click defaults, frame undo and ODT round-trip. Preserve paragraph placement and existing file workflows.
    - Out of scope: unrelated refactors not required for "Connect Writer page-bound text frames and default click insertion".
  Plan: "Resolve native drawn placements to a paragraph or physical page and support the source 1000-twip click default. Index and paint page-bound text frames on their physical page, retain page anchors through history, and use the original ODT text:anchor-page-number and body frame placement. Add focused history, ODT and browser scenarios. Preserve existing paragraph and file workflows."
  Verify Steps: |-
    1. Check physical page anchor identity, rectangle geometry and Undo/Redo for a page-bound text frame.
    2. Save and reopen a physical-page text frame with the standard ODT page anchor and original content. Verify a page-bound text frame mounts on its own physical page and the menu click creates the native default frame.
    3. Run touched Writer and Chromium cases, production build, provenance and static checks. Full suite is excluded.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T07:54:33.572Z — VERIFY — ok

    By: CODER

    Note: Passed 39 focused Writer tests, 6 Chromium scenarios including the pinned upstream relayout case, production build, lint, formatting, provenance, dependency limits, file sizes, JSDoc and routing.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T07:54:32.907Z, excerpt_hash=sha256:3507b16b19172d3188ed1522d32fb0e15923f65f59dc026496cc7927f8336053

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290744-CXQCB1/blueprint/resolved-snapshot.json
    - old_digest: fa7414b599275c3f4d6f26de3a0bde0b94332124f355ef28ff605b595a5ee7a6
    - current_digest: fa7414b599275c3f4d6f26de3a0bde0b94332124f355ef28ff605b595a5ee7a6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290744-CXQCB1

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290744-CXQCB1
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
    ### Pinned source

    - `sw/source/core/frmedt/feshview.cxx:1973–2077` sets a physical page anchor when no layout content exists or either anchor hit is protected. The position is relative to the page frame. `sw/source/core/layout/pagechg.cxx` keeps physical pages for page-bound objects in `AssertFlyPages`.
    - `sw/source/uibase/ribbar/drawbase.cxx:267–275,531–544` falls back to a centered 1000-twip default rectangle if the draw has no area. `include/tools/gen.hxx:593` defines a closed interval for the point-plus-size rectangle, and `ImpEndCreate` uses right-minus-left and bottom-minus-top. The stored fly size is therefore 999 twips and the top-left offset is 500 twips.
    - `xmloff/source/text/txtparae.cxx:1575` exports page-bound text frames outside paragraphs. `xmloff/source/text/XMLTextFrameContext.cxx:692,905` consumes the explicit physical page number. The browser Worker also carries the number independently of the paragraph index.
    - The portable native test checks the no-content-anchor invariant from `SwUiWriterTest8::AtPageTextBoxCrash` for a direct text fly and verifies the physical page, history, Worker and ODT round-trip. The Chromium regression ports `SwLayoutWriter4::testStableAtPageAnchoredFlyPosition` against the original fixture.
    - No suspected upstream defect was identified in the implemented paths. Existing page-anchor pool defaults with no page number retain their prior behavior.

    ### Scope and residual parity

    - The new path covers page-anchored text frames. Page-anchored graphics, embedded objects and their layout/format adapters are independent paths. Browser paragraph discovery and snapping do not implement all native drawing-grid and layout search policies.
    - Existing save and open workflows are unchanged. The ODT serializer and Worker now carry the native anchor. Full-suite testing is excluded by the goal.

    ### Verification evidence

    - Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-frame-content-history.test.ts src/sw/source/core/layout/newfrm.test.ts src/sw/browser/editor/browser-writer-edit-window.test.ts src/sw/source/core/objectpositioning/anchoredobjectposition.test.ts src/sw/source/filter/xml/odt-frame-anchor.test.ts src/sw/source/filter/xml/odt-inline-text-frame.test.ts --maxWorkers 2`
    - Result: pass.
    - Evidence: 39 tests in 7 files.
    - Scope: page anchor identity, retention and ODT transfer, fly history and inline, nested and floating placement regressions.

    - Command: `npm run build -w @vite-office/office`
    - Result: pass.
    - Scope: TypeScript and production application bundle.

    - Command: `npx playwright test -c output/playwright/writer-inline-frame.config.ts apps/office/e2e/writer-frame-properties.spec.ts`
    - Result: pass.
    - Evidence: 5 passed before the upstream port was added.
    - Scope: native frame Properties, existing menu insertions, pointer gestures, actual open/import of a page-bound frame, native click size, page-relative geometry and undo.

    - Command: `npm run check:source-provenance && npm run check:dependencies && npm run check:file-size && npm run check:docs && node .agentplane/policy/check-routing.mjs && git diff --check`
    - Result: pass.
    - Scope: source and test evidence, boundaries, authored file size, JSDoc, policy routing and whitespace. ESLint and Prettier also passed for the touched files.

    - Command: `npx playwright test -c output/playwright/writer-inline-frame.config.ts apps/office/e2e/writer-frame-properties.spec.ts -g 'pinned page-bound'`
    - Result: pass.
    - Evidence: the original LibreOffice layout fixture retains the page-four frame rectangle after a body edit. The final locator explicitly targets physical body paragraphs, excluding headers, footers and frames.
id_source: "generated"
---
## Summary

Connect Writer page-bound text frames and default click insertion

Connect the existing native physical-page anchor to laid-out Writer text frames, interactive drawing fallback, native click defaults, frame undo and ODT round-trip. Preserve paragraph placement and existing file workflows.

## Scope

- In scope: Connect the existing native physical-page anchor to laid-out Writer text frames, interactive drawing fallback, native click defaults, frame undo and ODT round-trip. Preserve paragraph placement and existing file workflows.
- Out of scope: unrelated refactors not required for "Connect Writer page-bound text frames and default click insertion".

## Plan

Resolve native drawn placements to a paragraph or physical page and support the source 1000-twip click default. Index and paint page-bound text frames on their physical page, retain page anchors through history, and use the original ODT text:anchor-page-number and body frame placement. Add focused history, ODT and browser scenarios. Preserve existing paragraph and file workflows.

## Verify Steps

1. Check physical page anchor identity, rectangle geometry and Undo/Redo for a page-bound text frame.
2. Save and reopen a physical-page text frame with the standard ODT page anchor and original content. Verify a page-bound text frame mounts on its own physical page and the menu click creates the native default frame.
3. Run touched Writer and Chromium cases, production build, provenance and static checks. Full suite is excluded.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T07:54:33.572Z — VERIFY — ok

By: CODER

Note: Passed 39 focused Writer tests, 6 Chromium scenarios including the pinned upstream relayout case, production build, lint, formatting, provenance, dependency limits, file sizes, JSDoc and routing.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T07:54:32.907Z, excerpt_hash=sha256:3507b16b19172d3188ed1522d32fb0e15923f65f59dc026496cc7927f8336053

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290744-CXQCB1/blueprint/resolved-snapshot.json
- old_digest: fa7414b599275c3f4d6f26de3a0bde0b94332124f355ef28ff605b595a5ee7a6
- current_digest: fa7414b599275c3f4d6f26de3a0bde0b94332124f355ef28ff605b595a5ee7a6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290744-CXQCB1

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290744-CXQCB1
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

### Pinned source

- `sw/source/core/frmedt/feshview.cxx:1973–2077` sets a physical page anchor when no layout content exists or either anchor hit is protected. The position is relative to the page frame. `sw/source/core/layout/pagechg.cxx` keeps physical pages for page-bound objects in `AssertFlyPages`.
- `sw/source/uibase/ribbar/drawbase.cxx:267–275,531–544` falls back to a centered 1000-twip default rectangle if the draw has no area. `include/tools/gen.hxx:593` defines a closed interval for the point-plus-size rectangle, and `ImpEndCreate` uses right-minus-left and bottom-minus-top. The stored fly size is therefore 999 twips and the top-left offset is 500 twips.
- `xmloff/source/text/txtparae.cxx:1575` exports page-bound text frames outside paragraphs. `xmloff/source/text/XMLTextFrameContext.cxx:692,905` consumes the explicit physical page number. The browser Worker also carries the number independently of the paragraph index.
- The portable native test checks the no-content-anchor invariant from `SwUiWriterTest8::AtPageTextBoxCrash` for a direct text fly and verifies the physical page, history, Worker and ODT round-trip. The Chromium regression ports `SwLayoutWriter4::testStableAtPageAnchoredFlyPosition` against the original fixture.
- No suspected upstream defect was identified in the implemented paths. Existing page-anchor pool defaults with no page number retain their prior behavior.

### Scope and residual parity

- The new path covers page-anchored text frames. Page-anchored graphics, embedded objects and their layout/format adapters are independent paths. Browser paragraph discovery and snapping do not implement all native drawing-grid and layout search policies.
- Existing save and open workflows are unchanged. The ODT serializer and Worker now carry the native anchor. Full-suite testing is excluded by the goal.

### Verification evidence

- Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-frame-content-history.test.ts src/sw/source/core/layout/newfrm.test.ts src/sw/browser/editor/browser-writer-edit-window.test.ts src/sw/source/core/objectpositioning/anchoredobjectposition.test.ts src/sw/source/filter/xml/odt-frame-anchor.test.ts src/sw/source/filter/xml/odt-inline-text-frame.test.ts --maxWorkers 2`
- Result: pass.
- Evidence: 39 tests in 7 files.
- Scope: page anchor identity, retention and ODT transfer, fly history and inline, nested and floating placement regressions.

- Command: `npm run build -w @vite-office/office`
- Result: pass.
- Scope: TypeScript and production application bundle.

- Command: `npx playwright test -c output/playwright/writer-inline-frame.config.ts apps/office/e2e/writer-frame-properties.spec.ts`
- Result: pass.
- Evidence: 5 passed before the upstream port was added.
- Scope: native frame Properties, existing menu insertions, pointer gestures, actual open/import of a page-bound frame, native click size, page-relative geometry and undo.

- Command: `npm run check:source-provenance && npm run check:dependencies && npm run check:file-size && npm run check:docs && node .agentplane/policy/check-routing.mjs && git diff --check`
- Result: pass.
- Scope: source and test evidence, boundaries, authored file size, JSDoc, policy routing and whitespace. ESLint and Prettier also passed for the touched files.

- Command: `npx playwright test -c output/playwright/writer-inline-frame.config.ts apps/office/e2e/writer-frame-properties.spec.ts -g 'pinned page-bound'`
- Result: pass.
- Evidence: the original LibreOffice layout fixture retains the page-four frame rectangle after a body edit. The final locator explicitly targets physical body paragraphs, excluding headers, footers and frames.
