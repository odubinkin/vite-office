---
id: "202701011048-195M07"
title: "Match Calc internal hyperlink address parsing and selection"
result_summary: "Resolve Calc document hyperlinks from the cursor and retain marked blocks"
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
  updated_at: "2027-01-01T10:48:28.933Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T10:52:24.906Z"
  updated_by: "CODER"
  note: "Passed 34 targeted Calc tests and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T10:52:25.438Z"
  updated_by: "EVALUATOR"
  note: "Resolve Calc document hyperlinks from the cursor and retain marked blocks"
  evaluated_sha: "6f28bd1365404b50119b242b1f05c4de325b2358"
  blueprint_digest: "9657020603c14824851fce3b8ee23f005e131d9501cb4d24fcfe5a57bdb91cce"
  evidence_refs:
    - ".agentplane/tasks/202701011048-195M07/README.md"
    - ".agentplane/tasks/202701011048-195M07/quality/20270101-105225438-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011048-195M07/quality/20270101-105225438-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011048-195M07/quality/20270101-105225438-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011048-195M07/blueprint/resolved-snapshot.json"
    - "6f28bd1365404b50119b242b1f05c4de325b2358"
  findings:
    - "Passed 34 targeted Calc tests and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "6f28bd1365404b50119b242b1f05c4de325b2358"
  message: "🐛 195M07 code: Resolve Calc document hyperlinks from the cursor and retain marked blocks"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce internal document link mismatches, follow native SID_JUMPTOMARK dispatch with decoding and relative address resolution, preserve marks on cell jumps, verify related navigation and commit."
  -
    author: "CODER"
    body: "Verified: Passed 34 targeted Calc tests and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T10:48:29.291Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce internal document link mismatches, follow native SID_JUMPTOMARK dispatch with decoding and relative address resolution, preserve marks on cell jumps, verify related navigation and commit."
  -
    type: "verify"
    at: "2027-01-01T10:52:24.906Z"
    author: "CODER"
    state: "ok"
    note: "Passed 34 targeted Calc tests and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T10:53:30.856Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 34 targeted Calc tests and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T10:53:30.857Z"
doc_updated_by: "CODER"
description: "Align existing document hyperlink jumps with SID_JUMPTOMARK URL decoding, address convention fallbacks, relative origin and mark behavior without widening Name Box input or changing external links."
sections:
  Summary: |-
    Match Calc internal hyperlink address parsing and selection

    Align existing document hyperlink jumps with SID_JUMPTOMARK URL decoding, address convention fallbacks, relative origin and mark behavior without widening Name Box input or changing external links.
  Scope: |-
    - In scope: Align existing document hyperlink jumps with SID_JUMPTOMARK URL decoding, address convention fallbacks, relative origin and mark behavior without widening Name Box input or changing external links.
    - Out of scope: unrelated refactors not required for "Match Calc internal hyperlink address parsing and selection".
  Plan: "Reproduce internal document link mismatches, follow native SID_JUMPTOMARK dispatch with decoding and relative address resolution, preserve marks on cell jumps, verify related navigation and commit."
  Verify Steps: "Run targeted Calc hyperlink, Name Box and controller checks in Vitest and Chrome, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T10:52:24.906Z — VERIFY — ok

    By: CODER

    Note: Passed 34 targeted Calc tests and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:52:24.226Z, excerpt_hash=sha256:6c5ab1dc03330f1b10fbe7da8025fb1c35dff0b4ae399df215258c4158b7a3d8

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011048-195M07/blueprint/resolved-snapshot.json
    - old_digest: 9657020603c14824851fce3b8ee23f005e131d9501cb4d24fcfe5a57bdb91cce
    - current_digest: 9657020603c14824851fce3b8ee23f005e131d9501cb4d24fcfe5a57bdb91cce
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011048-195M07

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011048-195M07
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
    Compared pinned sc/source/ui/view/tabvwsh3.cxx lcl_ParseRangeOrAddress and SID_JUMPTOMARK with ScPosWnd in sc/source/ui/app/inputwin.cxx without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.195M07.config.ts
    Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts -t "document links" --maxWorkers=1
    Result: fail before fix. Evidence: escaped sheet target failed and C3 removed B2:D5. Follow-up test found stale A1 anchor instead of E2. Initial Chrome Ctrl-click opened the macOS context menu, so the final gesture uses ControlOrMeta.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts calc-hyperlink.test.tsx calc-named-ranges.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.195M07.config.ts --project calc --workers=1 --timeout=45000 calc/internal-hyperlink.spec.ts calc/name-box.spec.ts
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/internal-hyperlink.spec.ts apps/office/src/sc/browser/controller/calc-hyperlink.ts apps/office/src/sc/source/ui/app/inputwin.poswnd.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/internal-hyperlink.spec.ts apps/office/src/sc/browser/controller/calc-hyperlink.ts apps/office/src/sc/source/ui/app/inputwin.poswnd.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/internal-hyperlink.spec.ts apps/office/src/sc/browser/controller/calc-hyperlink.ts apps/office/src/sc/source/ui/app/inputwin.poswnd.ts
    Result: pass. Evidence: 34 targeted tests and 12 Chrome scenarios including a real R[1]C[1] document hyperlink clicked from B2 to C3 retaining B2:D5. Controller tests cover decoded mixed syntax, invalid destinations and selection anchors. Scope: internal links and shared resolution only. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Match Calc internal hyperlink address parsing and selection

Align existing document hyperlink jumps with SID_JUMPTOMARK URL decoding, address convention fallbacks, relative origin and mark behavior without widening Name Box input or changing external links.

## Scope

- In scope: Align existing document hyperlink jumps with SID_JUMPTOMARK URL decoding, address convention fallbacks, relative origin and mark behavior without widening Name Box input or changing external links.
- Out of scope: unrelated refactors not required for "Match Calc internal hyperlink address parsing and selection".

## Plan

Reproduce internal document link mismatches, follow native SID_JUMPTOMARK dispatch with decoding and relative address resolution, preserve marks on cell jumps, verify related navigation and commit.

## Verify Steps

Run targeted Calc hyperlink, Name Box and controller checks in Vitest and Chrome, Vite build, scoped TypeScript, ESLint, Prettier and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T10:52:24.906Z — VERIFY — ok

By: CODER

Note: Passed 34 targeted Calc tests and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:52:24.226Z, excerpt_hash=sha256:6c5ab1dc03330f1b10fbe7da8025fb1c35dff0b4ae399df215258c4158b7a3d8

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011048-195M07/blueprint/resolved-snapshot.json
- old_digest: 9657020603c14824851fce3b8ee23f005e131d9501cb4d24fcfe5a57bdb91cce
- current_digest: 9657020603c14824851fce3b8ee23f005e131d9501cb4d24fcfe5a57bdb91cce
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011048-195M07

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011048-195M07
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

Compared pinned sc/source/ui/view/tabvwsh3.cxx lcl_ParseRangeOrAddress and SID_JUMPTOMARK with ScPosWnd in sc/source/ui/app/inputwin.cxx without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.195M07.config.ts
Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts -t "document links" --maxWorkers=1
Result: fail before fix. Evidence: escaped sheet target failed and C3 removed B2:D5. Follow-up test found stale A1 anchor instead of E2. Initial Chrome Ctrl-click opened the macOS context menu, so the final gesture uses ControlOrMeta.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts calc-hyperlink.test.tsx calc-named-ranges.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.195M07.config.ts --project calc --workers=1 --timeout=45000 calc/internal-hyperlink.spec.ts calc/name-box.spec.ts
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/internal-hyperlink.spec.ts apps/office/src/sc/browser/controller/calc-hyperlink.ts apps/office/src/sc/source/ui/app/inputwin.poswnd.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/internal-hyperlink.spec.ts apps/office/src/sc/browser/controller/calc-hyperlink.ts apps/office/src/sc/source/ui/app/inputwin.poswnd.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/internal-hyperlink.spec.ts apps/office/src/sc/browser/controller/calc-hyperlink.ts apps/office/src/sc/source/ui/app/inputwin.poswnd.ts
Result: pass. Evidence: 34 targeted tests and 12 Chrome scenarios including a real R[1]C[1] document hyperlink clicked from B2 to C3 retaining B2:D5. Controller tests cover decoded mixed syntax, invalid destinations and selection anchors. Scope: internal links and shared resolution only. Temporary Chrome config removed.
