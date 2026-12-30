---
id: "202612300216-FPSBR3"
title: "Audit remaining Office dialog surfaces and action layouts"
result_summary: "Keep Calc and Writer dialog controls visible with enlarged text"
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
  updated_at: "2026-12-30T02:16:48.273Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T02:21:12.824Z"
  updated_by: "CODER"
  note: "Passed 13 targeted Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T02:21:13.373Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc and Writer dialog controls visible with enlarged text"
  evaluated_sha: "174b1e6a202a068c5e45060ba56cf576e56c1d63"
  blueprint_digest: "3834e637dd18c4fac830b979c5956ae654594b1d83ddb4cb89f31c515bd49588"
  evidence_refs:
    - ".agentplane/tasks/202612300216-FPSBR3/README.md"
    - ".agentplane/tasks/202612300216-FPSBR3/quality/20261230-022113373-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300216-FPSBR3/quality/20261230-022113373-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300216-FPSBR3/quality/20261230-022113373-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300216-FPSBR3/blueprint/resolved-snapshot.json"
    - "174b1e6a202a068c5e45060ba56cf576e56c1d63"
  findings:
    - "Passed 13 targeted Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "174b1e6a202a068c5e45060ba56cf576e56c1d63"
  message: "🐛 FPSBR3 code: Keep Calc and Writer dialog controls visible with enlarged text"
comments:
  -
    author: "CODER"
    body: "Start: Inspect existing dialog surfaces and actions in Calc and Writer."
  -
    author: "CODER"
    body: "Verified: Passed 13 targeted Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T02:16:48.634Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect existing dialog surfaces and actions in Calc and Writer."
  -
    type: "verify"
    at: "2026-12-30T02:21:12.824Z"
    author: "CODER"
    state: "ok"
    note: "Passed 13 targeted Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T02:22:05.408Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 13 targeted Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T02:22:05.409Z"
doc_updated_by: "CODER"
description: "Recheck connected Calc and Writer dialog backgrounds and controls against shared application styles, correct confirmed layout regressions and guard them in Chrome. Exclude open and save."
sections:
  Summary: |-
    Audit remaining Office dialog surfaces and action layouts

    Recheck connected Calc and Writer dialog backgrounds and controls against shared application styles, correct confirmed layout regressions and guard them in Chrome. Exclude open and save.
  Scope: |-
    - In scope: Recheck connected Calc and Writer dialog backgrounds and controls against shared application styles, correct confirmed layout regressions and guard them in Chrome. Exclude open and save.
    - Out of scope: unrelated refactors not required for "Audit remaining Office dialog surfaces and action layouts".
  Plan: "Trace shared dialog styling and response layout, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI."
  Verify Steps: "Run targeted Calc and Writer Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T02:21:12.824Z — VERIFY — ok

    By: CODER

    Note: Passed 13 targeted Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:21:12.094Z, excerpt_hash=sha256:6d3c9bd10027aa6247eb72cd71135ee1de28a22052364b0e3680f6188897afa7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300216-FPSBR3/blueprint/resolved-snapshot.json
    - old_digest: 3834e637dd18c4fac830b979c5956ae654594b1d83ddb4cb89f31c515bd49588
    - current_digest: 3834e637dd18c4fac830b979c5956ae654594b1d83ddb4cb89f31c515bd49588
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300216-FPSBR3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300216-FPSBR3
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.FPSBR3.config.ts --workers=2 --timeout=30000 writer-dialog-layout.spec.ts calc/dialog-surfaces.spec.ts -g "structural group dialog|Field Names confirmation|compact break dialog"
    Result: fail before fix. Chrome showed only 29.55% of Calc Group OK at 360x320 and a clipped Writer Insert Break control at 360x280 with a 22px root font. Field Names confirmation passed.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.FPSBR3.config.ts --workers=2 --timeout=30000 writer-dialog-layout.spec.ts calc/dialog-surfaces.spec.ts -g "structural group dialog|Field Names confirmation|compact break dialog|Calc delete dialogs stay opaque|structural merge dialog|metric controls fit|sheet name controls stay usable|Writer dialog layout"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-dialog-layout.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-dialog-layout.spec.ts apps/office/src/vcl/browser/styles.css
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-dialog-layout.spec.ts
    Result: pass. 13 targeted Chrome scenarios including the two full footer checks, Calc sheet and contents deletion, Writer confirmations and Writer layout at three sizes.
    Evidence: Existing VCL panel rules applied compact spacing only to standalone Office classes. Covered wrapped panels with direct actions and the Writer equivalents. Confirmed opaque backgrounds on the tested surfaces.
    Scope: Shared compact CSS and layout regression tests only. No file workflow changes. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed. Other browsers and untested forms remain unverified.
id_source: "generated"
---
## Summary

Audit remaining Office dialog surfaces and action layouts

Recheck connected Calc and Writer dialog backgrounds and controls against shared application styles, correct confirmed layout regressions and guard them in Chrome. Exclude open and save.

## Scope

- In scope: Recheck connected Calc and Writer dialog backgrounds and controls against shared application styles, correct confirmed layout regressions and guard them in Chrome. Exclude open and save.
- Out of scope: unrelated refactors not required for "Audit remaining Office dialog surfaces and action layouts".

## Plan

Trace shared dialog styling and response layout, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI.

## Verify Steps

Run targeted Calc and Writer Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T02:21:12.824Z — VERIFY — ok

By: CODER

Note: Passed 13 targeted Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:21:12.094Z, excerpt_hash=sha256:6d3c9bd10027aa6247eb72cd71135ee1de28a22052364b0e3680f6188897afa7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300216-FPSBR3/blueprint/resolved-snapshot.json
- old_digest: 3834e637dd18c4fac830b979c5956ae654594b1d83ddb4cb89f31c515bd49588
- current_digest: 3834e637dd18c4fac830b979c5956ae654594b1d83ddb4cb89f31c515bd49588
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300216-FPSBR3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300216-FPSBR3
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.FPSBR3.config.ts --workers=2 --timeout=30000 writer-dialog-layout.spec.ts calc/dialog-surfaces.spec.ts -g "structural group dialog|Field Names confirmation|compact break dialog"
Result: fail before fix. Chrome showed only 29.55% of Calc Group OK at 360x320 and a clipped Writer Insert Break control at 360x280 with a 22px root font. Field Names confirmation passed.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.FPSBR3.config.ts --workers=2 --timeout=30000 writer-dialog-layout.spec.ts calc/dialog-surfaces.spec.ts -g "structural group dialog|Field Names confirmation|compact break dialog|Calc delete dialogs stay opaque|structural merge dialog|metric controls fit|sheet name controls stay usable|Writer dialog layout"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-dialog-layout.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-dialog-layout.spec.ts apps/office/src/vcl/browser/styles.css
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-dialog-layout.spec.ts
Result: pass. 13 targeted Chrome scenarios including the two full footer checks, Calc sheet and contents deletion, Writer confirmations and Writer layout at three sizes.
Evidence: Existing VCL panel rules applied compact spacing only to standalone Office classes. Covered wrapped panels with direct actions and the Writer equivalents. Confirmed opaque backgrounds on the tested surfaces.
Scope: Shared compact CSS and layout regression tests only. No file workflow changes. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed. Other browsers and untested forms remain unverified.
