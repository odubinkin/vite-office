---
id: "202612300357-BNDHGK"
title: "Align Calc formula reference feedback across merged cells"
result_summary: "Clip Calc formula reference outlines to the selected portion of merged cells"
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
  updated_at: "2026-12-30T03:57:40.505Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T04:01:20.736Z"
  updated_by: "CODER"
  note: "Passed 11 targeted Chrome scenarios, 61 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T04:01:21.278Z"
  updated_by: "EVALUATOR"
  note: "Clip Calc formula reference outlines to the selected portion of merged cells"
  evaluated_sha: "90e33da410c6c410b924c93125140384ecd5fbfc"
  blueprint_digest: "839df23c70609930bcab46c160ec117f02f6afd3d807a4a83a2468b6974d6d01"
  evidence_refs:
    - ".agentplane/tasks/202612300357-BNDHGK/README.md"
    - ".agentplane/tasks/202612300357-BNDHGK/quality/20261230-040121278-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300357-BNDHGK/quality/20261230-040121278-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300357-BNDHGK/quality/20261230-040121278-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300357-BNDHGK/blueprint/resolved-snapshot.json"
    - "90e33da410c6c410b924c93125140384ecd5fbfc"
  findings:
    - "Passed 11 targeted Chrome scenarios, 61 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "90e33da410c6c410b924c93125140384ecd5fbfc"
  message: "🐛 BNDHGK code: Clip Calc formula reference outlines to the selected portion of merged cells"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc formula reference feedback across merged cells."
  -
    author: "CODER"
    body: "Verified: Passed 11 targeted Chrome scenarios, 61 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T03:57:40.888Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc formula reference feedback across merged cells."
  -
    type: "verify"
    at: "2026-12-30T04:01:20.736Z"
    author: "CODER"
    state: "ok"
    note: "Passed 11 targeted Chrome scenarios, 61 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T04:02:28.316Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 11 targeted Chrome scenarios, 61 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T04:02:28.316Z"
doc_updated_by: "CODER"
description: "Compare reference selection geometry and formula input while pointing and extending across merges in either direction. Fix confirmed differences in existing UI."
sections:
  Summary: |-
    Align Calc formula reference feedback across merged cells

    Compare reference selection geometry and formula input while pointing and extending across merges in either direction. Fix confirmed differences in existing UI.
  Scope: |-
    - In scope: Compare reference selection geometry and formula input while pointing and extending across merges in either direction. Fix confirmed differences in existing UI.
    - Out of scope: unrelated refactors not required for "Align Calc formula reference feedback across merged cells".
  Plan: "Trace Calc formula pointing, reference updates and overlays across merged ranges. Reproduce and repair discrepancies and cover boundary movements."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc cursor tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T04:01:20.736Z — VERIFY — ok

    By: CODER

    Note: Passed 11 targeted Chrome scenarios, 61 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:01:20.059Z, excerpt_hash=sha256:4a3cefc0eef9b081a0822a1b3156cfa79a8bdc7503f619b22368b6e9dcac3528

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300357-BNDHGK/blueprint/resolved-snapshot.json
    - old_digest: 839df23c70609930bcab46c160ec117f02f6afd3d807a4a83a2468b6974d6d01
    - current_digest: 839df23c70609930bcab46c160ec117f02f6afd3d807a4a83a2468b6974d6d01
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300357-BNDHGK

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300357-BNDHGK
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.BNDHGK.config.ts --project calc --workers=1 --timeout=30000 formula-pointing.spec.ts -g "clips formula"
    Result: fail before fix. The C outline measured 169px instead of 84px and D had no outline inside C3:D4.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.BNDHGK.config.ts --project calc --workers=1 --timeout=30000 formula-pointing.spec.ts
    Command: cd apps/office && npm run test:calc -- formula-pointing.test calc-pointer-selection.test calc-page-cursor.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/ScGridVisualAids.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-formula-pointing.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/ScGridVisualAids.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-formula-pointing.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/ScGridVisualAids.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-formula-pointing.test.tsx
    Result: pass. 11 Chrome scenarios and 61 targeted Calc tests.
    Evidence: Pinned sc/source/ui/view/gridwin4.cxx calls DrawRefMark without handles. output.cxx draws an unfilled rectangle over the ordered coordinates after expanding the final merged anchor. Chrome verified row and column intersections against adjacent reference edges and transparent interior. Mounted tests covered mirrored columns.
    Scope: Existing reference overlay in Calc. Compared pinned source without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc formula reference feedback across merged cells

Compare reference selection geometry and formula input while pointing and extending across merges in either direction. Fix confirmed differences in existing UI.

## Scope

- In scope: Compare reference selection geometry and formula input while pointing and extending across merges in either direction. Fix confirmed differences in existing UI.
- Out of scope: unrelated refactors not required for "Align Calc formula reference feedback across merged cells".

## Plan

Trace Calc formula pointing, reference updates and overlays across merged ranges. Reproduce and repair discrepancies and cover boundary movements.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc cursor tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T04:01:20.736Z — VERIFY — ok

By: CODER

Note: Passed 11 targeted Chrome scenarios, 61 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:01:20.059Z, excerpt_hash=sha256:4a3cefc0eef9b081a0822a1b3156cfa79a8bdc7503f619b22368b6e9dcac3528

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300357-BNDHGK/blueprint/resolved-snapshot.json
- old_digest: 839df23c70609930bcab46c160ec117f02f6afd3d807a4a83a2468b6974d6d01
- current_digest: 839df23c70609930bcab46c160ec117f02f6afd3d807a4a83a2468b6974d6d01
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300357-BNDHGK

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300357-BNDHGK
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.BNDHGK.config.ts --project calc --workers=1 --timeout=30000 formula-pointing.spec.ts -g "clips formula"
Result: fail before fix. The C outline measured 169px instead of 84px and D had no outline inside C3:D4.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.BNDHGK.config.ts --project calc --workers=1 --timeout=30000 formula-pointing.spec.ts
Command: cd apps/office && npm run test:calc -- formula-pointing.test calc-pointer-selection.test calc-page-cursor.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/ScGridVisualAids.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-formula-pointing.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/ScGridVisualAids.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-formula-pointing.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/ScGridVisualAids.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-formula-pointing.test.tsx
Result: pass. 11 Chrome scenarios and 61 targeted Calc tests.
Evidence: Pinned sc/source/ui/view/gridwin4.cxx calls DrawRefMark without handles. output.cxx draws an unfilled rectangle over the ordered coordinates after expanding the final merged anchor. Chrome verified row and column intersections against adjacent reference edges and transparent interior. Mounted tests covered mirrored columns.
Scope: Existing reference overlay in Calc. Compared pinned source without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
