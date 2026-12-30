---
id: "202612300408-CC77WT"
title: "Unify Calc RTL pointer pixels for worksheet gestures"
result_summary: "Mirror Calc grid gestures at the last addressable RTL pixel"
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
  updated_at: "2026-12-30T04:09:14.124Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T04:14:29.515Z"
  updated_by: "CODER"
  note: "Passed 13 targeted Chrome scenarios, 82 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T04:14:30.127Z"
  updated_by: "EVALUATOR"
  note: "Mirror Calc grid gestures at the last addressable RTL pixel"
  evaluated_sha: "3c927e079a7e599514e365b20ae3e2a672829ceb"
  blueprint_digest: "6656f33a136ded44244bbab8b8776d5e05b13e49c57e9436e010fe65c52e02c3"
  evidence_refs:
    - ".agentplane/tasks/202612300408-CC77WT/README.md"
    - ".agentplane/tasks/202612300408-CC77WT/quality/20261230-041430127-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300408-CC77WT/quality/20261230-041430127-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300408-CC77WT/quality/20261230-041430127-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300408-CC77WT/blueprint/resolved-snapshot.json"
    - "3c927e079a7e599514e365b20ae3e2a672829ceb"
  findings:
    - "Passed 13 targeted Chrome scenarios, 82 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "3c927e079a7e599514e365b20ae3e2a672829ceb"
  message: "🐛 CC77WT code: Mirror Calc grid gestures at the last addressable RTL pixel"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc RTL pointer boundaries across grid gestures."
  -
    author: "CODER"
    body: "Verified: Passed 13 targeted Chrome scenarios, 82 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T04:09:14.505Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc RTL pointer boundaries across grid gestures."
  -
    type: "verify"
    at: "2026-12-30T04:14:29.515Z"
    author: "CODER"
    state: "ok"
    note: "Passed 13 targeted Chrome scenarios, 82 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T04:16:15.278Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 13 targeted Chrome scenarios, 82 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T04:16:15.279Z"
doc_updated_by: "CODER"
description: "Compare pointer mapping in grid selection, AutoFill, page break and range finder drags with native Calc. Fix verified boundary errors and prevent double adjustment."
sections:
  Summary: |-
    Unify Calc RTL pointer pixels for worksheet gestures

    Compare pointer mapping in grid selection, AutoFill, page break and range finder drags with native Calc. Fix verified boundary errors and prevent double adjustment.
  Scope: |-
    - In scope: Compare pointer mapping in grid selection, AutoFill, page break and range finder drags with native Calc. Fix verified boundary errors and prevent double adjustment.
    - Out of scope: unrelated refactors not required for "Unify Calc RTL pointer pixels for worksheet gestures".
  Plan: "Trace Calc RTL grid coordinates through selection, AutoFill, page breaks and range finder drags. Reproduce and repair discrepancies and cover boundary movements."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc pointer tests and Chrome drag scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T04:14:29.515Z — VERIFY — ok

    By: CODER

    Note: Passed 13 targeted Chrome scenarios, 82 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:14:28.384Z, excerpt_hash=sha256:4a4bbf6dab54ab6e28a302093a76f0fbff7289fcfc55e468d0fcadacfc70bd89

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300408-CC77WT/blueprint/resolved-snapshot.json
    - old_digest: 6656f33a136ded44244bbab8b8776d5e05b13e49c57e9436e010fe65c52e02c3
    - current_digest: 6656f33a136ded44244bbab8b8776d5e05b13e49c57e9436e010fe65c52e02c3
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300408-CC77WT

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300408-CC77WT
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CC77WT.config.ts --project calc --workers=1 --timeout=30000 auto-fill.spec.ts header-gestures.spec.ts -g "middle pixel|last RTL pixel"
    Result: fail before fix. RTL AutoFill included one extra column at the midpoint and the last pixel of header C selected D.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CC77WT.config.ts --project calc --workers=1 --timeout=30000 auto-fill.spec.ts header-gestures.spec.ts formula-pointing.spec.ts xlsx-split-grid.spec.ts -g "middle pixel|last RTL pixel|repeated presses|dragged formula|dragged reference|capturing pane|AutoFill|header drag|drags a header|stationary fill"
    Command: cd apps/office && npm run test:calc -- calc-page-break-drag.test --maxWorkers=1
    Command: cd apps/office && npm run test:calc -- calc-auto-fill.test calc-pointer-selection.test calc-block-drag.test calc-page-break-drag.test calc-range-finder.test calc-page-cursor.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/auto-fill.spec.ts apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/calc-grid-axis.ts apps/office/src/sc/browser/presentation/use-sc-range-finder.ts apps/office/src/sc/browser/presentation/calc-page-break-drag.test.tsx apps/office/src/sc/browser/presentation/calc-auto-fill.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/auto-fill.spec.ts apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/calc-grid-axis.ts apps/office/src/sc/browser/presentation/use-sc-range-finder.ts apps/office/src/sc/browser/presentation/calc-page-break-drag.test.tsx apps/office/src/sc/browser/presentation/calc-auto-fill.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/auto-fill.spec.ts apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/calc-grid-axis.ts apps/office/src/sc/browser/presentation/use-sc-range-finder.ts apps/office/src/sc/browser/presentation/calc-page-break-drag.test.tsx apps/office/src/sc/browser/presentation/calc-auto-fill.test.tsx
    Result: pass. 13 Chrome scenarios and 82 targeted Calc tests. The first unit pass exposed an RTL origin test using 900 inside a 900px client. The test now distinguishes outside timer behavior at 900 and immediate inside processing at 899.
    Evidence: Pinned viewdata.cxx GetPosFromPixel and GetScrPos mirror at width minus one. GetMouseQuadrant includes the center pixel on the leading side for select.cxx fill and gridwin2.cxx page break tracking. Checked header selection, fill, page breaks, reference grips, split panes and scrolling.
    Scope: Shared worksheet pointer projection. Removed the previous range finder adjustment to avoid double mirroring. Compared pinned source without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Unify Calc RTL pointer pixels for worksheet gestures

Compare pointer mapping in grid selection, AutoFill, page break and range finder drags with native Calc. Fix verified boundary errors and prevent double adjustment.

## Scope

- In scope: Compare pointer mapping in grid selection, AutoFill, page break and range finder drags with native Calc. Fix verified boundary errors and prevent double adjustment.
- Out of scope: unrelated refactors not required for "Unify Calc RTL pointer pixels for worksheet gestures".

## Plan

Trace Calc RTL grid coordinates through selection, AutoFill, page breaks and range finder drags. Reproduce and repair discrepancies and cover boundary movements.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc pointer tests and Chrome drag scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T04:14:29.515Z — VERIFY — ok

By: CODER

Note: Passed 13 targeted Chrome scenarios, 82 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:14:28.384Z, excerpt_hash=sha256:4a4bbf6dab54ab6e28a302093a76f0fbff7289fcfc55e468d0fcadacfc70bd89

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300408-CC77WT/blueprint/resolved-snapshot.json
- old_digest: 6656f33a136ded44244bbab8b8776d5e05b13e49c57e9436e010fe65c52e02c3
- current_digest: 6656f33a136ded44244bbab8b8776d5e05b13e49c57e9436e010fe65c52e02c3
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300408-CC77WT

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300408-CC77WT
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.CC77WT.config.ts --project calc --workers=1 --timeout=30000 auto-fill.spec.ts header-gestures.spec.ts -g "middle pixel|last RTL pixel"
Result: fail before fix. RTL AutoFill included one extra column at the midpoint and the last pixel of header C selected D.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.CC77WT.config.ts --project calc --workers=1 --timeout=30000 auto-fill.spec.ts header-gestures.spec.ts formula-pointing.spec.ts xlsx-split-grid.spec.ts -g "middle pixel|last RTL pixel|repeated presses|dragged formula|dragged reference|capturing pane|AutoFill|header drag|drags a header|stationary fill"
Command: cd apps/office && npm run test:calc -- calc-page-break-drag.test --maxWorkers=1
Command: cd apps/office && npm run test:calc -- calc-auto-fill.test calc-pointer-selection.test calc-block-drag.test calc-page-break-drag.test calc-range-finder.test calc-page-cursor.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/auto-fill.spec.ts apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/calc-grid-axis.ts apps/office/src/sc/browser/presentation/use-sc-range-finder.ts apps/office/src/sc/browser/presentation/calc-page-break-drag.test.tsx apps/office/src/sc/browser/presentation/calc-auto-fill.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/auto-fill.spec.ts apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/calc-grid-axis.ts apps/office/src/sc/browser/presentation/use-sc-range-finder.ts apps/office/src/sc/browser/presentation/calc-page-break-drag.test.tsx apps/office/src/sc/browser/presentation/calc-auto-fill.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/auto-fill.spec.ts apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/calc-grid-axis.ts apps/office/src/sc/browser/presentation/use-sc-range-finder.ts apps/office/src/sc/browser/presentation/calc-page-break-drag.test.tsx apps/office/src/sc/browser/presentation/calc-auto-fill.test.tsx
Result: pass. 13 Chrome scenarios and 82 targeted Calc tests. The first unit pass exposed an RTL origin test using 900 inside a 900px client. The test now distinguishes outside timer behavior at 900 and immediate inside processing at 899.
Evidence: Pinned viewdata.cxx GetPosFromPixel and GetScrPos mirror at width minus one. GetMouseQuadrant includes the center pixel on the leading side for select.cxx fill and gridwin2.cxx page break tracking. Checked header selection, fill, page breaks, reference grips, split panes and scrolling.
Scope: Shared worksheet pointer projection. Removed the previous range finder adjustment to avoid double mirroring. Compared pinned source without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
