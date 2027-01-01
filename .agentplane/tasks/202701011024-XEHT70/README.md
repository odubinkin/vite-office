---
id: "202701011024-XEHT70"
title: "Verify Calc block jumps across hidden data in the grid"
result_summary: "Keep the last Calc row visible on reverse selection jumps"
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
  updated_at: "2027-01-01T10:24:23.996Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T10:27:58.770Z"
  updated_by: "CODER"
  note: "Passed 12 focused Chrome cases and 44 Calc cursor tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T10:27:59.303Z"
  updated_by: "EVALUATOR"
  note: "Keep the last Calc row visible on reverse selection jumps"
  evaluated_sha: "2a89a76aea1fdc2ba3ca02fb44bbd1e58c44c6f0"
  blueprint_digest: "10c1ee0e6ccf565427a5ad6a94dce757bee3e3a9742bb3a8c401bbaca37167eb"
  evidence_refs:
    - ".agentplane/tasks/202701011024-XEHT70/README.md"
    - ".agentplane/tasks/202701011024-XEHT70/quality/20270101-102759303-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011024-XEHT70/quality/20270101-102759303-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011024-XEHT70/quality/20270101-102759303-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011024-XEHT70/blueprint/resolved-snapshot.json"
    - "2a89a76aea1fdc2ba3ca02fb44bbd1e58c44c6f0"
  findings:
    - "Passed 12 focused Chrome cases and 44 Calc cursor tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "2a89a76aea1fdc2ba3ca02fb44bbd1e58c44c6f0"
  message: "🐛 XEHT70 code: Keep the last Calc row visible on reverse selection jumps"
comments:
  -
    author: "CODER"
    body: "Start: Compare the grid with ucalc vertical and horizontal data jumps, verify endpoints and visibility through real commands, address any mismatch and record results."
  -
    author: "CODER"
    body: "Verified: Passed 12 focused Chrome cases and 44 Calc cursor tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T10:24:24.355Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare the grid with ucalc vertical and horizontal data jumps, verify endpoints and visibility through real commands, address any mismatch and record results."
  -
    type: "verify"
    at: "2027-01-01T10:27:58.770Z"
    author: "CODER"
    state: "ok"
    note: "Passed 12 focused Chrome cases and 44 Calc cursor tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T10:28:51.301Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 12 focused Chrome cases and 44 Calc cursor tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T10:28:51.302Z"
doc_updated_by: "CODER"
description: "Exercise upstream FindAreaPos cases through real Ctrl arrow and Ctrl Shift arrow commands, including returning from the sheet limits, and correct any observed endpoint or viewport discrepancies."
sections:
  Summary: |-
    Verify Calc block jumps across hidden data in the grid

    Exercise upstream FindAreaPos cases through real Ctrl arrow and Ctrl Shift arrow commands, including returning from the sheet limits, and correct any observed endpoint or viewport discrepancies.
  Scope: |-
    - In scope: Exercise upstream FindAreaPos cases through real Ctrl arrow and Ctrl Shift arrow commands, including returning from the sheet limits, and correct any observed endpoint or viewport discrepancies.
    - Out of scope: unrelated refactors not required for "Verify Calc block jumps across hidden data in the grid".
  Plan: "Compare the grid with ucalc vertical and horizontal data jumps, verify endpoints and visibility through real commands, address any mismatch and record results."
  Verify Steps: "Run focused Chrome tests for both axes including hidden data, Shift and reverse from limits, Calc cursor and area unit tests, scoped TypeScript, lint, formatting and diff checks. Build if production changes."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T10:27:58.770Z — VERIFY — ok

    By: CODER

    Note: Passed 12 focused Chrome cases and 44 Calc cursor tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:27:58.084Z, excerpt_hash=sha256:a9d24fc34d3706d51348e1972e581a47dbff8194635ac89e3f0fae9a9d68f46a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011024-XEHT70/blueprint/resolved-snapshot.json
    - old_digest: 10c1ee0e6ccf565427a5ad6a94dce757bee3e3a9742bb3a8c401bbaca37167eb
    - current_digest: 10c1ee0e6ccf565427a5ad6a94dce757bee3e3a9742bb3a8c401bbaca37167eb
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011024-XEHT70

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011024-XEHT70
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
    Compared the first lanes of sc/qa/unit/ucalc.cxx testFindAreaPosVertical and testFindAreaPosColRight, ScTabView::AlignToCursor and ScViewData::CellsAtY with real grid navigation. No desktop execution. Retained native terminal-row counting and adjusted the browser track when the resulting last row is clipped.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.XEHT70.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XEHT70.config.ts --project calc --workers=1 --timeout=45000 calc/cell-selection.spec.ts -g "hidden data jumps"
    Result: first jumps passed. Reverse extension back to the last row failed before correction. A1048576 was at y=646 in a grid ending at 652, with only 6 of 17 pixels exposed. Horizontal control passed.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XEHT70.config.ts --project calc --workers=1 --timeout=45000 calc/cell-selection.spec.ts -g "hidden data jumps|follows visible data runs|hidden sheet edge|hidden and merged cells|restores the incoming axis|hidden merge neighbor|Ctrl\\+Shift|block endpoint"
    Command: cd apps/office && npm run test:calc -- table1.cursor.test.ts viewdata.page.test.ts calc-page-cursor.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/e2e/calc/cell-selection.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/e2e/calc/cell-selection.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/e2e/calc/cell-selection.spec.ts
    Result: pass. 12 browser tests including both axes, hidden cells, merged and reference selection and 44 focused Calc tests passed. Temporary config and diagnostic logging removed.
id_source: "generated"
---
## Summary

Verify Calc block jumps across hidden data in the grid

Exercise upstream FindAreaPos cases through real Ctrl arrow and Ctrl Shift arrow commands, including returning from the sheet limits, and correct any observed endpoint or viewport discrepancies.

## Scope

- In scope: Exercise upstream FindAreaPos cases through real Ctrl arrow and Ctrl Shift arrow commands, including returning from the sheet limits, and correct any observed endpoint or viewport discrepancies.
- Out of scope: unrelated refactors not required for "Verify Calc block jumps across hidden data in the grid".

## Plan

Compare the grid with ucalc vertical and horizontal data jumps, verify endpoints and visibility through real commands, address any mismatch and record results.

## Verify Steps

Run focused Chrome tests for both axes including hidden data, Shift and reverse from limits, Calc cursor and area unit tests, scoped TypeScript, lint, formatting and diff checks. Build if production changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T10:27:58.770Z — VERIFY — ok

By: CODER

Note: Passed 12 focused Chrome cases and 44 Calc cursor tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:27:58.084Z, excerpt_hash=sha256:a9d24fc34d3706d51348e1972e581a47dbff8194635ac89e3f0fae9a9d68f46a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011024-XEHT70/blueprint/resolved-snapshot.json
- old_digest: 10c1ee0e6ccf565427a5ad6a94dce757bee3e3a9742bb3a8c401bbaca37167eb
- current_digest: 10c1ee0e6ccf565427a5ad6a94dce757bee3e3a9742bb3a8c401bbaca37167eb
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011024-XEHT70

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011024-XEHT70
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

Compared the first lanes of sc/qa/unit/ucalc.cxx testFindAreaPosVertical and testFindAreaPosColRight, ScTabView::AlignToCursor and ScViewData::CellsAtY with real grid navigation. No desktop execution. Retained native terminal-row counting and adjusted the browser track when the resulting last row is clipped.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.XEHT70.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.XEHT70.config.ts --project calc --workers=1 --timeout=45000 calc/cell-selection.spec.ts -g "hidden data jumps"
Result: first jumps passed. Reverse extension back to the last row failed before correction. A1048576 was at y=646 in a grid ending at 652, with only 6 of 17 pixels exposed. Horizontal control passed.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.XEHT70.config.ts --project calc --workers=1 --timeout=45000 calc/cell-selection.spec.ts -g "hidden data jumps|follows visible data runs|hidden sheet edge|hidden and merged cells|restores the incoming axis|hidden merge neighbor|Ctrl\\+Shift|block endpoint"
Command: cd apps/office && npm run test:calc -- table1.cursor.test.ts viewdata.page.test.ts calc-page-cursor.test.tsx --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/e2e/calc/cell-selection.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/e2e/calc/cell-selection.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/e2e/calc/cell-selection.spec.ts
Result: pass. 12 browser tests including both axes, hidden cells, merged and reference selection and 44 focused Calc tests passed. Temporary config and diagnostic logging removed.
