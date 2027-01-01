---
id: "202701011103-GYD9DX"
title: "Follow stationary Writer caret on blocked character deletion"
result_summary: "Follow the Writer caret at blocked deletion boundaries and paragraph joins"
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
  updated_at: "2027-01-01T11:03:20.739Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T11:06:47.409Z"
  updated_by: "CODER"
  note: "Passed 38 targeted Writer tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T11:06:47.946Z"
  updated_by: "EVALUATOR"
  note: "Follow the Writer caret at blocked deletion boundaries and paragraph joins"
  evaluated_sha: "fb3eb1cc093dd2bae9532a846f19be6151127ca7"
  blueprint_digest: "72365d5660aee94d126f8d32f5f4d836267dfca8129d0ea4e64963f45146e870"
  evidence_refs:
    - ".agentplane/tasks/202701011103-GYD9DX/README.md"
    - ".agentplane/tasks/202701011103-GYD9DX/quality/20270101-110647946-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011103-GYD9DX/quality/20270101-110647946-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011103-GYD9DX/quality/20270101-110647946-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011103-GYD9DX/blueprint/resolved-snapshot.json"
    - "fb3eb1cc093dd2bae9532a846f19be6151127ca7"
  findings:
    - "Passed 38 targeted Writer tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "fb3eb1cc093dd2bae9532a846f19be6151127ca7"
  message: "🐛 GYD9DX code: Follow the Writer caret at blocked deletion boundaries and paragraph joins"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce blocked character deletion after manual scrolling, follow native DelLeft and DelRight action completion, test tracking, selection and history, verify and commit."
  -
    author: "CODER"
    body: "Verified: Passed 38 targeted Writer tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T11:03:21.100Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce blocked character deletion after manual scrolling, follow native DelLeft and DelRight action completion, test tracking, selection and history, verify and commit."
  -
    type: "verify"
    at: "2027-01-01T11:06:47.409Z"
    author: "CODER"
    state: "ok"
    note: "Passed 38 targeted Writer tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T11:07:53.864Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 38 targeted Writer tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T11:07:53.865Z"
doc_updated_by: "CODER"
description: "Match SwWrtShell DelLeft and DelRight non-idle paragraph boundary actions in editable text and tables, including tracking, while preserving document and undo state."
sections:
  Summary: |-
    Follow stationary Writer caret on blocked character deletion

    Match SwWrtShell DelLeft and DelRight non-idle paragraph boundary actions in editable text and tables, including tracking, while preserving document and undo state.
  Scope: |-
    - In scope: Match SwWrtShell DelLeft and DelRight non-idle paragraph boundary actions in editable text and tables, including tracking, while preserving document and undo state.
    - Out of scope: unrelated refactors not required for "Follow stationary Writer caret on blocked character deletion".
  Plan: "Reproduce blocked character deletion after manual scrolling, follow native DelLeft and DelRight action completion, test tracking, selection and history, verify and commit."
  Verify Steps: "Run targeted Writer Chrome deletion and viewport tests plus table editing and cursor tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T11:06:47.409Z — VERIFY — ok

    By: CODER

    Note: Passed 38 targeted Writer tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T11:06:46.737Z, excerpt_hash=sha256:101259b3706cbf473449862d7091bce534f3237c75e8cf588fe195fd811fd5cb

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011103-GYD9DX/blueprint/resolved-snapshot.json
    - old_digest: 72365d5660aee94d126f8d32f5f4d836267dfca8129d0ea4e64963f45146e870
    - current_digest: 72365d5660aee94d126f8d32f5f4d836267dfca8129d0ea4e64963f45146e870
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011103-GYD9DX

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011103-GYD9DX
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
    Compared pinned sw/source/uibase/wrtsh/delete.cxx DelLeft and DelRight, sw/source/core/unocore/unoobj2.cxx UnoActionContext, sw/source/core/layout/pagechg.cxx EndAllAction and sw/source/core/crsr/crsrsh.cxx EndAction without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.GYD9DX.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.GYD9DX.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "blocked character deletion"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.GYD9DX.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "deletion of an empty paragraph"
    Result: fail before each fix. Evidence: blocked Delete and Backspace left the active cell out of view. Deleting an empty trailing paragraph removed the paragraph but also left the cell outside the viewport.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-table-editing.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.GYD9DX.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts writer-table-navigation.spec.ts writer-cell-list-backspace.spec.ts -g "deletion|Backspace|Delete"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts
    Result: pass. Evidence: 38 targeted tests and 15 Chrome scenarios, including forward and backward deletion, tracking on and off, no unwanted undo or redline entries, join, undo, redo and subsequent typing. Scope: existing character deletion and paragraph join cursor updates. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Follow stationary Writer caret on blocked character deletion

Match SwWrtShell DelLeft and DelRight non-idle paragraph boundary actions in editable text and tables, including tracking, while preserving document and undo state.

## Scope

- In scope: Match SwWrtShell DelLeft and DelRight non-idle paragraph boundary actions in editable text and tables, including tracking, while preserving document and undo state.
- Out of scope: unrelated refactors not required for "Follow stationary Writer caret on blocked character deletion".

## Plan

Reproduce blocked character deletion after manual scrolling, follow native DelLeft and DelRight action completion, test tracking, selection and history, verify and commit.

## Verify Steps

Run targeted Writer Chrome deletion and viewport tests plus table editing and cursor tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T11:06:47.409Z — VERIFY — ok

By: CODER

Note: Passed 38 targeted Writer tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T11:06:46.737Z, excerpt_hash=sha256:101259b3706cbf473449862d7091bce534f3237c75e8cf588fe195fd811fd5cb

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011103-GYD9DX/blueprint/resolved-snapshot.json
- old_digest: 72365d5660aee94d126f8d32f5f4d836267dfca8129d0ea4e64963f45146e870
- current_digest: 72365d5660aee94d126f8d32f5f4d836267dfca8129d0ea4e64963f45146e870
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011103-GYD9DX

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011103-GYD9DX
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

Compared pinned sw/source/uibase/wrtsh/delete.cxx DelLeft and DelRight, sw/source/core/unocore/unoobj2.cxx UnoActionContext, sw/source/core/layout/pagechg.cxx EndAllAction and sw/source/core/crsr/crsrsh.cxx EndAction without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.GYD9DX.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.GYD9DX.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "blocked character deletion"
Command: node_modules/.bin/playwright test --config apps/office/playwright.GYD9DX.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "deletion of an empty paragraph"
Result: fail before each fix. Evidence: blocked Delete and Backspace left the active cell out of view. Deleting an empty trailing paragraph removed the paragraph but also left the cell outside the viewport.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-table-editing.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.GYD9DX.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts writer-table-navigation.spec.ts writer-cell-list-backspace.spec.ts -g "deletion|Backspace|Delete"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-viewport.spec.ts
Result: pass. Evidence: 38 targeted tests and 15 Chrome scenarios, including forward and backward deletion, tracking on and off, no unwanted undo or redline entries, join, undo, redo and subsequent typing. Scope: existing character deletion and paragraph join cursor updates. Temporary Chrome config removed.
