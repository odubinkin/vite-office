---
id: "202701011309-YZE9AS"
title: "Audit Writer viewport during edits and history"
result_summary: "dock Writer formula input and retain the edited cell and reference focus"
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
  updated_at: "2027-01-01T13:09:56.515Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T13:14:45.609Z"
  updated_by: "CODER"
  note: "Passed 17 focused Writer unit tests and 10 Chrome scenarios, scoped TypeScript, ESLint, Prettier, diff and Office build."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T13:14:46.137Z"
  updated_by: "EVALUATOR"
  note: "dock Writer formula input and retain the edited cell and reference focus"
  evaluated_sha: "26c44f00e06965b2bd223e618bd3a0c0c91e48f0"
  blueprint_digest: "f4a484b772d9f42129e7930a9f93531674ddbebcd679f1d328d8b6d2a327d0a1"
  evidence_refs:
    - ".agentplane/tasks/202701011309-YZE9AS/README.md"
    - ".agentplane/tasks/202701011309-YZE9AS/quality/20270101-131446137-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011309-YZE9AS/quality/20270101-131446137-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011309-YZE9AS/quality/20270101-131446137-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011309-YZE9AS/blueprint/resolved-snapshot.json"
    - "26c44f00e06965b2bd223e618bd3a0c0c91e48f0"
  findings:
    - "Passed 17 focused Writer unit tests and 10 Chrome scenarios, scoped TypeScript, ESLint, Prettier, diff and Office build."
commit:
  hash: "26c44f00e06965b2bd223e618bd3a0c0c91e48f0"
  message: "🐛 YZE9AS code: dock Writer formula input and retain the edited cell and reference focus"
comments:
  -
    author: "CODER"
    body: "Start: Inspect the saved cursor during formula input and history. Verify the visible target after passive scrolling and reference selection, correct proven divergence, and test later-page interaction."
  -
    author: "CODER"
    body: "Verified: Passed 17 focused Writer unit tests and 10 Chrome scenarios, scoped TypeScript, ESLint, Prettier, diff and Office build."
events:
  -
    type: "status"
    at: "2027-01-01T13:09:56.876Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect the saved cursor during formula input and history. Verify the visible target after passive scrolling and reference selection, correct proven divergence, and test later-page interaction."
  -
    type: "verify"
    at: "2027-01-01T13:14:45.609Z"
    author: "CODER"
    state: "ok"
    note: "Passed 17 focused Writer unit tests and 10 Chrome scenarios, scoped TypeScript, ESLint, Prettier, diff and Office build."
  -
    type: "status"
    at: "2027-01-01T13:15:52.674Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 17 focused Writer unit tests and 10 Chrome scenarios, scoped TypeScript, ESLint, Prettier, diff and Office build."
doc_version: 3
doc_updated_at: "2027-01-01T13:15:52.676Z"
doc_updated_by: "CODER"
description: "Check scroll position and cursor visibility across connected editing and history actions in long Writer documents. Fix reproducible divergence from pinned upstream."
sections:
  Summary: |-
    Audit Writer viewport during edits and history

    Check scroll position and cursor visibility across connected editing and history actions in long Writer documents. Fix reproducible divergence from pinned upstream.
  Scope: "Existing Writer formula editing in tables on later pages including preview, reference selection, application and history. Keep other workflows unchanged."
  Plan: "Inspect the saved cursor during formula input and history. Verify the visible target after passive scrolling and reference selection, correct proven divergence, and test later-page interaction."
  Verify Steps: "Compare pinned SwInputWindow and cursor handling, reproduce late-page edits in Chrome and check focused Writer formula unit tests. Run scoped TypeScript, ESLint, Prettier, diff and Office build."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T13:14:45.609Z — VERIFY — ok

    By: CODER

    Note: Passed 17 focused Writer unit tests and 10 Chrome scenarios, scoped TypeScript, ESLint, Prettier, diff and Office build.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:14:44.925Z, excerpt_hash=sha256:0404f6d75385798a56226fa239166dcbbf436f286b3297ff8a727ad9f305e311

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011309-YZE9AS/blueprint/resolved-snapshot.json
    - old_digest: f4a484b772d9f42129e7930a9f93531674ddbebcd679f1d328d8b6d2a327d0a1
    - current_digest: f4a484b772d9f42129e7930a9f93531674ddbebcd679f1d328d8b6d2a327d0a1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011309-YZE9AS

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011309-YZE9AS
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
    Scope: Pinned sw/source/uibase/ribbar/inputwin.cxx SwInputChild LOWESTTOP, ModifyHdl, SelTableCellsNotify and InputEdit::UpdateRange. Compared source, no native desktop run. Existing Writer table formula input, preview and history. Repeated headings use nearest preview geometry, not independently exercised here.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.YZE9AS.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YZE9AS.config.ts --project writer --workers=1 --timeout=40000 writer-viewport.spec.ts -g "late formula cell"
    Result: fail before fix. Evidence: F2 on a late table reset scrollTop from 2358 to zero. Draft preview stayed off screen after typing.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YZE9AS.config.ts --project writer --workers=1 --timeout=40000 writer-viewport.spec.ts -g "formula reference visible"
    Result: fail before focus correction. Evidence: B1 updated the formula but cell click removed entry focus.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterWorkspaceChrome.tsx apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterWorkspaceChrome.tsx apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterWorkspaceChrome.tsx apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-viewport.spec.ts
    Command: cd apps/office && npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx writer-cursor-reveal.test.ts WriterWorkspaceChrome.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YZE9AS.config.ts --project writer --workers=1 --timeout=40000 writer-viewport.spec.ts writer-table-navigation.spec.ts -g "late formula cell|formula reference visible|formula toolbar dismisses|Navigator returns to the start of a tall table|editing and formatting on a later page|toolbar redo brings|table font size selection|stationary cell after number formatting"
    Result: pass. Evidence: 17 unit cases, 10 Chrome tests including draft visibility, apply, Undo, Redo, remote B1 picking, continued typing and Escape. Scoped checks passed. Vite built with chunk size warning. Removed temporary config.
id_source: "generated"
---
## Summary

Audit Writer viewport during edits and history

Check scroll position and cursor visibility across connected editing and history actions in long Writer documents. Fix reproducible divergence from pinned upstream.

## Scope

Existing Writer formula editing in tables on later pages including preview, reference selection, application and history. Keep other workflows unchanged.

## Plan

Inspect the saved cursor during formula input and history. Verify the visible target after passive scrolling and reference selection, correct proven divergence, and test later-page interaction.

## Verify Steps

Compare pinned SwInputWindow and cursor handling, reproduce late-page edits in Chrome and check focused Writer formula unit tests. Run scoped TypeScript, ESLint, Prettier, diff and Office build.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T13:14:45.609Z — VERIFY — ok

By: CODER

Note: Passed 17 focused Writer unit tests and 10 Chrome scenarios, scoped TypeScript, ESLint, Prettier, diff and Office build.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:14:44.925Z, excerpt_hash=sha256:0404f6d75385798a56226fa239166dcbbf436f286b3297ff8a727ad9f305e311

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011309-YZE9AS/blueprint/resolved-snapshot.json
- old_digest: f4a484b772d9f42129e7930a9f93531674ddbebcd679f1d328d8b6d2a327d0a1
- current_digest: f4a484b772d9f42129e7930a9f93531674ddbebcd679f1d328d8b6d2a327d0a1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011309-YZE9AS

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011309-YZE9AS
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

Scope: Pinned sw/source/uibase/ribbar/inputwin.cxx SwInputChild LOWESTTOP, ModifyHdl, SelTableCellsNotify and InputEdit::UpdateRange. Compared source, no native desktop run. Existing Writer table formula input, preview and history. Repeated headings use nearest preview geometry, not independently exercised here.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.YZE9AS.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.YZE9AS.config.ts --project writer --workers=1 --timeout=40000 writer-viewport.spec.ts -g "late formula cell"
Result: fail before fix. Evidence: F2 on a late table reset scrollTop from 2358 to zero. Draft preview stayed off screen after typing.
Command: node_modules/.bin/playwright test --config apps/office/playwright.YZE9AS.config.ts --project writer --workers=1 --timeout=40000 writer-viewport.spec.ts -g "formula reference visible"
Result: fail before focus correction. Evidence: B1 updated the formula but cell click removed entry focus.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterWorkspaceChrome.tsx apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterWorkspaceChrome.tsx apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterWorkspaceChrome.tsx apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-viewport.spec.ts
Command: cd apps/office && npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx writer-cursor-reveal.test.ts WriterWorkspaceChrome.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.YZE9AS.config.ts --project writer --workers=1 --timeout=40000 writer-viewport.spec.ts writer-table-navigation.spec.ts -g "late formula cell|formula reference visible|formula toolbar dismisses|Navigator returns to the start of a tall table|editing and formatting on a later page|toolbar redo brings|table font size selection|stationary cell after number formatting"
Result: pass. Evidence: 17 unit cases, 10 Chrome tests including draft visibility, apply, Undo, Redo, remote B1 picking, continued typing and Escape. Scoped checks passed. Vite built with chunk size warning. Removed temporary config.
