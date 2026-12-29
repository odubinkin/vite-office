---
id: "202612291434-K5BDGK"
title: "Align Calc Format Cells keyboard navigation and compact layout"
result_summary: "Align Calc Format Cells tab shortcuts and compact dialog scrolling"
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
  updated_at: "2026-12-29T14:34:39.031Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T14:36:43.242Z"
  updated_by: "CODER"
  note: "Passed 20 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T14:36:43.774Z"
  updated_by: "EVALUATOR"
  note: "Align Calc Format Cells tab shortcuts and compact dialog scrolling"
  evaluated_sha: "415be5d3799c9e83388cbbc91ef2b6ff712e738c"
  blueprint_digest: "2d7a734a7bf36dd8697fc8297eb0212842e2462ba02687fcb8e047ade67a32a2"
  evidence_refs:
    - ".agentplane/tasks/202612291434-K5BDGK/README.md"
    - ".agentplane/tasks/202612291434-K5BDGK/quality/20261229-143643774-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291434-K5BDGK/quality/20261229-143643774-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291434-K5BDGK/quality/20261229-143643774-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291434-K5BDGK/blueprint/resolved-snapshot.json"
    - "415be5d3799c9e83388cbbc91ef2b6ff712e738c"
  findings:
    - "Passed 20 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "415be5d3799c9e83388cbbc91ef2b6ff712e738c"
  message: "🐛 K5BDGK code: Align Calc Format Cells tab shortcuts and compact dialog scrolling"
comments:
  -
    author: "CODER"
    body: "Start: Validate Calc Format Cells geometry and keyboard navigation against the native notebook."
  -
    author: "CODER"
    body: "Verified: Passed 20 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T14:34:39.441Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Validate Calc Format Cells geometry and keyboard navigation against the native notebook."
  -
    type: "verify"
    at: "2026-12-29T14:36:43.242Z"
    author: "CODER"
    state: "ok"
    note: "Passed 20 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T14:37:55.478Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 20 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T14:37:55.479Z"
doc_updated_by: "CODER"
description: "Audit connected Format Cells pages for clipped fields, unreachable actions, cross-page scroll and tab handling. Repair confirmed mismatches and verify existing formatting behavior."
sections:
  Summary: |-
    Align Calc Format Cells keyboard navigation and compact layout

    Audit connected Format Cells pages for clipped fields, unreachable actions, cross-page scroll and tab handling. Repair confirmed mismatches and verify existing formatting behavior.
  Scope: |-
    - In scope: Audit connected Format Cells pages for clipped fields, unreachable actions, cross-page scroll and tab handling. Repair confirmed mismatches and verify existing formatting behavior.
    - Out of scope: unrelated refactors not required for "Align Calc Format Cells keyboard navigation and compact layout".
  Plan: "Trace Calc Format Cells and compare keyboard handling to pinned VCL. Reproduce compact layout issues, align shared panels and keyboard behavior, then verify affected formatting commands."
  Verify Steps: |-
    1. Compare native tab behavior and shared application dialog styles.
    2. Run targeted Calc format cells tests and Chrome checks at desktop and compact sizes.
    3. Run ESLint, Prettier and git diff --check on changes.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T14:36:43.242Z — VERIFY — ok

    By: CODER

    Note: Passed 20 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T14:36:42.567Z, excerpt_hash=sha256:7b6a304e27495a04fd78319a939733e5c77e0e2487ddd31a4b5d4700a5bec87b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291434-K5BDGK/blueprint/resolved-snapshot.json
    - old_digest: 2d7a734a7bf36dd8697fc8297eb0212842e2462ba02687fcb8e047ade67a32a2
    - current_digest: 2d7a734a7bf36dd8697fc8297eb0212842e2462ba02687fcb8e047ade67a32a2
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291434-K5BDGK

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291434-K5BDGK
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
    Command: cd apps/office && npm run test:calc -- calc-format-cells calc-character-dialog --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.K5BDGK.config.ts --workers=1 --project=calc calc/cell-text-fit.spec.ts -g "fills with whole|shrinks only|shows overflow marks|Format Cells"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx
    Result: pass
    Evidence: Ctrl+PageDown from a Numbers input failed before the change. Shared keyboard handling matches vcl/source/control/tabctrl.cxx ImplHandleKeyEvent. At 390x480 all eight pages fit horizontally and OK remains visible. Numbers retains its scroll offset across navigation. Desktop fill, wrap, shrink and overflow scenarios passed. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Calc Format Cells presentation and targeted browser regression coverage.
id_source: "generated"
---
## Summary

Align Calc Format Cells keyboard navigation and compact layout

Audit connected Format Cells pages for clipped fields, unreachable actions, cross-page scroll and tab handling. Repair confirmed mismatches and verify existing formatting behavior.

## Scope

- In scope: Audit connected Format Cells pages for clipped fields, unreachable actions, cross-page scroll and tab handling. Repair confirmed mismatches and verify existing formatting behavior.
- Out of scope: unrelated refactors not required for "Align Calc Format Cells keyboard navigation and compact layout".

## Plan

Trace Calc Format Cells and compare keyboard handling to pinned VCL. Reproduce compact layout issues, align shared panels and keyboard behavior, then verify affected formatting commands.

## Verify Steps

1. Compare native tab behavior and shared application dialog styles.
2. Run targeted Calc format cells tests and Chrome checks at desktop and compact sizes.
3. Run ESLint, Prettier and git diff --check on changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T14:36:43.242Z — VERIFY — ok

By: CODER

Note: Passed 20 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T14:36:42.567Z, excerpt_hash=sha256:7b6a304e27495a04fd78319a939733e5c77e0e2487ddd31a4b5d4700a5bec87b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291434-K5BDGK/blueprint/resolved-snapshot.json
- old_digest: 2d7a734a7bf36dd8697fc8297eb0212842e2462ba02687fcb8e047ade67a32a2
- current_digest: 2d7a734a7bf36dd8697fc8297eb0212842e2462ba02687fcb8e047ade67a32a2
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291434-K5BDGK

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291434-K5BDGK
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
Command: cd apps/office && npm run test:calc -- calc-format-cells calc-character-dialog --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.K5BDGK.config.ts --workers=1 --project=calc calc/cell-text-fit.spec.ts -g "fills with whole|shrinks only|shows overflow marks|Format Cells"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx
Result: pass
Evidence: Ctrl+PageDown from a Numbers input failed before the change. Shared keyboard handling matches vcl/source/control/tabctrl.cxx ImplHandleKeyEvent. At 390x480 all eight pages fit horizontally and OK remains visible. Numbers retains its scroll offset across navigation. Desktop fill, wrap, shrink and overflow scenarios passed. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Calc Format Cells presentation and targeted browser regression coverage.
