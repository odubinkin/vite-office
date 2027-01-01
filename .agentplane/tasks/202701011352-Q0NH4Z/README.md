---
id: "202701011352-Q0NH4Z"
title: "Audit Calc arrow movement after mouse range selection"
result_summary: "let Calc merged cells receive pointer events through lower rows"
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
  updated_at: "2027-01-01T13:52:44.065Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T13:56:35.970Z"
  updated_by: "CODER"
  note: "Passed 67 targeted Calc unit tests and 15 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T13:56:36.508Z"
  updated_by: "EVALUATOR"
  note: "let Calc merged cells receive pointer events through lower rows"
  evaluated_sha: "0df24e30b0d2763e263dd710e2e1323120afe114"
  blueprint_digest: "e7eb8197e4dcd5baa8728dd4a6b7b1f4c1688e4b74f962560d9fe751ff57ea4a"
  evidence_refs:
    - ".agentplane/tasks/202701011352-Q0NH4Z/README.md"
    - ".agentplane/tasks/202701011352-Q0NH4Z/quality/20270101-135636508-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011352-Q0NH4Z/quality/20270101-135636508-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011352-Q0NH4Z/quality/20270101-135636508-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011352-Q0NH4Z/blueprint/resolved-snapshot.json"
    - "0df24e30b0d2763e263dd710e2e1323120afe114"
  findings:
    - "Passed 67 targeted Calc unit tests and 15 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
commit:
  hash: "0df24e30b0d2763e263dd710e2e1323120afe114"
  message: "🐛 Q0NH4Z code: let Calc merged cells receive pointer events through lower rows"
comments:
  -
    author: "CODER"
    body: "Start: Verify active cell, marks and range edges after mouse and keyboard interaction, correct demonstrated differences and validate targeted cases."
  -
    author: "CODER"
    body: "Verified: Passed 67 targeted Calc unit tests and 15 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T13:52:44.431Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify active cell, marks and range edges after mouse and keyboard interaction, correct demonstrated differences and validate targeted cases."
  -
    type: "verify"
    at: "2027-01-01T13:56:35.970Z"
    author: "CODER"
    state: "ok"
    note: "Passed 67 targeted Calc unit tests and 15 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
  -
    type: "status"
    at: "2027-01-01T13:57:06.114Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 67 targeted Calc unit tests and 15 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T13:57:06.114Z"
doc_updated_by: "CODER"
description: "Verify existing mouse-selected Calc range navigation with plain and Shift arrows against pinned source. Correct demonstrated differences with focused browser tests."
sections:
  Summary: |-
    Audit Calc arrow movement after mouse range selection

    Verify existing mouse-selected Calc range navigation with plain and Shift arrows against pinned source. Correct demonstrated differences with focused browser tests.
  Scope: "Existing Calc mouse selection followed by plain and Shift arrows, including reverse drag and leading edges."
  Plan: "Verify active cell, marks and range edges after mouse and keyboard interaction, correct demonstrated differences and validate targeted cases."
  Verify Steps: "Check native select.cxx, MoveCursorRel and ExpandBlock. Target Calc Chrome, unit tests, Vite, scoped TypeScript, lint, format and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T13:56:35.970Z — VERIFY — ok

    By: CODER

    Note: Passed 67 targeted Calc unit tests and 15 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:56:35.283Z, excerpt_hash=sha256:d1da8573205121caac4f270e7c4e4aabc0349e4143c7acaa39c91f3de0668d12

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011352-Q0NH4Z/blueprint/resolved-snapshot.json
    - old_digest: e7eb8197e4dcd5baa8728dd4a6b7b1f4c1688e4b74f962560d9fe751ff57ea4a
    - current_digest: e7eb8197e4dcd5baa8728dd4a6b7b1f4c1688e4b74f962560d9fe751ff57ea4a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011352-Q0NH4Z

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011352-Q0NH4Z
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
    Scope: Existing Calc grid mouse drag and arrow navigation. Pinned select.cxx and ScViewData::GetPosFromPixel map covered positions to the merge owner. ScTabView::ExpandBlock retains the stationary cursor and MoveCursorRel steps from it. Compared with mounted Chrome, no desktop executable comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.Q0NH4Z.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Q0NH4Z.config.ts --project calc --workers=1 --timeout=35000 calc/cell-selection.spec.ts -g "Calc mouse range arrows"
    Result: 5 directions and boundary cases passed before changes.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Q0NH4Z.config.ts --project calc --workers=1 --timeout=35000 calc/cell-selection.spec.ts -g "Calc merged mouse arrows"
    Result: failed before changes. A row intercepted hover. Clicking the lower right of C3:D4 with B2 active kept B2 active.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx
    Command: cd apps/office && npm run test:calc -- calc-cell-selection.test.tsx calc-pointer-selection.test.tsx calc-cursor-commands.test.tsx pointer-selection.test.ts tabview2-protection.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Q0NH4Z.config.ts --project calc --workers=1 --timeout=35000 calc/cell-selection.spec.ts calc/xlsx-frozen-grid.spec.ts -g "Calc mouse range arrows|Calc merged mouse arrows|Calc row and column selection|Calc drag scrolling|Calc reverses Shift arrows|Calc selects fixed headers|Calc wheel moves only|Calc returns the moving pane|Calc contracts Shift arrows"
    Result: pass. Evidence: 67 Calc units and 15 Chrome cases including merged hit testing, drag from four sides, Shift reversal, scrolling and frozen panes. Build and static checks passed.
id_source: "generated"
---
## Summary

Audit Calc arrow movement after mouse range selection

Verify existing mouse-selected Calc range navigation with plain and Shift arrows against pinned source. Correct demonstrated differences with focused browser tests.

## Scope

Existing Calc mouse selection followed by plain and Shift arrows, including reverse drag and leading edges.

## Plan

Verify active cell, marks and range edges after mouse and keyboard interaction, correct demonstrated differences and validate targeted cases.

## Verify Steps

Check native select.cxx, MoveCursorRel and ExpandBlock. Target Calc Chrome, unit tests, Vite, scoped TypeScript, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T13:56:35.970Z — VERIFY — ok

By: CODER

Note: Passed 67 targeted Calc unit tests and 15 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:56:35.283Z, excerpt_hash=sha256:d1da8573205121caac4f270e7c4e4aabc0349e4143c7acaa39c91f3de0668d12

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011352-Q0NH4Z/blueprint/resolved-snapshot.json
- old_digest: e7eb8197e4dcd5baa8728dd4a6b7b1f4c1688e4b74f962560d9fe751ff57ea4a
- current_digest: e7eb8197e4dcd5baa8728dd4a6b7b1f4c1688e4b74f962560d9fe751ff57ea4a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011352-Q0NH4Z

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011352-Q0NH4Z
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

Scope: Existing Calc grid mouse drag and arrow navigation. Pinned select.cxx and ScViewData::GetPosFromPixel map covered positions to the merge owner. ScTabView::ExpandBlock retains the stationary cursor and MoveCursorRel steps from it. Compared with mounted Chrome, no desktop executable comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.Q0NH4Z.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.Q0NH4Z.config.ts --project calc --workers=1 --timeout=35000 calc/cell-selection.spec.ts -g "Calc mouse range arrows"
Result: 5 directions and boundary cases passed before changes.
Command: node_modules/.bin/playwright test --config apps/office/playwright.Q0NH4Z.config.ts --project calc --workers=1 --timeout=35000 calc/cell-selection.spec.ts -g "Calc merged mouse arrows"
Result: failed before changes. A row intercepted hover. Clicking the lower right of C3:D4 with B2 active kept B2 active.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx
Command: cd apps/office && npm run test:calc -- calc-cell-selection.test.tsx calc-pointer-selection.test.tsx calc-cursor-commands.test.tsx pointer-selection.test.ts tabview2-protection.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.Q0NH4Z.config.ts --project calc --workers=1 --timeout=35000 calc/cell-selection.spec.ts calc/xlsx-frozen-grid.spec.ts -g "Calc mouse range arrows|Calc merged mouse arrows|Calc row and column selection|Calc drag scrolling|Calc reverses Shift arrows|Calc selects fixed headers|Calc wheel moves only|Calc returns the moving pane|Calc contracts Shift arrows"
Result: pass. Evidence: 67 Calc units and 15 Chrome cases including merged hit testing, drag from four sides, Shift reversal, scrolling and frozen panes. Build and static checks passed.
