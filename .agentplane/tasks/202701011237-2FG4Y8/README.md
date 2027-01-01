---
id: "202701011237-2FG4Y8"
title: "Audit interrupted Calc grid and header tracking"
result_summary: "Cancel Calc tracking on lost capture or buttonless pointer reentry"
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
  updated_at: "2027-01-01T12:38:35.756Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T12:41:16.788Z"
  updated_by: "CODER"
  note: "Passed 64 targeted shared and Calc unit tests, 14 Chrome Calc and Writer tracking scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T12:41:17.324Z"
  updated_by: "EVALUATOR"
  note: "Cancel Calc tracking on lost capture or buttonless pointer reentry"
  evaluated_sha: "8ac313c22902e0e2f31ac7cdc47ef92776505966"
  blueprint_digest: "3a50e578e3baa57cd19e9b73cfb751ad97228492899ab273234bf4d5c3bf932f"
  evidence_refs:
    - ".agentplane/tasks/202701011237-2FG4Y8/README.md"
    - ".agentplane/tasks/202701011237-2FG4Y8/quality/20270101-124117324-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011237-2FG4Y8/quality/20270101-124117324-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011237-2FG4Y8/quality/20270101-124117324-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011237-2FG4Y8/blueprint/resolved-snapshot.json"
    - "8ac313c22902e0e2f31ac7cdc47ef92776505966"
  findings:
    - "Passed 64 targeted shared and Calc unit tests, 14 Chrome Calc and Writer tracking scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "8ac313c22902e0e2f31ac7cdc47ef92776505966"
  message: "🐛 2FG4Y8 code: Cancel Calc tracking on lost capture or buttonless pointer reentry"
comments:
  -
    author: "CODER"
    body: "Start: Verify interrupted Calc grid selection, fill previews and header tracking against native cancellation behavior."
  -
    author: "CODER"
    body: "Verified: Passed 64 targeted shared and Calc unit tests, 14 Chrome Calc and Writer tracking scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T12:38:36.109Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify interrupted Calc grid selection, fill previews and header tracking against native cancellation behavior."
  -
    type: "verify"
    at: "2027-01-01T12:41:16.788Z"
    author: "CODER"
    state: "ok"
    note: "Passed 64 targeted shared and Calc unit tests, 14 Chrome Calc and Writer tracking scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T12:42:23.423Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 64 targeted shared and Calc unit tests, 14 Chrome Calc and Writer tracking scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T12:42:23.424Z"
doc_updated_by: "CODER"
description: "Verify range selection, fill and header drag cancellation against Calc tracking ownership. Repair observed discrepancies in existing pointer handling."
sections:
  Summary: |-
    Audit interrupted Calc grid and header tracking

    Verify range selection, fill and header drag cancellation against Calc tracking ownership. Repair observed discrepancies in existing pointer handling.
  Scope: "Shared VCL window tracking and targeted Calc grid, autofill and header browser tests, plus related tracking unit coverage. Preserve existing command and document behavior."
  Plan: "Reproduce pending gestures after lost capture or a missed primary release. Cancel affected tracking without applying stale coordinates. Verify range, fill, header and normal release paths."
  Verify Steps: "Compare pinned gridwin.cxx and hdrcont.cxx. Build Vite, run focused Chrome Calc tracking, shared tracking and affected Calc unit scenarios. Check scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T12:41:16.788Z — VERIFY — ok

    By: CODER

    Note: Passed 64 targeted shared and Calc unit tests, 14 Chrome Calc and Writer tracking scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:41:16.098Z, excerpt_hash=sha256:2751d99c12fe77a3443b74fe0b568af060bf97683672c8bd4bd004aa4eb27a9c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011237-2FG4Y8/blueprint/resolved-snapshot.json
    - old_digest: 3a50e578e3baa57cd19e9b73cfb751ad97228492899ab273234bf4d5c3bf932f
    - current_digest: 3a50e578e3baa57cd19e9b73cfb751ad97228492899ab273234bf4d5c3bf932f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011237-2FG4Y8

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011237-2FG4Y8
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
    Scope: shared VCL tracking on interrupted grid, fill and header gestures. Compared pinned sc/source/ui/view/gridwin.cxx ScGridWindow::Tracking and FakeButtonUp, hdrcont.cxx ScHeaderControl::Tracking and VCL window2.cxx EndTracking. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.2FG4Y8.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.2FG4Y8.config.ts --project calc --workers=1 --timeout=45000 interrupted-tracking.spec.ts
    Result: fail before fix, pass after. Evidence: selection grew from B2:D4 to B2:G7 on hover, pending fill and header guide remained after a missed release. Chrome used real mouse gestures and intercepted one pointerup before delivery to the window handler.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:shared -- use-window-tracking.test.tsx --maxWorkers=1 && npm run test:calc -- ScHeaderResizeHandle.test.tsx calc-auto-fill.test.tsx calc-pointer-selection.test.tsx calc-header-sizing.test.tsx calc-block-drag.test.tsx calc-page-break-drag.test.tsx calc-range-finder.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.2FG4Y8.config.ts --project calc --project writer --workers=1 --timeout=45000 interrupted-tracking.spec.ts auto-fill.spec.ts header-gestures.spec.ts writer-ruler-tracking.spec.ts -g "missed release|reentry without|lost header capture|stationary fill|fill on Escape|fill with Enter|commits the displayed fill|previews a column|drags a header|drags the far side|ruler tracking"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/interrupted-tracking.spec.ts apps/office/src/vcl/browser/use-window-tracking.ts apps/office/src/vcl/browser/use-window-tracking.test.tsx && node_modules/.bin/prettier --check apps/office/e2e/calc/interrupted-tracking.spec.ts apps/office/src/vcl/browser/use-window-tracking.ts apps/office/src/vcl/browser/use-window-tracking.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/interrupted-tracking.spec.ts apps/office/src/vcl/browser/use-window-tracking.ts apps/office/src/vcl/browser/use-window-tracking.test.tsx
    Result: pass. Evidence: 2 shared and 62 Calc unit checks, 14 Chrome checks including ordinary header release, fill, cancellation, missed release, and shared Writer ruler gestures. Static checks and build passed. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Audit interrupted Calc grid and header tracking

Verify range selection, fill and header drag cancellation against Calc tracking ownership. Repair observed discrepancies in existing pointer handling.

## Scope

Shared VCL window tracking and targeted Calc grid, autofill and header browser tests, plus related tracking unit coverage. Preserve existing command and document behavior.

## Plan

Reproduce pending gestures after lost capture or a missed primary release. Cancel affected tracking without applying stale coordinates. Verify range, fill, header and normal release paths.

## Verify Steps

Compare pinned gridwin.cxx and hdrcont.cxx. Build Vite, run focused Chrome Calc tracking, shared tracking and affected Calc unit scenarios. Check scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T12:41:16.788Z — VERIFY — ok

By: CODER

Note: Passed 64 targeted shared and Calc unit tests, 14 Chrome Calc and Writer tracking scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:41:16.098Z, excerpt_hash=sha256:2751d99c12fe77a3443b74fe0b568af060bf97683672c8bd4bd004aa4eb27a9c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011237-2FG4Y8/blueprint/resolved-snapshot.json
- old_digest: 3a50e578e3baa57cd19e9b73cfb751ad97228492899ab273234bf4d5c3bf932f
- current_digest: 3a50e578e3baa57cd19e9b73cfb751ad97228492899ab273234bf4d5c3bf932f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011237-2FG4Y8

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011237-2FG4Y8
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

Scope: shared VCL tracking on interrupted grid, fill and header gestures. Compared pinned sc/source/ui/view/gridwin.cxx ScGridWindow::Tracking and FakeButtonUp, hdrcont.cxx ScHeaderControl::Tracking and VCL window2.cxx EndTracking. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.2FG4Y8.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.2FG4Y8.config.ts --project calc --workers=1 --timeout=45000 interrupted-tracking.spec.ts
Result: fail before fix, pass after. Evidence: selection grew from B2:D4 to B2:G7 on hover, pending fill and header guide remained after a missed release. Chrome used real mouse gestures and intercepted one pointerup before delivery to the window handler.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:shared -- use-window-tracking.test.tsx --maxWorkers=1 && npm run test:calc -- ScHeaderResizeHandle.test.tsx calc-auto-fill.test.tsx calc-pointer-selection.test.tsx calc-header-sizing.test.tsx calc-block-drag.test.tsx calc-page-break-drag.test.tsx calc-range-finder.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.2FG4Y8.config.ts --project calc --project writer --workers=1 --timeout=45000 interrupted-tracking.spec.ts auto-fill.spec.ts header-gestures.spec.ts writer-ruler-tracking.spec.ts -g "missed release|reentry without|lost header capture|stationary fill|fill on Escape|fill with Enter|commits the displayed fill|previews a column|drags a header|drags the far side|ruler tracking"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/interrupted-tracking.spec.ts apps/office/src/vcl/browser/use-window-tracking.ts apps/office/src/vcl/browser/use-window-tracking.test.tsx && node_modules/.bin/prettier --check apps/office/e2e/calc/interrupted-tracking.spec.ts apps/office/src/vcl/browser/use-window-tracking.ts apps/office/src/vcl/browser/use-window-tracking.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/interrupted-tracking.spec.ts apps/office/src/vcl/browser/use-window-tracking.ts apps/office/src/vcl/browser/use-window-tracking.test.tsx
Result: pass. Evidence: 2 shared and 62 Calc unit checks, 14 Chrome checks including ordinary header release, fill, cancellation, missed release, and shared Writer ruler gestures. Static checks and build passed. Temporary Chrome config removed.
