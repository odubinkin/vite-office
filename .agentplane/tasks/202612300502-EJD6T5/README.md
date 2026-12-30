---
id: "202612300502-EJD6T5"
title: "Align Calc AutoFilter keyboard navigation and submenu focus"
result_summary: "Restore keyboard travel in Calc AutoFilter submenus"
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
  updated_at: "2026-12-30T05:02:11.248Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T05:05:40.169Z"
  updated_by: "CODER"
  note: "Passed 29 targeted Calc tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T05:05:40.706Z"
  updated_by: "EVALUATOR"
  note: "Restore keyboard travel in Calc AutoFilter submenus"
  evaluated_sha: "c9765418bab94e865bb7c74721d29e8241b3288a"
  blueprint_digest: "aa6f9a2c6c22f4997ade75e2a61995dd09cdc46fddd1f57ce864d653131566d5"
  evidence_refs:
    - ".agentplane/tasks/202612300502-EJD6T5/README.md"
    - ".agentplane/tasks/202612300502-EJD6T5/quality/20261230-050540706-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300502-EJD6T5/quality/20261230-050540706-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300502-EJD6T5/quality/20261230-050540706-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300502-EJD6T5/blueprint/resolved-snapshot.json"
    - "c9765418bab94e865bb7c74721d29e8241b3288a"
  findings:
    - "Passed 29 targeted Calc tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "c9765418bab94e865bb7c74721d29e8241b3288a"
  message: "🐛 EJD6T5 code: Restore keyboard travel in Calc AutoFilter submenus"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc AutoFilter keyboard navigation and focus."
  -
    author: "CODER"
    body: "Verified: Passed 29 targeted Calc tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T05:02:11.623Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc AutoFilter keyboard navigation and focus."
  -
    type: "verify"
    at: "2026-12-30T05:05:40.169Z"
    author: "CODER"
    state: "ok"
    note: "Passed 29 targeted Calc tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T05:06:49.668Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 29 targeted Calc tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T05:06:49.668Z"
doc_updated_by: "CODER"
description: "Compare keyboard movement and focus in existing AutoFilter conditions and colors with pinned Calc. Fix confirmed discrepancies and verify filtered grid arrow travel and popup dismissal."
sections:
  Summary: |-
    Align Calc AutoFilter keyboard navigation and submenu focus

    Compare keyboard movement and focus in existing AutoFilter conditions and colors with pinned Calc. Fix confirmed discrepancies and verify filtered grid arrow travel and popup dismissal.
  Scope: |-
    - In scope: Compare keyboard movement and focus in existing AutoFilter conditions and colors with pinned Calc. Fix confirmed discrepancies and verify filtered grid arrow travel and popup dismissal.
    - Out of scope: unrelated refactors not required for "Align Calc AutoFilter keyboard navigation and submenu focus".
  Plan: "Compare AutoFilter menu key handling and focus with pinned sources. Correct condition and color navigation and test selection, dismissal and filtered sheet travel."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc filter tests, Chrome AutoFilter and arrow traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T05:05:40.169Z — VERIFY — ok

    By: CODER

    Note: Passed 29 targeted Calc tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:05:39.471Z, excerpt_hash=sha256:610de1fa7653b7722f31e83df816f1254d712d45a58d2c84cab75851ef9609a0

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300502-EJD6T5/blueprint/resolved-snapshot.json
    - old_digest: aa6f9a2c6c22f4997ade75e2a61995dd09cdc46fddd1f57ce864d653131566d5
    - current_digest: aa6f9a2c6c22f4997ade75e2a61995dd09cdc46fddd1f57ce864d653131566d5
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300502-EJD6T5

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300502-EJD6T5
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.EJD6T5.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts -g "AutoFilter arrows" --timeout=18000
    Result: fail before fix. Alt+Down opened AutoFilter but ArrowRight on Filter by Condition left the first entry unavailable.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.EJD6T5.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts calc/cell-selection.spec.ts -g "AutoFilter|visible data runs|hidden sheet edge|Alt\+Down opens"
    Command: cd apps/office && npm run test:calc -- calc-autofilter.test table1.cursor.test calc-filtered-formatting.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/autofilter-button.spec.ts apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/autofilter-button.spec.ts apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/autofilter-button.spec.ts apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx
    Result: pass. 13 Chrome scenarios and 29 Calc tests cover condition and color focus, Escape, Left, Enter, Home/End, filtered sheet arrows, Shift and Ctrl travel, hidden rows and columns. Static diagnostics clean.
    Evidence: Pinned sc/source/ui/cctrl/checklistmenu.cxx MenuKeyInputHdl, launchSubMenu, StartPopupMode and endSubMenu select the first item, restore the parent and cross color groups. Compared grid movement with sc/source/ui/view/tabview2.cxx and sc/source/core/data/table1.cxx.
    Scope: Existing Calc AutoFilter actions only. No change to sheet navigation after checks. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc AutoFilter keyboard navigation and submenu focus

Compare keyboard movement and focus in existing AutoFilter conditions and colors with pinned Calc. Fix confirmed discrepancies and verify filtered grid arrow travel and popup dismissal.

## Scope

- In scope: Compare keyboard movement and focus in existing AutoFilter conditions and colors with pinned Calc. Fix confirmed discrepancies and verify filtered grid arrow travel and popup dismissal.
- Out of scope: unrelated refactors not required for "Align Calc AutoFilter keyboard navigation and submenu focus".

## Plan

Compare AutoFilter menu key handling and focus with pinned sources. Correct condition and color navigation and test selection, dismissal and filtered sheet travel.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc filter tests, Chrome AutoFilter and arrow traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T05:05:40.169Z — VERIFY — ok

By: CODER

Note: Passed 29 targeted Calc tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:05:39.471Z, excerpt_hash=sha256:610de1fa7653b7722f31e83df816f1254d712d45a58d2c84cab75851ef9609a0

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300502-EJD6T5/blueprint/resolved-snapshot.json
- old_digest: aa6f9a2c6c22f4997ade75e2a61995dd09cdc46fddd1f57ce864d653131566d5
- current_digest: aa6f9a2c6c22f4997ade75e2a61995dd09cdc46fddd1f57ce864d653131566d5
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300502-EJD6T5

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300502-EJD6T5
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.EJD6T5.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts -g "AutoFilter arrows" --timeout=18000
Result: fail before fix. Alt+Down opened AutoFilter but ArrowRight on Filter by Condition left the first entry unavailable.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.EJD6T5.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts calc/cell-selection.spec.ts -g "AutoFilter|visible data runs|hidden sheet edge|Alt\+Down opens"
Command: cd apps/office && npm run test:calc -- calc-autofilter.test table1.cursor.test calc-filtered-formatting.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/autofilter-button.spec.ts apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/autofilter-button.spec.ts apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/autofilter-button.spec.ts apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx
Result: pass. 13 Chrome scenarios and 29 Calc tests cover condition and color focus, Escape, Left, Enter, Home/End, filtered sheet arrows, Shift and Ctrl travel, hidden rows and columns. Static diagnostics clean.
Evidence: Pinned sc/source/ui/cctrl/checklistmenu.cxx MenuKeyInputHdl, launchSubMenu, StartPopupMode and endSubMenu select the first item, restore the parent and cross color groups. Compared grid movement with sc/source/ui/view/tabview2.cxx and sc/source/core/data/table1.cxx.
Scope: Existing Calc AutoFilter actions only. No change to sheet navigation after checks. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
