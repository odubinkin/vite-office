---
id: "202612300652-XS0ZEE"
title: "Audit connected modal surfaces and repair remaining dialog layout and control drift"
result_summary: "Align Writer Go to Page controls and physical page navigation"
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
  updated_at: "2026-12-30T06:53:49.382Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T06:56:41.141Z"
  updated_by: "CODER"
  note: "Passed five Writer tests, two Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T06:56:41.743Z"
  updated_by: "EVALUATOR"
  note: "Align Writer Go to Page controls and physical page navigation"
  evaluated_sha: "d86d63e2352a9015fb9c0f3d3882614f142a6769"
  blueprint_digest: "ed5369f508a33749cbd82567f4c66d00cdfd2ba75ebf90c26946c5ef3c81fcb3"
  evidence_refs:
    - ".agentplane/tasks/202612300652-XS0ZEE/README.md"
    - ".agentplane/tasks/202612300652-XS0ZEE/quality/20261230-065641743-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300652-XS0ZEE/quality/20261230-065641743-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300652-XS0ZEE/quality/20261230-065641743-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300652-XS0ZEE/blueprint/resolved-snapshot.json"
    - "d86d63e2352a9015fb9c0f3d3882614f142a6769"
  findings:
    - "Passed five Writer tests, two Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "d86d63e2352a9015fb9c0f3d3882614f142a6769"
  message: "🐛 XS0ZEE code: Align Writer Go to Page controls and physical page navigation"
comments:
  -
    author: "CODER"
    body: "Start: Inspect modal panel styles and reproduce Writer Go to Page interaction gaps."
  -
    author: "CODER"
    body: "Verified: Passed five Writer tests, two Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T06:53:49.748Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect modal panel styles and reproduce Writer Go to Page interaction gaps."
  -
    type: "verify"
    at: "2026-12-30T06:56:41.141Z"
    author: "CODER"
    state: "ok"
    note: "Passed five Writer tests, two Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T06:58:03.274Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed five Writer tests, two Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T06:58:03.274Z"
doc_updated_by: "CODER"
description: "Inspect Writer and Calc dialog containers for inconsistent styling and compare affected controls with the pinned reference. Fix existing interactions only."
sections:
  Summary: |-
    Audit connected modal surfaces and repair remaining dialog layout and control drift

    Inspect Writer and Calc dialog containers for inconsistent styling and compare affected controls with the pinned reference. Fix existing interactions only.
  Scope: |-
    - In scope: Inspect Writer and Calc dialog containers for inconsistent styling and compare affected controls with the pinned reference. Fix existing interactions only.
    - Out of scope: unrelated refactors not required for "Audit connected modal surfaces and repair remaining dialog layout and control drift".
  Plan: "Inspect modal panel styles across Writer and Calc, then align the Writer Go to Page dialog with the shared responses, page boundaries, focus and compact layout using pinned VCL references. Cover real page travel."
  Verify Steps: "Compare pinned Writer sources. Run targeted Writer Go to Page tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T06:56:41.141Z — VERIFY — ok

    By: CODER

    Note: Passed five Writer tests, two Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T06:56:40.377Z, excerpt_hash=sha256:8dc3ce282ccce582142945b969e5f38f0ec5d346502a8fc3e7467c73e3673cfb

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300652-XS0ZEE/blueprint/resolved-snapshot.json
    - old_digest: ed5369f508a33749cbd82567f4c66d00cdfd2ba75ebf90c26946c5ef3c81fcb3
    - current_digest: ed5369f508a33749cbd82567f4c66d00cdfd2ba75ebf90c26946c5ef3c81fcb3
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300652-XS0ZEE

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300652-XS0ZEE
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XS0ZEE.config.ts --project writer --workers=1 --timeout=25000 writer-table-travel.spec.ts -g "Go to Page"
    Result: fail before fix. PageUp left 1 instead of 4.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XS0ZEE.config.ts --project writer --workers=1 --timeout=25000 writer-table-travel.spec.ts -g "Go to Page|physical cursor page"
    Command: cd apps/office && npm run test:writer -- WriterGotoPage.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterGotoPageDialog.tsx apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterGotoPageDialog.tsx apps/office/e2e/writer-table-travel.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterGotoPageDialog.tsx apps/office/e2e/writer-table-travel.spec.ts
    Result: pass.
    Evidence: Chrome on a four-page table checked opaque compact panel, Tab and arrow travel, press disarming, Alt responses and last physical page visibility. Compared sw/source/uibase/uiview/view2.cxx, svx/source/dialog/gotodlg.cxx, svx/uiconfig/ui/gotopagedialog.ui and vcl/source/control/spinfld.cxx.
    Scope: Static modal marker review found shared panel styling and two white toolbar popups. Browser checks cover Go to Page only. No native desktop execution. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Audit connected modal surfaces and repair remaining dialog layout and control drift

Inspect Writer and Calc dialog containers for inconsistent styling and compare affected controls with the pinned reference. Fix existing interactions only.

## Scope

- In scope: Inspect Writer and Calc dialog containers for inconsistent styling and compare affected controls with the pinned reference. Fix existing interactions only.
- Out of scope: unrelated refactors not required for "Audit connected modal surfaces and repair remaining dialog layout and control drift".

## Plan

Inspect modal panel styles across Writer and Calc, then align the Writer Go to Page dialog with the shared responses, page boundaries, focus and compact layout using pinned VCL references. Cover real page travel.

## Verify Steps

Compare pinned Writer sources. Run targeted Writer Go to Page tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T06:56:41.141Z — VERIFY — ok

By: CODER

Note: Passed five Writer tests, two Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T06:56:40.377Z, excerpt_hash=sha256:8dc3ce282ccce582142945b969e5f38f0ec5d346502a8fc3e7467c73e3673cfb

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300652-XS0ZEE/blueprint/resolved-snapshot.json
- old_digest: ed5369f508a33749cbd82567f4c66d00cdfd2ba75ebf90c26946c5ef3c81fcb3
- current_digest: ed5369f508a33749cbd82567f4c66d00cdfd2ba75ebf90c26946c5ef3c81fcb3
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300652-XS0ZEE

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300652-XS0ZEE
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.XS0ZEE.config.ts --project writer --workers=1 --timeout=25000 writer-table-travel.spec.ts -g "Go to Page"
Result: fail before fix. PageUp left 1 instead of 4.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.XS0ZEE.config.ts --project writer --workers=1 --timeout=25000 writer-table-travel.spec.ts -g "Go to Page|physical cursor page"
Command: cd apps/office && npm run test:writer -- WriterGotoPage.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterGotoPageDialog.tsx apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterGotoPageDialog.tsx apps/office/e2e/writer-table-travel.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterGotoPageDialog.tsx apps/office/e2e/writer-table-travel.spec.ts
Result: pass.
Evidence: Chrome on a four-page table checked opaque compact panel, Tab and arrow travel, press disarming, Alt responses and last physical page visibility. Compared sw/source/uibase/uiview/view2.cxx, svx/source/dialog/gotodlg.cxx, svx/uiconfig/ui/gotopagedialog.ui and vcl/source/control/spinfld.cxx.
Scope: Static modal marker review found shared panel styling and two white toolbar popups. Browser checks cover Go to Page only. No native desktop execution. Temporary Chrome config removed.
