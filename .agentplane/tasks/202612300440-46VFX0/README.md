---
id: "202612300440-46VFX0"
title: "Use selection scripts for Calc Bold and Italic toolbar state"
result_summary: "Respect selected scripts and retain Calc text selection across toolbar focus"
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
  updated_at: "2026-12-30T04:40:13.652Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T04:47:48.944Z"
  updated_by: "CODER"
  note: "Passed 21 targeted Calc tests, 12 Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T04:47:49.479Z"
  updated_by: "EVALUATOR"
  note: "Respect selected scripts and retain Calc text selection across toolbar focus"
  evaluated_sha: "abfc394c8452ffa4ec04f7436a8f570eda40cedd"
  blueprint_digest: "d7f702b4a67b227af4523b1d2fa87c75ab42d685117a04f169592fd3ee3c085d"
  evidence_refs:
    - ".agentplane/tasks/202612300440-46VFX0/README.md"
    - ".agentplane/tasks/202612300440-46VFX0/quality/20261230-044749479-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300440-46VFX0/quality/20261230-044749479-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300440-46VFX0/quality/20261230-044749479-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300440-46VFX0/blueprint/resolved-snapshot.json"
    - "abfc394c8452ffa4ec04f7436a8f570eda40cedd"
  findings:
    - "Passed 21 targeted Calc tests, 12 Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "abfc394c8452ffa4ec04f7436a8f570eda40cedd"
  message: "🐛 46VFX0 code: Respect selected scripts and retain Calc text selection across toolbar focus"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc script-specific Bold and Italic states."
  -
    author: "CODER"
    body: "Verified: Passed 21 targeted Calc tests, 12 Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T04:40:14.026Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc script-specific Bold and Italic states."
  -
    type: "verify"
    at: "2026-12-30T04:47:48.944Z"
    author: "CODER"
    state: "ok"
    note: "Passed 21 targeted Calc tests, 12 Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T04:49:00.978Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 21 targeted Calc tests, 12 Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T04:49:00.978Z"
doc_updated_by: "CODER"
description: "Align connected Calc whole-cell emphasis state with pinned ScFormatShell for Latin, Asian, complex and mixed selections. Preserve the native all-script toggle and separate edit shell."
sections:
  Summary: |-
    Use selection scripts for Calc Bold and Italic toolbar state

    Align connected Calc whole-cell emphasis state with pinned ScFormatShell for Latin, Asian, complex and mixed selections. Preserve the native all-script toggle and separate edit shell.
  Scope: |-
    - In scope: Align connected Calc whole-cell emphasis state with pinned ScFormatShell for Latin, Asian, complex and mixed selections. Preserve the native all-script toggle and separate edit shell.
    - Out of scope: unrelated refactors not required for "Use selection scripts for Calc Bold and Italic toolbar state".
  Plan: "Compare Calc text attribute state with pinned sources, test script-dependent toolbar checks and mixed selections, and correct confirmed whole-cell discrepancies."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc toolbar and character formatting tests, Chrome formatting scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T04:47:48.944Z — VERIFY — ok

    By: CODER

    Note: Passed 21 targeted Calc tests, 12 Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:47:48.261Z, excerpt_hash=sha256:1de179c25d236c9e456e21b87dc767b71b9a1694515a42fdf3a24c8c65c77ba5

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300440-46VFX0/blueprint/resolved-snapshot.json
    - old_digest: d7f702b4a67b227af4523b1d2fa87c75ab42d685117a04f169592fd3ee3c085d
    - current_digest: d7f702b4a67b227af4523b1d2fa87c75ab42d685117a04f169592fd3ee3c085d
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300440-46VFX0

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300440-46VFX0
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
    Command: cd apps/office && npm run test:calc -- calc-script-emphasis.test
    Result: fail before fix. Bold and Italic reported false for Asian weight, complex posture and mixed scripts.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.46VFX0.config.ts --project calc --workers=1 --timeout=30000 calc/formatting-toolbar.spec.ts -g "wrapped" --repeat-each=3
    Result: fail before focus fix. A pending selection change was lost on immediate focus transfer. The last character stayed at 10 pt after requesting 32 pt. Reproduced with same-task selection and focus.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.46VFX0.config.ts --project calc --workers=1 --timeout=30000 calc/formatting-toolbar.spec.ts
    Command: cd apps/office && npm run test:calc -- calc-script-emphasis.test calc-edit-emphasis.test calc-font-family.test calc-character-format.test calc-edit-effects.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/calc-script-emphasis.test.tsx apps/office/src/sc/source/ui/view/formatsh.ts apps/office/src/sc/browser/controller/calc-character-format.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/formatting-toolbar.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/calc-script-emphasis.test.tsx apps/office/src/sc/source/ui/view/formatsh.ts apps/office/src/sc/browser/controller/calc-character-format.ts apps/office/src/sc/browser/presentation/ScCellInput.tsx apps/office/e2e/calc/formatting-toolbar.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/calc-script-emphasis.test.tsx apps/office/src/sc/source/ui/view/formatsh.ts apps/office/src/sc/browser/controller/calc-character-format.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/formatting-toolbar.spec.ts
    Result: pass. All 12 browser scenarios including wrapped selection, immediate focus transfer, edit toolbar and history. 21 Calc tests including script-specific items, ranges and undo/redo. Clean scoped checks.
    Evidence: Pinned sc/source/ui/view/formatsh.cxx GetTextAttrState chooses weight and posture by selection script through ScViewUtil::PutItemScript while execution applies all scripts. editsh.cxx ExecuteAttr applies font height to the edit selection. Keep that selection when toolbar focus transfers before selectionchange without reclaiming focus.
    Scope: Existing Calc formatting toolbar only. Script-specific assertions use mounted Calc controls. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Use selection scripts for Calc Bold and Italic toolbar state

Align connected Calc whole-cell emphasis state with pinned ScFormatShell for Latin, Asian, complex and mixed selections. Preserve the native all-script toggle and separate edit shell.

## Scope

- In scope: Align connected Calc whole-cell emphasis state with pinned ScFormatShell for Latin, Asian, complex and mixed selections. Preserve the native all-script toggle and separate edit shell.
- Out of scope: unrelated refactors not required for "Use selection scripts for Calc Bold and Italic toolbar state".

## Plan

Compare Calc text attribute state with pinned sources, test script-dependent toolbar checks and mixed selections, and correct confirmed whole-cell discrepancies.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc toolbar and character formatting tests, Chrome formatting scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T04:47:48.944Z — VERIFY — ok

By: CODER

Note: Passed 21 targeted Calc tests, 12 Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:47:48.261Z, excerpt_hash=sha256:1de179c25d236c9e456e21b87dc767b71b9a1694515a42fdf3a24c8c65c77ba5

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300440-46VFX0/blueprint/resolved-snapshot.json
- old_digest: d7f702b4a67b227af4523b1d2fa87c75ab42d685117a04f169592fd3ee3c085d
- current_digest: d7f702b4a67b227af4523b1d2fa87c75ab42d685117a04f169592fd3ee3c085d
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300440-46VFX0

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300440-46VFX0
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

Command: cd apps/office && npm run test:calc -- calc-script-emphasis.test
Result: fail before fix. Bold and Italic reported false for Asian weight, complex posture and mixed scripts.
Command: node_modules/.bin/playwright test --config apps/office/playwright.46VFX0.config.ts --project calc --workers=1 --timeout=30000 calc/formatting-toolbar.spec.ts -g "wrapped" --repeat-each=3
Result: fail before focus fix. A pending selection change was lost on immediate focus transfer. The last character stayed at 10 pt after requesting 32 pt. Reproduced with same-task selection and focus.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.46VFX0.config.ts --project calc --workers=1 --timeout=30000 calc/formatting-toolbar.spec.ts
Command: cd apps/office && npm run test:calc -- calc-script-emphasis.test calc-edit-emphasis.test calc-font-family.test calc-character-format.test calc-edit-effects.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/calc-script-emphasis.test.tsx apps/office/src/sc/source/ui/view/formatsh.ts apps/office/src/sc/browser/controller/calc-character-format.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/formatting-toolbar.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/calc-script-emphasis.test.tsx apps/office/src/sc/source/ui/view/formatsh.ts apps/office/src/sc/browser/controller/calc-character-format.ts apps/office/src/sc/browser/presentation/ScCellInput.tsx apps/office/e2e/calc/formatting-toolbar.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/calc-script-emphasis.test.tsx apps/office/src/sc/source/ui/view/formatsh.ts apps/office/src/sc/browser/controller/calc-character-format.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/formatting-toolbar.spec.ts
Result: pass. All 12 browser scenarios including wrapped selection, immediate focus transfer, edit toolbar and history. 21 Calc tests including script-specific items, ranges and undo/redo. Clean scoped checks.
Evidence: Pinned sc/source/ui/view/formatsh.cxx GetTextAttrState chooses weight and posture by selection script through ScViewUtil::PutItemScript while execution applies all scripts. editsh.cxx ExecuteAttr applies font height to the edit selection. Keep that selection when toolbar focus transfers before selectionchange without reclaiming focus.
Scope: Existing Calc formatting toolbar only. Script-specific assertions use mounted Calc controls. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
