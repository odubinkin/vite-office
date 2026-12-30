---
id: "202612300254-221MDT"
title: "Align toolbar font name keyboard editing with upstream"
result_summary: "Complete typed font names and select only the suggested suffix"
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
  updated_at: "2026-12-30T02:55:13.867Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T02:58:48.540Z"
  updated_by: "CODER"
  note: "Passed 14 Chrome toolbar scenarios, 32 unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T02:58:49.118Z"
  updated_by: "EVALUATOR"
  note: "Complete typed font names and select only the suggested suffix"
  evaluated_sha: "81c72d4dda0ef438afabbb68d59cec9df0ca0a5a"
  blueprint_digest: "64860d83ea12c656bff9fd6298f7053ad0369371d878c10fa3916971a9dd1347"
  evidence_refs:
    - ".agentplane/tasks/202612300254-221MDT/README.md"
    - ".agentplane/tasks/202612300254-221MDT/quality/20261230-025849118-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300254-221MDT/quality/20261230-025849118-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300254-221MDT/quality/20261230-025849118-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300254-221MDT/blueprint/resolved-snapshot.json"
    - "81c72d4dda0ef438afabbb68d59cec9df0ca0a5a"
  findings:
    - "Passed 14 Chrome toolbar scenarios, 32 unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "81c72d4dda0ef438afabbb68d59cec9df0ca0a5a"
  message: "🐛 221MDT code: Complete typed font names and select only the suggested suffix"
comments:
  -
    author: "CODER"
    body: "Start: Check font name typing and keyboard acceptance."
  -
    author: "CODER"
    body: "Verified: Passed 14 Chrome toolbar scenarios, 32 unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T02:55:14.279Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check font name typing and keyboard acceptance."
  -
    type: "verify"
    at: "2026-12-30T02:58:48.540Z"
    author: "CODER"
    state: "ok"
    note: "Passed 14 Chrome toolbar scenarios, 32 unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T02:59:42.073Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 14 Chrome toolbar scenarios, 32 unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T02:59:42.073Z"
doc_updated_by: "CODER"
description: "Verify typed font names, list travel, confirmation and cancellation in the existing Writer and Calc toolbar against pinned sources. Correct confirmed discrepancies with targeted tests."
sections:
  Summary: |-
    Align toolbar font name keyboard editing with upstream

    Verify typed font names, list travel, confirmation and cancellation in the existing Writer and Calc toolbar against pinned sources. Correct confirmed discrepancies with targeted tests.
  Scope: |-
    - In scope: Verify typed font names, list travel, confirmation and cancellation in the existing Writer and Calc toolbar against pinned sources. Correct confirmed discrepancies with targeted tests.
    - Out of scope: unrelated refactors not required for "Align toolbar font name keyboard editing with upstream".
  Plan: "Trace keyboard editing and list travel in the shared toolbar font name combo. Reproduce and fix discrepancies in both editors."
  Verify Steps: "Compare pinned font control sources. Run targeted font control unit tests and Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T02:58:48.540Z — VERIFY — ok

    By: CODER

    Note: Passed 14 Chrome toolbar scenarios, 32 unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:58:47.885Z, excerpt_hash=sha256:ba460357b256323f98421bde6ee3436ec5a5e9f687477367ca4c9fc0c87cb914

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300254-221MDT/blueprint/resolved-snapshot.json
    - old_digest: 64860d83ea12c656bff9fd6298f7053ad0369371d878c10fa3916971a9dd1347
    - current_digest: 64860d83ea12c656bff9fd6298f7053ad0369371d878c10fa3916971a9dd1347
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300254-221MDT

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300254-221MDT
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.221MDT.config.ts --project shared --workers=1 --timeout=30000 toolbar-navigation.spec.ts -g "completes font"
    Result: fail before correction. Writer and Calc returned amir instead of Amiri.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.221MDT.config.ts --project shared --workers=1 --timeout=30000 toolbar-navigation.spec.ts -g "font|combo"
    Command: cd apps/office && npm run test:shared -- FontNameBox ComboBox FontSelects StyleToolboxSelect --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSelects.tsx apps/office/src/svx/browser/tbxctrls/FontNameBox.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSelects.tsx apps/office/src/svx/browser/tbxctrls/FontNameBox.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSelects.tsx apps/office/src/svx/browser/tbxctrls/FontNameBox.test.tsx
    Result: pass. 14 Chrome scenarios and 32 unit tests.
    Evidence: Pinned vcl/unx/gtk3/gtkinst.cxx GtkInstanceComboBox auto_complete and signal_entry_insert_text, svx/source/tbxctrls/tbcontrl.cxx DoKeyInput and Select. Covered successive insertions, suffix selection, deletion, composition, popup, Tab, Enter and Escape.
    Scope: Font name controls only. Compared sources and local Chrome without live desktop execution. Matching follows displayed order with JS case conversion. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed. Corrected test non-null assertion and formatting before final checks.
id_source: "generated"
---
## Summary

Align toolbar font name keyboard editing with upstream

Verify typed font names, list travel, confirmation and cancellation in the existing Writer and Calc toolbar against pinned sources. Correct confirmed discrepancies with targeted tests.

## Scope

- In scope: Verify typed font names, list travel, confirmation and cancellation in the existing Writer and Calc toolbar against pinned sources. Correct confirmed discrepancies with targeted tests.
- Out of scope: unrelated refactors not required for "Align toolbar font name keyboard editing with upstream".

## Plan

Trace keyboard editing and list travel in the shared toolbar font name combo. Reproduce and fix discrepancies in both editors.

## Verify Steps

Compare pinned font control sources. Run targeted font control unit tests and Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T02:58:48.540Z — VERIFY — ok

By: CODER

Note: Passed 14 Chrome toolbar scenarios, 32 unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:58:47.885Z, excerpt_hash=sha256:ba460357b256323f98421bde6ee3436ec5a5e9f687477367ca4c9fc0c87cb914

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300254-221MDT/blueprint/resolved-snapshot.json
- old_digest: 64860d83ea12c656bff9fd6298f7053ad0369371d878c10fa3916971a9dd1347
- current_digest: 64860d83ea12c656bff9fd6298f7053ad0369371d878c10fa3916971a9dd1347
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300254-221MDT

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300254-221MDT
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.221MDT.config.ts --project shared --workers=1 --timeout=30000 toolbar-navigation.spec.ts -g "completes font"
Result: fail before correction. Writer and Calc returned amir instead of Amiri.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.221MDT.config.ts --project shared --workers=1 --timeout=30000 toolbar-navigation.spec.ts -g "font|combo"
Command: cd apps/office && npm run test:shared -- FontNameBox ComboBox FontSelects StyleToolboxSelect --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSelects.tsx apps/office/src/svx/browser/tbxctrls/FontNameBox.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSelects.tsx apps/office/src/svx/browser/tbxctrls/FontNameBox.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSelects.tsx apps/office/src/svx/browser/tbxctrls/FontNameBox.test.tsx
Result: pass. 14 Chrome scenarios and 32 unit tests.
Evidence: Pinned vcl/unx/gtk3/gtkinst.cxx GtkInstanceComboBox auto_complete and signal_entry_insert_text, svx/source/tbxctrls/tbcontrl.cxx DoKeyInput and Select. Covered successive insertions, suffix selection, deletion, composition, popup, Tab, Enter and Escape.
Scope: Font name controls only. Compared sources and local Chrome without live desktop execution. Matching follows displayed order with JS case conversion. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed. Corrected test non-null assertion and formatting before final checks.
