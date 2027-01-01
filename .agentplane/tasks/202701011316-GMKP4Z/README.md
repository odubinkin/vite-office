---
id: "202701011316-GMKP4Z"
title: "Audit Writer formula reference reuse and repeated heading travel"
result_summary: "restore Writer formula heading position and accept repeated operands"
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
  updated_at: "2027-01-01T13:16:39.519Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T13:22:17.038Z"
  updated_by: "CODER"
  note: "Passed 44 targeted Writer unit tests, 12 Chrome scenarios, scoped TypeScript, ESLint, Prettier, git diff and Vite build."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T13:22:17.564Z"
  updated_by: "EVALUATOR"
  note: "restore Writer formula heading position and accept repeated operands"
  evaluated_sha: "8053203897de05f44e036df7cdb43f74c7485891"
  blueprint_digest: "8f7de2c39442823aa6657b98e660b46b24290ac965aeeccee6675fee63f2025c"
  evidence_refs:
    - ".agentplane/tasks/202701011316-GMKP4Z/README.md"
    - ".agentplane/tasks/202701011316-GMKP4Z/quality/20270101-132217564-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011316-GMKP4Z/quality/20270101-132217564-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011316-GMKP4Z/quality/20270101-132217564-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011316-GMKP4Z/blueprint/resolved-snapshot.json"
    - "8053203897de05f44e036df7cdb43f74c7485891"
  findings:
    - "Passed 44 targeted Writer unit tests, 12 Chrome scenarios, scoped TypeScript, ESLint, Prettier, git diff and Vite build."
commit:
  hash: "8053203897de05f44e036df7cdb43f74c7485891"
  message: "🐛 GMKP4Z code: restore Writer formula heading position and accept repeated operands"
comments:
  -
    author: "CODER"
    body: "Start: Exercise the saved formula target on a follow page and repeated operand selection. Correct proven focus, reference or page mismatches and verify result and cancellation."
  -
    author: "CODER"
    body: "Verified: Passed 44 targeted Writer unit tests, 12 Chrome scenarios, scoped TypeScript, ESLint, Prettier, git diff and Vite build."
events:
  -
    type: "status"
    at: "2027-01-01T13:16:39.880Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Exercise the saved formula target on a follow page and repeated operand selection. Correct proven focus, reference or page mismatches and verify result and cancellation."
  -
    type: "verify"
    at: "2027-01-01T13:22:17.038Z"
    author: "CODER"
    state: "ok"
    note: "Passed 44 targeted Writer unit tests, 12 Chrome scenarios, scoped TypeScript, ESLint, Prettier, git diff and Vite build."
  -
    type: "status"
    at: "2027-01-01T13:23:24.307Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 44 targeted Writer unit tests, 12 Chrome scenarios, scoped TypeScript, ESLint, Prettier, git diff and Vite build."
doc_version: 3
doc_updated_at: "2027-01-01T13:23:24.308Z"
doc_updated_by: "CODER"
description: "Verify existing formula input on repeated table headers, reference picks and return to target. Fix confirmed discrepancies and add scoped regressions."
sections:
  Summary: |-
    Audit Writer formula reference reuse and repeated heading travel

    Verify existing formula input on repeated table headers, reference picks and return to target. Fix confirmed discrepancies and add scoped regressions.
  Scope: "Existing Writer table formula entry, repeated picks of the same operand, repeated headline preview and cursor restoration. No new commands or file workflow changes."
  Plan: "Exercise the saved formula target on a follow page and repeated operand selection. Correct proven focus, reference or page mismatches and verify result and cancellation."
  Verify Steps: "Compare pinned inputwin.cxx and select.cxx. Run focused formula, heading and viewport Chrome cases and Writer formula Vitest checks. Check scoped TypeScript, ESLint, Prettier, diff and Vite build."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T13:22:17.038Z — VERIFY — ok

    By: CODER

    Note: Passed 44 targeted Writer unit tests, 12 Chrome scenarios, scoped TypeScript, ESLint, Prettier, git diff and Vite build.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:22:16.358Z, excerpt_hash=sha256:e6067087a5b6bbb4be9b050d6cd7ca2b87f006b7f3c4a3a182767f1c7d367bbe

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011316-GMKP4Z/blueprint/resolved-snapshot.json
    - old_digest: 8f7de2c39442823aa6657b98e660b46b24290ac965aeeccee6675fee63f2025c
    - current_digest: 8f7de2c39442823aa6657b98e660b46b24290ac965aeeccee6675fee63f2025c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011316-GMKP4Z

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011316-GMKP4Z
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
    Scope: Compared pinned SwWrtShell::DefaultEndDrag in select.cxx, SwInputWindow::SelTableCellsNotify and InputEdit::UpdateRange in inputwin.cxx, and SwCursorShell::Pop in crsrsh.cxx. Source comparison only, no native desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.GMKP4Z.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.GMKP4Z.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "same formula operand|follow heading formula"
    Result: fail before changes. Evidence: repeated A1 stopped at =<A1>+ and the last heading preview stayed offscreen after scrolling.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.GMKP4Z.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "follow heading formula"
    Result: fail on extended case before page restoration and reveal. Evidence: picking B2 on the first page lost the physical caret on Escape. Immediate cancellation after B3 initially left the saved cell outside the viewport.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts
    Command: cd apps/office && npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx native-headline-selection.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.GMKP4Z.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "same formula operand|follow heading formula|formula toolbar dismisses|late formula cell|formula reference visible|follow heading edits stay|headline arrows retain|history chooses the nearest physical headline"
    Result: pass. Evidence: 44 unit tests and 12 Chrome checks including repeated A1 producing 8, late target preview, Escape from remote B3, Enter on last heading, text history, arrows and range picking. Scoped checks passed. Build succeeded with chunk size warning. Removed temporary config.
id_source: "generated"
---
## Summary

Audit Writer formula reference reuse and repeated heading travel

Verify existing formula input on repeated table headers, reference picks and return to target. Fix confirmed discrepancies and add scoped regressions.

## Scope

Existing Writer table formula entry, repeated picks of the same operand, repeated headline preview and cursor restoration. No new commands or file workflow changes.

## Plan

Exercise the saved formula target on a follow page and repeated operand selection. Correct proven focus, reference or page mismatches and verify result and cancellation.

## Verify Steps

Compare pinned inputwin.cxx and select.cxx. Run focused formula, heading and viewport Chrome cases and Writer formula Vitest checks. Check scoped TypeScript, ESLint, Prettier, diff and Vite build.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T13:22:17.038Z — VERIFY — ok

By: CODER

Note: Passed 44 targeted Writer unit tests, 12 Chrome scenarios, scoped TypeScript, ESLint, Prettier, git diff and Vite build.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:22:16.358Z, excerpt_hash=sha256:e6067087a5b6bbb4be9b050d6cd7ca2b87f006b7f3c4a3a182767f1c7d367bbe

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011316-GMKP4Z/blueprint/resolved-snapshot.json
- old_digest: 8f7de2c39442823aa6657b98e660b46b24290ac965aeeccee6675fee63f2025c
- current_digest: 8f7de2c39442823aa6657b98e660b46b24290ac965aeeccee6675fee63f2025c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011316-GMKP4Z

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011316-GMKP4Z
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

Scope: Compared pinned SwWrtShell::DefaultEndDrag in select.cxx, SwInputWindow::SelTableCellsNotify and InputEdit::UpdateRange in inputwin.cxx, and SwCursorShell::Pop in crsrsh.cxx. Source comparison only, no native desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.GMKP4Z.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.GMKP4Z.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "same formula operand|follow heading formula"
Result: fail before changes. Evidence: repeated A1 stopped at =<A1>+ and the last heading preview stayed offscreen after scrolling.
Command: node_modules/.bin/playwright test --config apps/office/playwright.GMKP4Z.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "follow heading formula"
Result: fail on extended case before page restoration and reveal. Evidence: picking B2 on the first page lost the physical caret on Escape. Immediate cancellation after B3 initially left the saved cell outside the viewport.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts
Command: cd apps/office && npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx native-headline-selection.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.GMKP4Z.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "same formula operand|follow heading formula|formula toolbar dismisses|late formula cell|formula reference visible|follow heading edits stay|headline arrows retain|history chooses the nearest physical headline"
Result: pass. Evidence: 44 unit tests and 12 Chrome checks including repeated A1 producing 8, late target preview, Escape from remote B3, Enter on last heading, text history, arrows and range picking. Scoped checks passed. Build succeeded with chunk size warning. Removed temporary config.
