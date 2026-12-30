---
id: "202612300226-8JZAFR"
title: "Reveal selected dialog tabs on pointer activation and resize"
result_summary: "Reveal selected Writer and Calc tabs after resizing or clicking a clipped label"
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
  updated_at: "2026-12-30T02:27:08.934Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T02:30:04.912Z"
  updated_by: "CODER"
  note: "Passed nine targeted Chrome scenarios, VCL tab unit test, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T02:30:05.460Z"
  updated_by: "EVALUATOR"
  note: "Reveal selected Writer and Calc tabs after resizing or clicking a clipped label"
  evaluated_sha: "8f5138109aa239de6a6032c7f4519baa3668f819"
  blueprint_digest: "4fe678182f4ad6dbe922a048c639e58f374cddbd0a634dcda45e28d6e345edce"
  evidence_refs:
    - ".agentplane/tasks/202612300226-8JZAFR/README.md"
    - ".agentplane/tasks/202612300226-8JZAFR/quality/20261230-023005460-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300226-8JZAFR/quality/20261230-023005460-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300226-8JZAFR/quality/20261230-023005460-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300226-8JZAFR/blueprint/resolved-snapshot.json"
    - "8f5138109aa239de6a6032c7f4519baa3668f819"
  findings:
    - "Passed nine targeted Chrome scenarios, VCL tab unit test, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "8f5138109aa239de6a6032c7f4519baa3668f819"
  message: "🐛 8JZAFR code: Reveal selected Writer and Calc tabs after resizing or clicking a clipped label"
comments:
  -
    author: "CODER"
    body: "Start: Inspect active formatting tabs during resize and pointer input in Calc and Writer."
  -
    author: "CODER"
    body: "Verified: Passed nine targeted Chrome scenarios, VCL tab unit test, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T02:27:09.294Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect active formatting tabs during resize and pointer input in Calc and Writer."
  -
    type: "verify"
    at: "2026-12-30T02:30:04.912Z"
    author: "CODER"
    state: "ok"
    note: "Passed nine targeted Chrome scenarios, VCL tab unit test, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T02:31:11.965Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed nine targeted Chrome scenarios, VCL tab unit test, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T02:31:11.966Z"
doc_updated_by: "CODER"
description: "Check visibility of existing Writer and Calc dialog tabs after mouse selection and viewport changes and correct clipping without moving focus out of fields."
sections:
  Summary: |-
    Reveal selected dialog tabs on pointer activation and resize

    Check visibility of existing Writer and Calc dialog tabs after mouse selection and viewport changes and correct clipping without moving focus out of fields.
  Scope: |-
    - In scope: Check visibility of existing Writer and Calc dialog tabs after mouse selection and viewport changes and correct clipping without moving focus out of fields.
    - Out of scope: unrelated refactors not required for "Reveal selected dialog tabs on pointer activation and resize".
  Plan: "Trace dialog tab selection on pointer activation and resize, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI."
  Verify Steps: "Run targeted Calc and Writer Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T02:30:04.912Z — VERIFY — ok

    By: CODER

    Note: Passed nine targeted Chrome scenarios, VCL tab unit test, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:30:04.247Z, excerpt_hash=sha256:6d3c9bd10027aa6247eb72cd71135ee1de28a22052364b0e3680f6188897afa7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300226-8JZAFR/blueprint/resolved-snapshot.json
    - old_digest: 4fe678182f4ad6dbe922a048c639e58f374cddbd0a634dcda45e28d6e345edce
    - current_digest: 4fe678182f4ad6dbe922a048c639e58f374cddbd0a634dcda45e28d6e345edce
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300226-8JZAFR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300226-8JZAFR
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8JZAFR.config.ts --workers=2 --timeout=30000 shared/character-dialog.spec.ts -g "compact formatting"
    Result: fail before fix. Both selected labels were outside the viewport after resize. A pointer click exposed only 16% of the Writer label and 34% in Calc.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8JZAFR.config.ts --workers=2 --timeout=30000 shared/character-dialog.spec.ts calc/cell-text-fit.spec.ts writer-dialog-layout.spec.ts -g "compact formatting|Character keeps tabs|Format Cells keeps actions|Calc number format gallery|Writer dialog layout"
    Command: cd apps/office && npm run test:shared -- src/vcl/source/control/tabctrl.test.ts --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/vcl/browser/tab-control.ts apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScCharDlg.tsx apps/office/src/sw/browser/presentation/WriterCharacterDialog.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/vcl/browser/tab-control.ts apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScCharDlg.tsx apps/office/src/sw/browser/presentation/WriterCharacterDialog.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/vcl/browser/tab-control.ts apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScCharDlg.tsx apps/office/src/sw/browser/presentation/WriterCharacterDialog.tsx
    Result: pass after using local strip scrolling and guarding the test parent element. Nine Chrome scenarios and one unit test passed.
    Evidence: Pinned vcl/source/control/tabctrl.cxx TabControl::Resize reallocates the control. In Chrome the active tab remains visible while the page control retains focus at 360x320 and 20px text. A real click on a clipped tab fully reveals its label.
    Scope: Existing horizontal tab strips in shared dialog tabs and Character and Format Cells dialogs. Chrome only. No live desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Reveal selected dialog tabs on pointer activation and resize

Check visibility of existing Writer and Calc dialog tabs after mouse selection and viewport changes and correct clipping without moving focus out of fields.

## Scope

- In scope: Check visibility of existing Writer and Calc dialog tabs after mouse selection and viewport changes and correct clipping without moving focus out of fields.
- Out of scope: unrelated refactors not required for "Reveal selected dialog tabs on pointer activation and resize".

## Plan

Trace dialog tab selection on pointer activation and resize, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI.

## Verify Steps

Run targeted Calc and Writer Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T02:30:04.912Z — VERIFY — ok

By: CODER

Note: Passed nine targeted Chrome scenarios, VCL tab unit test, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:30:04.247Z, excerpt_hash=sha256:6d3c9bd10027aa6247eb72cd71135ee1de28a22052364b0e3680f6188897afa7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300226-8JZAFR/blueprint/resolved-snapshot.json
- old_digest: 4fe678182f4ad6dbe922a048c639e58f374cddbd0a634dcda45e28d6e345edce
- current_digest: 4fe678182f4ad6dbe922a048c639e58f374cddbd0a634dcda45e28d6e345edce
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300226-8JZAFR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300226-8JZAFR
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.8JZAFR.config.ts --workers=2 --timeout=30000 shared/character-dialog.spec.ts -g "compact formatting"
Result: fail before fix. Both selected labels were outside the viewport after resize. A pointer click exposed only 16% of the Writer label and 34% in Calc.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.8JZAFR.config.ts --workers=2 --timeout=30000 shared/character-dialog.spec.ts calc/cell-text-fit.spec.ts writer-dialog-layout.spec.ts -g "compact formatting|Character keeps tabs|Format Cells keeps actions|Calc number format gallery|Writer dialog layout"
Command: cd apps/office && npm run test:shared -- src/vcl/source/control/tabctrl.test.ts --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/vcl/browser/tab-control.ts apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScCharDlg.tsx apps/office/src/sw/browser/presentation/WriterCharacterDialog.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/vcl/browser/tab-control.ts apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScCharDlg.tsx apps/office/src/sw/browser/presentation/WriterCharacterDialog.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/character-dialog.spec.ts apps/office/src/vcl/browser/tab-control.ts apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScCharDlg.tsx apps/office/src/sw/browser/presentation/WriterCharacterDialog.tsx
Result: pass after using local strip scrolling and guarding the test parent element. Nine Chrome scenarios and one unit test passed.
Evidence: Pinned vcl/source/control/tabctrl.cxx TabControl::Resize reallocates the control. In Chrome the active tab remains visible while the page control retains focus at 360x320 and 20px text. A real click on a clipped tab fully reveals its label.
Scope: Existing horizontal tab strips in shared dialog tabs and Character and Format Cells dialogs. Chrome only. No live desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
