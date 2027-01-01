---
id: "202701011249-AYFD1J"
title: "Check Calc hyperlink press and release parity"
result_summary: "match Calc hyperlink press modifiers and release hit testing"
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
  updated_at: "2027-01-01T12:50:06.876Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T12:53:11.458Z"
  updated_by: "CODER"
  note: "Passed 20 focused Vitest cases, 9 Chrome cases, scoped TypeScript, ESLint, Prettier, git diff and Office build."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T12:53:11.994Z"
  updated_by: "EVALUATOR"
  note: "match Calc hyperlink press modifiers and release hit testing"
  evaluated_sha: "aa96606aea3c3a9328c0f245bf0a060cd8cc769b"
  blueprint_digest: "8e2c8b6597fedf13501347a1b3bf5428ffc3e906b413524c5d0bf375ae44a587"
  evidence_refs:
    - ".agentplane/tasks/202701011249-AYFD1J/README.md"
    - ".agentplane/tasks/202701011249-AYFD1J/quality/20270101-125311994-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011249-AYFD1J/quality/20270101-125311994-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011249-AYFD1J/quality/20270101-125311994-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011249-AYFD1J/blueprint/resolved-snapshot.json"
    - "aa96606aea3c3a9328c0f245bf0a060cd8cc769b"
  findings:
    - "Passed 20 focused Vitest cases, 9 Chrome cases, scoped TypeScript, ESLint, Prettier, git diff and Office build."
commit:
  hash: "aa96606aea3c3a9328c0f245bf0a060cd8cc769b"
  message: "🐛 AYFD1J code: match Calc hyperlink press modifiers and release hit testing"
comments:
  -
    author: "CODER"
    body: "Start: Verify hyperlink admission and release targeting with changes of modifiers and cancellation. Correct the Calc gesture owner and test normal selection and activation."
  -
    author: "CODER"
    body: "Verified: Passed 20 focused Vitest cases, 9 Chrome cases, scoped TypeScript, ESLint, Prettier, git diff and Office build."
events:
  -
    type: "status"
    at: "2027-01-01T12:50:07.237Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify hyperlink admission and release targeting with changes of modifiers and cancellation. Correct the Calc gesture owner and test normal selection and activation."
  -
    type: "verify"
    at: "2027-01-01T12:53:11.458Z"
    author: "CODER"
    state: "ok"
    note: "Passed 20 focused Vitest cases, 9 Chrome cases, scoped TypeScript, ESLint, Prettier, git diff and Office build."
  -
    type: "status"
    at: "2027-01-01T12:54:18.569Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 20 focused Vitest cases, 9 Chrome cases, scoped TypeScript, ESLint, Prettier, git diff and Office build."
doc_version: 3
doc_updated_at: "2027-01-01T12:54:18.569Z"
doc_updated_by: "CODER"
description: "Compare hyperlink gestures already supported in Calc to native grid behavior. Fix confirmed mismatches and test cancellation, modifiers and release."
sections:
  Summary: |-
    Check Calc hyperlink press and release parity

    Compare hyperlink gestures already supported in Calc to native grid behavior. Fix confirmed mismatches and test cancellation, modifiers and release.
  Scope: "Existing Calc grid hyperlink pointer handling only. Exclude dialog changes, file operations and new commands."
  Plan: "Verify hyperlink admission and release targeting with changes of modifiers and cancellation. Correct the Calc gesture owner and test normal selection and activation."
  Verify Steps: "Compare pinned gridwin.cxx and global.cxx. Run focused hyperlink and cell selection tests in Vitest and Chrome, check changed code with ESLint, Prettier, TypeScript and git diff, and build Office."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T12:53:11.458Z — VERIFY — ok

    By: CODER

    Note: Passed 20 focused Vitest cases, 9 Chrome cases, scoped TypeScript, ESLint, Prettier, git diff and Office build.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:53:10.779Z, excerpt_hash=sha256:0927b4f99436aee7ce31f414b8b0915331130dd7703585bc132f70f936b7c6e5

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011249-AYFD1J/blueprint/resolved-snapshot.json
    - old_digest: 8e2c8b6597fedf13501347a1b3bf5428ffc3e906b413524c5d0bf375ae44a587
    - current_digest: 8e2c8b6597fedf13501347a1b3bf5428ffc3e906b413524c5d0bf375ae44a587
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011249-AYFD1J

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011249-AYFD1J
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
    Scope: Compared pinned ScGridWindow mouse handling in gridwin.cxx and ScGlobal::OpenURL in global.cxx. Native desktop was not run. Existing browser tracking handles interruption. External window dispatch mocked for target verification.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.AYFD1J.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.AYFD1J.config.ts --project calc --workers=1 --timeout=35000 internal-hyperlink.spec.ts
    Result: fail before fix. Evidence: early Ctrl release stayed on A2 instead of C3, late Ctrl followed C3 instead of selecting A1, cross-field release stayed at A3 instead of D4.
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-grid-hyperlink.ts apps/office/src/sc/browser/presentation/calc-hyperlink.test.tsx apps/office/e2e/calc/internal-hyperlink.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-grid-hyperlink.ts apps/office/src/sc/browser/presentation/calc-hyperlink.test.tsx apps/office/e2e/calc/internal-hyperlink.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-grid-hyperlink.ts apps/office/src/sc/browser/presentation/calc-hyperlink.test.tsx apps/office/e2e/calc/internal-hyperlink.spec.ts
    Command: cd apps/office && npm run test:calc -- calc-hyperlink.test.tsx calc-pointer-selection.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.AYFD1J.config.ts --project calc --workers=1 --timeout=35000 internal-hyperlink.spec.ts cell-selection.spec.ts -g "internal-hyperlink|Calc double click edits|Calc keeps the moving Shift endpoint|Calc row and column selection"
    Result: pass. Evidence: 20 unit cases including Shift target, pointer cancellation and Alt, 9 Chrome scenarios including both modifier transitions, second URL, Escape, double-click, range retention and ordinary selection. Checked scoped TypeScript and lint, formatting and diff. Vite succeeded with chunk size warning. Removed temporary config.
id_source: "generated"
---
## Summary

Check Calc hyperlink press and release parity

Compare hyperlink gestures already supported in Calc to native grid behavior. Fix confirmed mismatches and test cancellation, modifiers and release.

## Scope

Existing Calc grid hyperlink pointer handling only. Exclude dialog changes, file operations and new commands.

## Plan

Verify hyperlink admission and release targeting with changes of modifiers and cancellation. Correct the Calc gesture owner and test normal selection and activation.

## Verify Steps

Compare pinned gridwin.cxx and global.cxx. Run focused hyperlink and cell selection tests in Vitest and Chrome, check changed code with ESLint, Prettier, TypeScript and git diff, and build Office.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T12:53:11.458Z — VERIFY — ok

By: CODER

Note: Passed 20 focused Vitest cases, 9 Chrome cases, scoped TypeScript, ESLint, Prettier, git diff and Office build.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:53:10.779Z, excerpt_hash=sha256:0927b4f99436aee7ce31f414b8b0915331130dd7703585bc132f70f936b7c6e5

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011249-AYFD1J/blueprint/resolved-snapshot.json
- old_digest: 8e2c8b6597fedf13501347a1b3bf5428ffc3e906b413524c5d0bf375ae44a587
- current_digest: 8e2c8b6597fedf13501347a1b3bf5428ffc3e906b413524c5d0bf375ae44a587
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011249-AYFD1J

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011249-AYFD1J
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

Scope: Compared pinned ScGridWindow mouse handling in gridwin.cxx and ScGlobal::OpenURL in global.cxx. Native desktop was not run. Existing browser tracking handles interruption. External window dispatch mocked for target verification.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.AYFD1J.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.AYFD1J.config.ts --project calc --workers=1 --timeout=35000 internal-hyperlink.spec.ts
Result: fail before fix. Evidence: early Ctrl release stayed on A2 instead of C3, late Ctrl followed C3 instead of selecting A1, cross-field release stayed at A3 instead of D4.
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-grid-hyperlink.ts apps/office/src/sc/browser/presentation/calc-hyperlink.test.tsx apps/office/e2e/calc/internal-hyperlink.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-grid-hyperlink.ts apps/office/src/sc/browser/presentation/calc-hyperlink.test.tsx apps/office/e2e/calc/internal-hyperlink.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-grid-hyperlink.ts apps/office/src/sc/browser/presentation/calc-hyperlink.test.tsx apps/office/e2e/calc/internal-hyperlink.spec.ts
Command: cd apps/office && npm run test:calc -- calc-hyperlink.test.tsx calc-pointer-selection.test.tsx --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.AYFD1J.config.ts --project calc --workers=1 --timeout=35000 internal-hyperlink.spec.ts cell-selection.spec.ts -g "internal-hyperlink|Calc double click edits|Calc keeps the moving Shift endpoint|Calc row and column selection"
Result: pass. Evidence: 20 unit cases including Shift target, pointer cancellation and Alt, 9 Chrome scenarios including both modifier transitions, second URL, Escape, double-click, range retention and ordinary selection. Checked scoped TypeScript and lint, formatting and diff. Vite succeeded with chunk size warning. Removed temporary config.
