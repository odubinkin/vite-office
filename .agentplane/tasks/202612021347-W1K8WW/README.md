---
id: "202612021347-W1K8WW"
title: "Connect Calc cell rich text escapement editing and display"
result_summary: "Connected Calc superscript and subscript to the cell edit shell, native rich input, worksheet painting and document history."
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
  updated_at: "2026-12-02T13:48:08.423Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T14:19:22.522Z"
  updated_by: "CODER"
  note: "87 focused tests across 11 Calc suites, Chromium entry and keyboard smoke, final edit regression replay, Office static checks, pinned module evidence, Calc and shared registries, and Calc resources passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T14:19:24.610Z"
  updated_by: "EVALUATOR"
  note: "The Calc cell edit lifecycle, two native escapement slots and the browser rendering use the existing pooled EditEngine attributes."
  evaluated_sha: "2d72d6976f736580df025c20d17470c90af83a63"
  blueprint_digest: "7a99397be951180d4e84a12bd24cbc2ff53e4f5e8750c3c8c354c12f7a860d0f"
  evidence_refs:
    - ".agentplane/tasks/202612021347-W1K8WW/README.md"
    - ".agentplane/tasks/202612021347-W1K8WW/quality/20261202-141924610-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021347-W1K8WW/quality/20261202-141924610-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021347-W1K8WW/quality/20261202-141924610-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021347-W1K8WW/blueprint/resolved-snapshot.json"
    - "87 focused scenarios in 11 suites and real Chromium selection and text rendering."
  findings:
    - "Mounted tests and Chromium exercise live selection, caret entry, commit, history, signed input admission and Cancel; existing rich-text filters and current static gates pass."
commit:
  hash: "2d72d6976f736580df025c20d17470c90af83a63"
  message: "🧩 W1K8WW code: connect Calc cell escapement editing and display"
comments:
  -
    author: "CODER"
    body: "Start: connect the Calc cell input and worksheet display to native EditEngine escapement attributes and edit-shell commands."
  -
    author: "CODER"
    body: "Verified: 87 tests in 11 focused Calc suites, real Chromium editing smoke, and the Office, resource and registry checks."
events:
  -
    type: "status"
    at: "2026-12-02T13:48:09.054Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the Calc cell input and worksheet display to native EditEngine escapement attributes and edit-shell commands."
  -
    type: "verify"
    at: "2026-12-02T14:19:22.522Z"
    author: "CODER"
    state: "ok"
    note: "87 focused tests across 11 Calc suites, Chromium entry and keyboard smoke, final edit regression replay, Office static checks, pinned module evidence, Calc and shared registries, and Calc resources passed."
  -
    type: "status"
    at: "2026-12-02T14:20:47.256Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 87 tests in 11 focused Calc suites, real Chromium editing smoke, and the Office, resource and registry checks."
doc_version: 3
doc_updated_at: "2026-12-02T14:20:47.257Z"
doc_updated_by: "CODER"
description: "Connect native Calc edit-shell superscript and subscript commands to EditEngine selections and the existing cell-input lifecycle, keeping native rich cell formatting through commit, undo, and worksheet presentation."
sections:
  Summary: |-
    Connect Calc cell rich text escapement editing and display

    Connect native Calc edit-shell superscript and subscript commands to EditEngine selections and the existing cell-input lifecycle, keeping native rich cell formatting through commit, undo, and worksheet presentation.
  Scope: |-
    - In scope: Connect native Calc edit-shell superscript and subscript commands to EditEngine selections and the existing cell-input lifecycle, keeping native rich cell formatting through commit, undo, and worksheet presentation.
    - Out of scope: unrelated refactors not required for "Connect Calc cell rich text escapement editing and display".
  Plan: |-
    1. Trace source edit shell, EditEngine, input and grid behavior. Connect Calc input formatting and the native rich cell write through existing owners, preserving draft selection, imported runs, validation, undo, and formula admission.
    2. Connect the native SuperScript/SubScript states and commands, and render original escapement proportions and offsets from rich spans in the worksheet and active cell edit.
    3. Verify Calc cell edit, presentation, ODF/XLSX witnesses and static provenance gates, then close through Graphify.
  Verify Steps: "Run focused Calc workbench, input modes, rich edit and grid presentation, cell/history/validation, and native ODS/XLSX rich text suites using a single worker. Verify mode-bound commands, selected and collapsed caret formatting, mutually exclusive toggle states, preservation of imported attributes, commit/cancel/undo, formula paths, and unchanged native export witnesses. Run Office typecheck, scoped lint, format, JSDoc, pinned provenance/runtime semantics, Calc/shared inventory and resource checks, module boundaries, file size, and policy routing. No full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T14:19:22.522Z — VERIFY — ok

    By: CODER

    Note: 87 focused tests across 11 Calc suites, Chromium entry and keyboard smoke, final edit regression replay, Office static checks, pinned module evidence, Calc and shared registries, and Calc resources passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T14:19:20.070Z, excerpt_hash=sha256:4faddb7edaa9dc641fbe7db752d822df14ff97112ddcebf21d1faa55c71f7538

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021347-W1K8WW/blueprint/resolved-snapshot.json
    - old_digest: 7a99397be951180d4e84a12bd24cbc2ff53e4f5e8750c3c8c354c12f7a860d0f
    - current_digest: 7a99397be951180d4e84a12bd24cbc2ff53e4f5e8750c3c8c354c12f7a860d0f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021347-W1K8WW

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021347-W1K8WW
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert only the scoped implementation commit to remove the Calc edit binding, command registration, rich edit persistence and presentation together. No document schema migration."
  Findings: |-
    Calc cell edit shell superscript and subscript use the current cell input selection, the existing EditEngine escapement item and unchanged native automatic defaults. EditEngine owns displayed and typed run attributes. Non-formula rich input reaches the original Calc rich-cell write and ScUndoEnterData with pooled snapshots. Cancel drops the draft. The browser grid and live cell edit render the stored proportions and displacement using the pinned SvxFont no-device fallback. The formula input line is the existing plain native browser control and shares the actual draft.

    The original testRichTextExportODS escapement portion assertions are already ported in ods-rich-text-fields.test.ts and were rerun. The mounted tests cover menu and keyboard commands, caret insertions, preserving imported weight, checked state, formula admission, the signed-number distinction, quote prefix coordinates, Cancel, commit, Undo and Redo. Documented the pinned signed-number input behavior in CALC-953. Browser smoke exposed asynchronous selectionchange delivery for an immediate key chord; the edit handler now reads its DOM selection synchronously before dispatch.

    Verification evidence

    - Command: from apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 src/sc/browser/presentation/calc-escapement.test.tsx src/sc/browser/presentation/calc-workbench.test.tsx src/sc/browser/presentation/calc-input-mode.test.tsx src/sc/browser/controller/calc-view-controller.test.ts src/sc/browser/controller/calc-input-modification.test.ts src/sc/browser/presentation/calc-validity-dialog.test.tsx src/sc/browser/controller/formula-pointing.test.ts src/sc/browser/presentation/calc-cell-clipboard.test.tsx src/sc/source/filter/xml/ods-rich-text-fields.test.ts src/sc/source/filter/oox/excelfilter.test.ts src/sc/source/filter/excel/xlstyle.test.ts`.
    - Result: pass, 87 tests across 11 focused Calc suites. The literal-entry prefix adjustment also passed a separate replay of calc-escapement.test.tsx on final source with 3 passing scenarios. Full suites were not run.
    - Command: Playwright Chromium against `npm run dev -w @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`, opening the local /calc workspace.
    - Result: pass. The menu retained the selected 2 and edit focus. Insertion after subscript 2 created the displayed H23O with 23 shifted -1.06667px. Ctrl+Shift+P on a fresh selection raised 2 by 4.4px; Meta+A selected the entire cell edit and Escape preserved the original committed subscript. Browser measurements are scoped to the platform Liberation Sans default.
    - Command: Office typecheck, scoped ESLint and Prettier, `node output/calc-next/W1K8WW-jsdoc.mjs`, `node_modules/.bin/tsx output/calc-next/W1K8WW-provenance.ts`, `node_modules/.bin/tsx output/calc-next/W1K8WW-semantics.ts`, Calc/shared inventory, module boundaries, file-size, Calc resources, `ap doctor`, policy routing and cached diff whitespace checks.
    - Result: pass. 20 authored files and 19 provenance modules were checked. AgentPlane doctor completed with zero errors and an existing managed shim readiness warning unrelated to the Calc feature.
id_source: "generated"
---
## Summary

Connect Calc cell rich text escapement editing and display

Connect native Calc edit-shell superscript and subscript commands to EditEngine selections and the existing cell-input lifecycle, keeping native rich cell formatting through commit, undo, and worksheet presentation.

## Scope

- In scope: Connect native Calc edit-shell superscript and subscript commands to EditEngine selections and the existing cell-input lifecycle, keeping native rich cell formatting through commit, undo, and worksheet presentation.
- Out of scope: unrelated refactors not required for "Connect Calc cell rich text escapement editing and display".

## Plan

1. Trace source edit shell, EditEngine, input and grid behavior. Connect Calc input formatting and the native rich cell write through existing owners, preserving draft selection, imported runs, validation, undo, and formula admission.
2. Connect the native SuperScript/SubScript states and commands, and render original escapement proportions and offsets from rich spans in the worksheet and active cell edit.
3. Verify Calc cell edit, presentation, ODF/XLSX witnesses and static provenance gates, then close through Graphify.

## Verify Steps

Run focused Calc workbench, input modes, rich edit and grid presentation, cell/history/validation, and native ODS/XLSX rich text suites using a single worker. Verify mode-bound commands, selected and collapsed caret formatting, mutually exclusive toggle states, preservation of imported attributes, commit/cancel/undo, formula paths, and unchanged native export witnesses. Run Office typecheck, scoped lint, format, JSDoc, pinned provenance/runtime semantics, Calc/shared inventory and resource checks, module boundaries, file size, and policy routing. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T14:19:22.522Z — VERIFY — ok

By: CODER

Note: 87 focused tests across 11 Calc suites, Chromium entry and keyboard smoke, final edit regression replay, Office static checks, pinned module evidence, Calc and shared registries, and Calc resources passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T14:19:20.070Z, excerpt_hash=sha256:4faddb7edaa9dc641fbe7db752d822df14ff97112ddcebf21d1faa55c71f7538

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021347-W1K8WW/blueprint/resolved-snapshot.json
- old_digest: 7a99397be951180d4e84a12bd24cbc2ff53e4f5e8750c3c8c354c12f7a860d0f
- current_digest: 7a99397be951180d4e84a12bd24cbc2ff53e4f5e8750c3c8c354c12f7a860d0f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021347-W1K8WW

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021347-W1K8WW
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert only the scoped implementation commit to remove the Calc edit binding, command registration, rich edit persistence and presentation together. No document schema migration.

## Findings

Calc cell edit shell superscript and subscript use the current cell input selection, the existing EditEngine escapement item and unchanged native automatic defaults. EditEngine owns displayed and typed run attributes. Non-formula rich input reaches the original Calc rich-cell write and ScUndoEnterData with pooled snapshots. Cancel drops the draft. The browser grid and live cell edit render the stored proportions and displacement using the pinned SvxFont no-device fallback. The formula input line is the existing plain native browser control and shares the actual draft.

The original testRichTextExportODS escapement portion assertions are already ported in ods-rich-text-fields.test.ts and were rerun. The mounted tests cover menu and keyboard commands, caret insertions, preserving imported weight, checked state, formula admission, the signed-number distinction, quote prefix coordinates, Cancel, commit, Undo and Redo. Documented the pinned signed-number input behavior in CALC-953. Browser smoke exposed asynchronous selectionchange delivery for an immediate key chord; the edit handler now reads its DOM selection synchronously before dispatch.

Verification evidence

- Command: from apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 src/sc/browser/presentation/calc-escapement.test.tsx src/sc/browser/presentation/calc-workbench.test.tsx src/sc/browser/presentation/calc-input-mode.test.tsx src/sc/browser/controller/calc-view-controller.test.ts src/sc/browser/controller/calc-input-modification.test.ts src/sc/browser/presentation/calc-validity-dialog.test.tsx src/sc/browser/controller/formula-pointing.test.ts src/sc/browser/presentation/calc-cell-clipboard.test.tsx src/sc/source/filter/xml/ods-rich-text-fields.test.ts src/sc/source/filter/oox/excelfilter.test.ts src/sc/source/filter/excel/xlstyle.test.ts`.
- Result: pass, 87 tests across 11 focused Calc suites. The literal-entry prefix adjustment also passed a separate replay of calc-escapement.test.tsx on final source with 3 passing scenarios. Full suites were not run.
- Command: Playwright Chromium against `npm run dev -w @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`, opening the local /calc workspace.
- Result: pass. The menu retained the selected 2 and edit focus. Insertion after subscript 2 created the displayed H23O with 23 shifted -1.06667px. Ctrl+Shift+P on a fresh selection raised 2 by 4.4px; Meta+A selected the entire cell edit and Escape preserved the original committed subscript. Browser measurements are scoped to the platform Liberation Sans default.
- Command: Office typecheck, scoped ESLint and Prettier, `node output/calc-next/W1K8WW-jsdoc.mjs`, `node_modules/.bin/tsx output/calc-next/W1K8WW-provenance.ts`, `node_modules/.bin/tsx output/calc-next/W1K8WW-semantics.ts`, Calc/shared inventory, module boundaries, file-size, Calc resources, `ap doctor`, policy routing and cached diff whitespace checks.
- Result: pass. 20 authored files and 19 provenance modules were checked. AgentPlane doctor completed with zero errors and an existing managed shim readiness warning unrelated to the Calc feature.
