---
id: "202701011329-REJBZP"
title: "Audit Writer formula references across tables and body text"
result_summary: "return focus to Writer formula input after non-reference picks"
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
  updated_at: "2027-01-01T13:29:52.537Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T13:32:52.782Z"
  updated_by: "CODER"
  note: "Passed 44 focused Writer units and 21 distinct Chrome scenarios across runs, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T13:32:53.316Z"
  updated_by: "EVALUATOR"
  note: "return focus to Writer formula input after non-reference picks"
  evaluated_sha: "5973dc6cd98a6e077f31424d40e7ec01bb904c64"
  blueprint_digest: "660b2a487a44b51ea7285e045d27441a060c9950fa5e40006bcfe06bf2501e84"
  evidence_refs:
    - ".agentplane/tasks/202701011329-REJBZP/README.md"
    - ".agentplane/tasks/202701011329-REJBZP/quality/20270101-133253316-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011329-REJBZP/quality/20270101-133253316-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011329-REJBZP/quality/20270101-133253316-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011329-REJBZP/blueprint/resolved-snapshot.json"
    - "5973dc6cd98a6e077f31424d40e7ec01bb904c64"
  findings:
    - "Passed 44 focused Writer units and 21 distinct Chrome scenarios across runs, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
commit:
  hash: "5973dc6cd98a6e077f31424d40e7ec01bb904c64"
  message: "🐛 REJBZP code: return focus to Writer formula input after non-reference picks"
comments:
  -
    author: "CODER"
    body: "Start: Exercise body and second-table picks in the mounted editor, correct verified discrepancies and validate formula target restoration."
  -
    author: "CODER"
    body: "Verified: Passed 44 focused Writer units and 21 distinct Chrome scenarios across runs, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T13:29:52.902Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Exercise body and second-table picks in the mounted editor, correct verified discrepancies and validate formula target restoration."
  -
    type: "verify"
    at: "2027-01-01T13:32:52.782Z"
    author: "CODER"
    state: "ok"
    note: "Passed 44 focused Writer units and 21 distinct Chrome scenarios across runs, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
  -
    type: "status"
    at: "2027-01-01T13:33:59.850Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 44 focused Writer units and 21 distinct Chrome scenarios across runs, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T13:33:59.850Z"
doc_updated_by: "CODER"
description: "Check mounted Writer formula entry from body text and across tables against pinned native selection and focus behavior. Fix proven differences only."
sections:
  Summary: |-
    Audit Writer formula references across tables and body text

    Check mounted Writer formula entry from body text and across tables against pinned native selection and focus behavior. Fix proven differences only.
  Scope: "Writer formula bar operand handling and focus across document body and tables. No command expansion."
  Plan: "Exercise body and second-table picks in the mounted editor, correct verified discrepancies and validate formula target restoration."
  Verify Steps: "Compare pinned SelTableCellsNotify and UpdateRange. Target Chrome, Vitest, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T13:32:52.782Z — VERIFY — ok

    By: CODER

    Note: Passed 44 focused Writer units and 21 distinct Chrome scenarios across runs, Vite, scoped TypeScript, ESLint, Prettier and diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:32:52.086Z, excerpt_hash=sha256:dd5ce1ce4401865c22505fd72e3a4f3997143805f98c7da4e2d88400cba26402

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011329-REJBZP/blueprint/resolved-snapshot.json
    - old_digest: 660b2a487a44b51ea7285e045d27441a060c9950fa5e40006bcfe06bf2501e84
    - current_digest: 660b2a487a44b51ea7285e045d27441a060c9950fa5e40006bcfe06bf2501e84
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011329-REJBZP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011329-REJBZP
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
    Scope: Existing Writer F2 input. Compared pinned sw/source/uibase/ribbar/inputwin.cxx SelTableCellsNotify and InputEdit::UpdateRange with mounted Chrome. No desktop runtime comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.REJBZP.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.REJBZP.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "formula across|formula ignores|follow heading formula"
    Result: fail before changes. Evidence: two lost-focus failures when crossing between body and table in either direction. The mixed qualified and local formula already passed.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx
    Command: cd apps/office && npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx native-headline-selection.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.REJBZP.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "formula across|formula ignores|formula range pick|formula drag pick|same formula operand|follow heading formula|formula toolbar dismisses|late formula cell|formula reference visible|follow heading edits stay|headline arrows retain|history chooses the nearest physical headline"
    Result: 20 passed. One test incorrectly included the hidden field marker in textContent. Changed that assertion to inspect the visible field expansion and repeated static checks.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.REJBZP.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "formula across|formula ignores"
    Result: pass (3 of 3). Evidence: Vite build, scoped TypeScript, lint, format and diff checks clean. 44 unit and 21 browser cases passed including Enter at both original targets.
id_source: "generated"
---
## Summary

Audit Writer formula references across tables and body text

Check mounted Writer formula entry from body text and across tables against pinned native selection and focus behavior. Fix proven differences only.

## Scope

Writer formula bar operand handling and focus across document body and tables. No command expansion.

## Plan

Exercise body and second-table picks in the mounted editor, correct verified discrepancies and validate formula target restoration.

## Verify Steps

Compare pinned SelTableCellsNotify and UpdateRange. Target Chrome, Vitest, Vite, scoped TypeScript, ESLint, Prettier and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T13:32:52.782Z — VERIFY — ok

By: CODER

Note: Passed 44 focused Writer units and 21 distinct Chrome scenarios across runs, Vite, scoped TypeScript, ESLint, Prettier and diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:32:52.086Z, excerpt_hash=sha256:dd5ce1ce4401865c22505fd72e3a4f3997143805f98c7da4e2d88400cba26402

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011329-REJBZP/blueprint/resolved-snapshot.json
- old_digest: 660b2a487a44b51ea7285e045d27441a060c9950fa5e40006bcfe06bf2501e84
- current_digest: 660b2a487a44b51ea7285e045d27441a060c9950fa5e40006bcfe06bf2501e84
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011329-REJBZP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011329-REJBZP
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

Scope: Existing Writer F2 input. Compared pinned sw/source/uibase/ribbar/inputwin.cxx SelTableCellsNotify and InputEdit::UpdateRange with mounted Chrome. No desktop runtime comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.REJBZP.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.REJBZP.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "formula across|formula ignores|follow heading formula"
Result: fail before changes. Evidence: two lost-focus failures when crossing between body and table in either direction. The mixed qualified and local formula already passed.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx
Command: cd apps/office && npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx native-headline-selection.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.REJBZP.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "formula across|formula ignores|formula range pick|formula drag pick|same formula operand|follow heading formula|formula toolbar dismisses|late formula cell|formula reference visible|follow heading edits stay|headline arrows retain|history chooses the nearest physical headline"
Result: 20 passed. One test incorrectly included the hidden field marker in textContent. Changed that assertion to inspect the visible field expansion and repeated static checks.
Command: node_modules/.bin/playwright test --config apps/office/playwright.REJBZP.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "formula across|formula ignores"
Result: pass (3 of 3). Evidence: Vite build, scoped TypeScript, lint, format and diff checks clean. 44 unit and 21 browser cases passed including Enter at both original targets.
