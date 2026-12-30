---
id: "202612300305-SBA06Q"
title: "Audit Calc deletion dialog presentation and keyboard interaction"
result_summary: "Keep Calc sheet confirmation text visible on short screens"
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
  updated_at: "2026-12-30T03:06:11.344Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T03:09:49.573Z"
  updated_by: "CODER"
  note: "Passed 20 targeted Chrome scenarios, 12 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T03:09:50.100Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc sheet confirmation text visible on short screens"
  evaluated_sha: "6b3afceee5c4902076b36557acba991a60681457"
  blueprint_digest: "b4690bd33222a78c13885ccd11311419d715f18a23692faff0d93aa78208364c"
  evidence_refs:
    - ".agentplane/tasks/202612300305-SBA06Q/README.md"
    - ".agentplane/tasks/202612300305-SBA06Q/quality/20261230-030950100-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300305-SBA06Q/quality/20261230-030950100-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300305-SBA06Q/quality/20261230-030950100-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300305-SBA06Q/blueprint/resolved-snapshot.json"
    - "6b3afceee5c4902076b36557acba991a60681457"
  findings:
    - "Passed 20 targeted Chrome scenarios, 12 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "6b3afceee5c4902076b36557acba991a60681457"
  message: "🐛 SBA06Q code: Keep Calc sheet confirmation text visible on short screens"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc deletion dialogs and keyboard focus."
  -
    author: "CODER"
    body: "Verified: Passed 20 targeted Chrome scenarios, 12 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T03:06:11.705Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc deletion dialogs and keyboard focus."
  -
    type: "verify"
    at: "2026-12-30T03:09:49.573Z"
    author: "CODER"
    state: "ok"
    note: "Passed 20 targeted Chrome scenarios, 12 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T03:10:55.560Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 20 targeted Chrome scenarios, 12 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T03:10:55.561Z"
doc_updated_by: "CODER"
description: "Compare connected Delete Contents and Delete Sheet dialogs to pinned Calc. Correct confirmed presentation, focus or keyboard discrepancies and verify with targeted tests."
sections:
  Summary: |-
    Audit Calc deletion dialog presentation and keyboard interaction

    Compare connected Delete Contents and Delete Sheet dialogs to pinned Calc. Correct confirmed presentation, focus or keyboard discrepancies and verify with targeted tests.
  Scope: |-
    - In scope: Compare connected Delete Contents and Delete Sheet dialogs to pinned Calc. Correct confirmed presentation, focus or keyboard discrepancies and verify with targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Calc deletion dialog presentation and keyboard interaction".
  Plan: "Inspect Delete Contents and Delete Sheet dialogs for responsive layout, keyboard and focus issues. Fix confirmed discrepancies. Exercise dismissal and confirmation in Calc."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc deletion unit tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T03:09:49.573Z — VERIFY — ok

    By: CODER

    Note: Passed 20 targeted Chrome scenarios, 12 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:09:48.915Z, excerpt_hash=sha256:8062d5d87a4bc7d3acd49856a107db372521ace4b42689efec78cd2367fbf99c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300305-SBA06Q/blueprint/resolved-snapshot.json
    - old_digest: b4690bd33222a78c13885ccd11311419d715f18a23692faff0d93aa78208364c
    - current_digest: b4690bd33222a78c13885ccd11311419d715f18a23692faff0d93aa78208364c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300305-SBA06Q

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300305-SBA06Q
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.SBA06Q.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "compact deletion"
    Result: fail before correction. Delete Sheet hid 77px of the message pane at 320x260 with 24px root font. First spacing adjustment left 14px overflow due to existing compact padding specificity. Delete Contents passed all eight label checks.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.SBA06Q.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc (delete|sheet question|compact deletion)"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.SBA06Q.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc database range picker"
    Command: cd apps/office && npm run test:calc -- calc-sheet-delete comment-delete native-delete-hardattr --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/calc-sheet-delete.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/calc-sheet-delete.test.tsx apps/office/src/vcl/browser/styles.css
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/calc-sheet-delete.test.tsx
    Result: pass. 19 deletion scenarios plus database range confirmation and 12 unit tests.
    Evidence: Pinned sc/source/ui/view/tabvwshf.cxx uses the question with Yes default for populated ordinary sheets. sc/source/ui/miscdlgs/delcodlg.cxx retains category choices. Tested opaque surfaces, warning visibility and description, keyboard focus, cancellation, confirmation and undo.
    Scope: ScSheetQuestionDlg short-screen spacing and accessible description shared with other Calc questions. Local Chrome and source comparison without live desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Calc deletion dialog presentation and keyboard interaction

Compare connected Delete Contents and Delete Sheet dialogs to pinned Calc. Correct confirmed presentation, focus or keyboard discrepancies and verify with targeted tests.

## Scope

- In scope: Compare connected Delete Contents and Delete Sheet dialogs to pinned Calc. Correct confirmed presentation, focus or keyboard discrepancies and verify with targeted tests.
- Out of scope: unrelated refactors not required for "Audit Calc deletion dialog presentation and keyboard interaction".

## Plan

Inspect Delete Contents and Delete Sheet dialogs for responsive layout, keyboard and focus issues. Fix confirmed discrepancies. Exercise dismissal and confirmation in Calc.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc deletion unit tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T03:09:49.573Z — VERIFY — ok

By: CODER

Note: Passed 20 targeted Chrome scenarios, 12 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:09:48.915Z, excerpt_hash=sha256:8062d5d87a4bc7d3acd49856a107db372521ace4b42689efec78cd2367fbf99c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300305-SBA06Q/blueprint/resolved-snapshot.json
- old_digest: b4690bd33222a78c13885ccd11311419d715f18a23692faff0d93aa78208364c
- current_digest: b4690bd33222a78c13885ccd11311419d715f18a23692faff0d93aa78208364c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300305-SBA06Q

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300305-SBA06Q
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.SBA06Q.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "compact deletion"
Result: fail before correction. Delete Sheet hid 77px of the message pane at 320x260 with 24px root font. First spacing adjustment left 14px overflow due to existing compact padding specificity. Delete Contents passed all eight label checks.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.SBA06Q.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc (delete|sheet question|compact deletion)"
Command: node_modules/.bin/playwright test --config apps/office/playwright.SBA06Q.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc database range picker"
Command: cd apps/office && npm run test:calc -- calc-sheet-delete comment-delete native-delete-hardattr --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/calc-sheet-delete.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/calc-sheet-delete.test.tsx apps/office/src/vcl/browser/styles.css
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/calc-sheet-delete.test.tsx
Result: pass. 19 deletion scenarios plus database range confirmation and 12 unit tests.
Evidence: Pinned sc/source/ui/view/tabvwshf.cxx uses the question with Yes default for populated ordinary sheets. sc/source/ui/miscdlgs/delcodlg.cxx retains category choices. Tested opaque surfaces, warning visibility and description, keyboard focus, cancellation, confirmation and undo.
Scope: ScSheetQuestionDlg short-screen spacing and accessible description shared with other Calc questions. Local Chrome and source comparison without live desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
