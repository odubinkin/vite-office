---
id: "202701010917-9KGMR0"
title: "Respect nested row sizes when measuring enclosing Writer cells"
result_summary: "Include nested row constraints in Writer parent measurements"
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
  updated_at: "2027-01-01T09:17:24.639Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T09:20:45.549Z"
  updated_by: "CODER"
  note: "Passed 39 focused Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T09:20:46.078Z"
  updated_by: "EVALUATOR"
  note: "Include nested row constraints in Writer parent measurements"
  evaluated_sha: "dae1d63360e0f2dae5656e765718aa4b5544c730"
  blueprint_digest: "2e7289b515a64e46e187a28c788753dc80037777d816f8562b1240b42c6c2ae4"
  evidence_refs:
    - ".agentplane/tasks/202701010917-9KGMR0/README.md"
    - ".agentplane/tasks/202701010917-9KGMR0/quality/20270101-092046078-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701010917-9KGMR0/quality/20270101-092046078-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701010917-9KGMR0/quality/20270101-092046078-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701010917-9KGMR0/blueprint/resolved-snapshot.json"
    - "dae1d63360e0f2dae5656e765718aa4b5544c730"
  findings:
    - "Passed 39 focused Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "dae1d63360e0f2dae5656e765718aa4b5544c730"
  message: "🐛 9KGMR0 code: Include nested row constraints in Writer parent measurements"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce incorrect outer sizing after resizing a nested row, align parent measurement with displayed minimum and fixed row heights, verify natural child sizing and history."
  -
    author: "CODER"
    body: "Verified: Passed 39 focused Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T09:17:25.003Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce incorrect outer sizing after resizing a nested row, align parent measurement with displayed minimum and fixed row heights, verify natural child sizing and history."
  -
    type: "verify"
    at: "2027-01-01T09:20:45.549Z"
    author: "CODER"
    state: "ok"
    note: "Passed 39 focused Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T09:21:52.502Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 39 focused Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T09:21:52.502Z"
doc_updated_by: "CODER"
description: "Keep each table's own content measurement independent of its row settings while including nested minimum and fixed heights in parent layout, keyboard steps and undo."
sections:
  Summary: |-
    Respect nested row sizes when measuring enclosing Writer cells

    Keep each table's own content measurement independent of its row settings while including nested minimum and fixed heights in parent layout, keyboard steps and undo.
  Scope: |-
    - In scope: Keep each table's own content measurement independent of its row settings while including nested minimum and fixed heights in parent layout, keyboard steps and undo.
    - Out of scope: unrelated refactors not required for "Respect nested row sizes when measuring enclosing Writer cells".
  Plan: "Reproduce incorrect outer sizing after resizing a nested row, align parent measurement with displayed minimum and fixed row heights, verify natural child sizing and history."
  Verify Steps: "Check parent keyboard resize and undo with constrained child rows in Chrome, focused measurement and layout tests, build, scoped types, lint and formatting."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T09:20:45.549Z — VERIFY — ok

    By: CODER

    Note: Passed 39 focused Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:20:44.877Z, excerpt_hash=sha256:799572a54dd3d83b84d1a70f59a7239df6c08654a5a19801f5dad58cf3663c27

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010917-9KGMR0/blueprint/resolved-snapshot.json
    - old_digest: 2e7289b515a64e46e187a28c788753dc80037777d816f8562b1240b42c6c2ae4
    - current_digest: 2e7289b515a64e46e187a28c788753dc80037777d816f8562b1240b42c6c2ae4
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701010917-9KGMR0

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701010917-9KGMR0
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
    Compared pinned sw/source/core/layout/frmtool.cxx lcl_CalcCellRstHeight, tabfrm.cxx headline handling and doc/tblrwcl.cxx SetLineHeight without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.9KGMR0.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9KGMR0.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "enclosing row"
    Result: fail before fix. Evidence: parent stayed at 92px after nested growth and grew to 92px instead of under 78px with clipped content.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-row-measurement.test.tsx writer-line-measurement.test.ts native-table-pointer.test.ts newfrm.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9KGMR0.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts writer-table-navigation.spec.ts -g "keyboard resizing|enclosing row|vertical travel enters and exits the nested table|Tab follows the active nested table"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9KGMR0.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "paginates outer rows"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/browser/editor/writer-line-measurement.ts apps/office/e2e/writer-table-travel.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/browser/editor/writer-line-measurement.ts apps/office/e2e/writer-table-travel.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/browser/editor/writer-line-measurement.ts apps/office/e2e/writer-table-travel.spec.ts
    Result: pass. Evidence: 39 tests and 8 Chrome cases including independent undo, fixed clipping and two pages for two outer body rows. Pagination fixture explicitly disables repeated headings after the default first heading was kept with its first body row. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Respect nested row sizes when measuring enclosing Writer cells

Keep each table's own content measurement independent of its row settings while including nested minimum and fixed heights in parent layout, keyboard steps and undo.

## Scope

- In scope: Keep each table's own content measurement independent of its row settings while including nested minimum and fixed heights in parent layout, keyboard steps and undo.
- Out of scope: unrelated refactors not required for "Respect nested row sizes when measuring enclosing Writer cells".

## Plan

Reproduce incorrect outer sizing after resizing a nested row, align parent measurement with displayed minimum and fixed row heights, verify natural child sizing and history.

## Verify Steps

Check parent keyboard resize and undo with constrained child rows in Chrome, focused measurement and layout tests, build, scoped types, lint and formatting.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T09:20:45.549Z — VERIFY — ok

By: CODER

Note: Passed 39 focused Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:20:44.877Z, excerpt_hash=sha256:799572a54dd3d83b84d1a70f59a7239df6c08654a5a19801f5dad58cf3663c27

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010917-9KGMR0/blueprint/resolved-snapshot.json
- old_digest: 2e7289b515a64e46e187a28c788753dc80037777d816f8562b1240b42c6c2ae4
- current_digest: 2e7289b515a64e46e187a28c788753dc80037777d816f8562b1240b42c6c2ae4
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701010917-9KGMR0

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701010917-9KGMR0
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

Compared pinned sw/source/core/layout/frmtool.cxx lcl_CalcCellRstHeight, tabfrm.cxx headline handling and doc/tblrwcl.cxx SetLineHeight without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.9KGMR0.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.9KGMR0.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "enclosing row"
Result: fail before fix. Evidence: parent stayed at 92px after nested growth and grew to 92px instead of under 78px with clipped content.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-row-measurement.test.tsx writer-line-measurement.test.ts native-table-pointer.test.ts newfrm.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.9KGMR0.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts writer-table-navigation.spec.ts -g "keyboard resizing|enclosing row|vertical travel enters and exits the nested table|Tab follows the active nested table"
Command: node_modules/.bin/playwright test --config apps/office/playwright.9KGMR0.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "paginates outer rows"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/browser/editor/writer-line-measurement.ts apps/office/e2e/writer-table-travel.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/browser/editor/writer-line-measurement.ts apps/office/e2e/writer-table-travel.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/browser/editor/writer-line-measurement.ts apps/office/e2e/writer-table-travel.spec.ts
Result: pass. Evidence: 39 tests and 8 Chrome cases including independent undo, fixed clipping and two pages for two outer body rows. Pagination fixture explicitly disables repeated headings after the default first heading was kept with its first body row. Temporary Chrome config removed.
