---
id: "202701011036-YPCM1F"
title: "Respect Calc formula syntax when pointing to cells and whole axes"
result_summary: "Format Calc references in the selected syntax relative to the edit origin"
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
  updated_at: "2027-01-01T10:36:31.441Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T10:38:50.341Z"
  updated_by: "CODER"
  note: "Passed 40 targeted Calc tests and 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T10:38:50.872Z"
  updated_by: "EVALUATOR"
  note: "Format Calc references in the selected syntax relative to the edit origin"
  evaluated_sha: "5f1775337ba2f23c4b3b2bc30e055fdec7063190"
  blueprint_digest: "6a6e4a7bbc0d86940a1f4bba6d2ed29141f35b0eb320953988d80f5eb90c9e76"
  evidence_refs:
    - ".agentplane/tasks/202701011036-YPCM1F/README.md"
    - ".agentplane/tasks/202701011036-YPCM1F/quality/20270101-103850872-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011036-YPCM1F/quality/20270101-103850872-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011036-YPCM1F/quality/20270101-103850872-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011036-YPCM1F/blueprint/resolved-snapshot.json"
    - "5f1775337ba2f23c4b3b2bc30e055fdec7063190"
  findings:
    - "Passed 40 targeted Calc tests and 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "5f1775337ba2f23c4b3b2bc30e055fdec7063190"
  message: "🐛 YPCM1F code: Format Calc references in the selected syntax relative to the edit origin"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce formula pointing under Excel conventions, match native SetReference using the editing origin, verify local range and whole-axis movement and commit."
  -
    author: "CODER"
    body: "Verified: Passed 40 targeted Calc tests and 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T10:36:31.801Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce formula pointing under Excel conventions, match native SetReference using the editing origin, verify local range and whole-axis movement and commit."
  -
    type: "verify"
    at: "2027-01-01T10:38:50.341Z"
    author: "CODER"
    state: "ok"
    note: "Passed 40 targeted Calc tests and 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T10:39:56.025Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 40 targeted Calc tests and 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T10:39:56.026Z"
doc_updated_by: "CODER"
description: "Match ScInputHandler::SetReference for local references inserted through the existing formula editor and configured Calc syntax."
sections:
  Summary: |-
    Respect Calc formula syntax when pointing to cells and whole axes

    Match ScInputHandler::SetReference for local references inserted through the existing formula editor and configured Calc syntax.
  Scope: |-
    - In scope: Match ScInputHandler::SetReference for local references inserted through the existing formula editor and configured Calc syntax.
    - Out of scope: unrelated refactors not required for "Respect Calc formula syntax when pointing to cells and whole axes".
  Plan: "Reproduce formula pointing under Excel conventions, match native SetReference using the editing origin, verify local range and whole-axis movement and commit."
  Verify Steps: "Run targeted Calc formula pointing tests and Chrome scenarios, Vite build, scoped TypeScript, lint, formatting and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T10:38:50.341Z — VERIFY — ok

    By: CODER

    Note: Passed 40 targeted Calc tests and 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:38:49.670Z, excerpt_hash=sha256:6e717642e4f6b4d49677e5f6337b7c23006e22d300393581b588eb0f9c78d796

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011036-YPCM1F/blueprint/resolved-snapshot.json
    - old_digest: 6a6e4a7bbc0d86940a1f4bba6d2ed29141f35b0eb320953988d80f5eb90c9e76
    - current_digest: 6a6e4a7bbc0d86940a1f4bba6d2ed29141f35b0eb320953988d80f5eb90c9e76
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011036-YPCM1F

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011036-YPCM1F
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
    Compared pinned sc/source/ui/app/inputhdl.cxx ScInputHandler::SetReference and sc/source/core/tool/address.cxx ScRange::Format without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.YPCM1F.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YPCM1F.config.ts --project calc --workers=1 --timeout=45000 calc/formula-pointing.spec.ts -g "Excel R1C1"
    Command: cd apps/office && npm run test:calc -- formula-pointing.test.ts
    Result: fail before fix. Evidence: Chrome received =A1 instead of =R[-2]C[-2] from C3. Excel A1 whole rows received =A1:XFD2 instead of =1:2.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- formula-pointing.test.ts inputhdl.rangefinder.test.ts calc-ref-conversion.test.tsx calc-options.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YPCM1F.config.ts --project calc --workers=1 --timeout=45000 calc/formula-pointing.spec.ts
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/source/ui/app/inputhdl.ts apps/office/src/sc/browser/controller/formula-pointing.test.ts apps/office/e2e/calc/formula-pointing.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/source/ui/app/inputhdl.ts apps/office/src/sc/browser/controller/formula-pointing.test.ts apps/office/e2e/calc/formula-pointing.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/source/ui/app/inputhdl.ts apps/office/src/sc/browser/controller/formula-pointing.test.ts apps/office/e2e/calc/formula-pointing.spec.ts
    Result: pass. Evidence: 40 tests and 14 Chrome scenarios passed including options, click, Shift expansion and whole columns. Scope: local reference insertion only. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Respect Calc formula syntax when pointing to cells and whole axes

Match ScInputHandler::SetReference for local references inserted through the existing formula editor and configured Calc syntax.

## Scope

- In scope: Match ScInputHandler::SetReference for local references inserted through the existing formula editor and configured Calc syntax.
- Out of scope: unrelated refactors not required for "Respect Calc formula syntax when pointing to cells and whole axes".

## Plan

Reproduce formula pointing under Excel conventions, match native SetReference using the editing origin, verify local range and whole-axis movement and commit.

## Verify Steps

Run targeted Calc formula pointing tests and Chrome scenarios, Vite build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T10:38:50.341Z — VERIFY — ok

By: CODER

Note: Passed 40 targeted Calc tests and 14 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:38:49.670Z, excerpt_hash=sha256:6e717642e4f6b4d49677e5f6337b7c23006e22d300393581b588eb0f9c78d796

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011036-YPCM1F/blueprint/resolved-snapshot.json
- old_digest: 6a6e4a7bbc0d86940a1f4bba6d2ed29141f35b0eb320953988d80f5eb90c9e76
- current_digest: 6a6e4a7bbc0d86940a1f4bba6d2ed29141f35b0eb320953988d80f5eb90c9e76
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011036-YPCM1F

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011036-YPCM1F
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

Compared pinned sc/source/ui/app/inputhdl.cxx ScInputHandler::SetReference and sc/source/core/tool/address.cxx ScRange::Format without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.YPCM1F.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.YPCM1F.config.ts --project calc --workers=1 --timeout=45000 calc/formula-pointing.spec.ts -g "Excel R1C1"
Command: cd apps/office && npm run test:calc -- formula-pointing.test.ts
Result: fail before fix. Evidence: Chrome received =A1 instead of =R[-2]C[-2] from C3. Excel A1 whole rows received =A1:XFD2 instead of =1:2.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- formula-pointing.test.ts inputhdl.rangefinder.test.ts calc-ref-conversion.test.tsx calc-options.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.YPCM1F.config.ts --project calc --workers=1 --timeout=45000 calc/formula-pointing.spec.ts
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/source/ui/app/inputhdl.ts apps/office/src/sc/browser/controller/formula-pointing.test.ts apps/office/e2e/calc/formula-pointing.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/source/ui/app/inputhdl.ts apps/office/src/sc/browser/controller/formula-pointing.test.ts apps/office/e2e/calc/formula-pointing.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/source/ui/app/inputhdl.ts apps/office/src/sc/browser/controller/formula-pointing.test.ts apps/office/e2e/calc/formula-pointing.spec.ts
Result: pass. Evidence: 40 tests and 14 Chrome scenarios passed including options, click, Shift expansion and whole columns. Scope: local reference insertion only. Temporary Chrome config removed.
