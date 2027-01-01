---
id: "202701011041-DPFH92"
title: "Align Calc Name Box range jumps with native address conversion"
result_summary: "Order typed Calc Name Box ranges and collapse identical endpoints"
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
  updated_at: "2027-01-01T10:41:16.825Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T10:42:53.767Z"
  updated_by: "CODER"
  note: "Passed 23 targeted Calc tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T10:42:54.297Z"
  updated_by: "EVALUATOR"
  note: "Order typed Calc Name Box ranges and collapse identical endpoints"
  evaluated_sha: "0abf6fac64f1ebb1b4baef3ee4dfc7d93622f88a"
  blueprint_digest: "16219b396d21678da8045f58cfe48f89f3dd268253ad55e26803a077e256bf43"
  evidence_refs:
    - ".agentplane/tasks/202701011041-DPFH92/README.md"
    - ".agentplane/tasks/202701011041-DPFH92/quality/20270101-104254297-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011041-DPFH92/quality/20270101-104254297-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011041-DPFH92/quality/20270101-104254297-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011041-DPFH92/blueprint/resolved-snapshot.json"
    - "0abf6fac64f1ebb1b4baef3ee4dfc7d93622f88a"
  findings:
    - "Passed 23 targeted Calc tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "0abf6fac64f1ebb1b4baef3ee4dfc7d93622f88a"
  message: "🐛 DPFH92 code: Order typed Calc Name Box ranges and collapse identical endpoints"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce Excel reversed jumps and singleton selection behavior, compare native conversion and dispatch, correct only Name Box navigation, test and commit."
  -
    author: "CODER"
    body: "Verified: Passed 23 targeted Calc tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T10:41:17.188Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Excel reversed jumps and singleton selection behavior, compare native conversion and dispatch, correct only Name Box navigation, test and commit."
  -
    type: "verify"
    at: "2027-01-01T10:42:53.767Z"
    author: "CODER"
    state: "ok"
    note: "Passed 23 targeted Calc tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T10:43:46.009Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 23 targeted Calc tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T10:43:46.010Z"
doc_updated_by: "CODER"
description: "Check reversed and single-cell typed ranges in installed Calc and Excel conventions and match SID_CURRENTCELL cursor, mark and subsequent navigation semantics."
sections:
  Summary: |-
    Align Calc Name Box range jumps with native address conversion

    Check reversed and single-cell typed ranges in installed Calc and Excel conventions and match SID_CURRENTCELL cursor, mark and subsequent navigation semantics.
  Scope: |-
    - In scope: Check reversed and single-cell typed ranges in installed Calc and Excel conventions and match SID_CURRENTCELL cursor, mark and subsequent navigation semantics.
    - Out of scope: unrelated refactors not required for "Align Calc Name Box range jumps with native address conversion".
  Plan: "Reproduce Excel reversed jumps and singleton selection behavior, compare native conversion and dispatch, correct only Name Box navigation, test and commit."
  Verify Steps: "Run focused Calc Name Box browser and controller tests, Vite build, scoped TypeScript, lint, format and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T10:42:53.767Z — VERIFY — ok

    By: CODER

    Note: Passed 23 targeted Calc tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:42:53.100Z, excerpt_hash=sha256:075001ed68a0e5eada963d79e266a58bda5f71e3493a73ef2492eb1db414de2d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011041-DPFH92/blueprint/resolved-snapshot.json
    - old_digest: 16219b396d21678da8045f58cfe48f89f3dd268253ad55e26803a077e256bf43
    - current_digest: 16219b396d21678da8045f58cfe48f89f3dd268253ad55e26803a077e256bf43
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011041-DPFH92

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011041-DPFH92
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
    Compared pinned sc/source/ui/app/inputwin.cxx ScPosWnd address conversion, sc/source/ui/view/tabvwsh3.cxx SID_CURRENTCELL and sc/source/core/tool/address.cxx Calc A1 range ordering and formatting without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.DPFH92.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.DPFH92.config.ts --project calc --workers=1 --timeout=45000 calc/name-box.spec.ts -g "reversed Excel"
    Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts -t "Name Box" --maxWorkers=1
    Result: fail before fix. Evidence: Chrome active cell D5 instead of B2 for R5C4:R2C2. Both Excel conventions started D2 instead of B2 in mixed order. Calc A1 C3:C3 left a mark.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts calc-named-ranges.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.DPFH92.config.ts --project calc --workers=1 --timeout=45000 calc/name-box.spec.ts
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/name-box.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/name-box.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/name-box.spec.ts
    Result: pass. Evidence: 23 targeted tests and 10 Chrome scenarios including actual Options change, active B2 then Right to C2, singleton and repeated range behavior. Scope: typed ranges in the existing Name Box only. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Align Calc Name Box range jumps with native address conversion

Check reversed and single-cell typed ranges in installed Calc and Excel conventions and match SID_CURRENTCELL cursor, mark and subsequent navigation semantics.

## Scope

- In scope: Check reversed and single-cell typed ranges in installed Calc and Excel conventions and match SID_CURRENTCELL cursor, mark and subsequent navigation semantics.
- Out of scope: unrelated refactors not required for "Align Calc Name Box range jumps with native address conversion".

## Plan

Reproduce Excel reversed jumps and singleton selection behavior, compare native conversion and dispatch, correct only Name Box navigation, test and commit.

## Verify Steps

Run focused Calc Name Box browser and controller tests, Vite build, scoped TypeScript, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T10:42:53.767Z — VERIFY — ok

By: CODER

Note: Passed 23 targeted Calc tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:42:53.100Z, excerpt_hash=sha256:075001ed68a0e5eada963d79e266a58bda5f71e3493a73ef2492eb1db414de2d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011041-DPFH92/blueprint/resolved-snapshot.json
- old_digest: 16219b396d21678da8045f58cfe48f89f3dd268253ad55e26803a077e256bf43
- current_digest: 16219b396d21678da8045f58cfe48f89f3dd268253ad55e26803a077e256bf43
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011041-DPFH92

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011041-DPFH92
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

Compared pinned sc/source/ui/app/inputwin.cxx ScPosWnd address conversion, sc/source/ui/view/tabvwsh3.cxx SID_CURRENTCELL and sc/source/core/tool/address.cxx Calc A1 range ordering and formatting without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.DPFH92.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.DPFH92.config.ts --project calc --workers=1 --timeout=45000 calc/name-box.spec.ts -g "reversed Excel"
Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts -t "Name Box" --maxWorkers=1
Result: fail before fix. Evidence: Chrome active cell D5 instead of B2 for R5C4:R2C2. Both Excel conventions started D2 instead of B2 in mixed order. Calc A1 C3:C3 left a mark.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts calc-named-ranges.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.DPFH92.config.ts --project calc --workers=1 --timeout=45000 calc/name-box.spec.ts
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/name-box.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/name-box.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/name-box.spec.ts
Result: pass. Evidence: 23 targeted tests and 10 Chrome scenarios including actual Options change, active B2 then Right to C2, singleton and repeated range behavior. Scope: typed ranges in the existing Name Box only. Temporary Chrome config removed.
