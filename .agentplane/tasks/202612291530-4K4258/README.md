---
id: "202612291530-4K4258"
title: "Align existing Calc data dialog notebooks with VCL"
result_summary: "Align Calc Sort, Subtotals and Validity dialog navigation and compact layouts"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T15:31:17.330Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T15:34:21.523Z"
  updated_by: "CODER"
  note: "Passed 36 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T15:34:22.035Z"
  updated_by: "EVALUATOR"
  note: "Align Calc Sort, Subtotals and Validity dialog navigation and compact layouts"
  evaluated_sha: "726f28d4655c4ab8e3ad7961a1a7842c925f8f38"
  blueprint_digest: "a6e38366f12748366651350c55d3de767c6ec83a2a527a31dc60f26b7b7fdc7e"
  evidence_refs:
    - ".agentplane/tasks/202612291530-4K4258/README.md"
    - ".agentplane/tasks/202612291530-4K4258/quality/20261229-153422035-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291530-4K4258/quality/20261229-153422035-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291530-4K4258/quality/20261229-153422035-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291530-4K4258/blueprint/resolved-snapshot.json"
    - "726f28d4655c4ab8e3ad7961a1a7842c925f8f38"
  findings:
    - "Passed 36 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "726f28d4655c4ab8e3ad7961a1a7842c925f8f38"
  message: "🐛 4K4258 code: Align Calc Sort, Subtotals and Validity dialog navigation and compact layouts"
comments:
  -
    author: "CODER"
    body: "Start: Audit existing Calc sort, subtotal and validation surfaces, compact layout and keyboard navigation."
  -
    author: "CODER"
    body: "Verified: Passed 36 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T15:31:17.796Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc sort, subtotal and validation surfaces, compact layout and keyboard navigation."
  -
    type: "verify"
    at: "2026-12-29T15:34:21.523Z"
    author: "CODER"
    state: "ok"
    note: "Passed 36 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T15:35:28.191Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 36 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T15:35:28.191Z"
doc_updated_by: "CODER"
description: "Audit existing Calc data dialogs including sorting for opaque surfaces, compact layouts and keyboard behavior. Repair discrepancies and verify using targeted tests."
sections:
  Summary: |-
    Align existing Calc data dialog notebooks with VCL

    Audit existing Calc data dialogs including sorting for opaque surfaces, compact layouts and keyboard behavior. Repair discrepancies and verify using targeted tests.
  Scope: |-
    - In scope: Audit existing Calc data dialogs including sorting for opaque surfaces, compact layouts and keyboard behavior. Repair discrepancies and verify using targeted tests.
    - Out of scope: unrelated refactors not required for "Align existing Calc data dialog notebooks with VCL".
  Plan: "Inspect Calc sort, subtotal and validation rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc sort, subtotal and validation dialog with shared UI and pinned VCL tab behavior.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T15:34:21.523Z — VERIFY — ok

    By: CODER

    Note: Passed 36 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T15:34:20.877Z, excerpt_hash=sha256:4ae41d8957311e7602e38e2472a25d2c5dea4f34f30847fcbbed2b7cb66f6656

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291530-4K4258/blueprint/resolved-snapshot.json
    - old_digest: a6e38366f12748366651350c55d3de767c6ec83a2a527a31dc60f26b7b7fdc7e
    - current_digest: a6e38366f12748366651350c55d3de767c6ec83a2a527a31dc60f26b7b7fdc7e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291530-4K4258

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291530-4K4258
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
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-quick-sort calc-subtotals calc-validity-dialog --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.4K4258.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc data notebook|Calc keeps Validity" --timeout=24000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScSortDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSubTotalDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScSortDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSubTotalDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScSortDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSubTotalDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx
    Result: pass
    Evidence: Chrome reproduced missing Ctrl+PageUp navigation in all three dialogs. Pinned VCL tabctrl.cxx primary modifier navigation now uses the shared notebook handler. Initial compact run showed 75 percent of the Subtotals function list in landscape, resolved with viewport-relative list sizing. Checked opaque surfaces, reachable controls, invalid sort destination, picker and tab wrap. Temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Calc Sort, Subtotals and Validity dialogs only.
id_source: "generated"
---
## Summary

Align existing Calc data dialog notebooks with VCL

Audit existing Calc data dialogs including sorting for opaque surfaces, compact layouts and keyboard behavior. Repair discrepancies and verify using targeted tests.

## Scope

- In scope: Audit existing Calc data dialogs including sorting for opaque surfaces, compact layouts and keyboard behavior. Repair discrepancies and verify using targeted tests.
- Out of scope: unrelated refactors not required for "Align existing Calc data dialog notebooks with VCL".

## Plan

Inspect Calc sort, subtotal and validation rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc sort, subtotal and validation dialog with shared UI and pinned VCL tab behavior.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T15:34:21.523Z — VERIFY — ok

By: CODER

Note: Passed 36 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T15:34:20.877Z, excerpt_hash=sha256:4ae41d8957311e7602e38e2472a25d2c5dea4f34f30847fcbbed2b7cb66f6656

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291530-4K4258/blueprint/resolved-snapshot.json
- old_digest: a6e38366f12748366651350c55d3de767c6ec83a2a527a31dc60f26b7b7fdc7e
- current_digest: a6e38366f12748366651350c55d3de767c6ec83a2a527a31dc60f26b7b7fdc7e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291530-4K4258

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291530-4K4258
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

Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-quick-sort calc-subtotals calc-validity-dialog --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.4K4258.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc data notebook|Calc keeps Validity" --timeout=24000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScSortDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSubTotalDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScSortDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSubTotalDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScSortDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSubTotalDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx
Result: pass
Evidence: Chrome reproduced missing Ctrl+PageUp navigation in all three dialogs. Pinned VCL tabctrl.cxx primary modifier navigation now uses the shared notebook handler. Initial compact run showed 75 percent of the Subtotals function list in landscape, resolved with viewport-relative list sizing. Checked opaque surfaces, reachable controls, invalid sort destination, picker and tab wrap. Temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Calc Sort, Subtotals and Validity dialogs only.
