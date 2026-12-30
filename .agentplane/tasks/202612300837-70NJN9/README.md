---
id: "202612300837-70NJN9"
title: "Keep keyboard focus and response handling inside Writer Hyperlink"
result_summary: "Keep Writer Hyperlink focus and key responses inside the dialog"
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
  updated_at: "2026-12-30T08:37:59.072Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T08:40:26.720Z"
  updated_by: "CODER"
  note: "Passed 46 Writer tests, six targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T08:40:27.277Z"
  updated_by: "EVALUATOR"
  note: "Keep Writer Hyperlink focus and key responses inside the dialog"
  evaluated_sha: "43a465ac8451d1de3d3979f0f239cb0dea8c7563"
  blueprint_digest: "563569984a5d7a6a6f516a88993f8a4371e357aa11327d615b0b3ac20c975bd6"
  evidence_refs:
    - ".agentplane/tasks/202612300837-70NJN9/README.md"
    - ".agentplane/tasks/202612300837-70NJN9/quality/20261230-084027277-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300837-70NJN9/quality/20261230-084027277-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300837-70NJN9/quality/20261230-084027277-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300837-70NJN9/blueprint/resolved-snapshot.json"
    - "43a465ac8451d1de3d3979f0f239cb0dea8c7563"
  findings:
    - "Passed 46 Writer tests, six targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "43a465ac8451d1de3d3979f0f239cb0dea8c7563"
  message: "🐛 70NJN9 code: Keep Writer Hyperlink focus and key responses inside the dialog"
comments:
  -
    author: "CODER"
    body: "Start: Compare Writer hyperlink controls with the pinned Internet page and VCL key handlers."
  -
    author: "CODER"
    body: "Verified: Passed 46 Writer tests, six targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T08:37:59.442Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Writer hyperlink controls with the pinned Internet page and VCL key handlers."
  -
    type: "verify"
    at: "2026-12-30T08:40:26.720Z"
    author: "CODER"
    state: "ok"
    note: "Passed 46 Writer tests, six targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T08:41:42.228Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 46 Writer tests, six targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T08:41:42.229Z"
doc_updated_by: "CODER"
description: "Align existing Writer hyperlink fields, keyboard access, cancellation and response buttons with VCL while preserving document selection and dialog scope."
sections:
  Summary: |-
    Keep keyboard focus and response handling inside Writer Hyperlink

    Align existing Writer hyperlink fields, keyboard access, cancellation and response buttons with VCL while preserving document selection and dialog scope.
  Scope: |-
    - In scope: Align existing Writer hyperlink fields, keyboard access, cancellation and response buttons with VCL while preserving document selection and dialog scope.
    - Out of scope: unrelated refactors not required for "Keep keyboard focus and response handling inside Writer Hyperlink".
  Plan: "Verify Writer hyperlink focus travel, restore shared keyboard handling and existing resource access keys, and test compact layout, document focus and link application without adding fields or changing persistence."
  Verify Steps: "Compare VCL dialog handling and Internet page resource keys. Exercise modal travel, disarming, selection replacement and cancellation in targeted Chrome and Writer tests. Run Vite build, scoped TypeScript, lint, formatting and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T08:40:26.720Z — VERIFY — ok

    By: CODER

    Note: Passed 46 Writer tests, six targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T08:40:26.009Z, excerpt_hash=sha256:0eedfde9b6f9b4ccf28d0e1d117115ad28875295512c69334c2e51616ba50029

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300837-70NJN9/blueprint/resolved-snapshot.json
    - old_digest: 563569984a5d7a6a6f516a88993f8a4371e357aa11327d615b0b3ac20c975bd6
    - current_digest: 563569984a5d7a6a6f516a88993f8a4371e357aa11327d615b0b3ac20c975bd6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300837-70NJN9

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300837-70NJN9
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
    Evidence: pinned cui/uiconfig/ui/hyperlinkinternetpage.ui, hyperlinkdlg.ui, HyperlinkInternetTP::SetInitFocus and vcl/source/window/dlgctrl.cxx. Compared source without desktop execution. Retained the existing two responses, with Apply as the submit action.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.70NJN9.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.70NJN9.config.ts --project writer --workers=1 --timeout=120000 writer-document-key.spec.ts -g "Hyperlink cycles"
    Result: failed before fix. Shift+Tab from the first field did not focus Apply at 360 by 390.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.70NJN9.config.ts --project writer --workers=1 --timeout=120000 writer-document-key.spec.ts writer-viewport.spec.ts writer-menu-saved-focus.spec.ts writer-native-hyperlink-mixed-remove.spec.ts -g "Hyperlink|hyperlink|mixed native dispatch"
    Command: cd apps/office && npm run test:writer -- WriterHyperlinkDialog.test native-hyperlink-begin-edit.test native-internet-edit-range.test native-hyperlink-mixed-remove.test --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterHyperlinkDialog.tsx apps/office/src/sw/browser/presentation/WriterHyperlinkDialog.test.tsx apps/office/e2e/writer-document-key.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterHyperlinkDialog.tsx apps/office/src/sw/browser/presentation/WriterHyperlinkDialog.test.tsx apps/office/e2e/writer-document-key.spec.ts
    Result: pass. Verified new and edited links, release and disarming, IME handling, compact focus travel, shared access letters and document viewport. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Keep keyboard focus and response handling inside Writer Hyperlink

Align existing Writer hyperlink fields, keyboard access, cancellation and response buttons with VCL while preserving document selection and dialog scope.

## Scope

- In scope: Align existing Writer hyperlink fields, keyboard access, cancellation and response buttons with VCL while preserving document selection and dialog scope.
- Out of scope: unrelated refactors not required for "Keep keyboard focus and response handling inside Writer Hyperlink".

## Plan

Verify Writer hyperlink focus travel, restore shared keyboard handling and existing resource access keys, and test compact layout, document focus and link application without adding fields or changing persistence.

## Verify Steps

Compare VCL dialog handling and Internet page resource keys. Exercise modal travel, disarming, selection replacement and cancellation in targeted Chrome and Writer tests. Run Vite build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T08:40:26.720Z — VERIFY — ok

By: CODER

Note: Passed 46 Writer tests, six targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T08:40:26.009Z, excerpt_hash=sha256:0eedfde9b6f9b4ccf28d0e1d117115ad28875295512c69334c2e51616ba50029

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300837-70NJN9/blueprint/resolved-snapshot.json
- old_digest: 563569984a5d7a6a6f516a88993f8a4371e357aa11327d615b0b3ac20c975bd6
- current_digest: 563569984a5d7a6a6f516a88993f8a4371e357aa11327d615b0b3ac20c975bd6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300837-70NJN9

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300837-70NJN9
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

Evidence: pinned cui/uiconfig/ui/hyperlinkinternetpage.ui, hyperlinkdlg.ui, HyperlinkInternetTP::SetInitFocus and vcl/source/window/dlgctrl.cxx. Compared source without desktop execution. Retained the existing two responses, with Apply as the submit action.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.70NJN9.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.70NJN9.config.ts --project writer --workers=1 --timeout=120000 writer-document-key.spec.ts -g "Hyperlink cycles"
Result: failed before fix. Shift+Tab from the first field did not focus Apply at 360 by 390.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.70NJN9.config.ts --project writer --workers=1 --timeout=120000 writer-document-key.spec.ts writer-viewport.spec.ts writer-menu-saved-focus.spec.ts writer-native-hyperlink-mixed-remove.spec.ts -g "Hyperlink|hyperlink|mixed native dispatch"
Command: cd apps/office && npm run test:writer -- WriterHyperlinkDialog.test native-hyperlink-begin-edit.test native-internet-edit-range.test native-hyperlink-mixed-remove.test --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterHyperlinkDialog.tsx apps/office/src/sw/browser/presentation/WriterHyperlinkDialog.test.tsx apps/office/e2e/writer-document-key.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterHyperlinkDialog.tsx apps/office/src/sw/browser/presentation/WriterHyperlinkDialog.test.tsx apps/office/e2e/writer-document-key.spec.ts
Result: pass. Verified new and edited links, release and disarming, IME handling, compact focus travel, shared access letters and document viewport. Temporary Chrome config removed.
