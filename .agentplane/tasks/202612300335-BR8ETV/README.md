---
id: "202612300335-BR8ETV"
title: "Align Calc validity list selection and keyboard travel"
result_summary: "Separate Calc dropdown cursor travel from selection and match typed prefixes"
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
  updated_at: "2026-12-30T03:35:17.924Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T03:39:17.349Z"
  updated_by: "CODER"
  note: "Passed 9 targeted Chrome scenarios, 13 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T03:39:17.877Z"
  updated_by: "EVALUATOR"
  note: "Separate Calc dropdown cursor travel from selection and match typed prefixes"
  evaluated_sha: "647fd3646a479f6927fcc3689938c077e5fdf5a7"
  blueprint_digest: "c36741e7d49165d31bfbccb09de0d147a3dc6285ff5d283d14c8b7b5970e4386"
  evidence_refs:
    - ".agentplane/tasks/202612300335-BR8ETV/README.md"
    - ".agentplane/tasks/202612300335-BR8ETV/quality/20261230-033917877-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300335-BR8ETV/quality/20261230-033917877-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300335-BR8ETV/quality/20261230-033917877-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300335-BR8ETV/blueprint/resolved-snapshot.json"
    - "647fd3646a479f6927fcc3689938c077e5fdf5a7"
  findings:
    - "Passed 9 targeted Chrome scenarios, 13 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "647fd3646a479f6927fcc3689938c077e5fdf5a7"
  message: "🐛 BR8ETV code: Separate Calc dropdown cursor travel from selection and match typed prefixes"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc validation list keyboard navigation and acceptance."
  -
    author: "CODER"
    body: "Verified: Passed 9 targeted Chrome scenarios, 13 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T03:35:18.286Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc validation list keyboard navigation and acceptance."
  -
    type: "verify"
    at: "2026-12-30T03:39:17.349Z"
    author: "CODER"
    state: "ok"
    note: "Passed 9 targeted Chrome scenarios, 13 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T03:40:23.643Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 9 targeted Chrome scenarios, 13 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T03:40:23.644Z"
doc_updated_by: "CODER"
description: "Audit connected sheet dropdown initial selection, keyboard travel, cancellation and acceptance against pinned Calc. Correct confirmed differences and verify in Chrome and targeted units."
sections:
  Summary: |-
    Align Calc validity list selection and keyboard travel

    Audit connected sheet dropdown initial selection, keyboard travel, cancellation and acceptance against pinned Calc. Correct confirmed differences and verify in Chrome and targeted units.
  Scope: |-
    - In scope: Audit connected sheet dropdown initial selection, keyboard travel, cancellation and acceptance against pinned Calc. Correct confirmed differences and verify in Chrome and targeted units.
    - Out of scope: unrelated refactors not required for "Align Calc validity list selection and keyboard travel".
  Plan: "Compare initial selection and keyboard traversal with pinned Calc. Reproduce discrepancies in validity lists, fix selection behavior and check cell outcomes."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc validity unit tests and Chrome dropdown scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T03:39:17.349Z — VERIFY — ok

    By: CODER

    Note: Passed 9 targeted Chrome scenarios, 13 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:39:16.620Z, excerpt_hash=sha256:1be794975c3de4a99e5e13da6b9296cae577e7e905d3949abe434af98e5ba579

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300335-BR8ETV/blueprint/resolved-snapshot.json
    - old_digest: c36741e7d49165d31bfbccb09de0d147a3dc6285ff5d283d14c8b7b5970e4386
    - current_digest: c36741e7d49165d31bfbccb09de0d147a3dc6285ff5d283d14c8b7b5970e4386
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300335-BR8ETV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300335-BR8ETV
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.BR8ETV.config.ts --project calc --workers=1 --timeout=30000 validation-button.spec.ts -g "dropdown travel"
    Result: fail before correction. Ctrl+Down selected a row, mouse hover did not move the selection, and printable keys failed to travel. Corrected switch fallthrough, indexed access and test regex before final validation.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.BR8ETV.config.ts --project calc --workers=1 --timeout=30000 validation-button.spec.ts
    Command: cd apps/office && npm run test:calc -- calc-validation.test calc-autoinput.test validation-selection.test calc-validity-dialog validation-list-search.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/validation-button.spec.ts apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/validation-list-search.ts apps/office/src/sc/browser/presentation/validation-list-search.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/validation-button.spec.ts apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/validation-list-search.ts apps/office/src/sc/browser/presentation/validation-list-search.test.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/validation-button.spec.ts apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/validation-list-search.ts apps/office/src/sc/browser/presentation/validation-list-search.test.ts
    Result: pass. 9 Chrome scenarios and 13 unit tests.
    Evidence: Pinned sc/source/ui/view/gridwin.cxx LaunchDataSelectMenu and ScFilterListBox, filterlist.ui hover-selection, vcl/source/treelist/svimpbox.cxx cursor and Space, vcl/source/control/quickselectionengine.cxx prefix matching, repeated character fallback and 2500 ms expiry. Checked duplicates, cancellation, Ctrl travel, hover followed by keyboard travel, Enter and list reopen.
    Scope: Existing Calc selection list. Browser locale lowercasing and VCL formatting-mark filtering approximate native case-insensitive transliteration. Compared pinned source and Chrome without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc validity list selection and keyboard travel

Audit connected sheet dropdown initial selection, keyboard travel, cancellation and acceptance against pinned Calc. Correct confirmed differences and verify in Chrome and targeted units.

## Scope

- In scope: Audit connected sheet dropdown initial selection, keyboard travel, cancellation and acceptance against pinned Calc. Correct confirmed differences and verify in Chrome and targeted units.
- Out of scope: unrelated refactors not required for "Align Calc validity list selection and keyboard travel".

## Plan

Compare initial selection and keyboard traversal with pinned Calc. Reproduce discrepancies in validity lists, fix selection behavior and check cell outcomes.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc validity unit tests and Chrome dropdown scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T03:39:17.349Z — VERIFY — ok

By: CODER

Note: Passed 9 targeted Chrome scenarios, 13 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:39:16.620Z, excerpt_hash=sha256:1be794975c3de4a99e5e13da6b9296cae577e7e905d3949abe434af98e5ba579

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300335-BR8ETV/blueprint/resolved-snapshot.json
- old_digest: c36741e7d49165d31bfbccb09de0d147a3dc6285ff5d283d14c8b7b5970e4386
- current_digest: c36741e7d49165d31bfbccb09de0d147a3dc6285ff5d283d14c8b7b5970e4386
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300335-BR8ETV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300335-BR8ETV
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.BR8ETV.config.ts --project calc --workers=1 --timeout=30000 validation-button.spec.ts -g "dropdown travel"
Result: fail before correction. Ctrl+Down selected a row, mouse hover did not move the selection, and printable keys failed to travel. Corrected switch fallthrough, indexed access and test regex before final validation.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.BR8ETV.config.ts --project calc --workers=1 --timeout=30000 validation-button.spec.ts
Command: cd apps/office && npm run test:calc -- calc-validation.test calc-autoinput.test validation-selection.test calc-validity-dialog validation-list-search.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/validation-button.spec.ts apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/validation-list-search.ts apps/office/src/sc/browser/presentation/validation-list-search.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/validation-button.spec.ts apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/validation-list-search.ts apps/office/src/sc/browser/presentation/validation-list-search.test.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/validation-button.spec.ts apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/validation-list-search.ts apps/office/src/sc/browser/presentation/validation-list-search.test.ts
Result: pass. 9 Chrome scenarios and 13 unit tests.
Evidence: Pinned sc/source/ui/view/gridwin.cxx LaunchDataSelectMenu and ScFilterListBox, filterlist.ui hover-selection, vcl/source/treelist/svimpbox.cxx cursor and Space, vcl/source/control/quickselectionengine.cxx prefix matching, repeated character fallback and 2500 ms expiry. Checked duplicates, cancellation, Ctrl travel, hover followed by keyboard travel, Enter and list reopen.
Scope: Existing Calc selection list. Browser locale lowercasing and VCL formatting-mark filtering approximate native case-insensitive transliteration. Compared pinned source and Chrome without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
