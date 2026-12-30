---
id: "202612300526-Z032CP"
title: "Align Calc Options page restoration across repeat openings"
result_summary: "Restore the last active Calc Options page and native section title"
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
  updated_at: "2026-12-30T05:27:29.515Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T05:29:54.718Z"
  updated_by: "CODER"
  note: "Passed 62 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T05:29:55.287Z"
  updated_by: "EVALUATOR"
  note: "Restore the last active Calc Options page and native section title"
  evaluated_sha: "d168756599f55beb33492faef9d63f7adb5130d0"
  blueprint_digest: "2a76210cde968c6c0da50d55f682f24a1691aa94189bbc12ae1824097d5d679f"
  evidence_refs:
    - ".agentplane/tasks/202612300526-Z032CP/README.md"
    - ".agentplane/tasks/202612300526-Z032CP/quality/20261230-052955287-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300526-Z032CP/quality/20261230-052955287-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300526-Z032CP/quality/20261230-052955287-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300526-Z032CP/blueprint/resolved-snapshot.json"
    - "d168756599f55beb33492faef9d63f7adb5130d0"
  findings:
    - "Passed 62 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "d168756599f55beb33492faef9d63f7adb5130d0"
  message: "🐛 Z032CP code: Restore the last active Calc Options page and native section title"
comments:
  -
    author: "CODER"
    body: "Start: restore the Calc Options selection and header across openings, retaining only the page identifier and respecting validation."
  -
    author: "CODER"
    body: "Verified: Passed 62 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T05:27:29.878Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: restore the Calc Options selection and header across openings, retaining only the page identifier and respecting validation."
  -
    type: "verify"
    at: "2026-12-30T05:29:54.718Z"
    author: "CODER"
    state: "ok"
    note: "Passed 62 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T05:31:08.980Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 62 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T05:31:08.981Z"
doc_updated_by: "CODER"
description: "Compare native Options page retention with the existing Calc dialog. Preserve last active page and reset drafts on reopening without adding pages."
sections:
  Summary: |-
    Align Calc Options page restoration across repeat openings

    Compare native Options page retention with the existing Calc dialog. Preserve last active page and reset drafts on reopening without adding pages.
  Scope: |-
    - In scope: Compare native Options page retention with the existing Calc dialog. Preserve last active page and reset drafts on reopening without adding pages.
    - Out of scope: unrelated refactors not required for "Align Calc Options page restoration across repeat openings".
  Plan: "1. CODER compare ActivateLastSelection and SelectHdl_Impl with Calc Options. 2. Preserve only the last successfully activated page for the application session, restore the first connected page by default and mirror the selected title. 3. Exercise reopen after cancel and accept, rejected transitions, fresh drafts and compact layouts."
  Verify Steps: "Compare pinned treeopt sources and Calc page order. Check targeted Calc options consumers, Chrome options and view scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T05:29:54.718Z — VERIFY — ok

    By: CODER

    Note: Passed 62 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:29:54.042Z, excerpt_hash=sha256:7fe39d53cd003cfd8de9cbbab95362fab5eef587ac5cbfaeb219a656238af5d5

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300526-Z032CP/blueprint/resolved-snapshot.json
    - old_digest: 2a76210cde968c6c0da50d55f682f24a1691aa94189bbc12ae1824097d5d679f
    - current_digest: 2a76210cde968c6c0da50d55f682f24a1691aa94189bbc12ae1824097d5d679f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300526-Z032CP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300526-Z032CP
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Z032CP.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "restores the last page"
    Result: fail before fix. The View leaf was inactive when reopened after Cancel.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Z032CP.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "Calc keeps Options|Options tree|colors the actual formula"
    Command: cd apps/office && npm run test:calc -- calc-options.test calc-sort-lists.test calc-worksheet-aids.test calc-range-finder.test calc-zoom.test calc-general-options.test calc-label-ranges.test calc-named-ranges.test calc-paste-options.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/browser/presentation/calc-label-ranges.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/browser/presentation/calc-label-ranges.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/browser/presentation/calc-label-ranges.test.tsx
    Result: pass. 62 Calc tests and 4 Chrome scenarios including first page, collapsed parent, reopen after Cancel and OK, fresh drafts, invalid transitions and compact layouts.
    Evidence: Pinned cui/source/options/treeopt.cxx ActivateLastSelection restores a leaf or the first available child. SelectHdl_Impl stores the leaf after validation and sets a section title before dialog acceptance. cui/inc/treeopt.hrc puts General first for Calc.
    Scope: Existing Calc Options pages only. The page key lives for the browser application session. As only the Calc category is connected, its first child is the fallback. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc Options page restoration across repeat openings

Compare native Options page retention with the existing Calc dialog. Preserve last active page and reset drafts on reopening without adding pages.

## Scope

- In scope: Compare native Options page retention with the existing Calc dialog. Preserve last active page and reset drafts on reopening without adding pages.
- Out of scope: unrelated refactors not required for "Align Calc Options page restoration across repeat openings".

## Plan

1. CODER compare ActivateLastSelection and SelectHdl_Impl with Calc Options. 2. Preserve only the last successfully activated page for the application session, restore the first connected page by default and mirror the selected title. 3. Exercise reopen after cancel and accept, rejected transitions, fresh drafts and compact layouts.

## Verify Steps

Compare pinned treeopt sources and Calc page order. Check targeted Calc options consumers, Chrome options and view scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T05:29:54.718Z — VERIFY — ok

By: CODER

Note: Passed 62 targeted Calc tests, 4 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:29:54.042Z, excerpt_hash=sha256:7fe39d53cd003cfd8de9cbbab95362fab5eef587ac5cbfaeb219a656238af5d5

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300526-Z032CP/blueprint/resolved-snapshot.json
- old_digest: 2a76210cde968c6c0da50d55f682f24a1691aa94189bbc12ae1824097d5d679f
- current_digest: 2a76210cde968c6c0da50d55f682f24a1691aa94189bbc12ae1824097d5d679f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300526-Z032CP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300526-Z032CP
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.Z032CP.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "restores the last page"
Result: fail before fix. The View leaf was inactive when reopened after Cancel.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.Z032CP.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "Calc keeps Options|Options tree|colors the actual formula"
Command: cd apps/office && npm run test:calc -- calc-options.test calc-sort-lists.test calc-worksheet-aids.test calc-range-finder.test calc-zoom.test calc-general-options.test calc-label-ranges.test calc-named-ranges.test calc-paste-options.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/browser/presentation/calc-label-ranges.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/browser/presentation/calc-label-ranges.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/browser/presentation/calc-label-ranges.test.tsx
Result: pass. 62 Calc tests and 4 Chrome scenarios including first page, collapsed parent, reopen after Cancel and OK, fresh drafts, invalid transitions and compact layouts.
Evidence: Pinned cui/source/options/treeopt.cxx ActivateLastSelection restores a leaf or the first available child. SelectHdl_Impl stores the leaf after validation and sets a section title before dialog acceptance. cui/inc/treeopt.hrc puts General first for Calc.
Scope: Existing Calc Options pages only. The page key lives for the browser application session. As only the Calc category is connected, its first child is the fallback. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
