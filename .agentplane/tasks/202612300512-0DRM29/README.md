---
id: "202612300512-0DRM29"
title: "Restore Calc date checklist disclosure on AutoFilter search changes"
result_summary: "Preserve Calc date tree disclosure across AutoFilter searches"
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
  updated_at: "2026-12-30T05:13:28.591Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T05:14:55.181Z"
  updated_by: "CODER"
  note: "Passed 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T05:14:55.757Z"
  updated_by: "EVALUATOR"
  note: "Preserve Calc date tree disclosure across AutoFilter searches"
  evaluated_sha: "6b1e7969dfe6e6e6aae620b7cf88a6003d92bfbf"
  blueprint_digest: "452e4139d364f0d9e5f6693ad57bb2a22ea59488e89777f81fec95d79588a2db"
  evidence_refs:
    - ".agentplane/tasks/202612300512-0DRM29/README.md"
    - ".agentplane/tasks/202612300512-0DRM29/quality/20261230-051455757-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300512-0DRM29/quality/20261230-051455757-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300512-0DRM29/quality/20261230-051455757-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300512-0DRM29/blueprint/resolved-snapshot.json"
    - "6b1e7969dfe6e6e6aae620b7cf88a6003d92bfbf"
  findings:
    - "Passed 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "6b1e7969dfe6e6e6aae620b7cf88a6003d92bfbf"
  message: "🐛 0DRM29 code: Preserve Calc date tree disclosure across AutoFilter searches"
comments:
  -
    author: "CODER"
    body: "Start: align existing date branch expansion across Calc AutoFilter search and restore operations with the pinned source."
  -
    author: "CODER"
    body: "Verified: Passed 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T05:13:28.966Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align existing date branch expansion across Calc AutoFilter search and restore operations with the pinned source."
  -
    type: "verify"
    at: "2026-12-30T05:14:55.181Z"
    author: "CODER"
    state: "ok"
    note: "Passed 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T05:16:07.596Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T05:16:07.596Z"
doc_updated_by: "CODER"
description: "Compare the connected AutoFilter date tree with native search rebuilding and fix stale disclosure state across searches and clearing."
sections:
  Summary: |-
    Restore Calc date checklist disclosure on AutoFilter search changes

    Compare the connected AutoFilter date tree with native search rebuilding and fix stale disclosure state across searches and clearing.
  Scope: |-
    - In scope: Compare the connected AutoFilter date tree with native search rebuilding and fix stale disclosure state across searches and clearing.
    - Out of scope: unrelated refactors not required for "Restore Calc date checklist disclosure on AutoFilter search changes".
  Plan: "1. CODER compare initMembers and ShowCheckEntry with the browser date hierarchy. 2. Preserve disclosure for surviving nodes and collapse reinserted branches. 3. Cover filtering and clearing in targeted Calc and Chrome tests and run scoped checks."
  Verify Steps: "Compare pinned Calc search and date tree sources. Run targeted Calc AutoFilter tests, Chrome filter scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T05:14:55.181Z — VERIFY — ok

    By: CODER

    Note: Passed 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:14:54.500Z, excerpt_hash=sha256:bf7c5a34fd92d239f9518279db4b085fa877c39ec6d0ae94ac10076ef2ceb6bf

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300512-0DRM29/blueprint/resolved-snapshot.json
    - old_digest: 452e4139d364f0d9e5f6693ad57bb2a22ea59488e89777f81fec95d79588a2db
    - current_digest: 452e4139d364f0d9e5f6693ad57bb2a22ea59488e89777f81fec95d79588a2db
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300512-0DRM29

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300512-0DRM29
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.0DRM29.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts -g "starts on a whole year"
    Result: fail before fix. Day 10 became visible inside a collapsed month on search.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.0DRM29.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts
    Command: cd apps/office && npm run test:calc -- calc-autofilter.test table1.cursor.test calc-filtered-formatting.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts
    Result: pass. 29 Calc tests and 7 Chrome scenarios including search, clearing, reinserted year and keyboard disclosure.
    Evidence: Pinned sc/source/ui/cctrl/checklistmenu.cxx initMembers expands checked years. UpdateVisibleMembers and ShowCheckEntry retain surviving rows, remove empty ancestors and insert missing branches without expanding them.
    Scope: Existing Calc AutoFilter date tree. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Restore Calc date checklist disclosure on AutoFilter search changes

Compare the connected AutoFilter date tree with native search rebuilding and fix stale disclosure state across searches and clearing.

## Scope

- In scope: Compare the connected AutoFilter date tree with native search rebuilding and fix stale disclosure state across searches and clearing.
- Out of scope: unrelated refactors not required for "Restore Calc date checklist disclosure on AutoFilter search changes".

## Plan

1. CODER compare initMembers and ShowCheckEntry with the browser date hierarchy. 2. Preserve disclosure for surviving nodes and collapse reinserted branches. 3. Cover filtering and clearing in targeted Calc and Chrome tests and run scoped checks.

## Verify Steps

Compare pinned Calc search and date tree sources. Run targeted Calc AutoFilter tests, Chrome filter scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T05:14:55.181Z — VERIFY — ok

By: CODER

Note: Passed 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:14:54.500Z, excerpt_hash=sha256:bf7c5a34fd92d239f9518279db4b085fa877c39ec6d0ae94ac10076ef2ceb6bf

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300512-0DRM29/blueprint/resolved-snapshot.json
- old_digest: 452e4139d364f0d9e5f6693ad57bb2a22ea59488e89777f81fec95d79588a2db
- current_digest: 452e4139d364f0d9e5f6693ad57bb2a22ea59488e89777f81fec95d79588a2db
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300512-0DRM29

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300512-0DRM29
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.0DRM29.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts -g "starts on a whole year"
Result: fail before fix. Day 10 became visible inside a collapsed month on search.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.0DRM29.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts
Command: cd apps/office && npm run test:calc -- calc-autofilter.test table1.cursor.test calc-filtered-formatting.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts
Result: pass. 29 Calc tests and 7 Chrome scenarios including search, clearing, reinserted year and keyboard disclosure.
Evidence: Pinned sc/source/ui/cctrl/checklistmenu.cxx initMembers expands checked years. UpdateVisibleMembers and ShowCheckEntry retain surviving rows, remove empty ancestors and insert missing branches without expanding them.
Scope: Existing Calc AutoFilter date tree. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
