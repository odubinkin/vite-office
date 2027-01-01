---
id: "202701011224-MTKFY8"
title: "Audit Writer table formatting focus and viewport through clipped controls"
result_summary: "Keep IME keys in font controls and verify Writer table formatting scroll"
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
  updated_at: "2027-01-01T12:25:36.981Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T12:29:10.204Z"
  updated_by: "CODER"
  note: "Passed 21 focused unit checks, 15 Chrome Writer and Calc scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T12:29:10.737Z"
  updated_by: "EVALUATOR"
  note: "Keep IME keys in font controls and verify Writer table formatting scroll"
  evaluated_sha: "63caa6400c470cf55f10031e729467c723291dfb"
  blueprint_digest: "d87617efda350701efd79b385ac2fbcf50c93429bad5c8be41539999fcf9fe5a"
  evidence_refs:
    - ".agentplane/tasks/202701011224-MTKFY8/README.md"
    - ".agentplane/tasks/202701011224-MTKFY8/quality/20270101-122910737-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011224-MTKFY8/quality/20270101-122910737-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011224-MTKFY8/quality/20270101-122910737-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011224-MTKFY8/blueprint/resolved-snapshot.json"
    - "63caa6400c470cf55f10031e729467c723291dfb"
  findings:
    - "Passed 21 focused unit checks, 15 Chrome Writer and Calc scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "63caa6400c470cf55f10031e729467c723291dfb"
  message: "🐛 MTKFY8 code: Keep IME keys in font controls and verify Writer table formatting scroll"
comments:
  -
    author: "CODER"
    body: "Start: Verify later-page Writer selection and viewport across toolbar actions."
  -
    author: "CODER"
    body: "Verified: Passed 21 focused unit checks, 15 Chrome Writer and Calc scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T12:25:37.338Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify later-page Writer selection and viewport across toolbar actions."
  -
    type: "verify"
    at: "2027-01-01T12:29:10.204Z"
    author: "CODER"
    state: "ok"
    note: "Passed 21 focused unit checks, 15 Chrome Writer and Calc scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T12:30:16.850Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 21 focused unit checks, 15 Chrome Writer and Calc scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T12:30:16.851Z"
doc_updated_by: "CODER"
description: "Verify selection and viewport during existing Writer table text formatting on later pages from toolbar and More Commands. Correct observed browser discrepancies with native editing."
sections:
  Summary: |-
    Audit Writer table formatting focus and viewport through clipped controls

    Verify selection and viewport during existing Writer table text formatting on later pages from toolbar and More Commands. Correct observed browser discrepancies with native editing.
  Scope: "Existing Writer table text formatting, formatting toolbar focus, Writer viewport and focused browser coverage. No new commands."
  Plan: "Exercise later-page table text through toolbar formatting, clipped controls, cancellation, undo and redo. Check scroll and actual selected text, address verified discrepancies and record targeted results."
  Verify Steps: "Compare native Writer focus and visibility in pinned sources. Run targeted Writer Chrome formatting and viewport tests against Vite build, scoped TypeScript, ESLint, Prettier and git diff --check. Run related unit tests if runtime changes."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T12:29:10.204Z — VERIFY — ok

    By: CODER

    Note: Passed 21 focused unit checks, 15 Chrome Writer and Calc scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:29:09.514Z, excerpt_hash=sha256:24f36a8e2c9bda2116bda46ad9bc775624eab23671f7e8fdbf672269bea8b308

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011224-MTKFY8/blueprint/resolved-snapshot.json
    - old_digest: d87617efda350701efd79b385ac2fbcf50c93429bad5c8be41539999fcf9fe5a
    - current_digest: d87617efda350701efd79b385ac2fbcf50c93429bad5c8be41539999fcf9fe5a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011224-MTKFY8

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011224-MTKFY8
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
    Scope: shared font controls and toolbar keyboard routing plus later-page Writer cell selection and viewport. Compared pinned sw/source/uibase/docvw/edtwin.cxx GetFocus, sw/source/core/crsr/crsrsh.cxx visibility checks, svx/source/tbxctrls/tbunocontroller.cxx selection and focus release, and vcl/osx/salframeview.mm keyDown input interpretation. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.MTKFY8.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.MTKFY8.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "table font size"
    Result: pass with the correct body focus locator. Evidence: at 320 and 1600px selected text and scroll remained stable across apply, undo, redo. Initial test incorrectly searched for a nested editing host inside the host itself.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.MTKFY8.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "table font draft"
    Result: fail before fix on both fields, pass after. Evidence: process Enter was intercepted after composition. Chrome CDP and synthetic process keys, not OS input.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:shared -- FontNameBox.test.tsx ComboBox.test.tsx --maxWorkers=1 && npm run test:writer -- FontCommandSelects.test.tsx --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.MTKFY8.config.ts --project writer --project shared --workers=1 --timeout=45000 writer-viewport.spec.ts writer-font-name-focus.spec.ts toolbar-navigation.spec.ts -g "table font|editing and formatting on a later|editable font-name|font size travel|reveals the selected font size|completes font names|font family popup"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-viewport.spec.ts apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSizeBox.tsx apps/office/src/framework/browser/presentation/OfficeToolbar.tsx && node_modules/.bin/prettier --check apps/office/e2e/writer-viewport.spec.ts apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSizeBox.tsx apps/office/src/framework/browser/presentation/OfficeToolbar.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-viewport.spec.ts apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSizeBox.tsx apps/office/src/framework/browser/presentation/OfficeToolbar.tsx
    Result: pass. Evidence: 17 shared and 4 Writer unit checks, 15 Chrome scenarios including candidate confirmation, Tab, ArrowDown, Escape, cancellation and subsequent typing in the original cell. Static checks and build passed. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Audit Writer table formatting focus and viewport through clipped controls

Verify selection and viewport during existing Writer table text formatting on later pages from toolbar and More Commands. Correct observed browser discrepancies with native editing.

## Scope

Existing Writer table text formatting, formatting toolbar focus, Writer viewport and focused browser coverage. No new commands.

## Plan

Exercise later-page table text through toolbar formatting, clipped controls, cancellation, undo and redo. Check scroll and actual selected text, address verified discrepancies and record targeted results.

## Verify Steps

Compare native Writer focus and visibility in pinned sources. Run targeted Writer Chrome formatting and viewport tests against Vite build, scoped TypeScript, ESLint, Prettier and git diff --check. Run related unit tests if runtime changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T12:29:10.204Z — VERIFY — ok

By: CODER

Note: Passed 21 focused unit checks, 15 Chrome Writer and Calc scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:29:09.514Z, excerpt_hash=sha256:24f36a8e2c9bda2116bda46ad9bc775624eab23671f7e8fdbf672269bea8b308

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011224-MTKFY8/blueprint/resolved-snapshot.json
- old_digest: d87617efda350701efd79b385ac2fbcf50c93429bad5c8be41539999fcf9fe5a
- current_digest: d87617efda350701efd79b385ac2fbcf50c93429bad5c8be41539999fcf9fe5a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011224-MTKFY8

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011224-MTKFY8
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

Scope: shared font controls and toolbar keyboard routing plus later-page Writer cell selection and viewport. Compared pinned sw/source/uibase/docvw/edtwin.cxx GetFocus, sw/source/core/crsr/crsrsh.cxx visibility checks, svx/source/tbxctrls/tbunocontroller.cxx selection and focus release, and vcl/osx/salframeview.mm keyDown input interpretation. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.MTKFY8.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.MTKFY8.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "table font size"
Result: pass with the correct body focus locator. Evidence: at 320 and 1600px selected text and scroll remained stable across apply, undo, redo. Initial test incorrectly searched for a nested editing host inside the host itself.
Command: node_modules/.bin/playwright test --config apps/office/playwright.MTKFY8.config.ts --project writer --workers=1 --timeout=45000 writer-viewport.spec.ts -g "table font draft"
Result: fail before fix on both fields, pass after. Evidence: process Enter was intercepted after composition. Chrome CDP and synthetic process keys, not OS input.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:shared -- FontNameBox.test.tsx ComboBox.test.tsx --maxWorkers=1 && npm run test:writer -- FontCommandSelects.test.tsx --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.MTKFY8.config.ts --project writer --project shared --workers=1 --timeout=45000 writer-viewport.spec.ts writer-font-name-focus.spec.ts toolbar-navigation.spec.ts -g "table font|editing and formatting on a later|editable font-name|font size travel|reveals the selected font size|completes font names|font family popup"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-viewport.spec.ts apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSizeBox.tsx apps/office/src/framework/browser/presentation/OfficeToolbar.tsx && node_modules/.bin/prettier --check apps/office/e2e/writer-viewport.spec.ts apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSizeBox.tsx apps/office/src/framework/browser/presentation/OfficeToolbar.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-viewport.spec.ts apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSizeBox.tsx apps/office/src/framework/browser/presentation/OfficeToolbar.tsx
Result: pass. Evidence: 17 shared and 4 Writer unit checks, 15 Chrome scenarios including candidate confirmation, Tab, ArrowDown, Escape, cancellation and subsequent typing in the original cell. Static checks and build passed. Temporary Chrome config removed.
