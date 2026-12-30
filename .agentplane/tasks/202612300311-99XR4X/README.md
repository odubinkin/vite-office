---
id: "202612300311-99XR4X"
title: "Keep long object names readable in Calc confirmations"
result_summary: "Show complete range names in modal Calc deletion questions"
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
  updated_at: "2026-12-30T03:11:33.723Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T03:15:32.870Z"
  updated_by: "CODER"
  note: "Passed 7 targeted Chrome scenarios, 23 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T03:15:33.401Z"
  updated_by: "EVALUATOR"
  note: "Show complete range names in modal Calc deletion questions"
  evaluated_sha: "a1defd3cd0c2cf67878b818c143f567ea676c303"
  blueprint_digest: "90341666f0622c59af7a7ed3c19a94d88b7f16211705c20df41a66c0e99203ce"
  evidence_refs:
    - ".agentplane/tasks/202612300311-99XR4X/README.md"
    - ".agentplane/tasks/202612300311-99XR4X/quality/20261230-031533401-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300311-99XR4X/quality/20261230-031533401-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300311-99XR4X/quality/20261230-031533401-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300311-99XR4X/blueprint/resolved-snapshot.json"
    - "a1defd3cd0c2cf67878b818c143f567ea676c303"
  findings:
    - "Passed 7 targeted Chrome scenarios, 23 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "a1defd3cd0c2cf67878b818c143f567ea676c303"
  message: "🐛 99XR4X code: Show complete range names in modal Calc deletion questions"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc confirmations with long names."
  -
    author: "CODER"
    body: "Verified: Passed 7 targeted Chrome scenarios, 23 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T03:11:34.087Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc confirmations with long names."
  -
    type: "verify"
    at: "2026-12-30T03:15:32.870Z"
    author: "CODER"
    state: "ok"
    note: "Passed 7 targeted Chrome scenarios, 23 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T03:16:37.973Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 7 targeted Chrome scenarios, 23 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T03:16:37.974Z"
doc_updated_by: "CODER"
description: "Audit connected Calc range and scenario questions for clipped names, message fidelity and focus return. Correct confirmed defects with targeted coverage."
sections:
  Summary: |-
    Keep long object names readable in Calc confirmations

    Audit connected Calc range and scenario questions for clipped names, message fidelity and focus return. Correct confirmed defects with targeted coverage.
  Scope: |-
    - In scope: Audit connected Calc range and scenario questions for clipped names, message fidelity and focus return. Correct confirmed defects with targeted coverage.
    - Out of scope: unrelated refactors not required for "Keep long object names readable in Calc confirmations".
  Plan: "Compare range and scenario prompts with Calc. Reproduce and fix long-name clipping and related focus issues on connected confirmations."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc dialog unit tests and Chrome confirmation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T03:15:32.870Z — VERIFY — ok

    By: CODER

    Note: Passed 7 targeted Chrome scenarios, 23 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:15:32.212Z, excerpt_hash=sha256:5161df0945d0200011132f3e8d55f020ae8060c58f0909fdfd06f0054ee57712

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300311-99XR4X/blueprint/resolved-snapshot.json
    - old_digest: 90341666f0622c59af7a7ed3c19a94d88b7f16211705c20df41a66c0e99203ce
    - current_digest: 90341666f0622c59af7a7ed3c19a94d88b7f16211705c20df41a66c0e99203ce
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300311-99XR4X

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300311-99XR4X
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.99XR4X.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc long"
    Result: fail before correction. Database question overflowed horizontally by 178px. Label range deletion used an inline non-modal prompt. During test development activated cell editing with F2 before inserting the label, verified the actual cell contents and checked the inert property of the mounted parent.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.99XR4X.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc (long|database range|name dialogs|reference picker|compact deletion)"
    Command: cd apps/office && npm run test:calc -- calc-database-range calc-label-ranges calc-scenarios calc-sheet-delete --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx
    Result: pass. 7 Chrome scenarios and 23 unit tests.
    Evidence: Pinned sc/source/ui/dbgui/dbnamdlg.cxx and sc/source/ui/miscdlgs/crnrdlg.cxx both interpolate the full selected entry into STR_QUERY_DELENTRY and use modal Yes/No with default Yes. sc/inc/globstr.hrc STR_QUERY_DELSCENARIO is intentionally generic. Verified complete accessible descriptions, wrapping, inert parent, cancellation preserving selection, acceptance and focus return.
    Scope: Existing shared Calc confirmation and label range editor only. Local Chrome and source comparison without live desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Keep long object names readable in Calc confirmations

Audit connected Calc range and scenario questions for clipped names, message fidelity and focus return. Correct confirmed defects with targeted coverage.

## Scope

- In scope: Audit connected Calc range and scenario questions for clipped names, message fidelity and focus return. Correct confirmed defects with targeted coverage.
- Out of scope: unrelated refactors not required for "Keep long object names readable in Calc confirmations".

## Plan

Compare range and scenario prompts with Calc. Reproduce and fix long-name clipping and related focus issues on connected confirmations.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc dialog unit tests and Chrome confirmation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T03:15:32.870Z — VERIFY — ok

By: CODER

Note: Passed 7 targeted Chrome scenarios, 23 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:15:32.212Z, excerpt_hash=sha256:5161df0945d0200011132f3e8d55f020ae8060c58f0909fdfd06f0054ee57712

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300311-99XR4X/blueprint/resolved-snapshot.json
- old_digest: 90341666f0622c59af7a7ed3c19a94d88b7f16211705c20df41a66c0e99203ce
- current_digest: 90341666f0622c59af7a7ed3c19a94d88b7f16211705c20df41a66c0e99203ce
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300311-99XR4X

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300311-99XR4X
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.99XR4X.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc long"
Result: fail before correction. Database question overflowed horizontally by 178px. Label range deletion used an inline non-modal prompt. During test development activated cell editing with F2 before inserting the label, verified the actual cell contents and checked the inert property of the mounted parent.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.99XR4X.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc (long|database range|name dialogs|reference picker|compact deletion)"
Command: cd apps/office && npm run test:calc -- calc-database-range calc-label-ranges calc-scenarios calc-sheet-delete --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx
Result: pass. 7 Chrome scenarios and 23 unit tests.
Evidence: Pinned sc/source/ui/dbgui/dbnamdlg.cxx and sc/source/ui/miscdlgs/crnrdlg.cxx both interpolate the full selected entry into STR_QUERY_DELENTRY and use modal Yes/No with default Yes. sc/inc/globstr.hrc STR_QUERY_DELSCENARIO is intentionally generic. Verified complete accessible descriptions, wrapping, inert parent, cancellation preserving selection, acceptance and focus return.
Scope: Existing shared Calc confirmation and label range editor only. Local Chrome and source comparison without live desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
