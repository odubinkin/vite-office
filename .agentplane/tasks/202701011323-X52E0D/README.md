---
id: "202701011323-X52E0D"
title: "Audit Writer formula range replacement and selection"
result_summary: "preserve Writer formula selection and restore focus after range drags"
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
  updated_at: "2027-01-01T13:24:55.718Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T13:28:08.842Z"
  updated_by: "CODER"
  note: "Passed 44 targeted Writer unit and 18 Chrome tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T13:28:09.393Z"
  updated_by: "EVALUATOR"
  note: "preserve Writer formula selection and restore focus after range drags"
  evaluated_sha: "41f7f2bfccdd09f0c46a9f2040deb8138d71cb82"
  blueprint_digest: "639ac77085090cf0f8d767a25345e09f40efd5e99fb52b3b264bc254a474699b"
  evidence_refs:
    - ".agentplane/tasks/202701011323-X52E0D/README.md"
    - ".agentplane/tasks/202701011323-X52E0D/quality/20270101-132809393-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011323-X52E0D/quality/20270101-132809393-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011323-X52E0D/quality/20270101-132809393-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011323-X52E0D/blueprint/resolved-snapshot.json"
    - "41f7f2bfccdd09f0c46a9f2040deb8138d71cb82"
  findings:
    - "Passed 44 targeted Writer unit and 18 Chrome tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
commit:
  hash: "41f7f2bfccdd09f0c46a9f2040deb8138d71cb82"
  message: "🐛 X52E0D code: preserve Writer formula selection and restore focus after range drags"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce insertion and selection differences with real cell picks, fix range replacement, verify drag and keyboard acceptance."
  -
    author: "CODER"
    body: "Verified: Passed 44 targeted Writer unit and 18 Chrome tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T13:24:56.073Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce insertion and selection differences with real cell picks, fix range replacement, verify drag and keyboard acceptance."
  -
    type: "verify"
    at: "2027-01-01T13:28:08.842Z"
    author: "CODER"
    state: "ok"
    note: "Passed 44 targeted Writer unit and 18 Chrome tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  -
    type: "status"
    at: "2027-01-01T13:29:02.117Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 44 targeted Writer unit and 18 Chrome tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T13:29:02.120Z"
doc_updated_by: "CODER"
description: "Compare existing formula entry range replacement, cursor position and table range selection with pinned Writer. Correct demonstrated differences and verify targeted regressions."
sections:
  Summary: |-
    Audit Writer formula range replacement and selection

    Compare existing formula entry range replacement, cursor position and table range selection with pinned Writer. Correct demonstrated differences and verify targeted regressions.
  Scope: "Existing Writer formula toolbar reference replacement and selection only."
  Plan: "Reproduce insertion and selection differences with real cell picks, fix range replacement, verify drag and keyboard acceptance."
  Verify Steps: "Compare pinned InputEdit::UpdateRange. Focused Vitest and Chrome, scoped TS, ESLint, Prettier, git diff and Vite build."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T13:28:08.842Z — VERIFY — ok

    By: CODER

    Note: Passed 44 targeted Writer unit and 18 Chrome tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:28:08.129Z, excerpt_hash=sha256:6791e1e8befcacb91c8b3a622d9e137bd823993fb2cf3e2a6a4890944f411256

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011323-X52E0D/blueprint/resolved-snapshot.json
    - old_digest: 639ac77085090cf0f8d767a25345e09f40efd5e99fb52b3b264bc254a474699b
    - current_digest: 639ac77085090cf0f8d767a25345e09f40efd5e99fb52b3b264bc254a474699b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011323-X52E0D

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011323-X52E0D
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
    Scope: Writer table formula references. Compared pinned sw/source/uibase/ribbar/inputwin.cxx InputEdit::UpdateRange with browser input selection and focus. No desktop executable comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.X52E0D.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.X52E0D.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "formula range pick|formula drag pick|follow heading formula"
    Result: fail before changes. Evidence: four Chrome failures for leading reference insertion, unchanged caret, selected closing delimiter and lost focus after dragging.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx
    Command: cd apps/office && npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx native-headline-selection.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.X52E0D.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "formula range pick|formula drag pick|same formula operand|follow heading formula|formula toolbar dismisses|late formula cell|formula reference visible|follow heading edits stay|headline arrows retain|history chooses the nearest physical headline"
    Result: pass. Evidence: Vite build, scoped TypeScript, lint, format and diff checks clean. 44 unit and 18 browser cases passed including immediate Enter after dragging A1:B1.
id_source: "generated"
---
## Summary

Audit Writer formula range replacement and selection

Compare existing formula entry range replacement, cursor position and table range selection with pinned Writer. Correct demonstrated differences and verify targeted regressions.

## Scope

Existing Writer formula toolbar reference replacement and selection only.

## Plan

Reproduce insertion and selection differences with real cell picks, fix range replacement, verify drag and keyboard acceptance.

## Verify Steps

Compare pinned InputEdit::UpdateRange. Focused Vitest and Chrome, scoped TS, ESLint, Prettier, git diff and Vite build.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T13:28:08.842Z — VERIFY — ok

By: CODER

Note: Passed 44 targeted Writer unit and 18 Chrome tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:28:08.129Z, excerpt_hash=sha256:6791e1e8befcacb91c8b3a622d9e137bd823993fb2cf3e2a6a4890944f411256

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011323-X52E0D/blueprint/resolved-snapshot.json
- old_digest: 639ac77085090cf0f8d767a25345e09f40efd5e99fb52b3b264bc254a474699b
- current_digest: 639ac77085090cf0f8d767a25345e09f40efd5e99fb52b3b264bc254a474699b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011323-X52E0D

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011323-X52E0D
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

Scope: Writer table formula references. Compared pinned sw/source/uibase/ribbar/inputwin.cxx InputEdit::UpdateRange with browser input selection and focus. No desktop executable comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.X52E0D.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.X52E0D.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "formula range pick|formula drag pick|follow heading formula"
Result: fail before changes. Evidence: four Chrome failures for leading reference insertion, unchanged caret, selected closing delimiter and lost focus after dragging.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/src/sw/browser/presentation/WriterFormulaToolbar.tsx apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx
Command: cd apps/office && npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx native-headline-selection.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.X52E0D.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "formula range pick|formula drag pick|same formula operand|follow heading formula|formula toolbar dismisses|late formula cell|formula reference visible|follow heading edits stay|headline arrows retain|history chooses the nearest physical headline"
Result: pass. Evidence: Vite build, scoped TypeScript, lint, format and diff checks clean. 44 unit and 18 browser cases passed including immediate Enter after dragging A1:B1.
