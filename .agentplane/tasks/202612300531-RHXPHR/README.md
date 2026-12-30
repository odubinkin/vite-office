---
id: "202612300531-RHXPHR"
title: "Align Calc iteration threshold validation and correction in Options"
result_summary: "Restore Calc minimum change warning, focus and localized numeric input"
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
  updated_at: "2026-12-30T05:32:47.604Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T05:35:55.850Z"
  updated_by: "CODER"
  note: "Passed 63 targeted Calc tests, 5 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T05:35:56.403Z"
  updated_by: "EVALUATOR"
  note: "Restore Calc minimum change warning, focus and localized numeric input"
  evaluated_sha: "57c317a9b74002d26dd2487eea5508d1c7408189"
  blueprint_digest: "9780bfb52b04af0d93bc84108543c6cd6778da0e2175d53da308e121dcc89552"
  evidence_refs:
    - ".agentplane/tasks/202612300531-RHXPHR/README.md"
    - ".agentplane/tasks/202612300531-RHXPHR/quality/20261230-053556403-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300531-RHXPHR/quality/20261230-053556403-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300531-RHXPHR/quality/20261230-053556403-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300531-RHXPHR/blueprint/resolved-snapshot.json"
    - "57c317a9b74002d26dd2487eea5508d1c7408189"
  findings:
    - "Passed 63 targeted Calc tests, 5 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "57c317a9b74002d26dd2487eea5508d1c7408189"
  message: "🐛 RHXPHR code: Restore Calc minimum change warning, focus and localized numeric input"
comments:
  -
    author: "CODER"
    body: "Start: align Calc iteration increment validation, modal warning and return to the invalid minimum change field with native behavior."
  -
    author: "CODER"
    body: "Verified: Passed 63 targeted Calc tests, 5 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T05:32:47.979Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align Calc iteration increment validation, modal warning and return to the invalid minimum change field with native behavior."
  -
    type: "verify"
    at: "2026-12-30T05:35:55.850Z"
    author: "CODER"
    state: "ok"
    note: "Passed 63 targeted Calc tests, 5 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T05:37:12.769Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 63 targeted Calc tests, 5 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T05:37:12.770Z"
doc_updated_by: "CODER"
description: "Check the connected minimum change field against pinned Calc validation and restore native correction behavior on page changes and submission."
sections:
  Summary: |-
    Align Calc iteration threshold validation and correction in Options

    Check the connected minimum change field against pinned Calc validation and restore native correction behavior on page changes and submission.
  Scope: |-
    - In scope: Check the connected minimum change field against pinned Calc validation and restore native correction behavior on page changes and submission.
    - Out of scope: unrelated refactors not required for "Align Calc iteration threshold validation and correction in Options".
  Plan: "1. CODER compare the native positive increment check and warning focus. 2. Preserve typed input, validate with RTL and locale separators and reuse the shared warning on page changes and submission. 3. Verify correction, cancellation and accepted values in focused tests."
  Verify Steps: "Compare pinned ScDoubleField, Calc options and locale parsing. Test invalid and valid drafts through targeted Calc options tests, Chrome options and view scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T05:35:55.850Z — VERIFY — ok

    By: CODER

    Note: Passed 63 targeted Calc tests, 5 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:35:55.117Z, excerpt_hash=sha256:68442be7567cfc6e41a9afc72929e77f5ff86960f3f2ee63564db6ac90f1c8bd

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300531-RHXPHR/blueprint/resolved-snapshot.json
    - old_digest: 9780bfb52b04af0d93bc84108543c6cd6778da0e2175d53da308e121dcc89552
    - current_digest: 9780bfb52b04af0d93bc84108543c6cd6778da0e2175d53da308e121dcc89552
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300531-RHXPHR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300531-RHXPHR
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.RHXPHR.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "returns to the minimum"
    Result: fail before fix. No warning dialog appeared for an invalid increment.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.RHXPHR.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "Calc keeps Options|Options tree|colors the actual formula"
    Command: cd apps/office && npm run test:calc -- calc-options.test calc-sort-lists.test calc-worksheet-aids.test calc-range-finder.test calc-zoom.test calc-general-options.test calc-label-ranges.test calc-named-ranges.test calc-paste-options.test --maxWorkers=1
    Command: cd apps/office && npm run test:calc -- calc-options.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/source/ui/optdlg/tpcalc.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/source/ui/optdlg/tpcalc.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/source/ui/optdlg/tpcalc.ts
    Result: pass. 63 tests across 9 Calc files and 5 Chrome scenarios. Confirmed grouped German decimal input, scientific spelling, zero and trailing text rejection, Enter and Escape, and re-opening after correction.
    Evidence: Pinned sc/source/ui/optdlg/tpcalc.cxx DeactivatePage warns then focuses the field. sc/source/ui/cctrl/editfield.cxx uses full RTL parse and six significant digits. unotools/source/i18n/localedatawrapper.cxx retries a matching alternate separator.
    Scope: Existing Calculate draft only. If iteration is disabled after an invalid entry, focus the enabling checkbox. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc iteration threshold validation and correction in Options

Check the connected minimum change field against pinned Calc validation and restore native correction behavior on page changes and submission.

## Scope

- In scope: Check the connected minimum change field against pinned Calc validation and restore native correction behavior on page changes and submission.
- Out of scope: unrelated refactors not required for "Align Calc iteration threshold validation and correction in Options".

## Plan

1. CODER compare the native positive increment check and warning focus. 2. Preserve typed input, validate with RTL and locale separators and reuse the shared warning on page changes and submission. 3. Verify correction, cancellation and accepted values in focused tests.

## Verify Steps

Compare pinned ScDoubleField, Calc options and locale parsing. Test invalid and valid drafts through targeted Calc options tests, Chrome options and view scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T05:35:55.850Z — VERIFY — ok

By: CODER

Note: Passed 63 targeted Calc tests, 5 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:35:55.117Z, excerpt_hash=sha256:68442be7567cfc6e41a9afc72929e77f5ff86960f3f2ee63564db6ac90f1c8bd

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300531-RHXPHR/blueprint/resolved-snapshot.json
- old_digest: 9780bfb52b04af0d93bc84108543c6cd6778da0e2175d53da308e121dcc89552
- current_digest: 9780bfb52b04af0d93bc84108543c6cd6778da0e2175d53da308e121dcc89552
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300531-RHXPHR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300531-RHXPHR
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.RHXPHR.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "returns to the minimum"
Result: fail before fix. No warning dialog appeared for an invalid increment.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.RHXPHR.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "Calc keeps Options|Options tree|colors the actual formula"
Command: cd apps/office && npm run test:calc -- calc-options.test calc-sort-lists.test calc-worksheet-aids.test calc-range-finder.test calc-zoom.test calc-general-options.test calc-label-ranges.test calc-named-ranges.test calc-paste-options.test --maxWorkers=1
Command: cd apps/office && npm run test:calc -- calc-options.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/source/ui/optdlg/tpcalc.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/source/ui/optdlg/tpcalc.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/source/ui/optdlg/tpcalc.ts
Result: pass. 63 tests across 9 Calc files and 5 Chrome scenarios. Confirmed grouped German decimal input, scientific spelling, zero and trailing text rejection, Enter and Escape, and re-opening after correction.
Evidence: Pinned sc/source/ui/optdlg/tpcalc.cxx DeactivatePage warns then focuses the field. sc/source/ui/cctrl/editfield.cxx uses full RTL parse and six significant digits. unotools/source/i18n/localedatawrapper.cxx retries a matching alternate separator.
Scope: Existing Calculate draft only. If iteration is disabled after an invalid entry, focus the enabling checkbox. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
