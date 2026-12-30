---
id: "202612300842-STJ5F2"
title: "Restore Calc hyperlink query state and keyboard travel"
result_summary: "Restore Calc hyperlink query preference and keyboard travel"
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
  updated_at: "2026-12-30T08:42:40.120Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T08:47:02.498Z"
  updated_by: "CODER"
  note: "Passed eight Calc tests, seven targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T08:47:03.057Z"
  updated_by: "EVALUATOR"
  note: "Restore Calc hyperlink query preference and keyboard travel"
  evaluated_sha: "796a03a6a79fd8ede6e0f1db253819216fbd9d30"
  blueprint_digest: "44a9098219829e71a37efe678f05e6905d4e3973eb492edfb54e61daaa1bb4a0"
  evidence_refs:
    - ".agentplane/tasks/202612300842-STJ5F2/README.md"
    - ".agentplane/tasks/202612300842-STJ5F2/quality/20261230-084703057-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300842-STJ5F2/quality/20261230-084703057-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300842-STJ5F2/quality/20261230-084703057-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300842-STJ5F2/blueprint/resolved-snapshot.json"
    - "796a03a6a79fd8ede6e0f1db253819216fbd9d30"
  findings:
    - "Passed eight Calc tests, seven targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "796a03a6a79fd8ede6e0f1db253819216fbd9d30"
  message: "🐛 STJ5F2 code: Restore Calc hyperlink query preference and keyboard travel"
comments:
  -
    author: "CODER"
    body: "Start: Compare Calc hyperlink page behavior with shared CUI and VCL including cancellation and existing destinations."
  -
    author: "CODER"
    body: "Verified: Passed eight Calc tests, seven targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T08:42:40.498Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Calc hyperlink page behavior with shared CUI and VCL including cancellation and existing destinations."
  -
    type: "verify"
    at: "2026-12-30T08:47:02.498Z"
    author: "CODER"
    state: "ok"
    note: "Passed eight Calc tests, seven targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T08:48:16.950Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed eight Calc tests, seven targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T08:48:16.950Z"
doc_updated_by: "CODER"
description: "Align the connected Calc Internet, Mail and Document hyperlink pages with CUI session preferences, initial focus and VCL response travel. Preserve existing fields and link commands."
sections:
  Summary: |-
    Restore Calc hyperlink query state and keyboard travel

    Align the connected Calc Internet, Mail and Document hyperlink pages with CUI session preferences, initial focus and VCL response travel. Preserve existing fields and link commands.
  Scope: |-
    - In scope: Align the connected Calc Internet, Mail and Document hyperlink pages with CUI session preferences, initial focus and VCL response travel. Preserve existing fields and link commands.
    - Out of scope: unrelated refactors not required for "Restore Calc hyperlink query state and keyboard travel".
  Plan: "Reproduce inconsistent Internet state and focus on existing Mail and Document pages. Use the CUI preference and shared modal controls, keep drafts intact across page changes, verify insertion and return to the grid."
  Verify Steps: "Compare pinned CUI Hyperlink pages and VCL. Check session query state after cancellation, compact layout, focus cycling, field shortcuts and acceptance. Run targeted Calc tests, Chrome, build, scoped TypeScript, lint, formatting and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T08:47:02.498Z — VERIFY — ok

    By: CODER

    Note: Passed eight Calc tests, seven targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T08:47:01.787Z, excerpt_hash=sha256:9158381e420b287fab4eade2e7fb1e827f095d46f29b56f9fae91af477d035bc

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300842-STJ5F2/blueprint/resolved-snapshot.json
    - old_digest: 44a9098219829e71a37efe678f05e6905d4e3973eb492edfb54e61daaa1bb4a0
    - current_digest: 44a9098219829e71a37efe678f05e6905d4e3973eb492edfb54e61daaa1bb4a0
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300842-STJ5F2

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300842-STJ5F2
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
    Evidence: pinned cui/source/dialogs/hyperlinkdlg.cxx Activate, hyperlinkinternettabpage.cxx session state, page SetInitFocus handlers, cui/uiconfig/ui hyperlink pages and vcl/source/window/dlgctrl.cxx. Source comparison without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.STJ5F2.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.STJ5F2.config.ts --project calc --workers=1 --timeout=120000 calc/dialog-surfaces.spec.ts -g "Calc Hyperlink"
    Result: failed before change. The reopened checkbox was unchecked while the model removed queries. The focused Frame entry was clipped at 360 by 390.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.STJ5F2.config.ts --project calc --workers=1 --timeout=120000 calc/dialog-surfaces.spec.ts -g "Calc Hyperlink|Calc delete dialogs stay opaque|Calc structural cell dialogs"
    Command: cd apps/office && npm run test:calc -- calc-hyperlink.test --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScHyperlinkDialog.tsx apps/office/src/sc/browser/presentation/calc-hyperlink.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScHyperlinkDialog.tsx apps/office/src/sc/browser/presentation/calc-hyperlink.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts
    Result: pass after limiting initial focus to dialog mounting. Verified preference persistence, link insertion, drafts across page switches, access keys, cancellation, compact scrolling and orientation change. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Restore Calc hyperlink query state and keyboard travel

Align the connected Calc Internet, Mail and Document hyperlink pages with CUI session preferences, initial focus and VCL response travel. Preserve existing fields and link commands.

## Scope

- In scope: Align the connected Calc Internet, Mail and Document hyperlink pages with CUI session preferences, initial focus and VCL response travel. Preserve existing fields and link commands.
- Out of scope: unrelated refactors not required for "Restore Calc hyperlink query state and keyboard travel".

## Plan

Reproduce inconsistent Internet state and focus on existing Mail and Document pages. Use the CUI preference and shared modal controls, keep drafts intact across page changes, verify insertion and return to the grid.

## Verify Steps

Compare pinned CUI Hyperlink pages and VCL. Check session query state after cancellation, compact layout, focus cycling, field shortcuts and acceptance. Run targeted Calc tests, Chrome, build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T08:47:02.498Z — VERIFY — ok

By: CODER

Note: Passed eight Calc tests, seven targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T08:47:01.787Z, excerpt_hash=sha256:9158381e420b287fab4eade2e7fb1e827f095d46f29b56f9fae91af477d035bc

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300842-STJ5F2/blueprint/resolved-snapshot.json
- old_digest: 44a9098219829e71a37efe678f05e6905d4e3973eb492edfb54e61daaa1bb4a0
- current_digest: 44a9098219829e71a37efe678f05e6905d4e3973eb492edfb54e61daaa1bb4a0
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300842-STJ5F2

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300842-STJ5F2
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

Evidence: pinned cui/source/dialogs/hyperlinkdlg.cxx Activate, hyperlinkinternettabpage.cxx session state, page SetInitFocus handlers, cui/uiconfig/ui hyperlink pages and vcl/source/window/dlgctrl.cxx. Source comparison without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.STJ5F2.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.STJ5F2.config.ts --project calc --workers=1 --timeout=120000 calc/dialog-surfaces.spec.ts -g "Calc Hyperlink"
Result: failed before change. The reopened checkbox was unchecked while the model removed queries. The focused Frame entry was clipped at 360 by 390.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.STJ5F2.config.ts --project calc --workers=1 --timeout=120000 calc/dialog-surfaces.spec.ts -g "Calc Hyperlink|Calc delete dialogs stay opaque|Calc structural cell dialogs"
Command: cd apps/office && npm run test:calc -- calc-hyperlink.test --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScHyperlinkDialog.tsx apps/office/src/sc/browser/presentation/calc-hyperlink.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScHyperlinkDialog.tsx apps/office/src/sc/browser/presentation/calc-hyperlink.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts
Result: pass after limiting initial focus to dialog mounting. Verified preference persistence, link insertion, drafts across page switches, access keys, cancellation, compact scrolling and orientation change. Temporary Chrome config removed.
