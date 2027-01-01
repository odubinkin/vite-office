---
id: "202701011357-XA342G"
title: "Audit Calc merged cell paint and editing inside frozen rows"
result_summary: "keep merged Calc cells visible across frozen rows"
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
  updated_at: "2027-01-01T13:57:43.571Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T13:59:59.732Z"
  updated_by: "CODER"
  note: "Passed 69 focused Calc units and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T14:00:00.262Z"
  updated_by: "EVALUATOR"
  note: "keep merged Calc cells visible across frozen rows"
  evaluated_sha: "cc3927f361beeb4ff71a454b500d86572d1a9b5f"
  blueprint_digest: "2d184ba1bf026f5512a5f300ec515c82132fea8e8d9e39766ecfc8b47553507e"
  evidence_refs:
    - ".agentplane/tasks/202701011357-XA342G/README.md"
    - ".agentplane/tasks/202701011357-XA342G/quality/20270101-140000262-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011357-XA342G/quality/20270101-140000262-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011357-XA342G/quality/20270101-140000262-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011357-XA342G/blueprint/resolved-snapshot.json"
    - "cc3927f361beeb4ff71a454b500d86572d1a9b5f"
  findings:
    - "Passed 69 focused Calc units and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
commit:
  hash: "cc3927f361beeb4ff71a454b500d86572d1a9b5f"
  message: "🐛 XA342G code: keep merged Calc cells visible across frozen rows"
comments:
  -
    author: "CODER"
    body: "Start: Measure painted merge coverage after freezing and scrolling, verify editing at covered positions, fix confirmed problems and test related pane interactions."
  -
    author: "CODER"
    body: "Verified: Passed 69 focused Calc units and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T13:57:43.932Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Measure painted merge coverage after freezing and scrolling, verify editing at covered positions, fix confirmed problems and test related pane interactions."
  -
    type: "verify"
    at: "2027-01-01T13:59:59.732Z"
    author: "CODER"
    state: "ok"
    note: "Passed 69 focused Calc units and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  -
    type: "status"
    at: "2027-01-01T14:00:52.206Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 69 focused Calc units and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T14:00:52.207Z"
doc_updated_by: "CODER"
description: "Check vertical merges in frozen panes after scrolling, including visible content, hit testing and double-click editing. Match native pane behavior and cover proven differences."
sections:
  Summary: |-
    Audit Calc merged cell paint and editing inside frozen rows

    Check vertical merges in frozen panes after scrolling, including visible content, hit testing and double-click editing. Match native pane behavior and cover proven differences.
  Scope: "Existing Calc vertical merges inside frozen rows and columns, rendered coverage and pointer editing after scrolling."
  Plan: "Measure painted merge coverage after freezing and scrolling, verify editing at covered positions, fix confirmed problems and test related pane interactions."
  Verify Steps: "Check native merge dimensions and pointer mapping. Target Calc Chrome pixel and interaction checks, Vitest, Vite, scoped TypeScript, lint, format and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T13:59:59.732Z — VERIFY — ok

    By: CODER

    Note: Passed 69 focused Calc units and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:59:59.013Z, excerpt_hash=sha256:a2e0cd8d8bb6b38433fa0295edaf2aa0d6795723ac33392ca4413021f47f876b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011357-XA342G/blueprint/resolved-snapshot.json
    - old_digest: 2d184ba1bf026f5512a5f300ec515c82132fea8e8d9e39766ecfc8b47553507e
    - current_digest: 2d184ba1bf026f5512a5f300ec515c82132fea8e8d9e39766ecfc8b47553507e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011357-XA342G

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011357-XA342G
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
    Scope: Existing frozen row merges. Pinned ScViewData::GetMergeSizePixel includes all visible rows, and GetPosFromPixel resolves covered hits to the owner. Compared with mounted Chrome. No desktop executable comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.XA342G.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XA342G.config.ts --project calc --workers=1 --timeout=35000 calc/xlsx-frozen-grid.spec.ts -g "Calc paints a frozen merge"
    Result: two failures before changes. A yellow B2:C4 merge rendered white in its lower row after scrolling with dividers at A5 and E5. Double click still reached the owner.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/xlsx-frozen-grid.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx && node_modules/.bin/prettier --check apps/office/e2e/calc/xlsx-frozen-grid.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/xlsx-frozen-grid.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx
    Command: cd apps/office && npm run test:calc -- calc-pointer-selection.test.tsx calc-cell-selection.test.tsx calc-page-cursor.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:calc -- calc-pane-commands.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XA342G.config.ts --project calc --workers=1 --timeout=35000 calc/cell-selection.spec.ts calc/xlsx-frozen-grid.spec.ts -g "Calc paints a frozen merge|Calc merged mouse arrows|Calc frozen corner|Calc selects fixed headers|Calc keeps the frozen XLSX|Calc freezes the first row|Calc wheel moves only|Calc scrolls the live editor|Calc returns the moving pane"
    Result: pass. Evidence: 69 Calc units and 12 Chrome cases including pixel samples, double click, text entry, pane scrolling and selection. Build and static checks passed.
id_source: "generated"
---
## Summary

Audit Calc merged cell paint and editing inside frozen rows

Check vertical merges in frozen panes after scrolling, including visible content, hit testing and double-click editing. Match native pane behavior and cover proven differences.

## Scope

Existing Calc vertical merges inside frozen rows and columns, rendered coverage and pointer editing after scrolling.

## Plan

Measure painted merge coverage after freezing and scrolling, verify editing at covered positions, fix confirmed problems and test related pane interactions.

## Verify Steps

Check native merge dimensions and pointer mapping. Target Calc Chrome pixel and interaction checks, Vitest, Vite, scoped TypeScript, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T13:59:59.732Z — VERIFY — ok

By: CODER

Note: Passed 69 focused Calc units and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:59:59.013Z, excerpt_hash=sha256:a2e0cd8d8bb6b38433fa0295edaf2aa0d6795723ac33392ca4413021f47f876b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011357-XA342G/blueprint/resolved-snapshot.json
- old_digest: 2d184ba1bf026f5512a5f300ec515c82132fea8e8d9e39766ecfc8b47553507e
- current_digest: 2d184ba1bf026f5512a5f300ec515c82132fea8e8d9e39766ecfc8b47553507e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011357-XA342G

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011357-XA342G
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

Scope: Existing frozen row merges. Pinned ScViewData::GetMergeSizePixel includes all visible rows, and GetPosFromPixel resolves covered hits to the owner. Compared with mounted Chrome. No desktop executable comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.XA342G.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.XA342G.config.ts --project calc --workers=1 --timeout=35000 calc/xlsx-frozen-grid.spec.ts -g "Calc paints a frozen merge"
Result: two failures before changes. A yellow B2:C4 merge rendered white in its lower row after scrolling with dividers at A5 and E5. Double click still reached the owner.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/xlsx-frozen-grid.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx && node_modules/.bin/prettier --check apps/office/e2e/calc/xlsx-frozen-grid.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/xlsx-frozen-grid.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx
Command: cd apps/office && npm run test:calc -- calc-pointer-selection.test.tsx calc-cell-selection.test.tsx calc-page-cursor.test.tsx --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:calc -- calc-pane-commands.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.XA342G.config.ts --project calc --workers=1 --timeout=35000 calc/cell-selection.spec.ts calc/xlsx-frozen-grid.spec.ts -g "Calc paints a frozen merge|Calc merged mouse arrows|Calc frozen corner|Calc selects fixed headers|Calc keeps the frozen XLSX|Calc freezes the first row|Calc wheel moves only|Calc scrolls the live editor|Calc returns the moving pane"
Result: pass. Evidence: 69 Calc units and 12 Chrome cases including pixel samples, double click, text entry, pane scrolling and selection. Build and static checks passed.
