---
id: "202612300832-B1JN5P"
title: "Reveal Writer hyperlink formatting on later pages"
result_summary: "Reveal stationary Writer hyperlink selections on formatting and history"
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
  updated_at: "2026-12-30T08:32:54.789Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T08:35:40.220Z"
  updated_by: "CODER"
  note: "Passed 94 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T08:35:40.815Z"
  updated_by: "EVALUATOR"
  note: "Reveal stationary Writer hyperlink selections on formatting and history"
  evaluated_sha: "e7f14a1368e7df284c36880e0640f1ea79ea0ecc"
  blueprint_digest: "94953914c83a5ba8a5f8da285a681b155849584eb88fdb5b9f2349c56fdcb204"
  evidence_refs:
    - ".agentplane/tasks/202612300832-B1JN5P/README.md"
    - ".agentplane/tasks/202612300832-B1JN5P/quality/20261230-083540815-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300832-B1JN5P/quality/20261230-083540815-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300832-B1JN5P/quality/20261230-083540815-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300832-B1JN5P/blueprint/resolved-snapshot.json"
    - "e7f14a1368e7df284c36880e0640f1ea79ea0ecc"
  findings:
    - "Passed 94 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "e7f14a1368e7df284c36880e0640f1ea79ea0ecc"
  message: "🐛 B1JN5P code: Reveal stationary Writer hyperlink selections on formatting and history"
comments:
  -
    author: "CODER"
    body: "Start: Compare hyperlink commands with SwCursorShell EndAction and test late-page selection reveal."
  -
    author: "CODER"
    body: "Verified: Passed 94 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T08:32:55.198Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare hyperlink commands with SwCursorShell EndAction and test late-page selection reveal."
  -
    type: "verify"
    at: "2026-12-30T08:35:40.220Z"
    author: "CODER"
    state: "ok"
    note: "Passed 94 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T08:36:58.627Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 94 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T08:36:58.627Z"
doc_updated_by: "CODER"
description: "Audit existing hyperlink formatting and character history paths against SwCursorShell SCROLLWIN. Preserve active selection and document focus in body and table and leave cancellation without scrolling."
sections:
  Summary: |-
    Reveal Writer hyperlink formatting on later pages

    Audit existing hyperlink formatting and character history paths against SwCursorShell SCROLLWIN. Preserve active selection and document focus in body and table and leave cancellation without scrolling.
  Scope: |-
    - In scope: Audit existing hyperlink formatting and character history paths against SwCursorShell SCROLLWIN. Preserve active selection and document focus in body and table and leave cancellation without scrolling.
    - Out of scope: unrelated refactors not required for "Reveal Writer hyperlink formatting on later pages".
  Plan: "Reproduce stationary selection changes for Writer hyperlinks. Follow the active range on applied character actions and history without changing cancellation, focus ownership or locked table drags. Verify both document contexts."
  Verify Steps: "Compare SwTextShell and SwCursorShell with later-page hyperlink selection in body and table. Run targeted Writer hyperlink and viewport Chrome coverage, Writer shell tests, Vite build, scoped TypeScript, lint, formatting and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T08:35:40.220Z — VERIFY — ok

    By: CODER

    Note: Passed 94 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T08:35:39.460Z, excerpt_hash=sha256:205ebf99360e70f62771141a8ceb035cc06380d07bcd916632f374a08389f233

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300832-B1JN5P/blueprint/resolved-snapshot.json
    - old_digest: 94953914c83a5ba8a5f8da285a681b155849584eb88fdb5b9f2349c56fdcb204
    - current_digest: 94953914c83a5ba8a5f8da285a681b155849584eb88fdb5b9f2349c56fdcb204
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300832-B1JN5P

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300832-B1JN5P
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
    Evidence: pinned sw/source/uibase/shells/textfld.cxx InsertHyperlink, textsh1.cxx SID_REMOVE_HYPERLINK and sw/source/core/crsr/crsrsh.cxx EndAction SCROLLWIN. Source comparison without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.B1JN5P.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.B1JN5P.config.ts --project writer --workers=1 --timeout=120000 writer-viewport.spec.ts -g "hyperlink formatting"
    Result: both body and table hyperlink actions retained the correct link but left the active selection outside the viewport before the change.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.B1JN5P.config.ts --project writer --workers=1 --timeout=120000 writer-viewport.spec.ts writer-native-hyperlink-mixed-remove.spec.ts writer-native-context-menu.spec.ts -g "hyperlink|mixed native dispatch|restored .* selection|interior word|pending italic|after Character"
    Command: cd apps/office && npm run test:writer -- native-hyperlink-mixed-remove.test native-hyperlink-begin-edit.test native-table-row-drag.test native-table-column-drag.test textsh1.test --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/uibase/shells/native-hyperlink-mixed-remove.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/uibase/shells/native-hyperlink-mixed-remove.test.ts
    Result: pass. Checked cancellation after passive scrolling, insertion and editing, undo and redo, selection replacement and grouped hyperlink removal. Table drag revision checks passed. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Reveal Writer hyperlink formatting on later pages

Audit existing hyperlink formatting and character history paths against SwCursorShell SCROLLWIN. Preserve active selection and document focus in body and table and leave cancellation without scrolling.

## Scope

- In scope: Audit existing hyperlink formatting and character history paths against SwCursorShell SCROLLWIN. Preserve active selection and document focus in body and table and leave cancellation without scrolling.
- Out of scope: unrelated refactors not required for "Reveal Writer hyperlink formatting on later pages".

## Plan

Reproduce stationary selection changes for Writer hyperlinks. Follow the active range on applied character actions and history without changing cancellation, focus ownership or locked table drags. Verify both document contexts.

## Verify Steps

Compare SwTextShell and SwCursorShell with later-page hyperlink selection in body and table. Run targeted Writer hyperlink and viewport Chrome coverage, Writer shell tests, Vite build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T08:35:40.220Z — VERIFY — ok

By: CODER

Note: Passed 94 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T08:35:39.460Z, excerpt_hash=sha256:205ebf99360e70f62771141a8ceb035cc06380d07bcd916632f374a08389f233

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300832-B1JN5P/blueprint/resolved-snapshot.json
- old_digest: 94953914c83a5ba8a5f8da285a681b155849584eb88fdb5b9f2349c56fdcb204
- current_digest: 94953914c83a5ba8a5f8da285a681b155849584eb88fdb5b9f2349c56fdcb204
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300832-B1JN5P

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300832-B1JN5P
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

Evidence: pinned sw/source/uibase/shells/textfld.cxx InsertHyperlink, textsh1.cxx SID_REMOVE_HYPERLINK and sw/source/core/crsr/crsrsh.cxx EndAction SCROLLWIN. Source comparison without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.B1JN5P.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.B1JN5P.config.ts --project writer --workers=1 --timeout=120000 writer-viewport.spec.ts -g "hyperlink formatting"
Result: both body and table hyperlink actions retained the correct link but left the active selection outside the viewport before the change.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.B1JN5P.config.ts --project writer --workers=1 --timeout=120000 writer-viewport.spec.ts writer-native-hyperlink-mixed-remove.spec.ts writer-native-context-menu.spec.ts -g "hyperlink|mixed native dispatch|restored .* selection|interior word|pending italic|after Character"
Command: cd apps/office && npm run test:writer -- native-hyperlink-mixed-remove.test native-hyperlink-begin-edit.test native-table-row-drag.test native-table-column-drag.test textsh1.test --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/uibase/shells/native-hyperlink-mixed-remove.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/uibase/shells/native-hyperlink-mixed-remove.test.ts
Result: pass. Checked cancellation after passive scrolling, insertion and editing, undo and redo, selection replacement and grouped hyperlink removal. Table drag revision checks passed. Temporary Chrome config removed.
