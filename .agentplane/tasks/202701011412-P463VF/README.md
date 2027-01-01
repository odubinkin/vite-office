---
id: "202701011412-P463VF"
title: "Audit Calc header context menus during cell input"
result_summary: "preserve Calc header menu scroll and restore grid travel"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T14:13:24.928Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T14:19:08.437Z"
  updated_by: "CODER"
  note: "Passed 48 targeted Calc units and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T14:19:08.977Z"
  updated_by: "EVALUATOR"
  note: "preserve Calc header menu scroll and restore grid travel"
  evaluated_sha: "c6b7168ecef78b761480033baeccdb0bd3b22148"
  blueprint_digest: "14236137237738cfd55e897819e00a9424f50bb420ceaef30e879b50e97a68e8"
  evidence_refs:
    - ".agentplane/tasks/202701011412-P463VF/README.md"
    - ".agentplane/tasks/202701011412-P463VF/quality/20270101-141908977-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011412-P463VF/quality/20270101-141908977-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011412-P463VF/quality/20270101-141908977-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011412-P463VF/blueprint/resolved-snapshot.json"
    - "c6b7168ecef78b761480033baeccdb0bd3b22148"
  findings:
    - "Passed 48 targeted Calc units and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
commit:
  hash: "c6b7168ecef78b761480033baeccdb0bd3b22148"
  message: "🐛 P463VF code: preserve Calc header menu scroll and restore grid travel"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce right-click targeting on scrolled axes, align header menu selection and cursor with native MarkRange and verify subsequent travel and edit commitment."
  -
    author: "CODER"
    body: "Verified: Passed 48 targeted Calc units and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T14:13:25.291Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce right-click targeting on scrolled axes, align header menu selection and cursor with native MarkRange and verify subsequent travel and edit commitment."
  -
    type: "verify"
    at: "2027-01-01T14:19:08.437Z"
    author: "CODER"
    state: "ok"
    note: "Passed 48 targeted Calc units and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  -
    type: "status"
    at: "2027-01-01T14:20:00.316Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 48 targeted Calc units and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T14:20:00.317Z"
doc_updated_by: "CODER"
description: "Compare existing row and column header context menus during editing with pinned header control. Correct proven selection and edit lifetime differences."
sections:
  Summary: |-
    Audit Calc header context menus during cell input

    Compare existing row and column header context menus during editing with pinned header control. Correct proven selection and edit lifetime differences.
  Scope: "Calc row and column header context selection, including edits, retained marks and scrolled axes."
  Plan: "Reproduce right-click targeting on scrolled axes, align header menu selection and cursor with native MarkRange and verify subsequent travel and edit commitment."
  Verify Steps: "Check pinned ScHeaderControl::Command, MarkRange and selection handling. Focused Calc Chrome and unit tests, scoped TypeScript, lint, formatting, build and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T14:19:08.437Z — VERIFY — ok

    By: CODER

    Note: Passed 48 targeted Calc units and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:19:07.760Z, excerpt_hash=sha256:b3d21742bc9c5413ea5a94b2981d5ece77b086c79c797c58a8e113238e982cdc

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011412-P463VF/blueprint/resolved-snapshot.json
    - old_digest: 14236137237738cfd55e897819e00a9424f50bb420ceaef30e879b50e97a68e8
    - current_digest: 14236137237738cfd55e897819e00a9424f50bb420ceaef30e879b50e97a68e8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011412-P463VF

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011412-P463VF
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
    Scope: Compare pinned ScHeaderControl::Command and ScTabView::MarkRange with mounted Chrome. No desktop executable comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.P463VF.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.P463VF.config.ts --project calc --workers=1 --timeout=35000 calc/header-gestures.spec.ts -g "Calc header menu"
    Result: two failures for scrolled headers. The menu lost grid focus and did not use the sheet origin for arrow travel. Restoring the origin alone caused perpendicular scroll resets. Aligned just the header axis on cursor update.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx && node_modules/.bin/prettier --check apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx
    Command: cd apps/office && npm run test:calc -- calc-row-edit.test.tsx calc-column-edit.test.tsx calc-pointer-selection.test.tsx calc-cell-selection.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.P463VF.config.ts --project calc --workers=1 --timeout=35000 calc/header-gestures.spec.ts calc/interrupted-tracking.spec.ts calc/cell-selection.spec.ts calc/xlsx-frozen-grid.spec.ts -g "Calc header menu|Calc stops resizing before|Calc merged context|Calc selects fixed headers|Calc row and column selection|Calc frozen corner retains"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.P463VF.config.ts --project calc --workers=1 --timeout=35000 calc/header-gestures.spec.ts -g "Calc header menu via keyboard"
    Result: pass. Evidence: 48 unit tests and 13 Chrome scenarios plus 2 keyboard cases passed. Both axes retain scroll and resume movement from the sheet edge. Input on intersecting marks commits without replacing the selection. Removed temporary config.
id_source: "generated"
---
## Summary

Audit Calc header context menus during cell input

Compare existing row and column header context menus during editing with pinned header control. Correct proven selection and edit lifetime differences.

## Scope

Calc row and column header context selection, including edits, retained marks and scrolled axes.

## Plan

Reproduce right-click targeting on scrolled axes, align header menu selection and cursor with native MarkRange and verify subsequent travel and edit commitment.

## Verify Steps

Check pinned ScHeaderControl::Command, MarkRange and selection handling. Focused Calc Chrome and unit tests, scoped TypeScript, lint, formatting, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T14:19:08.437Z — VERIFY — ok

By: CODER

Note: Passed 48 targeted Calc units and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:19:07.760Z, excerpt_hash=sha256:b3d21742bc9c5413ea5a94b2981d5ece77b086c79c797c58a8e113238e982cdc

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011412-P463VF/blueprint/resolved-snapshot.json
- old_digest: 14236137237738cfd55e897819e00a9424f50bb420ceaef30e879b50e97a68e8
- current_digest: 14236137237738cfd55e897819e00a9424f50bb420ceaef30e879b50e97a68e8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011412-P463VF

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011412-P463VF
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

Scope: Compare pinned ScHeaderControl::Command and ScTabView::MarkRange with mounted Chrome. No desktop executable comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.P463VF.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.P463VF.config.ts --project calc --workers=1 --timeout=35000 calc/header-gestures.spec.ts -g "Calc header menu"
Result: two failures for scrolled headers. The menu lost grid focus and did not use the sheet origin for arrow travel. Restoring the origin alone caused perpendicular scroll resets. Aligned just the header axis on cursor update.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx && node_modules/.bin/prettier --check apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx
Command: cd apps/office && npm run test:calc -- calc-row-edit.test.tsx calc-column-edit.test.tsx calc-pointer-selection.test.tsx calc-cell-selection.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.P463VF.config.ts --project calc --workers=1 --timeout=35000 calc/header-gestures.spec.ts calc/interrupted-tracking.spec.ts calc/cell-selection.spec.ts calc/xlsx-frozen-grid.spec.ts -g "Calc header menu|Calc stops resizing before|Calc merged context|Calc selects fixed headers|Calc row and column selection|Calc frozen corner retains"
Command: node_modules/.bin/playwright test --config apps/office/playwright.P463VF.config.ts --project calc --workers=1 --timeout=35000 calc/header-gestures.spec.ts -g "Calc header menu via keyboard"
Result: pass. Evidence: 48 unit tests and 13 Chrome scenarios plus 2 keyboard cases passed. Both axes retain scroll and resume movement from the sheet edge. Input on intersecting marks commits without replacing the selection. Removed temporary config.
