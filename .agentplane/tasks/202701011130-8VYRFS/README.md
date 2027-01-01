---
id: "202701011130-8VYRFS"
title: "Check Writer table keyboard travel during and after composition"
result_summary: "Leave IME process keys to the input method before Writer keyboard travel"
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
  updated_at: "2027-01-01T11:30:44.237Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T12:02:50.740Z"
  updated_by: "CODER"
  note: "Passed 106 targeted Writer tests and 14 Chrome scenarios on rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T12:02:51.284Z"
  updated_by: "EVALUATOR"
  note: "Leave IME process keys to the input method before Writer keyboard travel"
  evaluated_sha: "41b2fdc0b40a961d1f7064e646c9d1de40cff3cf"
  blueprint_digest: "5be30aa5683e8b9e56f2e6bb05ad873e7b80a6b01e3ee9550bf886e9c8905902"
  evidence_refs:
    - ".agentplane/tasks/202701011130-8VYRFS/README.md"
    - ".agentplane/tasks/202701011130-8VYRFS/quality/20270101-120251284-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011130-8VYRFS/quality/20270101-120251284-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011130-8VYRFS/quality/20270101-120251284-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011130-8VYRFS/blueprint/resolved-snapshot.json"
    - "41b2fdc0b40a961d1f7064e646c9d1de40cff3cf"
  findings:
    - "Passed 106 targeted Writer tests and 14 Chrome scenarios on rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "41b2fdc0b40a961d1f7064e646c9d1de40cff3cf"
  message: "🐛 8VYRFS code: Leave IME process keys to the input method before Writer keyboard travel"
comments:
  -
    author: "CODER"
    body: "Start: Compare keyboard travel across Writer table composition boundaries and verify with focused tests."
  -
    author: "CODER"
    body: "Verified: Passed 106 targeted Writer tests and 14 Chrome scenarios on rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T11:30:44.599Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare keyboard travel across Writer table composition boundaries and verify with focused tests."
  -
    type: "verify"
    at: "2027-01-01T12:02:50.740Z"
    author: "CODER"
    state: "ok"
    note: "Passed 106 targeted Writer tests and 14 Chrome scenarios on rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T12:04:01.953Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 106 targeted Writer tests and 14 Chrome scenarios on rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T12:04:01.955Z"
doc_updated_by: "CODER"
description: "Compare active IME key handling against native Writer, test arrow and selection ownership in existing table editing and correct verified drift."
sections:
  Summary: |-
    Check Writer table keyboard travel during and after composition

    Compare active IME key handling against native Writer, test arrow and selection ownership in existing table editing and correct verified drift.
  Scope: "Writer browser editor keyboard handling and targeted Writer viewport regression coverage. No new commands."
  Plan: "Inspect native keyboard and extended input ownership, reproduce candidate and post-commit travel in table cells, correct verified discrepancies, run targeted checks and record results."
  Verify Steps: "Compare pinned Writer extended input and keyboard routing. Build Office with Vite, run focused Chrome Writer IME and selection checks and targeted Writer unit suites. Check scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T12:02:50.740Z — VERIFY — ok

    By: CODER

    Note: Passed 106 targeted Writer tests and 14 Chrome scenarios on rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:02:50.054Z, excerpt_hash=sha256:0137e346b1997868fd9674a6ac8ce6a9a04544e7379c2daf2bac846023a97631

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011130-8VYRFS/blueprint/resolved-snapshot.json
    - old_digest: 5be30aa5683e8b9e56f2e6bb05ad873e7b80a6b01e3ee9550bf886e9c8905902
    - current_digest: 5be30aa5683e8b9e56f2e6bb05ad873e7b80a6b01e3ee9550bf886e9c8905902
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011130-8VYRFS

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011130-8VYRFS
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
    Scope: Writer browser key routing and selection travel. Compared vendor/libreoffice-reference/vcl/osx/salframeview.mm keyDown and sw/source/uibase/docvw/edtwin.cxx extended input dispatch. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.8VYRFS.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8VYRFS.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "IME key"
    Result: fail before fix, pass after. Evidence: both arrow keys and Backspace with VK_PROCESSKEY were canceled during candidate input. Chrome CDP composition with synthetic IME key boundary events, regular keyboard selection and cell travel after commit.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-table-cursor-rings.test.ts native-table-editing.test.ts WriterPlainTextEditor.test.tsx wrtsh1.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8VYRFS.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "screen travel|IME key|Chrome IME|composition|keyboard cell replacement|unprotecting a cell"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/e2e/writer-viewport.spec.ts
    Result: pass. Evidence: Vite built, 106 Writer checks passed, static checks clean. First Chrome run had a navigation timeout on page.goto before backward selection setup (13 passed), unchanged rerun 14 passed in 50.2s. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Check Writer table keyboard travel during and after composition

Compare active IME key handling against native Writer, test arrow and selection ownership in existing table editing and correct verified drift.

## Scope

Writer browser editor keyboard handling and targeted Writer viewport regression coverage. No new commands.

## Plan

Inspect native keyboard and extended input ownership, reproduce candidate and post-commit travel in table cells, correct verified discrepancies, run targeted checks and record results.

## Verify Steps

Compare pinned Writer extended input and keyboard routing. Build Office with Vite, run focused Chrome Writer IME and selection checks and targeted Writer unit suites. Check scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T12:02:50.740Z — VERIFY — ok

By: CODER

Note: Passed 106 targeted Writer tests and 14 Chrome scenarios on rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:02:50.054Z, excerpt_hash=sha256:0137e346b1997868fd9674a6ac8ce6a9a04544e7379c2daf2bac846023a97631

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011130-8VYRFS/blueprint/resolved-snapshot.json
- old_digest: 5be30aa5683e8b9e56f2e6bb05ad873e7b80a6b01e3ee9550bf886e9c8905902
- current_digest: 5be30aa5683e8b9e56f2e6bb05ad873e7b80a6b01e3ee9550bf886e9c8905902
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011130-8VYRFS

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011130-8VYRFS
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

Scope: Writer browser key routing and selection travel. Compared vendor/libreoffice-reference/vcl/osx/salframeview.mm keyDown and sw/source/uibase/docvw/edtwin.cxx extended input dispatch. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.8VYRFS.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.8VYRFS.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "IME key"
Result: fail before fix, pass after. Evidence: both arrow keys and Backspace with VK_PROCESSKEY were canceled during candidate input. Chrome CDP composition with synthetic IME key boundary events, regular keyboard selection and cell travel after commit.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-table-cursor-rings.test.ts native-table-editing.test.ts WriterPlainTextEditor.test.tsx wrtsh1.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.8VYRFS.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "screen travel|IME key|Chrome IME|composition|keyboard cell replacement|unprotecting a cell"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/e2e/writer-viewport.spec.ts
Result: pass. Evidence: Vite built, 106 Writer checks passed, static checks clean. First Chrome run had a navigation timeout on page.goto before backward selection setup (13 passed), unchanged rerun 14 passed in 50.2s. Temporary Chrome config removed.
