---
id: "202612300222-Z4AE62"
title: "Keep tabbed formatting dialogs usable on compact screens"
result_summary: "Keep formatting tabs and actions visible during keyboard travel on short screens"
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
  updated_at: "2026-12-30T02:22:46.023Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T02:25:36.484Z"
  updated_by: "CODER"
  note: "Passed nine targeted Chrome scenarios, both expanded compact checks, VCL tab unit test, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T02:25:37.008Z"
  updated_by: "EVALUATOR"
  note: "Keep formatting tabs and actions visible during keyboard travel on short screens"
  evaluated_sha: "2dae72822634701d1aadd56a6587d2fc76acbc4a"
  blueprint_digest: "beb983afd54c18c656d753b9c98e3bfad24bc5c7f9382322acb488b99722011b"
  evidence_refs:
    - ".agentplane/tasks/202612300222-Z4AE62/README.md"
    - ".agentplane/tasks/202612300222-Z4AE62/quality/20261230-022537008-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300222-Z4AE62/quality/20261230-022537008-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300222-Z4AE62/quality/20261230-022537008-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300222-Z4AE62/blueprint/resolved-snapshot.json"
    - "2dae72822634701d1aadd56a6587d2fc76acbc4a"
  findings:
    - "Passed nine targeted Chrome scenarios, both expanded compact checks, VCL tab unit test, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "2dae72822634701d1aadd56a6587d2fc76acbc4a"
  message: "🐛 Z4AE62 code: Keep formatting tabs and actions visible during keyboard travel on short screens"
comments:
  -
    author: "CODER"
    body: "Start: Inspect formatting dialog tabs, fields and actions in Calc and Writer."
  -
    author: "CODER"
    body: "Verified: Passed nine targeted Chrome scenarios, both expanded compact checks, VCL tab unit test, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T02:22:46.382Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect formatting dialog tabs, fields and actions in Calc and Writer."
  -
    type: "verify"
    at: "2026-12-30T02:25:36.484Z"
    author: "CODER"
    state: "ok"
    note: "Passed nine targeted Chrome scenarios, both expanded compact checks, VCL tab unit test, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T02:26:28.161Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed nine targeted Chrome scenarios, both expanded compact checks, VCL tab unit test, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T02:26:28.161Z"
doc_updated_by: "CODER"
description: "Audit Writer Character and Calc Format Cells layout, keyboard access and scrolling at compact sizes. Fix confirmed clipping within the connected formatting dialogs."
sections:
  Summary: |-
    Keep tabbed formatting dialogs usable on compact screens

    Audit Writer Character and Calc Format Cells layout, keyboard access and scrolling at compact sizes. Fix confirmed clipping within the connected formatting dialogs.
  Scope: |-
    - In scope: Audit Writer Character and Calc Format Cells layout, keyboard access and scrolling at compact sizes. Fix confirmed clipping within the connected formatting dialogs.
    - Out of scope: unrelated refactors not required for "Keep tabbed formatting dialogs usable on compact screens".
  Plan: "Trace Writer Character and Calc Format Cells tab layout and keyboard travel, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI."
  Verify Steps: "Run targeted Calc and Writer Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T02:25:36.484Z — VERIFY — ok

    By: CODER

    Note: Passed nine targeted Chrome scenarios, both expanded compact checks, VCL tab unit test, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:25:35.835Z, excerpt_hash=sha256:6d3c9bd10027aa6247eb72cd71135ee1de28a22052364b0e3680f6188897afa7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300222-Z4AE62/blueprint/resolved-snapshot.json
    - old_digest: beb983afd54c18c656d753b9c98e3bfad24bc5c7f9382322acb488b99722011b
    - current_digest: beb983afd54c18c656d753b9c98e3bfad24bc5c7f9382322acb488b99722011b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300222-Z4AE62

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300222-Z4AE62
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Z4AE62.config.ts --workers=2 --timeout=30000 shared/character-dialog.spec.ts -g "compact formatting"
    Result: fail before fix. At 360x320 and 20px root font Chrome showed 35% of the Writer Character footer and 6% of the focused Calc Alignment tab. Initial scroll correction left the focus outline at the clip edge.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Z4AE62.config.ts --workers=2 --timeout=30000 shared/character-dialog.spec.ts calc/cell-text-fit.spec.ts writer-dialog-layout.spec.ts -g "compact formatting|Character keeps tabs|Format Cells keeps actions|Calc number format gallery|Writer dialog layout"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Z4AE62.config.ts --workers=2 --timeout=30000 shared/character-dialog.spec.ts -g "compact formatting"
    Command: cd apps/office && npm run test:shared -- src/vcl/source/control/tabctrl.test.ts --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/vcl/browser/tab-control.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/vcl/browser/tab-control.ts apps/office/src/vcl/browser/styles.css
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/vcl/browser/tab-control.ts
    Result: pass. Nine Chrome scenarios and one VCL unit test. Both compact scenarios passed again with reverse wrap and Home.
    Evidence: Pinned vcl/source/control/tabctrl.cxx activates adjacent pages on Left and Right. Confirmed keyboard activation exposes each focused tab, reachable last controls and the full footer in both apps.
    Scope: Existing tab navigation and compact formatting dialog layouts in Chrome. No desktop LibreOffice execution or other browsers. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Keep tabbed formatting dialogs usable on compact screens

Audit Writer Character and Calc Format Cells layout, keyboard access and scrolling at compact sizes. Fix confirmed clipping within the connected formatting dialogs.

## Scope

- In scope: Audit Writer Character and Calc Format Cells layout, keyboard access and scrolling at compact sizes. Fix confirmed clipping within the connected formatting dialogs.
- Out of scope: unrelated refactors not required for "Keep tabbed formatting dialogs usable on compact screens".

## Plan

Trace Writer Character and Calc Format Cells tab layout and keyboard travel, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI.

## Verify Steps

Run targeted Calc and Writer Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T02:25:36.484Z — VERIFY — ok

By: CODER

Note: Passed nine targeted Chrome scenarios, both expanded compact checks, VCL tab unit test, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:25:35.835Z, excerpt_hash=sha256:6d3c9bd10027aa6247eb72cd71135ee1de28a22052364b0e3680f6188897afa7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300222-Z4AE62/blueprint/resolved-snapshot.json
- old_digest: beb983afd54c18c656d753b9c98e3bfad24bc5c7f9382322acb488b99722011b
- current_digest: beb983afd54c18c656d753b9c98e3bfad24bc5c7f9382322acb488b99722011b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300222-Z4AE62

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300222-Z4AE62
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.Z4AE62.config.ts --workers=2 --timeout=30000 shared/character-dialog.spec.ts -g "compact formatting"
Result: fail before fix. At 360x320 and 20px root font Chrome showed 35% of the Writer Character footer and 6% of the focused Calc Alignment tab. Initial scroll correction left the focus outline at the clip edge.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.Z4AE62.config.ts --workers=2 --timeout=30000 shared/character-dialog.spec.ts calc/cell-text-fit.spec.ts writer-dialog-layout.spec.ts -g "compact formatting|Character keeps tabs|Format Cells keeps actions|Calc number format gallery|Writer dialog layout"
Command: node_modules/.bin/playwright test --config apps/office/playwright.Z4AE62.config.ts --workers=2 --timeout=30000 shared/character-dialog.spec.ts -g "compact formatting"
Command: cd apps/office && npm run test:shared -- src/vcl/source/control/tabctrl.test.ts --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/vcl/browser/tab-control.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/vcl/browser/tab-control.ts apps/office/src/vcl/browser/styles.css
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/vcl/browser/tab-control.ts
Result: pass. Nine Chrome scenarios and one VCL unit test. Both compact scenarios passed again with reverse wrap and Home.
Evidence: Pinned vcl/source/control/tabctrl.cxx activates adjacent pages on Left and Right. Confirmed keyboard activation exposes each focused tab, reachable last controls and the full footer in both apps.
Scope: Existing tab navigation and compact formatting dialog layouts in Chrome. No desktop LibreOffice execution or other browsers. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
