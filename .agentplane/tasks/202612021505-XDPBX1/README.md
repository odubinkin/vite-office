---
id: "202612021505-XDPBX1"
title: "Route Calc character shadow, contour and direct format reset through cell editing"
result_summary: "Connected Calc shadow, contour and Reset Attributes to edit selection, native stored formatting and worksheet paint."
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
  updated_at: "2026-12-02T15:05:35.087Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T15:21:31.161Z"
  updated_by: "CODER"
  note: "Verified: 49 focused Calc tests, 49 shared tests, 17 edit-surface replay tests, live Chromium menu and Ctrl+M, ODS reopening, and required static checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T15:21:44.505Z"
  updated_by: "EVALUATOR"
  note: "Native Calc shadow, contour and direct reset now route through the active edit view and keep worksheet behavior."
  evaluated_sha: "ab47b1e7c098066dab66370d1adcded595162d6c"
  blueprint_digest: "51f4a7b675d9685a55c6c39fb180acd0748459ea75bae82c4cfd0900e321ffb2"
  evidence_refs:
    - ".agentplane/tasks/202612021505-XDPBX1/README.md"
    - ".agentplane/tasks/202612021505-XDPBX1/quality/20261202-152144505-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021505-XDPBX1/quality/20261202-152144505-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021505-XDPBX1/quality/20261202-152144505-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021505-XDPBX1/blueprint/resolved-snapshot.json"
    - "output/calc-next/XDPBX1-calc-final.log"
    - "output/calc-next/XDPBX1-shared-final.log"
    - "output/calc-next/XDPBX1-editor-replay.log"
    - "output/calc-next/XDPBX1-browser-final.json"
  findings:
    - "Selection and caret semantics, overlapping and cross-paragraph reset, inline fields, explicit off values, current CSS paint and native ODS roundtrip were exercised."
commit:
  hash: "ab47b1e7c098066dab66370d1adcded595162d6c"
  message: "🧩 XDPBX1 code: connect Calc text effects and reset to cell editing"
comments:
  -
    author: "CODER"
    body: "Start: connect shadow, contour and reset to the native active cell edit selection."
  -
    author: "CODER"
    body: "Verified: focused Calc, shared EditEngine/VCL, native ODS roundtrip and actual Chromium menu and keyboard interactions passed."
events:
  -
    type: "status"
    at: "2026-12-02T15:05:42.237Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect shadow, contour and reset to the native active cell edit selection."
  -
    type: "verify"
    at: "2026-12-02T15:21:31.161Z"
    author: "CODER"
    state: "ok"
    note: "Verified: 49 focused Calc tests, 49 shared tests, 17 edit-surface replay tests, live Chromium menu and Ctrl+M, ODS reopening, and required static checks."
  -
    type: "status"
    at: "2026-12-02T15:24:08.188Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: focused Calc, shared EditEngine/VCL, native ODS roundtrip and actual Chromium menu and keyboard interactions passed."
doc_version: 3
doc_updated_at: "2026-12-02T15:24:08.188Z"
doc_updated_by: "CODER"
description: "Use the original edit-shell attribute state and selection behavior for the existing Shadow, Outline Font Effect and Reset Attributes actions. Preserve worksheet command behavior, cell defaults and features, and paint native character runs in the active editor and worksheet."
sections:
  Summary: |-
    Route Calc character shadow, contour and direct format reset through cell editing

    Use the original edit-shell attribute state and selection behavior for the existing Shadow, Outline Font Effect and Reset Attributes actions. Preserve worksheet command behavior, cell defaults and features, and paint native character runs in the active editor and worksheet.
  Scope: |-
    - In scope: Use the original edit-shell attribute state and selection behavior for the existing Shadow, Outline Font Effect and Reset Attributes actions. Preserve worksheet command behavior, cell defaults and features, and paint native character runs in the active editor and worksheet.
    - Out of scope: unrelated refactors not required for "Route Calc character shadow, contour and direct format reset through cell editing".
  Plan: "Follow the native EditShell shadow and contour toggles and Reset Attributes route, port missing selection removal in the native EditDoc and engine, preserve cell defaults and content features, and paint original edit runs in the cell editor and worksheet through VCL browser effects. Validate the existing commands, key binding and affected native model."
  Verify Steps: "Run focused Calc clear-format, character-effects, grid/editor and rich text tests and shared native EditEngine and VCL tests. Confirm mixed and inherited state, active selection and caret, Ctrl+M, native fields, multiline selection, Cancel and commit, and previous worksheet behavior. Verify Office typecheck, scoped lint, format, JSDoc and source provenance, Calc resources, module boundaries, file size and policy routing. Do not run full suites."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T15:21:31.161Z — VERIFY — ok

    By: CODER

    Note: Verified: 49 focused Calc tests, 49 shared tests, 17 edit-surface replay tests, live Chromium menu and Ctrl+M, ODS reopening, and required static checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T15:21:29.628Z, excerpt_hash=sha256:b0f2fe216fbaa7e60d80353282ebf2a8d4394becac8a4a2de32311fd7ae0e91c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021505-XDPBX1/blueprint/resolved-snapshot.json
    - old_digest: 51f4a7b675d9685a55c6c39fb180acd0748459ea75bae82c4cfd0900e321ffb2
    - current_digest: 51f4a7b675d9685a55c6c39fb180acd0748459ea75bae82c4cfd0900e321ffb2
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021505-XDPBX1

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021505-XDPBX1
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
    The existing Shadow and Outline Font Effect actions now read and toggle the actual EditEngine selection in cell input. The worksheet keeps its native Sfx argument and range behavior. Clear and Ctrl+M use native hard-attribute removal during cell input. The reset retains inline features, splits hard spans at the selection, clears affected paragraph attributes, and repeats cell defaults. CALC-956 records the pinned inherited formatting result after a collapsed selection reset. The browser projects shadows and contours from native runs without changing DOM selection geometry. Inline effects share source colors and offsets with VCL browser paint and use CSS font height instead of native device metrics. Interactive EditView history remains separate from the existing worksheet commit/Undo path.

    Verification evidence

    - Command: from apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-edit-effects.test.tsx src/sc/browser/presentation/calc-clear-format.test.tsx src/sc/browser/presentation/calc-outline.test.tsx src/sc/browser/presentation/calc-shadow-relief.test.tsx src/sc/browser/presentation/calc-edit-emphasis.test.tsx src/sc/browser/presentation/calc-edit-font.test.tsx src/sc/browser/presentation/calc-escapement.test.tsx src/sc/source/ui/view/format-boundaries.test.ts src/sc/source/filter/xml/ods-rich-text-fields.test.ts --maxWorkers=2`.
    - Result: pass, 49 Calc tests across nine focused suites. The local config adds the approved LibreOffice reference symlink target to Vite's existing allowed workspace root. Tests use the pinned rich-text URL fixture, live DOM selection, Calc Format > Text menus, Ctrl+M, cancellation, commit, ODS reopening, native effects and previous worksheet behavior. No full suites ran.
    - Command: from apps/office, `../../node_modules/.bin/vitest run --config vitest.shared.config.ts src/editeng/source/editeng/native-engine-object.test.ts src/editeng/source/editeng/native-edit-char-attrib.test.ts src/editeng/source/editeng/native-content-node.test.ts src/vcl/browser/special-text.test.tsx src/vcl/browser/outlined-text.test.tsx --maxWorkers=2`.
    - Result: pass, 49 tests across five focused native EditEngine and VCL browser paint suites.
    - Command: Chromium against `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`.
    - Result: pass. The menu applied shadow and white-centred contour to bcd in abcdef. Ctrl+M cleared both effects from the selected c and retained them on the neighboring text after Enter. The dev server returned the existing favicon 404 only.
    - Command: scoped ESLint, Prettier and JSDoc, Office typecheck, pinned provenance and runtime semantic checks, Calc and shared inventory, Calc resources, module boundaries, file size, policy routing, doctor and staged diff checks.
    - Result: pass. Twenty authored files, sixteen source provenance records, inventory semantic violations zero. Doctor retained its existing managed shim readiness warning.
    - Command: from apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-edit-effects.test.tsx src/sc/browser/presentation/calc-edit-emphasis.test.tsx src/sc/browser/presentation/calc-edit-font.test.tsx src/sc/browser/presentation/calc-input-mode.test.tsx --maxWorkers=2`.
    - Result: pass, 17 tests across four edit surface suites after moving resolved typography into ScCellInput. A final type-only normalization of null cell patterns passed Office typecheck and scoped static checks.
id_source: "generated"
---
## Summary

Route Calc character shadow, contour and direct format reset through cell editing

Use the original edit-shell attribute state and selection behavior for the existing Shadow, Outline Font Effect and Reset Attributes actions. Preserve worksheet command behavior, cell defaults and features, and paint native character runs in the active editor and worksheet.

## Scope

- In scope: Use the original edit-shell attribute state and selection behavior for the existing Shadow, Outline Font Effect and Reset Attributes actions. Preserve worksheet command behavior, cell defaults and features, and paint native character runs in the active editor and worksheet.
- Out of scope: unrelated refactors not required for "Route Calc character shadow, contour and direct format reset through cell editing".

## Plan

Follow the native EditShell shadow and contour toggles and Reset Attributes route, port missing selection removal in the native EditDoc and engine, preserve cell defaults and content features, and paint original edit runs in the cell editor and worksheet through VCL browser effects. Validate the existing commands, key binding and affected native model.

## Verify Steps

Run focused Calc clear-format, character-effects, grid/editor and rich text tests and shared native EditEngine and VCL tests. Confirm mixed and inherited state, active selection and caret, Ctrl+M, native fields, multiline selection, Cancel and commit, and previous worksheet behavior. Verify Office typecheck, scoped lint, format, JSDoc and source provenance, Calc resources, module boundaries, file size and policy routing. Do not run full suites.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T15:21:31.161Z — VERIFY — ok

By: CODER

Note: Verified: 49 focused Calc tests, 49 shared tests, 17 edit-surface replay tests, live Chromium menu and Ctrl+M, ODS reopening, and required static checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T15:21:29.628Z, excerpt_hash=sha256:b0f2fe216fbaa7e60d80353282ebf2a8d4394becac8a4a2de32311fd7ae0e91c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021505-XDPBX1/blueprint/resolved-snapshot.json
- old_digest: 51f4a7b675d9685a55c6c39fb180acd0748459ea75bae82c4cfd0900e321ffb2
- current_digest: 51f4a7b675d9685a55c6c39fb180acd0748459ea75bae82c4cfd0900e321ffb2
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021505-XDPBX1

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021505-XDPBX1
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

The existing Shadow and Outline Font Effect actions now read and toggle the actual EditEngine selection in cell input. The worksheet keeps its native Sfx argument and range behavior. Clear and Ctrl+M use native hard-attribute removal during cell input. The reset retains inline features, splits hard spans at the selection, clears affected paragraph attributes, and repeats cell defaults. CALC-956 records the pinned inherited formatting result after a collapsed selection reset. The browser projects shadows and contours from native runs without changing DOM selection geometry. Inline effects share source colors and offsets with VCL browser paint and use CSS font height instead of native device metrics. Interactive EditView history remains separate from the existing worksheet commit/Undo path.

Verification evidence

- Command: from apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-edit-effects.test.tsx src/sc/browser/presentation/calc-clear-format.test.tsx src/sc/browser/presentation/calc-outline.test.tsx src/sc/browser/presentation/calc-shadow-relief.test.tsx src/sc/browser/presentation/calc-edit-emphasis.test.tsx src/sc/browser/presentation/calc-edit-font.test.tsx src/sc/browser/presentation/calc-escapement.test.tsx src/sc/source/ui/view/format-boundaries.test.ts src/sc/source/filter/xml/ods-rich-text-fields.test.ts --maxWorkers=2`.
- Result: pass, 49 Calc tests across nine focused suites. The local config adds the approved LibreOffice reference symlink target to Vite's existing allowed workspace root. Tests use the pinned rich-text URL fixture, live DOM selection, Calc Format > Text menus, Ctrl+M, cancellation, commit, ODS reopening, native effects and previous worksheet behavior. No full suites ran.
- Command: from apps/office, `../../node_modules/.bin/vitest run --config vitest.shared.config.ts src/editeng/source/editeng/native-engine-object.test.ts src/editeng/source/editeng/native-edit-char-attrib.test.ts src/editeng/source/editeng/native-content-node.test.ts src/vcl/browser/special-text.test.tsx src/vcl/browser/outlined-text.test.tsx --maxWorkers=2`.
- Result: pass, 49 tests across five focused native EditEngine and VCL browser paint suites.
- Command: Chromium against `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`.
- Result: pass. The menu applied shadow and white-centred contour to bcd in abcdef. Ctrl+M cleared both effects from the selected c and retained them on the neighboring text after Enter. The dev server returned the existing favicon 404 only.
- Command: scoped ESLint, Prettier and JSDoc, Office typecheck, pinned provenance and runtime semantic checks, Calc and shared inventory, Calc resources, module boundaries, file size, policy routing, doctor and staged diff checks.
- Result: pass. Twenty authored files, sixteen source provenance records, inventory semantic violations zero. Doctor retained its existing managed shim readiness warning.
- Command: from apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-edit-effects.test.tsx src/sc/browser/presentation/calc-edit-emphasis.test.tsx src/sc/browser/presentation/calc-edit-font.test.tsx src/sc/browser/presentation/calc-input-mode.test.tsx --maxWorkers=2`.
- Result: pass, 17 tests across four edit surface suites after moving resolved typography into ScCellInput. A final type-only normalization of null cell patterns passed Office typecheck and scoped static checks.
