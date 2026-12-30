---
id: "202612300402-6ZB7PM"
title: "Align Calc formula range finder handles and dragging across merged cells"
result_summary: "Track repeated Calc reference drags and mirror inclusive RTL grip pixels"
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
  updated_at: "2026-12-30T04:03:09.847Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T04:07:20.265Z"
  updated_by: "CODER"
  note: "Passed 6 targeted Chrome scenarios, 17 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T04:07:20.841Z"
  updated_by: "EVALUATOR"
  note: "Track repeated Calc reference drags and mirror inclusive RTL grip pixels"
  evaluated_sha: "69de7833cee26041c79d9e4ea485c69e5bde9e26"
  blueprint_digest: "1d3c642e33c9a851a6e32dbade8d5cb7a40f46a453963fafcc88906c08da1517"
  evidence_refs:
    - ".agentplane/tasks/202612300402-6ZB7PM/README.md"
    - ".agentplane/tasks/202612300402-6ZB7PM/quality/20261230-040720841-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300402-6ZB7PM/quality/20261230-040720841-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300402-6ZB7PM/quality/20261230-040720841-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300402-6ZB7PM/blueprint/resolved-snapshot.json"
    - "69de7833cee26041c79d9e4ea485c69e5bde9e26"
  findings:
    - "Passed 6 targeted Chrome scenarios, 17 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "69de7833cee26041c79d9e4ea485c69e5bde9e26"
  message: "🐛 6ZB7PM code: Track repeated Calc reference drags and mirror inclusive RTL grip pixels"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc range finder gestures and geometry."
  -
    author: "CODER"
    body: "Verified: Passed 6 targeted Chrome scenarios, 17 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T04:03:10.213Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc range finder gestures and geometry."
  -
    type: "verify"
    at: "2026-12-30T04:07:20.265Z"
    author: "CODER"
    state: "ok"
    note: "Passed 6 targeted Chrome scenarios, 17 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T04:08:31.555Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 6 targeted Chrome scenarios, 17 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T04:08:31.555Z"
doc_updated_by: "CODER"
description: "Compare existing range finder painting, hit testing and drag updates with pinned Calc, including merged cells and corner resize. Repair confirmed UI mismatches."
sections:
  Summary: |-
    Align Calc formula range finder handles and dragging across merged cells

    Compare existing range finder painting, hit testing and drag updates with pinned Calc, including merged cells and corner resize. Repair confirmed UI mismatches.
  Scope: |-
    - In scope: Compare existing range finder painting, hit testing and drag updates with pinned Calc, including merged cells and corner resize. Repair confirmed UI mismatches.
    - Out of scope: unrelated refactors not required for "Align Calc formula range finder handles and dragging across merged cells".
  Plan: "Trace Calc range finder handles and dragging through merged ranges. Reproduce and repair discrepancies and cover boundary movements."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc range finder tests and Chrome drag scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T04:07:20.265Z — VERIFY — ok

    By: CODER

    Note: Passed 6 targeted Chrome scenarios, 17 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:07:19.557Z, excerpt_hash=sha256:4e8cbbaafc4a451b88379d0fbe8498e617a53b8dddd58a9fce6f2308d0623880

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300402-6ZB7PM/blueprint/resolved-snapshot.json
    - old_digest: 1d3c642e33c9a851a6e32dbade8d5cb7a40f46a453963fafcc88906c08da1517
    - current_digest: 1d3c642e33c9a851a6e32dbade8d5cb7a40f46a453963fafcc88906c08da1517
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300402-6ZB7PM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300402-6ZB7PM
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.6ZB7PM.config.ts --project calc --workers=1 --timeout=30000 formula-pointing.spec.ts -g "repeated presses"
    Command: cd apps/office && npm run test:calc -- calc-range-finder.test inputhdl.rangefinder.test --maxWorkers=1
    Result: fail before fix. A repeated pointer press with detail 2 left C3 unchanged in the component test. Ordinary Chrome double-click passed on LTR. The first physical pixel of the RTL merged cell gave an auto cursor instead of crosshair.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.6ZB7PM.config.ts --project calc --workers=1 --timeout=30000 formula-pointing.spec.ts xlsx-split-grid.spec.ts -g "repeated presses|dragged formula|dragged reference|points formula references"
    Command: cd apps/office && npm run test:calc -- calc-range-finder.test inputhdl.rangefinder.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/use-sc-range-finder.ts apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/use-sc-range-finder.ts apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/use-sc-range-finder.ts apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx
    Result: pass. 6 Chrome scenarios and 17 Calc tests.
    Evidence: Pinned sc/source/ui/view/gridwin.cxx starts tracking on HitRangeFinder including repeated presses. HitRangeFinder and RFMouseMove call viewdata.cxx GetPosFromPixel which mirrors at width minus one. Tested hover, capture, resizing from a merged grip, crossing the anchor, release, scrolling, split activation and editor focus.
    Scope: Existing range finder mouse path only. Compared pinned sources without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc formula range finder handles and dragging across merged cells

Compare existing range finder painting, hit testing and drag updates with pinned Calc, including merged cells and corner resize. Repair confirmed UI mismatches.

## Scope

- In scope: Compare existing range finder painting, hit testing and drag updates with pinned Calc, including merged cells and corner resize. Repair confirmed UI mismatches.
- Out of scope: unrelated refactors not required for "Align Calc formula range finder handles and dragging across merged cells".

## Plan

Trace Calc range finder handles and dragging through merged ranges. Reproduce and repair discrepancies and cover boundary movements.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc range finder tests and Chrome drag scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T04:07:20.265Z — VERIFY — ok

By: CODER

Note: Passed 6 targeted Chrome scenarios, 17 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:07:19.557Z, excerpt_hash=sha256:4e8cbbaafc4a451b88379d0fbe8498e617a53b8dddd58a9fce6f2308d0623880

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300402-6ZB7PM/blueprint/resolved-snapshot.json
- old_digest: 1d3c642e33c9a851a6e32dbade8d5cb7a40f46a453963fafcc88906c08da1517
- current_digest: 1d3c642e33c9a851a6e32dbade8d5cb7a40f46a453963fafcc88906c08da1517
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300402-6ZB7PM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300402-6ZB7PM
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.6ZB7PM.config.ts --project calc --workers=1 --timeout=30000 formula-pointing.spec.ts -g "repeated presses"
Command: cd apps/office && npm run test:calc -- calc-range-finder.test inputhdl.rangefinder.test --maxWorkers=1
Result: fail before fix. A repeated pointer press with detail 2 left C3 unchanged in the component test. Ordinary Chrome double-click passed on LTR. The first physical pixel of the RTL merged cell gave an auto cursor instead of crosshair.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.6ZB7PM.config.ts --project calc --workers=1 --timeout=30000 formula-pointing.spec.ts xlsx-split-grid.spec.ts -g "repeated presses|dragged formula|dragged reference|points formula references"
Command: cd apps/office && npm run test:calc -- calc-range-finder.test inputhdl.rangefinder.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/use-sc-range-finder.ts apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/use-sc-range-finder.ts apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/presentation/use-sc-range-finder.ts apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx
Result: pass. 6 Chrome scenarios and 17 Calc tests.
Evidence: Pinned sc/source/ui/view/gridwin.cxx starts tracking on HitRangeFinder including repeated presses. HitRangeFinder and RFMouseMove call viewdata.cxx GetPosFromPixel which mirrors at width minus one. Tested hover, capture, resizing from a merged grip, crossing the anchor, release, scrolling, split activation and editor focus.
Scope: Existing range finder mouse path only. Compared pinned sources without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
