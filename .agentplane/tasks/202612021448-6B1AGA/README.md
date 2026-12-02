---
id: "202612021448-6B1AGA"
title: "Connect Calc font family, size and text color to active cell editing"
result_summary: "Connected Calc font family, height, Grow and Shrink and foreground color to the native cell edit selection and browser run paint."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T14:48:37.028Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T15:02:24.465Z"
  updated_by: "CODER"
  note: "60 focused Calc tests, 51 shared native font and EditEngine tests, Chromium toolbar and palette smoke, typed/selected/script behavior, pinned ODS and XLSX checks and Office static gates passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T15:02:25.204Z"
  updated_by: "EVALUATOR"
  note: "The Calc EditView consumes the native script and color items and preserves the original font step arithmetic and input lifecycle."
  evaluated_sha: "8a937505a433276a72dacbd00e3e35918ee7f22a"
  blueprint_digest: "8d7d5dbb13fea1fa4a86e8ea8f4725ed289b12315c56ba57cbe818506f78868a"
  evidence_refs:
    - ".agentplane/tasks/202612021448-6B1AGA/README.md"
    - ".agentplane/tasks/202612021448-6B1AGA/quality/20261202-150225204-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021448-6B1AGA/quality/20261202-150225204-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021448-6B1AGA/quality/20261202-150225204-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021448-6B1AGA/blueprint/resolved-snapshot.json"
    - "60 Calc tests, 51 shared tests, real Chromium font palette, pinned B7 font run roundtrip and static gates."
  findings:
    - "Chromium and targeted suites verify selected and caret effects, mixed font steps, background slot routing, ODS/XLSX serialization and actual worksheet painting."
commit:
  hash: "8a937505a433276a72dacbd00e3e35918ee7f22a"
  message: "🧩 6B1AGA code: connect Calc font controls to the cell edit shell"
comments:
  -
    author: "CODER"
    body: "Start: route Calc font, height, size steps and text color through the original active edit selection."
  -
    author: "CODER"
    body: "Verified: 60 Calc and 51 shared targeted cases, Chromium select and palette smoke, and scoped native resource and dependency checks."
events:
  -
    type: "status"
    at: "2026-12-02T14:48:38.542Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: route Calc font, height, size steps and text color through the original active edit selection."
  -
    type: "verify"
    at: "2026-12-02T15:02:24.465Z"
    author: "CODER"
    state: "ok"
    note: "60 focused Calc tests, 51 shared native font and EditEngine tests, Chromium toolbar and palette smoke, typed/selected/script behavior, pinned ODS and XLSX checks and Office static gates passed."
  -
    type: "status"
    at: "2026-12-02T15:03:27.465Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 60 Calc and 51 shared targeted cases, Chromium select and palette smoke, and scoped native resource and dependency checks."
doc_version: 3
doc_updated_at: "2026-12-02T15:03:27.466Z"
doc_updated_by: "CODER"
description: "Route existing font family, font height, grow and shrink and text foreground color to Calc EditEngine selections. Retain script and metric rules, recent color, native size steps and render the direct text properties in the edit control and worksheet."
sections:
  Summary: |-
    Connect Calc font family, size and text color to active cell editing

    Route existing font family, font height, grow and shrink and text foreground color to Calc EditEngine selections. Retain script and metric rules, recent color, native size steps and render the direct text properties in the edit control and worksheet.
  Scope: |-
    - In scope: Route existing font family, font height, grow and shrink and text foreground color to Calc EditEngine selections. Retain script and metric rules, recent color, native size steps and render the direct text properties in the edit control and worksheet.
    - Out of scope: unrelated refactors not required for "Connect Calc font family, size and text color to active cell editing".
  Plan: |-
    1. Route the existing text family, size, foreground color and grow/shrink slots to active EditEngine selection state and original typed attributes.
    2. Use the pinned size resource and EditEngine word/portion ownership for size steps, preserve script and unit conversions, and project direct font family, height and color through the native browser editor and worksheet.
    3. Verify script sets, selected and caret state, different-size portion steps, recent text color, uniform promotion, Undo and ODS/XLSX witnesses with focused tests, then close through AgentPlane.
  Verify Steps: "Run focused Calc font family/size/step/color, cell edit and rich text filter tests plus affected native EditEngine/font resource tests. Confirm mixed/selected and caret state, per-script family, converted size, native steps, recent text color, cell-background routing and inherited/reset values, commit/Cancel, worksheet/direct preview and native serialization witnesses. Run Office typecheck, scoped lint, format and JSDoc, source provenance, Calc/shared inventory, resource, module boundary, file-size and policy routing checks. No full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T15:02:24.465Z — VERIFY — ok

    By: CODER

    Note: 60 focused Calc tests, 51 shared native font and EditEngine tests, Chromium toolbar and palette smoke, typed/selected/script behavior, pinned ODS and XLSX checks and Office static gates passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T15:02:23.781Z, excerpt_hash=sha256:81b070b512a9767a93cc73b33ad986d22923346cf965efbffcc8037c8ab227b9

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021448-6B1AGA/blueprint/resolved-snapshot.json
    - old_digest: 8d7d5dbb13fea1fa4a86e8ea8f4725ed289b12315c56ba57cbe818506f78868a
    - current_digest: 8d7d5dbb13fea1fa4a86e8ea8f4725ed289b12315c56ba57cbe818506f78868a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021448-6B1AGA

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021448-6B1AGA
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert this task implementation and verification commits. Existing workbook model and stored font/color formats need no migration."
  Findings: |-
    Calc uses the active EditEngine selection for font family, height, Grow, Shrink and text foreground. The source-selected script mask controls family; explicit size writes all three script values in the actual edit pool metric. The foreground command consumes the typed or recent native color item; the worksheet background command remains a cell slot. Native CSS family, height and foreground flow from rich portions into both edit and cell paint, with automatic foreground using the original cell contrast owner. The shared size step uses the native font size resource and dictionary word selection. Laid-out text uses EditEngine portion boundaries; the unformatted browser edit uses the underlying character-item boundaries while leaving font drawing to the browser. CALC-955 records the pinned percentage fallback discontinuity at the top of the standard table.

    Verification evidence

    - Command: from apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 src/sc/browser/presentation/calc-edit-font.test.tsx src/sc/browser/presentation/calc-font-family.test.tsx src/sc/browser/presentation/calc-font-size.test.tsx src/sc/browser/presentation/calc-font-step.test.tsx src/sc/browser/presentation/calc-color.test.tsx src/sc/browser/presentation/calc-edit-emphasis.test.tsx src/sc/browser/presentation/calc-escapement.test.tsx src/sc/browser/presentation/calc-input-mode.test.tsx src/sc/source/filter/xml/ods-rich-text-fields.test.ts src/sc/source/filter/oox/excelfilter.test.ts`.
    - Result: pass, 60 tests across 10 focused Calc suites on final source. The new suite ports B7 from testRichTextExportODS, exercises actual toolbar commands and ODS from formatted selection, and keeps font steps, recent color and background routing in focused coverage.
    - Command: same Vitest configuration and worker limits, `--project shared src/svtools/source/control/native-font-size.test.ts src/editeng/source/items/native-font-height.test.ts src/editeng/source/items/native-font-height-transport.test.ts src/editeng/source/items/native-script-set-item.test.ts src/editeng/source/editeng/native-engine-object.test.ts`.
    - Result: pass, 51 tests across five native font and EditEngine suites. No full suite was run.
    - Command: Playwright Chromium against `npm run dev -w @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort` at the local Calc workspace.
    - Result: pass. Font Name, Font Size and the actual foreground palette changed the selected bc fragment of abcd to Liberation Mono, 18 pt (24 CSS px) and rgb(255, 0, 0). The same result was visible before and after accepting the input.
    - Command: scoped ESLint, Prettier and JSDoc; Office typecheck; scoped pinned provenance and runtime semantics; Calc and shared inventory; Calc resources; module boundary, file size, policy routing, doctor, and staged diff checks.
    - Result: pass. 19 authored modules and tests, 15 pinned/runtime ownership records, and Calc resource consistency. AgentPlane doctor remained OK with the existing managed shim readiness warning.
id_source: "generated"
---
## Summary

Connect Calc font family, size and text color to active cell editing

Route existing font family, font height, grow and shrink and text foreground color to Calc EditEngine selections. Retain script and metric rules, recent color, native size steps and render the direct text properties in the edit control and worksheet.

## Scope

- In scope: Route existing font family, font height, grow and shrink and text foreground color to Calc EditEngine selections. Retain script and metric rules, recent color, native size steps and render the direct text properties in the edit control and worksheet.
- Out of scope: unrelated refactors not required for "Connect Calc font family, size and text color to active cell editing".

## Plan

1. Route the existing text family, size, foreground color and grow/shrink slots to active EditEngine selection state and original typed attributes.
2. Use the pinned size resource and EditEngine word/portion ownership for size steps, preserve script and unit conversions, and project direct font family, height and color through the native browser editor and worksheet.
3. Verify script sets, selected and caret state, different-size portion steps, recent text color, uniform promotion, Undo and ODS/XLSX witnesses with focused tests, then close through AgentPlane.

## Verify Steps

Run focused Calc font family/size/step/color, cell edit and rich text filter tests plus affected native EditEngine/font resource tests. Confirm mixed/selected and caret state, per-script family, converted size, native steps, recent text color, cell-background routing and inherited/reset values, commit/Cancel, worksheet/direct preview and native serialization witnesses. Run Office typecheck, scoped lint, format and JSDoc, source provenance, Calc/shared inventory, resource, module boundary, file-size and policy routing checks. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T15:02:24.465Z — VERIFY — ok

By: CODER

Note: 60 focused Calc tests, 51 shared native font and EditEngine tests, Chromium toolbar and palette smoke, typed/selected/script behavior, pinned ODS and XLSX checks and Office static gates passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T15:02:23.781Z, excerpt_hash=sha256:81b070b512a9767a93cc73b33ad986d22923346cf965efbffcc8037c8ab227b9

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021448-6B1AGA/blueprint/resolved-snapshot.json
- old_digest: 8d7d5dbb13fea1fa4a86e8ea8f4725ed289b12315c56ba57cbe818506f78868a
- current_digest: 8d7d5dbb13fea1fa4a86e8ea8f4725ed289b12315c56ba57cbe818506f78868a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021448-6B1AGA

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021448-6B1AGA
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert this task implementation and verification commits. Existing workbook model and stored font/color formats need no migration.

## Findings

Calc uses the active EditEngine selection for font family, height, Grow, Shrink and text foreground. The source-selected script mask controls family; explicit size writes all three script values in the actual edit pool metric. The foreground command consumes the typed or recent native color item; the worksheet background command remains a cell slot. Native CSS family, height and foreground flow from rich portions into both edit and cell paint, with automatic foreground using the original cell contrast owner. The shared size step uses the native font size resource and dictionary word selection. Laid-out text uses EditEngine portion boundaries; the unformatted browser edit uses the underlying character-item boundaries while leaving font drawing to the browser. CALC-955 records the pinned percentage fallback discontinuity at the top of the standard table.

Verification evidence

- Command: from apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 src/sc/browser/presentation/calc-edit-font.test.tsx src/sc/browser/presentation/calc-font-family.test.tsx src/sc/browser/presentation/calc-font-size.test.tsx src/sc/browser/presentation/calc-font-step.test.tsx src/sc/browser/presentation/calc-color.test.tsx src/sc/browser/presentation/calc-edit-emphasis.test.tsx src/sc/browser/presentation/calc-escapement.test.tsx src/sc/browser/presentation/calc-input-mode.test.tsx src/sc/source/filter/xml/ods-rich-text-fields.test.ts src/sc/source/filter/oox/excelfilter.test.ts`.
- Result: pass, 60 tests across 10 focused Calc suites on final source. The new suite ports B7 from testRichTextExportODS, exercises actual toolbar commands and ODS from formatted selection, and keeps font steps, recent color and background routing in focused coverage.
- Command: same Vitest configuration and worker limits, `--project shared src/svtools/source/control/native-font-size.test.ts src/editeng/source/items/native-font-height.test.ts src/editeng/source/items/native-font-height-transport.test.ts src/editeng/source/items/native-script-set-item.test.ts src/editeng/source/editeng/native-engine-object.test.ts`.
- Result: pass, 51 tests across five native font and EditEngine suites. No full suite was run.
- Command: Playwright Chromium against `npm run dev -w @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort` at the local Calc workspace.
- Result: pass. Font Name, Font Size and the actual foreground palette changed the selected bc fragment of abcd to Liberation Mono, 18 pt (24 CSS px) and rgb(255, 0, 0). The same result was visible before and after accepting the input.
- Command: scoped ESLint, Prettier and JSDoc; Office typecheck; scoped pinned provenance and runtime semantics; Calc and shared inventory; Calc resources; module boundary, file size, policy routing, doctor, and staged diff checks.
- Result: pass. 19 authored modules and tests, 15 pinned/runtime ownership records, and Calc resource consistency. AgentPlane doctor remained OK with the existing managed shim readiness warning.
