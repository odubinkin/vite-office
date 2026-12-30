---
id: "202612300849-ZQ1MPH"
title: "Keep active Writer and Calc dialog tabs visible through resize"
result_summary: "Keep active dialog tabs visible across both layout directions"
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
  updated_at: "2026-12-30T08:49:56.312Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T08:56:13.611Z"
  updated_by: "CODER"
  note: "Passed 19 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T08:56:14.143Z"
  updated_by: "EVALUATOR"
  note: "Keep active dialog tabs visible across both layout directions"
  evaluated_sha: "15ac343e996ae1180f8f3a87641a6e3ae4216d44"
  blueprint_digest: "a56e8fe39a94baff205113821a0d82ea254d15f94cff5677b65ff5d122669113"
  evidence_refs:
    - ".agentplane/tasks/202612300849-ZQ1MPH/README.md"
    - ".agentplane/tasks/202612300849-ZQ1MPH/quality/20261230-085614143-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300849-ZQ1MPH/quality/20261230-085614143-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300849-ZQ1MPH/quality/20261230-085614143-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300849-ZQ1MPH/blueprint/resolved-snapshot.json"
    - "15ac343e996ae1180f8f3a87641a6e3ae4216d44"
  findings:
    - "Passed 19 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "15ac343e996ae1180f8f3a87641a6e3ae4216d44"
  message: "🐛 ZQ1MPH code: Keep active dialog tabs visible across both layout directions"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce selected tab clipping while resizing and compare focus and navigation with VCL."
  -
    author: "CODER"
    body: "Verified: Passed 19 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T08:49:56.706Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce selected tab clipping while resizing and compare focus and navigation with VCL."
  -
    type: "verify"
    at: "2026-12-30T08:56:13.611Z"
    author: "CODER"
    state: "ok"
    note: "Passed 19 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T08:57:30.952Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 19 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T08:57:30.953Z"
doc_updated_by: "CODER"
description: "Audit existing scrollable notebook strips. Preserve the current page and field focus across compact and desktop layouts and support vertical travel in displayed side tabs."
sections:
  Summary: |-
    Keep active Writer and Calc dialog tabs visible through resize

    Audit existing scrollable notebook strips. Preserve the current page and field focus across compact and desktop layouts and support vertical travel in displayed side tabs.
  Scope: |-
    - In scope: Audit existing scrollable notebook strips. Preserve the current page and field focus across compact and desktop layouts and support vertical travel in displayed side tabs.
    - Out of scope: unrelated refactors not required for "Keep active Writer and Calc dialog tabs visible through resize".
  Plan: "Exercise selected tabs in both axes during resizing. Extend shared strip visibility and orientation handling, apply to existing scrollable dialogs, preserve field focus and validate keyboard and pointer paths."
  Verify Steps: "Compare pinned VCL tab layout and arrow handling. Test compact and short Writer/Calc dialogs in Chrome, checking visible active tabs, keyboard travel and unchanged focus and drafts. Run build, scoped TypeScript, lint, formatting and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T08:56:13.611Z — VERIFY — ok

    By: CODER

    Note: Passed 19 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T08:56:12.913Z, excerpt_hash=sha256:37feab89c95b10b1f1649af9fe840fc4549c5cf384fb7f227140eb4916975f5e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300849-ZQ1MPH/blueprint/resolved-snapshot.json
    - old_digest: a56e8fe39a94baff205113821a0d82ea254d15f94cff5677b65ff5d122669113
    - current_digest: a56e8fe39a94baff205113821a0d82ea254d15f94cff5677b65ff5d122669113
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300849-ZQ1MPH

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300849-ZQ1MPH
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
    Evidence: pinned vcl/source/control/tabctrl.cxx selected row positioning and keyboard travel. Shared browser vertical arrow mapping follows rendered dialog layout. Source comparison without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.ZQ1MPH.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.ZQ1MPH.config.ts --project writer --workers=1 --timeout=120000 writer-modeless-layout.spec.ts writer-native-table-column-page.spec.ts -g "active page visible|Table Properties keyboard navigation"
    Result: fail before fix. Fields and Paragraph tabs were fully clipped on resize with focus inside another control. ArrowDown could not move from Table to Text Flow.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.ZQ1MPH.config.ts --project writer calc --workers=1 --timeout=120000 calc/status-controls.spec.ts calc/dialog-surfaces.spec.ts writer-viewport.spec.ts writer-modeless-layout.spec.ts writer-native-table-column-page.spec.ts -g "active page visible|Table Properties|compact field pages|section notebook|Calc Hyperlink|innermost header|after paragraph|delete dialogs stay opaque"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/vcl/browser/tab-control.ts apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterParagraphDialog.tsx apps/office/src/sw/browser/presentation/WriterFieldsDialog.tsx apps/office/src/sw/browser/presentation/WriterSectionOptionsDialog.tsx apps/office/src/sc/browser/presentation/ScHyperlinkDialog.tsx apps/office/src/sc/browser/presentation/pagedlg/ScHFEditDlg.tsx apps/office/e2e/writer-modeless-layout.spec.ts apps/office/e2e/writer-native-table-column-page.spec.ts apps/office/e2e/calc/status-controls.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/vcl/browser/tab-control.ts apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterParagraphDialog.tsx apps/office/src/sw/browser/presentation/WriterFieldsDialog.tsx apps/office/src/sw/browser/presentation/WriterSectionOptionsDialog.tsx apps/office/src/sc/browser/presentation/ScHyperlinkDialog.tsx apps/office/src/sc/browser/presentation/pagedlg/ScHFEditDlg.tsx apps/office/e2e/writer-modeless-layout.spec.ts apps/office/e2e/writer-native-table-column-page.spec.ts apps/office/e2e/calc/status-controls.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/vcl/browser/tab-control.ts apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterParagraphDialog.tsx apps/office/src/sw/browser/presentation/WriterFieldsDialog.tsx apps/office/src/sw/browser/presentation/WriterSectionOptionsDialog.tsx apps/office/src/sc/browser/presentation/ScHyperlinkDialog.tsx apps/office/src/sc/browser/presentation/pagedlg/ScHFEditDlg.tsx apps/office/e2e/writer-modeless-layout.spec.ts apps/office/e2e/writer-native-table-column-page.spec.ts apps/office/e2e/calc/status-controls.spec.ts
    Result: pass. Verified horizontal and vertical active label visibility, nested Calc tab strips, document scroll stability during keyboard travel, focus retention, page validation and opaque Calc deletion panels at four sizes. Removed temporary Chrome config.
id_source: "generated"
---
## Summary

Keep active Writer and Calc dialog tabs visible through resize

Audit existing scrollable notebook strips. Preserve the current page and field focus across compact and desktop layouts and support vertical travel in displayed side tabs.

## Scope

- In scope: Audit existing scrollable notebook strips. Preserve the current page and field focus across compact and desktop layouts and support vertical travel in displayed side tabs.
- Out of scope: unrelated refactors not required for "Keep active Writer and Calc dialog tabs visible through resize".

## Plan

Exercise selected tabs in both axes during resizing. Extend shared strip visibility and orientation handling, apply to existing scrollable dialogs, preserve field focus and validate keyboard and pointer paths.

## Verify Steps

Compare pinned VCL tab layout and arrow handling. Test compact and short Writer/Calc dialogs in Chrome, checking visible active tabs, keyboard travel and unchanged focus and drafts. Run build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T08:56:13.611Z — VERIFY — ok

By: CODER

Note: Passed 19 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T08:56:12.913Z, excerpt_hash=sha256:37feab89c95b10b1f1649af9fe840fc4549c5cf384fb7f227140eb4916975f5e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300849-ZQ1MPH/blueprint/resolved-snapshot.json
- old_digest: a56e8fe39a94baff205113821a0d82ea254d15f94cff5677b65ff5d122669113
- current_digest: a56e8fe39a94baff205113821a0d82ea254d15f94cff5677b65ff5d122669113
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300849-ZQ1MPH

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300849-ZQ1MPH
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

Evidence: pinned vcl/source/control/tabctrl.cxx selected row positioning and keyboard travel. Shared browser vertical arrow mapping follows rendered dialog layout. Source comparison without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.ZQ1MPH.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.ZQ1MPH.config.ts --project writer --workers=1 --timeout=120000 writer-modeless-layout.spec.ts writer-native-table-column-page.spec.ts -g "active page visible|Table Properties keyboard navigation"
Result: fail before fix. Fields and Paragraph tabs were fully clipped on resize with focus inside another control. ArrowDown could not move from Table to Text Flow.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.ZQ1MPH.config.ts --project writer calc --workers=1 --timeout=120000 calc/status-controls.spec.ts calc/dialog-surfaces.spec.ts writer-viewport.spec.ts writer-modeless-layout.spec.ts writer-native-table-column-page.spec.ts -g "active page visible|Table Properties|compact field pages|section notebook|Calc Hyperlink|innermost header|after paragraph|delete dialogs stay opaque"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/vcl/browser/tab-control.ts apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterParagraphDialog.tsx apps/office/src/sw/browser/presentation/WriterFieldsDialog.tsx apps/office/src/sw/browser/presentation/WriterSectionOptionsDialog.tsx apps/office/src/sc/browser/presentation/ScHyperlinkDialog.tsx apps/office/src/sc/browser/presentation/pagedlg/ScHFEditDlg.tsx apps/office/e2e/writer-modeless-layout.spec.ts apps/office/e2e/writer-native-table-column-page.spec.ts apps/office/e2e/calc/status-controls.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/vcl/browser/tab-control.ts apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterParagraphDialog.tsx apps/office/src/sw/browser/presentation/WriterFieldsDialog.tsx apps/office/src/sw/browser/presentation/WriterSectionOptionsDialog.tsx apps/office/src/sc/browser/presentation/ScHyperlinkDialog.tsx apps/office/src/sc/browser/presentation/pagedlg/ScHFEditDlg.tsx apps/office/e2e/writer-modeless-layout.spec.ts apps/office/e2e/writer-native-table-column-page.spec.ts apps/office/e2e/calc/status-controls.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/vcl/browser/tab-control.ts apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterParagraphDialog.tsx apps/office/src/sw/browser/presentation/WriterFieldsDialog.tsx apps/office/src/sw/browser/presentation/WriterSectionOptionsDialog.tsx apps/office/src/sc/browser/presentation/ScHyperlinkDialog.tsx apps/office/src/sc/browser/presentation/pagedlg/ScHFEditDlg.tsx apps/office/e2e/writer-modeless-layout.spec.ts apps/office/e2e/writer-native-table-column-page.spec.ts apps/office/e2e/calc/status-controls.spec.ts
Result: pass. Verified horizontal and vertical active label visibility, nested Calc tab strips, document scroll stability during keyboard travel, focus retention, page validation and opaque Calc deletion panels at four sizes. Removed temporary Chrome config.
