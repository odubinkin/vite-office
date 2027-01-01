---
id: "202701011054-MN0YJ6"
title: "Restore Calc Navigator local range name precedence"
result_summary: "Resolve Calc Navigator range names in the active sheet before global scope"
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
  updated_at: "2027-01-01T10:54:41.948Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T10:56:46.643Z"
  updated_by: "CODER"
  note: "Passed 41 targeted Calc tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T10:56:47.175Z"
  updated_by: "EVALUATOR"
  note: "Resolve Calc Navigator range names in the active sheet before global scope"
  evaluated_sha: "da7c033c0d2a9697b06bbaa6df651e0a34a416cf"
  blueprint_digest: "e8622ec8d96bdac2ab1c4e4ef867de3ac0734ee6c9e60c14eb109351fa6de63f"
  evidence_refs:
    - ".agentplane/tasks/202701011054-MN0YJ6/README.md"
    - ".agentplane/tasks/202701011054-MN0YJ6/quality/20270101-105647175-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011054-MN0YJ6/quality/20270101-105647175-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011054-MN0YJ6/quality/20270101-105647175-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011054-MN0YJ6/blueprint/resolved-snapshot.json"
    - "da7c033c0d2a9697b06bbaa6df651e0a34a416cf"
  findings:
    - "Passed 41 targeted Calc tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "da7c033c0d2a9697b06bbaa6df651e0a34a416cf"
  message: "🐛 MN0YJ6 code: Resolve Calc Navigator range names in the active sheet before global scope"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce same-name scope collision through Navigator and Name Box, align existing Navigator dispatch with native SID_CURRENTCELL, verify local-first behavior and adjacent flows and commit."
  -
    author: "CODER"
    body: "Verified: Passed 41 targeted Calc tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T10:54:42.310Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce same-name scope collision through Navigator and Name Box, align existing Navigator dispatch with native SID_CURRENTCELL, verify local-first behavior and adjacent flows and commit."
  -
    type: "verify"
    at: "2027-01-01T10:56:46.643Z"
    author: "CODER"
    state: "ok"
    note: "Passed 41 targeted Calc tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T10:57:53.591Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 41 targeted Calc tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T10:57:53.591Z"
doc_updated_by: "CODER"
description: "Use the existing SID_CURRENTCELL navigation semantics for Navigator entries, including local-first resolution, while preserving Name Box forced global resolution and link selection behavior."
sections:
  Summary: |-
    Restore Calc Navigator local range name precedence

    Use the existing SID_CURRENTCELL navigation semantics for Navigator entries, including local-first resolution, while preserving Name Box forced global resolution and link selection behavior.
  Scope: |-
    - In scope: Use the existing SID_CURRENTCELL navigation semantics for Navigator entries, including local-first resolution, while preserving Name Box forced global resolution and link selection behavior.
    - Out of scope: unrelated refactors not required for "Restore Calc Navigator local range name precedence".
  Plan: "Reproduce same-name scope collision through Navigator and Name Box, align existing Navigator dispatch with native SID_CURRENTCELL, verify local-first behavior and adjacent flows and commit."
  Verify Steps: "Run targeted Chrome Navigator and internal link tests plus Calc named range, links and controller tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T10:56:46.643Z — VERIFY — ok

    By: CODER

    Note: Passed 41 targeted Calc tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:56:45.972Z, excerpt_hash=sha256:93af613d2715e3ebf4ff0eaf334510729a953efb62a243a0baa4c862ce9ad2bb

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011054-MN0YJ6/blueprint/resolved-snapshot.json
    - old_digest: e8622ec8d96bdac2ab1c4e4ef867de3ac0734ee6c9e60c14eb109351fa6de63f
    - current_digest: e8622ec8d96bdac2ab1c4e4ef867de3ac0734ee6c9e60c14eb109351fa6de63f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011054-MN0YJ6

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011054-MN0YJ6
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
    Compared pinned sc/source/ui/navipi/content.cxx and navipi.cxx SetCurrentCellStr, sc/source/ui/view/tabvwsh3.cxx SID_CURRENTCELL, sc/source/core/tool/rangeutl.cxx MakeRangeFromName and sc/source/ui/app/inputwin.cxx global override without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.MN0YJ6.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.MN0YJ6.config.ts --project calc --workers=1 --timeout=45000 calc/navigator-tree.spec.ts -g "sheet-local"
    Result: fail before fix. Evidence: Chrome Navigator selected global D5 instead of local B2 when the name Totals existed in both scopes.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts calc-links.test.tsx calc-duplicate-sheet.test.tsx calc-named-ranges.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.MN0YJ6.config.ts --project calc --workers=1 --timeout=45000 calc/navigator-tree.spec.ts calc/internal-hyperlink.spec.ts calc/name-box.spec.ts
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx apps/office/e2e/calc/navigator-tree.spec.ts apps/office/src/sc/browser/controller/calc-hyperlink.ts apps/office/src/sc/source/ui/app/inputwin.poswnd.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx apps/office/e2e/calc/navigator-tree.spec.ts apps/office/src/sc/browser/controller/calc-hyperlink.ts apps/office/src/sc/source/ui/app/inputwin.poswnd.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx apps/office/e2e/calc/navigator-tree.spec.ts apps/office/src/sc/browser/controller/calc-hyperlink.ts apps/office/src/sc/source/ui/app/inputwin.poswnd.ts
    Result: pass. Evidence: 41 targeted tests and 15 Chrome scenarios including Name Box D5:E6 versus Navigator B2:C3 and Tab to C2 in the same workbook. Scope: existing Navigator range and linked area dispatch. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Restore Calc Navigator local range name precedence

Use the existing SID_CURRENTCELL navigation semantics for Navigator entries, including local-first resolution, while preserving Name Box forced global resolution and link selection behavior.

## Scope

- In scope: Use the existing SID_CURRENTCELL navigation semantics for Navigator entries, including local-first resolution, while preserving Name Box forced global resolution and link selection behavior.
- Out of scope: unrelated refactors not required for "Restore Calc Navigator local range name precedence".

## Plan

Reproduce same-name scope collision through Navigator and Name Box, align existing Navigator dispatch with native SID_CURRENTCELL, verify local-first behavior and adjacent flows and commit.

## Verify Steps

Run targeted Chrome Navigator and internal link tests plus Calc named range, links and controller tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T10:56:46.643Z — VERIFY — ok

By: CODER

Note: Passed 41 targeted Calc tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:56:45.972Z, excerpt_hash=sha256:93af613d2715e3ebf4ff0eaf334510729a953efb62a243a0baa4c862ce9ad2bb

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011054-MN0YJ6/blueprint/resolved-snapshot.json
- old_digest: e8622ec8d96bdac2ab1c4e4ef867de3ac0734ee6c9e60c14eb109351fa6de63f
- current_digest: e8622ec8d96bdac2ab1c4e4ef867de3ac0734ee6c9e60c14eb109351fa6de63f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011054-MN0YJ6

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011054-MN0YJ6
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

Compared pinned sc/source/ui/navipi/content.cxx and navipi.cxx SetCurrentCellStr, sc/source/ui/view/tabvwsh3.cxx SID_CURRENTCELL, sc/source/core/tool/rangeutl.cxx MakeRangeFromName and sc/source/ui/app/inputwin.cxx global override without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.MN0YJ6.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.MN0YJ6.config.ts --project calc --workers=1 --timeout=45000 calc/navigator-tree.spec.ts -g "sheet-local"
Result: fail before fix. Evidence: Chrome Navigator selected global D5 instead of local B2 when the name Totals existed in both scopes.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts calc-links.test.tsx calc-duplicate-sheet.test.tsx calc-named-ranges.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.MN0YJ6.config.ts --project calc --workers=1 --timeout=45000 calc/navigator-tree.spec.ts calc/internal-hyperlink.spec.ts calc/name-box.spec.ts
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx apps/office/e2e/calc/navigator-tree.spec.ts apps/office/src/sc/browser/controller/calc-hyperlink.ts apps/office/src/sc/source/ui/app/inputwin.poswnd.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx apps/office/e2e/calc/navigator-tree.spec.ts apps/office/src/sc/browser/controller/calc-hyperlink.ts apps/office/src/sc/source/ui/app/inputwin.poswnd.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx apps/office/e2e/calc/navigator-tree.spec.ts apps/office/src/sc/browser/controller/calc-hyperlink.ts apps/office/src/sc/source/ui/app/inputwin.poswnd.ts
Result: pass. Evidence: 41 targeted tests and 15 Chrome scenarios including Name Box D5:E6 versus Navigator B2:C3 and Tab to C2 in the same workbook. Scope: existing Navigator range and linked area dispatch. Temporary Chrome config removed.
