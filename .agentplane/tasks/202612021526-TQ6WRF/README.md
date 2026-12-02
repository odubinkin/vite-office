---
id: "202612021526-TQ6WRF"
title: "Connect the native Calc Character and Font Effects dialogs to active cell editing"
result_summary: "Connected native Calc Character and Font Effects dialogs to the active cell edit selection and original worksheet page."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T15:26:49.650Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T15:47:03.182Z"
  updated_by: "CODER"
  note: "Verified: 48 Calc cases, 37 shared suites cases, 12 resource checks, actual Chromium keyboard and pointer workflows, original ODS behavior and required static gates."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T15:47:04.618Z"
  updated_by: "EVALUATOR"
  note: "The native Character notebook and Font Effects slot now act on the live Calc selection through the original edit and worksheet routes."
  evaluated_sha: "55240124f3e636a8bd85635bade5372e95d6d8a7"
  blueprint_digest: "dcb5e11de6f42bb993caa245b91443c079dd3376068cc68d5fe6dbf7faa79268"
  evidence_refs:
    - ".agentplane/tasks/202612021526-TQ6WRF/README.md"
    - ".agentplane/tasks/202612021526-TQ6WRF/quality/20261202-154704618-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021526-TQ6WRF/quality/20261202-154704618-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021526-TQ6WRF/quality/20261202-154704618-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021526-TQ6WRF/blueprint/resolved-snapshot.json"
    - "output/calc-next/TQ6WRF-calc-final.log"
    - "output/calc-next/TQ6WRF-shared.log"
    - "output/calc-next/TQ6WRF-browser-final.json"
    - "output/calc-next/TQ6WRF-tools-test.log"
  findings:
    - "Validated source popup and notebook order, mixed items and stale edits, rich ODS transport, pinned narrowing and optical-sizing omission, and Chromium edit/commit paint."
commit:
  hash: "55240124f3e636a8bd85635bade5372e95d6d8a7"
  message: "🧩 TQ6WRF code: connect Calc Character and Font Effects dialogs to cell editing"
comments:
  -
    author: "CODER"
    body: "Start: implement the source character dialog and bind the Calc edit shell selection."
  -
    author: "CODER"
    body: "Verified: 48 Calc, 37 shared and 12 source tool cases, native dialog commands in Chromium and scoped static gates."
events:
  -
    type: "status"
    at: "2026-12-02T15:26:56.129Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: implement the source character dialog and bind the Calc edit shell selection."
  -
    type: "verify"
    at: "2026-12-02T15:47:03.182Z"
    author: "CODER"
    state: "ok"
    note: "Verified: 48 Calc cases, 37 shared suites cases, 12 resource checks, actual Chromium keyboard and pointer workflows, original ODS behavior and required static gates."
  -
    type: "status"
    at: "2026-12-02T15:48:19.811Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 48 Calc, 37 shared and 12 source tool cases, native dialog commands in Chromium and scoped static gates."
doc_version: 3
doc_updated_at: "2026-12-02T15:48:19.812Z"
doc_updated_by: "CODER"
description: "Expose the original menu and cell-edit context actions, native three-page Character dialog, scoped EditEngine item-set exchange with stale input protection and selected range preservation, plus the worksheet Font Effects entry into Format Cells. Reuse the existing Calc native font and effects pages and retain edited character positioning items in the underlying model and browser paint."
sections:
  Summary: |-
    Connect the native Calc Character and Font Effects dialogs to active cell editing

    Expose the original menu and cell-edit context actions, native three-page Character dialog, scoped EditEngine item-set exchange with stale input protection and selected range preservation, plus the worksheet Font Effects entry into Format Cells. Reuse the existing Calc native font and effects pages and retain edited character positioning items in the underlying model and browser paint.
  Scope: |-
    - In scope: Expose the original menu and cell-edit context actions, native three-page Character dialog, scoped EditEngine item-set exchange with stale input protection and selected range preservation, plus the worksheet Font Effects entry into Format Cells. Reuse the existing Calc native font and effects pages and retain edited character positioning items in the underlying model and browser paint.
    - Out of scope: unrelated refactors not required for "Connect the native Calc Character and Font Effects dialogs to active cell editing".
  Plan: "Wire the native Character and Font Effects slots to their edit and worksheet owners. Generate the existing native cell edit popup resource and use the shared menu. Share the Calc Font and Font Effects tab presenters with an EditEngine item-set dialog, implement Position over native pooled attributes, apply changed items only to the live selection and project supported changes in browser text. Preserve cancellation, existing Format Cells, and edit generation admission."
  Verify Steps: "Run focused Calc cell character dialog, context menu, Format Cells, rich editor and ODS cases and affected shared native character cases. Verify menu and popup placement, panel order, native font height/kerning metrics, mixed values, changed-items only and page reset, formatting and native ODS reopen, cancel and stale requests, worksheet Font Effects page routing, and browser selection focus. Run scoped lint, format, JSDoc and provenance, Office typecheck, Calc resources, module boundaries, inventory, file size and policy routing. No full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T15:47:03.182Z — VERIFY — ok

    By: CODER

    Note: Verified: 48 Calc cases, 37 shared suites cases, 12 resource checks, actual Chromium keyboard and pointer workflows, original ODS behavior and required static gates.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T15:47:02.510Z, excerpt_hash=sha256:0dc049598c6f98171c2a042f543e6a2d0ac0e2ceb276ab8c00e8115e656e7147

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021526-TQ6WRF/blueprint/resolved-snapshot.json
    - old_digest: dcb5e11de6f42bb993caa245b91443c079dd3376068cc68d5fe6dbf7faa79268
    - current_digest: dcb5e11de6f42bb993caa245b91443c079dd3376068cc68d5fe6dbf7faa79268
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021526-TQ6WRF

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021526-TQ6WRF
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
    Calc's original Character slot uses the active cell edit selection and the native three-tab Character structure. The generated celledit popup and existing Format menu both open the actual edit dialog. Font Effects opens the Character effects page while editing and Format Cells on its effects page in the worksheet shell. Only staged native EditEngine items reach the captured live selection. Reset restores the active tab, cancelling leaves the draft live, and changed edit generations discard stale responses. The browser paints character spacing, width, relief, emphasis, word mode and optical sizing on the selected runs. Width uses the browser's measured glyph run and horizontal scale. Worksheet clipboard commands remain disabled in the cell-edit popup while native editor clipboard keystrokes remain available. Native rotation and hyphenation are outside the admitted EditEngine item set.

    CALC-957 records signed 16-bit spacing narrowing in the Calc pool. CALC-958 records the pinned omission of the optical-sizing item from the Calc ODS rich-text mapping. Optically sized runs remain in memory and paint using the browser's optical sizing, then follow the original omission during ODS export.

    Verification evidence

    - Command: from apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-character-dialog.test.tsx src/sc/browser/presentation/calc-format-cells.test.tsx src/sc/browser/presentation/calc-edit-effects.test.tsx src/sc/browser/presentation/calc-edit-emphasis.test.tsx src/sc/browser/presentation/calc-edit-font.test.tsx src/sc/browser/presentation/calc-escapement.test.tsx src/sc/browser/presentation/calc-validation.test.tsx src/sc/source/filter/xml/ods-rich-text-fields.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx --maxWorkers=2`.
    - Result: pass, 48 tests across 9 Calc suites. The task-local Vitest config admits the approved pinned-reference symlink target. Coverage includes original rich text fixtures, cell popup, worksheet and edit effects routes, original typed heights and spacing metrics, Reset, cancellation, stale edit generations, rich text rendering, ODS and the two upstream observations. Final dialogue cases were replayed after the typed test locator adjustment.
    - Command: from apps/office, `../../node_modules/.bin/vitest run -c vitest.shared.config.ts src/editeng/source/items/font-effects.test.ts src/editeng/source/editeng/native-engine-object.test.ts src/vcl/browser/special-text.test.tsx src/vcl/browser/outlined-text.test.tsx --maxWorkers=2`.
    - Result: pass, 37 tests across 4 shared EditEngine and VCL suites.
    - Command: `./node_modules/.bin/vitest run --config vitest.tooling.config.ts scripts/calc-sheet-command-source.test.ts --maxWorkers=1`.
    - Result: pass, 12 source resource tests. No full suite ran.
    - Command: Playwright Chromium against `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`.
    - Result: pass, Shift+F10 and right-click open Character from the edit popup. Escape cancels the reopened modal. The originally selected bcd retained 18 pt, 2 pt spacing, 140% width, shadow and explicit optical sizing both before and after Enter.
    - Command: scoped ESLint, Prettier and JSDoc, full static TypeScript check (tools and Office), scoped pinned provenance and runtime semantics, Calc and shared inventory, Calc resources, module boundaries, file size, policy routing, doctor and staged diff checks.
    - Result: pass, 24 authored files, 23 scoped provenance modules, 496 generated Calc command resources, zero inventory semantic violations. Doctor retained its existing managed shim readiness warning.
id_source: "generated"
---
## Summary

Connect the native Calc Character and Font Effects dialogs to active cell editing

Expose the original menu and cell-edit context actions, native three-page Character dialog, scoped EditEngine item-set exchange with stale input protection and selected range preservation, plus the worksheet Font Effects entry into Format Cells. Reuse the existing Calc native font and effects pages and retain edited character positioning items in the underlying model and browser paint.

## Scope

- In scope: Expose the original menu and cell-edit context actions, native three-page Character dialog, scoped EditEngine item-set exchange with stale input protection and selected range preservation, plus the worksheet Font Effects entry into Format Cells. Reuse the existing Calc native font and effects pages and retain edited character positioning items in the underlying model and browser paint.
- Out of scope: unrelated refactors not required for "Connect the native Calc Character and Font Effects dialogs to active cell editing".

## Plan

Wire the native Character and Font Effects slots to their edit and worksheet owners. Generate the existing native cell edit popup resource and use the shared menu. Share the Calc Font and Font Effects tab presenters with an EditEngine item-set dialog, implement Position over native pooled attributes, apply changed items only to the live selection and project supported changes in browser text. Preserve cancellation, existing Format Cells, and edit generation admission.

## Verify Steps

Run focused Calc cell character dialog, context menu, Format Cells, rich editor and ODS cases and affected shared native character cases. Verify menu and popup placement, panel order, native font height/kerning metrics, mixed values, changed-items only and page reset, formatting and native ODS reopen, cancel and stale requests, worksheet Font Effects page routing, and browser selection focus. Run scoped lint, format, JSDoc and provenance, Office typecheck, Calc resources, module boundaries, inventory, file size and policy routing. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T15:47:03.182Z — VERIFY — ok

By: CODER

Note: Verified: 48 Calc cases, 37 shared suites cases, 12 resource checks, actual Chromium keyboard and pointer workflows, original ODS behavior and required static gates.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T15:47:02.510Z, excerpt_hash=sha256:0dc049598c6f98171c2a042f543e6a2d0ac0e2ceb276ab8c00e8115e656e7147

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021526-TQ6WRF/blueprint/resolved-snapshot.json
- old_digest: dcb5e11de6f42bb993caa245b91443c079dd3376068cc68d5fe6dbf7faa79268
- current_digest: dcb5e11de6f42bb993caa245b91443c079dd3376068cc68d5fe6dbf7faa79268
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021526-TQ6WRF

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021526-TQ6WRF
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

Calc's original Character slot uses the active cell edit selection and the native three-tab Character structure. The generated celledit popup and existing Format menu both open the actual edit dialog. Font Effects opens the Character effects page while editing and Format Cells on its effects page in the worksheet shell. Only staged native EditEngine items reach the captured live selection. Reset restores the active tab, cancelling leaves the draft live, and changed edit generations discard stale responses. The browser paints character spacing, width, relief, emphasis, word mode and optical sizing on the selected runs. Width uses the browser's measured glyph run and horizontal scale. Worksheet clipboard commands remain disabled in the cell-edit popup while native editor clipboard keystrokes remain available. Native rotation and hyphenation are outside the admitted EditEngine item set.

CALC-957 records signed 16-bit spacing narrowing in the Calc pool. CALC-958 records the pinned omission of the optical-sizing item from the Calc ODS rich-text mapping. Optically sized runs remain in memory and paint using the browser's optical sizing, then follow the original omission during ODS export.

Verification evidence

- Command: from apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-character-dialog.test.tsx src/sc/browser/presentation/calc-format-cells.test.tsx src/sc/browser/presentation/calc-edit-effects.test.tsx src/sc/browser/presentation/calc-edit-emphasis.test.tsx src/sc/browser/presentation/calc-edit-font.test.tsx src/sc/browser/presentation/calc-escapement.test.tsx src/sc/browser/presentation/calc-validation.test.tsx src/sc/source/filter/xml/ods-rich-text-fields.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx --maxWorkers=2`.
- Result: pass, 48 tests across 9 Calc suites. The task-local Vitest config admits the approved pinned-reference symlink target. Coverage includes original rich text fixtures, cell popup, worksheet and edit effects routes, original typed heights and spacing metrics, Reset, cancellation, stale edit generations, rich text rendering, ODS and the two upstream observations. Final dialogue cases were replayed after the typed test locator adjustment.
- Command: from apps/office, `../../node_modules/.bin/vitest run -c vitest.shared.config.ts src/editeng/source/items/font-effects.test.ts src/editeng/source/editeng/native-engine-object.test.ts src/vcl/browser/special-text.test.tsx src/vcl/browser/outlined-text.test.tsx --maxWorkers=2`.
- Result: pass, 37 tests across 4 shared EditEngine and VCL suites.
- Command: `./node_modules/.bin/vitest run --config vitest.tooling.config.ts scripts/calc-sheet-command-source.test.ts --maxWorkers=1`.
- Result: pass, 12 source resource tests. No full suite ran.
- Command: Playwright Chromium against `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`.
- Result: pass, Shift+F10 and right-click open Character from the edit popup. Escape cancels the reopened modal. The originally selected bcd retained 18 pt, 2 pt spacing, 140% width, shadow and explicit optical sizing both before and after Enter.
- Command: scoped ESLint, Prettier and JSDoc, full static TypeScript check (tools and Office), scoped pinned provenance and runtime semantics, Calc and shared inventory, Calc resources, module boundaries, file size, policy routing, doctor and staged diff checks.
- Result: pass, 24 authored files, 23 scoped provenance modules, 496 generated Calc command resources, zero inventory semantic violations. Doctor retained its existing managed shim readiness warning.
