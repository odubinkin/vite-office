---
id: "202612300658-EDXDCG"
title: "Check connected toolbar icons against pinned command resources"
result_summary: "Use shared VCL spin arrows for Writer and Calc dialog metrics"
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
  updated_at: "2026-12-30T07:00:01.226Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T07:03:10.256Z"
  updated_by: "CODER"
  note: "Passed 15 metric tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T07:03:10.785Z"
  updated_by: "EVALUATOR"
  note: "Use shared VCL spin arrows for Writer and Calc dialog metrics"
  evaluated_sha: "1c799a1b7643753c79409670c3eeae31f6554f0f"
  blueprint_digest: "b847cc27ee73a003f7ca3691d9437985bf872803bf66b84a49cf60ecef19d3da"
  evidence_refs:
    - ".agentplane/tasks/202612300658-EDXDCG/README.md"
    - ".agentplane/tasks/202612300658-EDXDCG/quality/20261230-070310785-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300658-EDXDCG/quality/20261230-070310785-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300658-EDXDCG/quality/20261230-070310785-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300658-EDXDCG/blueprint/resolved-snapshot.json"
    - "1c799a1b7643753c79409670c3eeae31f6554f0f"
  findings:
    - "Passed 15 metric tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "1c799a1b7643753c79409670c3eeae31f6554f0f"
  message: "🐛 EDXDCG code: Use shared VCL spin arrows for Writer and Calc dialog metrics"
comments:
  -
    author: "CODER"
    body: "Start: Check VCL spin icons and shared pointer interaction after toolbar resource review."
  -
    author: "CODER"
    body: "Verified: Passed 15 metric tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T07:00:01.640Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check VCL spin icons and shared pointer interaction after toolbar resource review."
  -
    type: "verify"
    at: "2026-12-30T07:03:10.256Z"
    author: "CODER"
    state: "ok"
    note: "Passed 15 metric tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T07:04:31.257Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 15 metric tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T07:04:31.258Z"
doc_updated_by: "CODER"
description: "Audit Writer and Calc toolbar controls for unexpected text substitutes or missing graphics. Correct confirmed mismatches and verify rendered buttons without changing command coverage."
sections:
  Summary: |-
    Check connected toolbar icons against pinned command resources

    Audit Writer and Calc toolbar controls for unexpected text substitutes or missing graphics. Correct confirmed mismatches and verify rendered buttons without changing command coverage.
  Scope: |-
    - In scope: Audit Writer and Calc toolbar controls for unexpected text substitutes or missing graphics. Correct confirmed mismatches and verify rendered buttons without changing command coverage.
    - Out of scope: unrelated refactors not required for "Check connected toolbar icons against pinned command resources".
  Plan: "Audit Writer and Calc toolbar icon sources. Replace confirmed textual spin arrow substitutes in the shared metric control with existing VCL SpinArrows. Preserve numeric owners, verify focus, modifiers, pointer repeat and compact dialog layout."
  Verify Steps: "Compare pinned VCL SpinField. Run targeted metric tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T07:03:10.256Z — VERIFY — ok

    By: CODER

    Note: Passed 15 metric tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T07:03:09.584Z, excerpt_hash=sha256:d0e8dcbf83e123155a1f4de8e70dc519d5b294e34005fdb2d4948c937bea9e8e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300658-EDXDCG/blueprint/resolved-snapshot.json
    - old_digest: b847cc27ee73a003f7ca3691d9437985bf872803bf66b84a49cf60ecef19d3da
    - current_digest: b847cc27ee73a003f7ca3691d9437985bf872803bf66b84a49cf60ecef19d3da
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300658-EDXDCG

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300658-EDXDCG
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
    Command: cd apps/office && npm run test:shared -- MetricSpinButton.test --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.EDXDCG.config.ts --project writer --workers=1 --timeout=25000 writer-page-stories.spec.ts -g "margin arrows"
    Result: fail before fix. Text triangle in metric buttons, modified PageUp consumed, missing SVG in Writer Page Style.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.EDXDCG.config.ts --project writer --workers=1 --timeout=25000 writer-page-stories.spec.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.EDXDCG.config.ts --project calc --workers=1 --timeout=25000 calc/status-controls.spec.ts -g "Calc Page Style"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/svtools/browser/control/MetricSpinButton.tsx apps/office/src/svtools/browser/control/MetricSpinButton.test.tsx apps/office/e2e/writer-page-stories.spec.ts apps/office/src/svtools/browser/control/SpinArrows.tsx apps/office/e2e/calc/status-controls.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/svtools/browser/control/MetricSpinButton.tsx apps/office/src/svtools/browser/control/MetricSpinButton.test.tsx apps/office/e2e/writer-page-stories.spec.ts apps/office/src/svtools/browser/control/SpinArrows.tsx apps/office/e2e/calc/status-controls.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/svtools/browser/control/MetricSpinButton.tsx apps/office/src/svtools/browser/control/MetricSpinButton.test.tsx apps/office/e2e/writer-page-stories.spec.ts apps/office/src/svtools/browser/control/SpinArrows.tsx apps/office/e2e/calc/status-controls.spec.ts
    Result: pass after fix including the targeted metric tests.
    Evidence: Pinned vcl/source/control/spinfld.cxx draws SPIN_UP and SPIN_DOWN and handles pointer repeat, unmodified spin keys and focused wheel. Browser scenarios confirm held input, cancellation outside the button and compact Calc tab travel from a margin field.
    Scope: Sampled toolbar icon source mappings including sw/inc/bitmaps.hlst and icon-themes/colibre/links.txt. Fixed the confirmed text substitute in shared dialog controls, preserving existing units and step models. No exhaustive runtime toolbar audit or desktop execution. Removed temporary Chrome config.
id_source: "generated"
---
## Summary

Check connected toolbar icons against pinned command resources

Audit Writer and Calc toolbar controls for unexpected text substitutes or missing graphics. Correct confirmed mismatches and verify rendered buttons without changing command coverage.

## Scope

- In scope: Audit Writer and Calc toolbar controls for unexpected text substitutes or missing graphics. Correct confirmed mismatches and verify rendered buttons without changing command coverage.
- Out of scope: unrelated refactors not required for "Check connected toolbar icons against pinned command resources".

## Plan

Audit Writer and Calc toolbar icon sources. Replace confirmed textual spin arrow substitutes in the shared metric control with existing VCL SpinArrows. Preserve numeric owners, verify focus, modifiers, pointer repeat and compact dialog layout.

## Verify Steps

Compare pinned VCL SpinField. Run targeted metric tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T07:03:10.256Z — VERIFY — ok

By: CODER

Note: Passed 15 metric tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T07:03:09.584Z, excerpt_hash=sha256:d0e8dcbf83e123155a1f4de8e70dc519d5b294e34005fdb2d4948c937bea9e8e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300658-EDXDCG/blueprint/resolved-snapshot.json
- old_digest: b847cc27ee73a003f7ca3691d9437985bf872803bf66b84a49cf60ecef19d3da
- current_digest: b847cc27ee73a003f7ca3691d9437985bf872803bf66b84a49cf60ecef19d3da
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300658-EDXDCG

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300658-EDXDCG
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

Command: cd apps/office && npm run test:shared -- MetricSpinButton.test --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.EDXDCG.config.ts --project writer --workers=1 --timeout=25000 writer-page-stories.spec.ts -g "margin arrows"
Result: fail before fix. Text triangle in metric buttons, modified PageUp consumed, missing SVG in Writer Page Style.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.EDXDCG.config.ts --project writer --workers=1 --timeout=25000 writer-page-stories.spec.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.EDXDCG.config.ts --project calc --workers=1 --timeout=25000 calc/status-controls.spec.ts -g "Calc Page Style"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/svtools/browser/control/MetricSpinButton.tsx apps/office/src/svtools/browser/control/MetricSpinButton.test.tsx apps/office/e2e/writer-page-stories.spec.ts apps/office/src/svtools/browser/control/SpinArrows.tsx apps/office/e2e/calc/status-controls.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/svtools/browser/control/MetricSpinButton.tsx apps/office/src/svtools/browser/control/MetricSpinButton.test.tsx apps/office/e2e/writer-page-stories.spec.ts apps/office/src/svtools/browser/control/SpinArrows.tsx apps/office/e2e/calc/status-controls.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/svtools/browser/control/MetricSpinButton.tsx apps/office/src/svtools/browser/control/MetricSpinButton.test.tsx apps/office/e2e/writer-page-stories.spec.ts apps/office/src/svtools/browser/control/SpinArrows.tsx apps/office/e2e/calc/status-controls.spec.ts
Result: pass after fix including the targeted metric tests.
Evidence: Pinned vcl/source/control/spinfld.cxx draws SPIN_UP and SPIN_DOWN and handles pointer repeat, unmodified spin keys and focused wheel. Browser scenarios confirm held input, cancellation outside the button and compact Calc tab travel from a margin field.
Scope: Sampled toolbar icon source mappings including sw/inc/bitmaps.hlst and icon-themes/colibre/links.txt. Fixed the confirmed text substitute in shared dialog controls, preserving existing units and step models. No exhaustive runtime toolbar audit or desktop execution. Removed temporary Chrome config.
