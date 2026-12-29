---
id: "202612291334-VM7QQ8"
title: "Align Calc properties and text conversion dialog surfaces"
result_summary: "Align Calc document properties and text conversion with shared dialog panels"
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
  updated_at: "2026-12-29T13:34:45.805Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T13:38:51.379Z"
  updated_by: "CODER"
  note: "Passed 15 targeted Calc tests, 15 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T13:38:51.894Z"
  updated_by: "EVALUATOR"
  note: "Align Calc document properties and text conversion with shared dialog panels"
  evaluated_sha: "efb8266a3333344a821825a3e1832e404f529a18"
  blueprint_digest: "309dc1e62208a6983d213bf5db1f9dd1b489e108e9f72949e91ba59f31f6681b"
  evidence_refs:
    - ".agentplane/tasks/202612291334-VM7QQ8/README.md"
    - ".agentplane/tasks/202612291334-VM7QQ8/quality/20261229-133851894-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291334-VM7QQ8/quality/20261229-133851894-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291334-VM7QQ8/quality/20261229-133851894-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291334-VM7QQ8/blueprint/resolved-snapshot.json"
    - "efb8266a3333344a821825a3e1832e404f529a18"
  findings:
    - "Passed 15 targeted Calc tests, 15 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "efb8266a3333344a821825a3e1832e404f529a18"
  message: "🐛 VM7QQ8 code: Align Calc document properties and text conversion with shared dialog panels"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Calc dialog control clipping."
  -
    author: "CODER"
    body: "Verified: Passed 15 targeted Calc tests, 15 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T13:34:46.170Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Calc dialog control clipping."
  -
    type: "verify"
    at: "2026-12-29T13:38:51.379Z"
    author: "CODER"
    state: "ok"
    note: "Passed 15 targeted Calc tests, 15 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T13:39:58.353Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 15 targeted Calc tests, 15 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T13:39:58.353Z"
doc_updated_by: "CODER"
description: "Check compact Calc document properties and text-to-columns controls against shared office panels. Correct clipping and inconsistent styles without changing file workflows."
sections:
  Summary: |-
    Align Calc properties and text conversion dialog surfaces

    Check compact Calc document properties and text-to-columns controls against shared office panels. Correct clipping and inconsistent styles without changing file workflows.
  Scope: |-
    - In scope: Check compact Calc document properties and text-to-columns controls against shared office panels. Correct clipping and inconsistent styles without changing file workflows.
    - Out of scope: unrelated refactors not required for "Align Calc properties and text conversion dialog surfaces".
  Plan: "Compare Calc properties and text conversion to common dialog styles, reproduce discrepancies in targeted tests, fix existing layout and control access, run targeted checks and close."
  Verify Steps: |-
    1. Compare Calc properties and text conversion layouts to shared office dialog styles.
    2. Run targeted Calc component and browser tests including compact viewport checks.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T13:38:51.379Z — VERIFY — ok

    By: CODER

    Note: Passed 15 targeted Calc tests, 15 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T13:38:50.740Z, excerpt_hash=sha256:1c7dc5fa87ac73203aa5327b6f7106f801c383682e389a45782a3b316a4802dd

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291334-VM7QQ8/blueprint/resolved-snapshot.json
    - old_digest: 309dc1e62208a6983d213bf5db1f9dd1b489e108e9f72949e91ba59f31f6681b
    - current_digest: 309dc1e62208a6983d213bf5db1f9dd1b489e108e9f72949e91ba59f31f6681b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291334-VM7QQ8

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291334-VM7QQ8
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
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-document-properties calc-text-to-columns calc-clipboard-text-import --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.VM7QQ8.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/CalcDocumentPropertiesDialog.tsx apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/CalcDocumentPropertiesDialog.tsx apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/CalcDocumentPropertiesDialog.tsx apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx
    Result: pass
    Evidence: Before the changes the custom property name input shrank to 46.53 pixels on a narrow screen and the Text to Columns OK button was entirely outside the viewport at 640 by 360. Shared panels and scrolling bodies now preserve controls across all five properties tabs, custom property editing, clipboard locale controls and preview, fixed and separated modes. Verified all six split values and the pasted lower-right cell. Tested at 640 by 360, 320 by 600 and 1280 by 800. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Calc document properties and text conversion surfaces. File open and save workflows unchanged.
id_source: "generated"
---
## Summary

Align Calc properties and text conversion dialog surfaces

Check compact Calc document properties and text-to-columns controls against shared office panels. Correct clipping and inconsistent styles without changing file workflows.

## Scope

- In scope: Check compact Calc document properties and text-to-columns controls against shared office panels. Correct clipping and inconsistent styles without changing file workflows.
- Out of scope: unrelated refactors not required for "Align Calc properties and text conversion dialog surfaces".

## Plan

Compare Calc properties and text conversion to common dialog styles, reproduce discrepancies in targeted tests, fix existing layout and control access, run targeted checks and close.

## Verify Steps

1. Compare Calc properties and text conversion layouts to shared office dialog styles.
2. Run targeted Calc component and browser tests including compact viewport checks.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T13:38:51.379Z — VERIFY — ok

By: CODER

Note: Passed 15 targeted Calc tests, 15 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T13:38:50.740Z, excerpt_hash=sha256:1c7dc5fa87ac73203aa5327b6f7106f801c383682e389a45782a3b316a4802dd

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291334-VM7QQ8/blueprint/resolved-snapshot.json
- old_digest: 309dc1e62208a6983d213bf5db1f9dd1b489e108e9f72949e91ba59f31f6681b
- current_digest: 309dc1e62208a6983d213bf5db1f9dd1b489e108e9f72949e91ba59f31f6681b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291334-VM7QQ8

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291334-VM7QQ8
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

Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-document-properties calc-text-to-columns calc-clipboard-text-import --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.VM7QQ8.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/CalcDocumentPropertiesDialog.tsx apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/CalcDocumentPropertiesDialog.tsx apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/CalcDocumentPropertiesDialog.tsx apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx
Result: pass
Evidence: Before the changes the custom property name input shrank to 46.53 pixels on a narrow screen and the Text to Columns OK button was entirely outside the viewport at 640 by 360. Shared panels and scrolling bodies now preserve controls across all five properties tabs, custom property editing, clipboard locale controls and preview, fixed and separated modes. Verified all six split values and the pasted lower-right cell. Tested at 640 by 360, 320 by 600 and 1280 by 800. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Calc document properties and text conversion surfaces. File open and save workflows unchanged.
