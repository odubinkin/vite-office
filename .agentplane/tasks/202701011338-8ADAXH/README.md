---
id: "202701011338-8ADAXH"
title: "Audit Writer formula entry with preselected table cells"
result_summary: "preserve selected Writer cells through formula entry and history"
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
  updated_at: "2027-01-01T13:38:35.522Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T13:42:59.387Z"
  updated_by: "CODER"
  note: "Passed 14 targeted Writer units and 23 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T13:42:59.980Z"
  updated_by: "EVALUATOR"
  note: "preserve selected Writer cells through formula entry and history"
  evaluated_sha: "66afbaf4c8bd826c63d0d672a6b06112e5804860"
  blueprint_digest: "eab5c3fd423f27de51483d04c6ce6f8478c79cfbfc08ad72f2940d28af19f838"
  evidence_refs:
    - ".agentplane/tasks/202701011338-8ADAXH/README.md"
    - ".agentplane/tasks/202701011338-8ADAXH/quality/20270101-134259980-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011338-8ADAXH/quality/20270101-134259980-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011338-8ADAXH/quality/20270101-134259980-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011338-8ADAXH/blueprint/resolved-snapshot.json"
    - "66afbaf4c8bd826c63d0d672a6b06112e5804860"
  findings:
    - "Passed 14 targeted Writer units and 23 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
commit:
  hash: "66afbaf4c8bd826c63d0d672a6b06112e5804860"
  message: "🐛 8ADAXH code: preserve selected Writer cells through formula entry and history"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce selection-dependent address and edit behavior, match proven native semantics and validate both drag directions."
  -
    author: "CODER"
    body: "Verified: Passed 14 targeted Writer units and 23 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T13:38:35.884Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce selection-dependent address and edit behavior, match proven native semantics and validate both drag directions."
  -
    type: "verify"
    at: "2027-01-01T13:42:59.387Z"
    author: "CODER"
    state: "ok"
    note: "Passed 14 targeted Writer units and 23 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  -
    type: "status"
    at: "2027-01-01T13:44:07.727Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 14 targeted Writer units and 23 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T13:44:07.729Z"
doc_updated_by: "CODER"
description: "Check the existing F2 command with a table selection against native target, cancel and accept handling. Correct proven discrepancies with focused tests."
sections:
  Summary: |-
    Audit Writer formula entry with preselected table cells

    Check the existing F2 command with a table selection against native target, cancel and accept handling. Correct proven discrepancies with focused tests.
  Scope: "Writer F2 on selected table cells, displayed address, cancel and apply behavior."
  Plan: "Reproduce selection-dependent address and edit behavior, match proven native semantics and validate both drag directions."
  Verify Steps: "Compare pinned InputWindow, cursor and delete paths. Target Chrome, Vitest, build, scoped TypeScript, lint, format and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T13:42:59.387Z — VERIFY — ok

    By: CODER

    Note: Passed 14 targeted Writer units and 23 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:42:58.619Z, excerpt_hash=sha256:5196f2ab8d6edfc4a132bc69292783974d9fe6bebd92b1b05d434322e1bd2928

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011338-8ADAXH/blueprint/resolved-snapshot.json
    - old_digest: eab5c3fd423f27de51483d04c6ce6f8478c79cfbfc08ad72f2940d28af19f838
    - current_digest: eab5c3fd423f27de51483d04c6ce6f8478c79cfbfc08ad72f2940d28af19f838
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011338-8ADAXH

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011338-8ADAXH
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
    Scope: Existing F2 with selected cells. Source comparison against pinned inputwin.cxx ShowWin, SwCursorShell::Push and KillPams, textsh1.cxx FN_EDIT_FORMULA, SwWrtShell::DelRight and SwEditShell::GetTableBoxFormulaAttrs. No desktop runtime comparison. Browser preview avoids temporary model deletion. Grouped undo removes the computed replacement before undoing text deletion, preserving standalone empty-cell format undo.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.8ADAXH.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8ADAXH.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "preselected formula"
    Result: four failures before changes. Wrong position A1 instead of B1, lost selection after Escape, incomplete replacement and undo concatenating original and calculated text. Intermediate cursor fix passed both Escape cases but undo yielded 28 or 18.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/source/core/docnode/ndtbl.numformat.ts apps/office/src/sw/source/core/edit/edtab.ts apps/office/src/sw/source/core/undo/untbl.numformat.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/source/core/docnode/ndtbl.numformat.ts apps/office/src/sw/source/core/edit/edtab.ts apps/office/src/sw/source/core/undo/untbl.numformat.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/source/core/docnode/ndtbl.numformat.ts apps/office/src/sw/source/core/edit/edtab.ts apps/office/src/sw/source/core/undo/untbl.numformat.ts
    Command: cd apps/office && npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx native-table-cursor-stack.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8ADAXH.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "preselected formula|diagonal formula|formula across|formula ignores|formula range pick|formula drag pick|same formula operand|follow heading formula|formula toolbar dismisses|late formula cell|formula reference visible"
    Result: pass. Evidence: Vite build, scoped TypeScript, lint, format and diff checks clean. 14 unit and 23 browser cases passed including forward and reverse multi-cell preview, picking a reference, cancellation, acceptance, undo and redo.
id_source: "generated"
---
## Summary

Audit Writer formula entry with preselected table cells

Check the existing F2 command with a table selection against native target, cancel and accept handling. Correct proven discrepancies with focused tests.

## Scope

Writer F2 on selected table cells, displayed address, cancel and apply behavior.

## Plan

Reproduce selection-dependent address and edit behavior, match proven native semantics and validate both drag directions.

## Verify Steps

Compare pinned InputWindow, cursor and delete paths. Target Chrome, Vitest, build, scoped TypeScript, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T13:42:59.387Z — VERIFY — ok

By: CODER

Note: Passed 14 targeted Writer units and 23 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:42:58.619Z, excerpt_hash=sha256:5196f2ab8d6edfc4a132bc69292783974d9fe6bebd92b1b05d434322e1bd2928

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011338-8ADAXH/blueprint/resolved-snapshot.json
- old_digest: eab5c3fd423f27de51483d04c6ce6f8478c79cfbfc08ad72f2940d28af19f838
- current_digest: eab5c3fd423f27de51483d04c6ce6f8478c79cfbfc08ad72f2940d28af19f838
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011338-8ADAXH

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011338-8ADAXH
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

Scope: Existing F2 with selected cells. Source comparison against pinned inputwin.cxx ShowWin, SwCursorShell::Push and KillPams, textsh1.cxx FN_EDIT_FORMULA, SwWrtShell::DelRight and SwEditShell::GetTableBoxFormulaAttrs. No desktop runtime comparison. Browser preview avoids temporary model deletion. Grouped undo removes the computed replacement before undoing text deletion, preserving standalone empty-cell format undo.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.8ADAXH.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.8ADAXH.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "preselected formula"
Result: four failures before changes. Wrong position A1 instead of B1, lost selection after Escape, incomplete replacement and undo concatenating original and calculated text. Intermediate cursor fix passed both Escape cases but undo yielded 28 or 18.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/source/core/docnode/ndtbl.numformat.ts apps/office/src/sw/source/core/edit/edtab.ts apps/office/src/sw/source/core/undo/untbl.numformat.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/source/core/docnode/ndtbl.numformat.ts apps/office/src/sw/source/core/edit/edtab.ts apps/office/src/sw/source/core/undo/untbl.numformat.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/source/core/docnode/ndtbl.numformat.ts apps/office/src/sw/source/core/edit/edtab.ts apps/office/src/sw/source/core/undo/untbl.numformat.ts
Command: cd apps/office && npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx native-table-cursor-stack.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.8ADAXH.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "preselected formula|diagonal formula|formula across|formula ignores|formula range pick|formula drag pick|same formula operand|follow heading formula|formula toolbar dismisses|late formula cell|formula reference visible"
Result: pass. Evidence: Vite build, scoped TypeScript, lint, format and diff checks clean. 14 unit and 23 browser cases passed including forward and reverse multi-cell preview, picking a reference, cancellation, acceptance, undo and redo.
