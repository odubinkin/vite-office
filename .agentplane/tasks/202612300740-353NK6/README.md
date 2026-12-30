---
id: "202612300740-353NK6"
title: "Audit Writer table dialog focus and viewport restoration on later pages"
result_summary: "Preserve Writer table drafts and restore dialog keyboard focus"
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
  updated_at: "2026-12-30T07:42:08.171Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T07:51:46.215Z"
  updated_by: "CODER"
  note: "Passed 31 Writer tests, seven Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T07:51:50.597Z"
  updated_by: "EVALUATOR"
  note: "Preserve Writer table drafts and restore dialog keyboard focus"
  evaluated_sha: "60eccfb4a50effbc86c284d2878d18bc9175cecf"
  blueprint_digest: "59f31e2921edbb490fa2be621435e0b4e7279fcdc3fca1bdc4cb391e774f969d"
  evidence_refs:
    - ".agentplane/tasks/202612300740-353NK6/README.md"
    - ".agentplane/tasks/202612300740-353NK6/quality/20261230-075150597-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300740-353NK6/quality/20261230-075150597-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300740-353NK6/quality/20261230-075150597-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300740-353NK6/blueprint/resolved-snapshot.json"
    - "60eccfb4a50effbc86c284d2878d18bc9175cecf"
  findings:
    - "Passed 31 Writer tests, seven Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "60eccfb4a50effbc86c284d2878d18bc9175cecf"
  message: "🐛 353NK6 code: Preserve Writer table drafts and restore dialog keyboard focus"
comments:
  -
    author: "CODER"
    body: "Start: Verify table properties focus, page resets and return to the Writer canvas."
  -
    author: "CODER"
    body: "Verified: Passed 31 Writer tests, seven Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T07:42:08.921Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify table properties focus, page resets and return to the Writer canvas."
  -
    type: "verify"
    at: "2026-12-30T07:51:46.215Z"
    author: "CODER"
    state: "ok"
    note: "Passed 31 Writer tests, seven Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T07:56:31.419Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 31 Writer tests, seven Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T07:56:31.421Z"
doc_updated_by: "CODER"
description: "Trace existing table dialog cancellation, execution and subsequent editing on scrolled pages. Compare with Writer and VCL and fix confirmed focus or scroll mismatches."
sections:
  Summary: |-
    Audit Writer table dialog focus and viewport restoration on later pages

    Trace existing table dialog cancellation, execution and subsequent editing on scrolled pages. Compare with Writer and VCL and fix confirmed focus or scroll mismatches.
  Scope: |-
    - In scope: Trace existing table dialog cancellation, execution and subsequent editing on scrolled pages. Compare with Writer and VCL and fix confirmed focus or scroll mismatches.
    - Out of scope: unrelated refactors not required for "Audit Writer table dialog focus and viewport restoration on later pages".
  Plan: "Compare Writer table properties responses with VCL and current-page Reset with Sfx and SvxBkgTabPage. Isolate background and border drafts, restore modal keyboard and focus behavior, verify cancel and accepted changes on later pages."
  Verify Steps: "Compare pinned Writer sources. Run targeted Writer table dialog tests and Chrome table properties and viewport scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T07:51:46.215Z — VERIFY — ok

    By: CODER

    Note: Passed 31 Writer tests, seven Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T07:51:42.277Z, excerpt_hash=sha256:6938a19bf564d415ddc6d8365365ba487fc609a231f266f5034cbdabba64697d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300740-353NK6/blueprint/resolved-snapshot.json
    - old_digest: 59f31e2921edbb490fa2be621435e0b4e7279fcdc3fca1bdc4cb391e774f969d
    - current_digest: 59f31e2921edbb490fa2be621435e0b4e7279fcdc3fca1bdc4cb391e774f969d
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300740-353NK6

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300740-353NK6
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.353NK6.config.ts --project writer --workers=1 --timeout=120000 writer-viewport.spec.ts -g "Table Properties keeps"
    Command: cd apps/office && npm run test:writer -- WriterTableBackground.test  --maxWorkers=1 --testTimeout=120000
    Result: fail before fix. Background Reset discarded the pending adjacent-border checkbox. Shift+Tab from the first page failed to focus OK.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.353NK6.config.ts --project writer --workers=1 --timeout=120000 writer-viewport.spec.ts writer-native-table-column-page.spec.ts writer-native-table-properties-reset.spec.ts -g "Table Properties|current-page table Reset"
    Command: cd apps/office && npm run test:writer -- WriterTableBackground.test WriterTableDialog.test native-table-border-changed-items.test native-table-name-page.test --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/vcl/browser/dialog-controls.ts
    Result: pass after correcting metric key scope. Verified mnemonic collisions and digits, keyboard responses, cancellation while scrolled, re-entry after accepted edit, active-page reset and history.
    Evidence: sfx2/source/dialog/tabdlg.cxx ResetHdl, cui/source/tabpages/backgrnd.cxx Reset, sw/uiconfig/swriter/ui/tableproperties.ui and table page resources, vcl/source/window/dlgctrl.cxx.
    Scope: Connected Writer Table Properties dialog. Compared pinned sources without desktop execution. Removed temporary Chrome config.
id_source: "generated"
---
## Summary

Audit Writer table dialog focus and viewport restoration on later pages

Trace existing table dialog cancellation, execution and subsequent editing on scrolled pages. Compare with Writer and VCL and fix confirmed focus or scroll mismatches.

## Scope

- In scope: Trace existing table dialog cancellation, execution and subsequent editing on scrolled pages. Compare with Writer and VCL and fix confirmed focus or scroll mismatches.
- Out of scope: unrelated refactors not required for "Audit Writer table dialog focus and viewport restoration on later pages".

## Plan

Compare Writer table properties responses with VCL and current-page Reset with Sfx and SvxBkgTabPage. Isolate background and border drafts, restore modal keyboard and focus behavior, verify cancel and accepted changes on later pages.

## Verify Steps

Compare pinned Writer sources. Run targeted Writer table dialog tests and Chrome table properties and viewport scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T07:51:46.215Z — VERIFY — ok

By: CODER

Note: Passed 31 Writer tests, seven Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T07:51:42.277Z, excerpt_hash=sha256:6938a19bf564d415ddc6d8365365ba487fc609a231f266f5034cbdabba64697d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300740-353NK6/blueprint/resolved-snapshot.json
- old_digest: 59f31e2921edbb490fa2be621435e0b4e7279fcdc3fca1bdc4cb391e774f969d
- current_digest: 59f31e2921edbb490fa2be621435e0b4e7279fcdc3fca1bdc4cb391e774f969d
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300740-353NK6

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300740-353NK6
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.353NK6.config.ts --project writer --workers=1 --timeout=120000 writer-viewport.spec.ts -g "Table Properties keeps"
Command: cd apps/office && npm run test:writer -- WriterTableBackground.test  --maxWorkers=1 --testTimeout=120000
Result: fail before fix. Background Reset discarded the pending adjacent-border checkbox. Shift+Tab from the first page failed to focus OK.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.353NK6.config.ts --project writer --workers=1 --timeout=120000 writer-viewport.spec.ts writer-native-table-column-page.spec.ts writer-native-table-properties-reset.spec.ts -g "Table Properties|current-page table Reset"
Command: cd apps/office && npm run test:writer -- WriterTableBackground.test WriterTableDialog.test native-table-border-changed-items.test native-table-name-page.test --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/vcl/browser/dialog-controls.ts
Result: pass after correcting metric key scope. Verified mnemonic collisions and digits, keyboard responses, cancellation while scrolled, re-entry after accepted edit, active-page reset and history.
Evidence: sfx2/source/dialog/tabdlg.cxx ResetHdl, cui/source/tabpages/backgrnd.cxx Reset, sw/uiconfig/swriter/ui/tableproperties.ui and table page resources, vcl/source/window/dlgctrl.cxx.
Scope: Connected Writer Table Properties dialog. Compared pinned sources without desktop execution. Removed temporary Chrome config.
