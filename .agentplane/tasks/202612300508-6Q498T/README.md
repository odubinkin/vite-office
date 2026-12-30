---
id: "202612300508-6Q498T"
title: "Align Calc AutoFilter date group checks and current-item actions"
result_summary: "Align Calc AutoFilter date branch selection with native checks"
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
  updated_at: "2026-12-30T05:08:23.350Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T05:11:31.703Z"
  updated_by: "CODER"
  note: "Passed 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T05:11:32.321Z"
  updated_by: "EVALUATOR"
  note: "Align Calc AutoFilter date branch selection with native checks"
  evaluated_sha: "198f71fce5910cb75622ecdba11eef380976f45c"
  blueprint_digest: "1d8bc67ccf256ed3867514822ff49b6e655745299310fda4e7132c9b3d863008"
  evidence_refs:
    - ".agentplane/tasks/202612300508-6Q498T/README.md"
    - ".agentplane/tasks/202612300508-6Q498T/quality/20261230-051132321-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300508-6Q498T/quality/20261230-051132321-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300508-6Q498T/quality/20261230-051132321-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300508-6Q498T/blueprint/resolved-snapshot.json"
    - "198f71fce5910cb75622ecdba11eef380976f45c"
  findings:
    - "Passed 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "198f71fce5910cb75622ecdba11eef380976f45c"
  message: "🐛 6Q498T code: Align Calc AutoFilter date branch selection with native checks"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc AutoFilter date group selection and search."
  -
    author: "CODER"
    body: "Verified: Passed 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T05:08:23.719Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc AutoFilter date group selection and search."
  -
    type: "verify"
    at: "2026-12-30T05:11:31.703Z"
    author: "CODER"
    state: "ok"
    note: "Passed 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T05:12:27.438Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T05:12:27.439Z"
doc_updated_by: "CODER"
description: "Compare native date tree checks, initial cursor and actions on partial groups after search. Correct connected date checklist behavior and verify filtering, keyboard, and scalar search regressions."
sections:
  Summary: |-
    Align Calc AutoFilter date group checks and current-item actions

    Compare native date tree checks, initial cursor and actions on partial groups after search. Correct connected date checklist behavior and verify filtering, keyboard, and scalar search regressions.
  Scope: |-
    - In scope: Compare native date tree checks, initial cursor and actions on partial groups after search. Correct connected date checklist behavior and verify filtering, keyboard, and scalar search regressions.
    - Out of scope: unrelated refactors not required for "Align Calc AutoFilter date group checks and current-item actions".
  Plan: "Trace date group checks, search and initial checklist cursor in pinned Calc. Align date group actions with native checks and verify visible results, locks and keyboard navigation."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc AutoFilter tests, Chrome filter scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T05:11:31.703Z — VERIFY — ok

    By: CODER

    Note: Passed 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:11:31.010Z, excerpt_hash=sha256:c69aa4dce587dc5e9bfd35c1333eafa3a314ee31013e4b60c568d9e0980e8aa2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300508-6Q498T/blueprint/resolved-snapshot.json
    - old_digest: 1d8bc67ccf256ed3867514822ff49b6e655745299310fda4e7132c9b3d863008
    - current_digest: 1d8bc67ccf256ed3867514822ff49b6e655745299310fda4e7132c9b3d863008
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300508-6Q498T

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300508-6Q498T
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.6Q498T.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts -g "starts on a whole year"
    Result: fail before fix. Show only left 2024 unchecked.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.6Q498T.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts
    Command: cd apps/office && npm run test:calc -- calc-autofilter.test table1.cursor.test calc-filtered-formatting.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts
    Result: pass. 29 Calc tests and 7 Chrome scenarios including the regression.
    Evidence: Pinned sc/source/ui/cctrl/checklistmenu.cxx CheckEntry sets each ancestor if any child remains checked. KeyInputHdl uses that state and initMembers places the cursor on the first row for ButtonHdl.
    Scope: Existing Calc AutoFilter date checklist. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc AutoFilter date group checks and current-item actions

Compare native date tree checks, initial cursor and actions on partial groups after search. Correct connected date checklist behavior and verify filtering, keyboard, and scalar search regressions.

## Scope

- In scope: Compare native date tree checks, initial cursor and actions on partial groups after search. Correct connected date checklist behavior and verify filtering, keyboard, and scalar search regressions.
- Out of scope: unrelated refactors not required for "Align Calc AutoFilter date group checks and current-item actions".

## Plan

Trace date group checks, search and initial checklist cursor in pinned Calc. Align date group actions with native checks and verify visible results, locks and keyboard navigation.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc AutoFilter tests, Chrome filter scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T05:11:31.703Z — VERIFY — ok

By: CODER

Note: Passed 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:11:31.010Z, excerpt_hash=sha256:c69aa4dce587dc5e9bfd35c1333eafa3a314ee31013e4b60c568d9e0980e8aa2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300508-6Q498T/blueprint/resolved-snapshot.json
- old_digest: 1d8bc67ccf256ed3867514822ff49b6e655745299310fda4e7132c9b3d863008
- current_digest: 1d8bc67ccf256ed3867514822ff49b6e655745299310fda4e7132c9b3d863008
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300508-6Q498T

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300508-6Q498T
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.6Q498T.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts -g "starts on a whole year"
Result: fail before fix. Show only left 2024 unchecked.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.6Q498T.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts
Command: cd apps/office && npm run test:calc -- calc-autofilter.test table1.cursor.test calc-filtered-formatting.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts
Result: pass. 29 Calc tests and 7 Chrome scenarios including the regression.
Evidence: Pinned sc/source/ui/cctrl/checklistmenu.cxx CheckEntry sets each ancestor if any child remains checked. KeyInputHdl uses that state and initMembers places the cursor on the first row for ButtonHdl.
Scope: Existing Calc AutoFilter date checklist. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
