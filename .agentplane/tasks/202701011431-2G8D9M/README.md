---
id: "202701011431-2G8D9M"
title: "Audit Calc formula reference dragging across headers and panes"
result_summary: "track Calc formula references within the captured header pane"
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
  updated_at: "2027-01-01T14:31:18.177Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T14:35:28.322Z"
  updated_by: "CODER"
  note: "Passed 41 focused Calc unit tests and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T14:35:29.597Z"
  updated_by: "EVALUATOR"
  note: "track Calc formula references within the captured header pane"
  evaluated_sha: "2ced9ea5d04c7e1a52a25a44fe741527857857fb"
  blueprint_digest: "b33d99dc49eca5553799f362b5007ec67bf0c64d26420965976e99623da9980a"
  evidence_refs:
    - ".agentplane/tasks/202701011431-2G8D9M/README.md"
    - ".agentplane/tasks/202701011431-2G8D9M/quality/20270101-143529597-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011431-2G8D9M/quality/20270101-143529597-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011431-2G8D9M/quality/20270101-143529597-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011431-2G8D9M/blueprint/resolved-snapshot.json"
    - "2ced9ea5d04c7e1a52a25a44fe741527857857fb"
  findings:
    - "Passed 41 focused Calc unit tests and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
commit:
  hash: "2ced9ea5d04c7e1a52a25a44fe741527857857fb"
  message: "🐛 2G8D9M code: track Calc formula references within the captured header pane"
comments:
  -
    author: "CODER"
    body: "Start: Compare header drag hit testing with native reference tracking, reproduce divergence, correct the browser projection and verify both axes."
  -
    author: "CODER"
    body: "Verified: Passed 41 focused Calc unit tests and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T14:31:18.560Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare header drag hit testing with native reference tracking, reproduce divergence, correct the browser projection and verify both axes."
  -
    type: "verify"
    at: "2027-01-01T14:35:28.322Z"
    author: "CODER"
    state: "ok"
    note: "Passed 41 focused Calc unit tests and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  -
    type: "status"
    at: "2027-01-01T14:36:58.655Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 41 focused Calc unit tests and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T14:36:58.655Z"
doc_updated_by: "CODER"
description: "Verify existing Calc formula header tracking, range direction and pane behavior against pinned upstream and repair observed discrepancies."
sections:
  Summary: |-
    Audit Calc formula reference dragging across headers and panes

    Verify existing Calc formula header tracking, range direction and pane behavior against pinned upstream and repair observed discrepancies.
  Scope: "Existing Calc formula reference header gestures on both axes, including reverse movement and frozen panes. No new UI or dialog changes."
  Plan: "Compare header drag hit testing with native reference tracking, reproduce divergence, correct the browser projection and verify both axes."
  Verify Steps: "Trace ScHeaderControl::MouseMove and GetMousePos, then run targeted Calc unit and Chrome scenarios, scoped TS, lint, format, build and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T14:35:28.322Z — VERIFY — ok

    By: CODER

    Note: Passed 41 focused Calc unit tests and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:35:26.838Z, excerpt_hash=sha256:b9017e92718e292b32c31038a44609fe61784dee36c397f3d54d58336b64a79d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011431-2G8D9M/blueprint/resolved-snapshot.json
    - old_digest: b33d99dc49eca5553799f362b5007ec67bf0c64d26420965976e99623da9980a
    - current_digest: b33d99dc49eca5553799f362b5007ec67bf0c64d26420965976e99623da9980a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011431-2G8D9M

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011431-2G8D9M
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
    Scope: Compare pinned ScHeaderControl::GetMousePos, MouseButtonDown and MouseMove in hdrcont.cxx with mounted Chrome. No desktop executable comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.2G8D9M.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.2G8D9M.config.ts --project calc --workers=1 --timeout=35000 calc/formula-pointing.spec.ts -g "Calc header reference"
    Result: both axes ignored the five-pixel border and dragging back across the frozen divider selected through A or row 1 instead of stopping at C or row 3.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-grid-axis.ts && node_modules/.bin/prettier --check apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-grid-axis.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-grid-axis.ts
    Command: cd apps/office && npm run test:calc -- calc-selection-mode.test.tsx reference-input.test.ts mouse-block.test.ts calc-pointer-selection.test.tsx calc-cell-selection.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.2G8D9M.config.ts --project calc --workers=1 --timeout=35000 calc/formula-pointing.spec.ts calc/header-gestures.spec.ts calc/xlsx-frozen-grid.spec.ts -g "Calc formula headers|points formula references and cell/header|Calc clips formula references|Calc header reference|Calc includes the last RTL|Calc selects fixed headers|Calc scrolls a dragged formula|Calc follows the formula"
    Result: pass. 41 unit tests and 12 Chrome cases, including LTR and RTL columns, rows, frozen headers and merged formula references. Tracking follows the captured header without repeating selection-engine scrolling. Removed temporary config.
id_source: "generated"
---
## Summary

Audit Calc formula reference dragging across headers and panes

Verify existing Calc formula header tracking, range direction and pane behavior against pinned upstream and repair observed discrepancies.

## Scope

Existing Calc formula reference header gestures on both axes, including reverse movement and frozen panes. No new UI or dialog changes.

## Plan

Compare header drag hit testing with native reference tracking, reproduce divergence, correct the browser projection and verify both axes.

## Verify Steps

Trace ScHeaderControl::MouseMove and GetMousePos, then run targeted Calc unit and Chrome scenarios, scoped TS, lint, format, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T14:35:28.322Z — VERIFY — ok

By: CODER

Note: Passed 41 focused Calc unit tests and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:35:26.838Z, excerpt_hash=sha256:b9017e92718e292b32c31038a44609fe61784dee36c397f3d54d58336b64a79d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011431-2G8D9M/blueprint/resolved-snapshot.json
- old_digest: b33d99dc49eca5553799f362b5007ec67bf0c64d26420965976e99623da9980a
- current_digest: b33d99dc49eca5553799f362b5007ec67bf0c64d26420965976e99623da9980a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011431-2G8D9M

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011431-2G8D9M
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

Scope: Compare pinned ScHeaderControl::GetMousePos, MouseButtonDown and MouseMove in hdrcont.cxx with mounted Chrome. No desktop executable comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.2G8D9M.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.2G8D9M.config.ts --project calc --workers=1 --timeout=35000 calc/formula-pointing.spec.ts -g "Calc header reference"
Result: both axes ignored the five-pixel border and dragging back across the frozen divider selected through A or row 1 instead of stopping at C or row 3.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-grid-axis.ts && node_modules/.bin/prettier --check apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-grid-axis.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-grid-axis.ts
Command: cd apps/office && npm run test:calc -- calc-selection-mode.test.tsx reference-input.test.ts mouse-block.test.ts calc-pointer-selection.test.tsx calc-cell-selection.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.2G8D9M.config.ts --project calc --workers=1 --timeout=35000 calc/formula-pointing.spec.ts calc/header-gestures.spec.ts calc/xlsx-frozen-grid.spec.ts -g "Calc formula headers|points formula references and cell/header|Calc clips formula references|Calc header reference|Calc includes the last RTL|Calc selects fixed headers|Calc scrolls a dragged formula|Calc follows the formula"
Result: pass. 41 unit tests and 12 Chrome cases, including LTR and RTL columns, rows, frozen headers and merged formula references. Tracking follows the captured header without repeating selection-engine scrolling. Removed temporary config.
