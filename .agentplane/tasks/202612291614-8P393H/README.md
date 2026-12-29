---
id: "202612291614-8P393H"
title: "Audit custom Writer and Calc dialog surfaces and correct compact layout defects"
result_summary: "Keep the Calc AutoFilter popup and actions visible as conditions and viewport change"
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
  updated_at: "2026-12-29T16:14:24.130Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T16:16:40.919Z"
  updated_by: "CODER"
  note: "Passed 21 targeted Calc tests, four Chrome scenarios, a focused keyboard rerun, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T16:16:41.431Z"
  updated_by: "EVALUATOR"
  note: "Keep the Calc AutoFilter popup and actions visible as conditions and viewport change"
  evaluated_sha: "efeb1dc144a0ee966cdeda72840a7d5aab9530b4"
  blueprint_digest: "ef2dbdc84ea6cd049a7b5dcb4490bf27e62ec3350ed83f9dcb6225bba5ea5cce"
  evidence_refs:
    - ".agentplane/tasks/202612291614-8P393H/README.md"
    - ".agentplane/tasks/202612291614-8P393H/quality/20261229-161641431-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291614-8P393H/quality/20261229-161641431-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291614-8P393H/quality/20261229-161641431-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291614-8P393H/blueprint/resolved-snapshot.json"
    - "efeb1dc144a0ee966cdeda72840a7d5aab9530b4"
  findings:
    - "Passed 21 targeted Calc tests, four Chrome scenarios, a focused keyboard rerun, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "efeb1dc144a0ee966cdeda72840a7d5aab9530b4"
  message: "🐛 8P393H code: Keep the Calc AutoFilter popup and actions visible as conditions and viewport change"
comments:
  -
    author: "CODER"
    body: "Start: Audit existing custom Writer and Calc dialog surfaces, compact layout and keyboard navigation."
  -
    author: "CODER"
    body: "Verified: Passed 21 targeted Calc tests, four Chrome scenarios, a focused keyboard rerun, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T16:14:24.488Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing custom Writer and Calc dialog surfaces, compact layout and keyboard navigation."
  -
    type: "verify"
    at: "2026-12-29T16:16:40.919Z"
    author: "CODER"
    state: "ok"
    note: "Passed 21 targeted Calc tests, four Chrome scenarios, a focused keyboard rerun, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T16:17:47.230Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 21 targeted Calc tests, four Chrome scenarios, a focused keyboard rerun, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T16:17:47.231Z"
doc_updated_by: "CODER"
description: "Identify existing dialog surface or control layout gaps, align affected panels with application conventions and verify in a browser."
sections:
  Summary: |-
    Audit custom Writer and Calc dialog surfaces and correct compact layout defects

    Identify existing dialog surface or control layout gaps, align affected panels with application conventions and verify in a browser.
  Scope: |-
    - In scope: Identify existing dialog surface or control layout gaps, align affected panels with application conventions and verify in a browser.
    - Out of scope: unrelated refactors not required for "Audit custom Writer and Calc dialog surfaces and correct compact layout defects".
  Plan: "Inspect custom Writer and Calc dialog rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare custom dialog surfaces with shared UI and inspect existing commands.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T16:16:40.919Z — VERIFY — ok

    By: CODER

    Note: Passed 21 targeted Calc tests, four Chrome scenarios, a focused keyboard rerun, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T16:16:40.277Z, excerpt_hash=sha256:d60cbbc793a5bc8b4e0e627f805280f3ee07534e0ae88434e87f6d32f4433a33

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291614-8P393H/blueprint/resolved-snapshot.json
    - old_digest: ef2dbdc84ea6cd049a7b5dcb4490bf27e62ec3350ed83f9dcb6225bba5ea5cce
    - current_digest: ef2dbdc84ea6cd049a7b5dcb4490bf27e62ec3350ed83f9dcb6225bba5ea5cce
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291614-8P393H

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291614-8P393H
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
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-autofilter --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8P393H.config.ts --workers=1 --project=calc calc/autofilter-button.spec.ts --timeout=22000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8P393H.config.ts --workers=1 --project=calc calc/autofilter-button.spec.ts --timeout=22000 -g "expanded conditions"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/autofilter-button.spec.ts apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/autofilter-button.spec.ts apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/autofilter-button.spec.ts apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx
    Result: pass
    Evidence: Surveyed Writer and Calc dialog markup against vcl/browser/styles.css. The AutoFilter popup exposed only 70.2% of its surface at 640x360 before the fix. Verified opaque shared surface, expanded conditions, visible actions, initial search and checkbox focus, Escape and resize across four viewport sizes. Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Existing Calc AutoFilter popup and browser regression. Markup survey alone does not prove runtime coverage of other dialogs.
id_source: "generated"
---
## Summary

Audit custom Writer and Calc dialog surfaces and correct compact layout defects

Identify existing dialog surface or control layout gaps, align affected panels with application conventions and verify in a browser.

## Scope

- In scope: Identify existing dialog surface or control layout gaps, align affected panels with application conventions and verify in a browser.
- Out of scope: unrelated refactors not required for "Audit custom Writer and Calc dialog surfaces and correct compact layout defects".

## Plan

Inspect custom Writer and Calc dialog rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare custom dialog surfaces with shared UI and inspect existing commands.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T16:16:40.919Z — VERIFY — ok

By: CODER

Note: Passed 21 targeted Calc tests, four Chrome scenarios, a focused keyboard rerun, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T16:16:40.277Z, excerpt_hash=sha256:d60cbbc793a5bc8b4e0e627f805280f3ee07534e0ae88434e87f6d32f4433a33

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291614-8P393H/blueprint/resolved-snapshot.json
- old_digest: ef2dbdc84ea6cd049a7b5dcb4490bf27e62ec3350ed83f9dcb6225bba5ea5cce
- current_digest: ef2dbdc84ea6cd049a7b5dcb4490bf27e62ec3350ed83f9dcb6225bba5ea5cce
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291614-8P393H

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291614-8P393H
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

Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-autofilter --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.8P393H.config.ts --workers=1 --project=calc calc/autofilter-button.spec.ts --timeout=22000
Command: node_modules/.bin/playwright test --config apps/office/playwright.8P393H.config.ts --workers=1 --project=calc calc/autofilter-button.spec.ts --timeout=22000 -g "expanded conditions"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/autofilter-button.spec.ts apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/autofilter-button.spec.ts apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/autofilter-button.spec.ts apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx
Result: pass
Evidence: Surveyed Writer and Calc dialog markup against vcl/browser/styles.css. The AutoFilter popup exposed only 70.2% of its surface at 640x360 before the fix. Verified opaque shared surface, expanded conditions, visible actions, initial search and checkbox focus, Escape and resize across four viewport sizes. Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Existing Calc AutoFilter popup and browser regression. Markup survey alone does not prove runtime coverage of other dialogs.
