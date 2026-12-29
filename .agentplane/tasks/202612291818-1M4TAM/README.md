---
id: "202612291818-1M4TAM"
title: "Align Writer Navigator content activation with upstream"
result_summary: "Align activated Writer Navigator headings at the viewport top"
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
  updated_at: "2026-12-29T18:19:14.875Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T18:21:39.952Z"
  updated_by: "CODER"
  note: "Passed 25 targeted Writer tests, 4 Chrome checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T18:21:40.473Z"
  updated_by: "EVALUATOR"
  note: "Align activated Writer Navigator headings at the viewport top"
  evaluated_sha: "c748c6c963553dd66c37c25099fea6095fe75ad2"
  blueprint_digest: "d69978d1de93c5e58bc3b4f7ef5e7b326cc6b9ba3f54a84611aa03b440ffce67"
  evidence_refs:
    - ".agentplane/tasks/202612291818-1M4TAM/README.md"
    - ".agentplane/tasks/202612291818-1M4TAM/quality/20261229-182140473-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291818-1M4TAM/quality/20261229-182140473-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291818-1M4TAM/quality/20261229-182140473-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291818-1M4TAM/blueprint/resolved-snapshot.json"
    - "c748c6c963553dd66c37c25099fea6095fe75ad2"
  findings:
    - "Passed 25 targeted Writer tests, 4 Chrome checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "c748c6c963553dd66c37c25099fea6095fe75ad2"
  message: "🐛 1M4TAM code: Align activated Writer Navigator headings at the viewport top"
comments:
  -
    author: "CODER"
    body: "Start: Compare native Writer tree activation and viewport behavior with the browser and test targeted corrections."
  -
    author: "CODER"
    body: "Verified: Passed 25 targeted Writer tests, 4 Chrome checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T18:19:15.239Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare native Writer tree activation and viewport behavior with the browser and test targeted corrections."
  -
    type: "verify"
    at: "2026-12-29T18:21:39.952Z"
    author: "CODER"
    state: "ok"
    note: "Passed 25 targeted Writer tests, 4 Chrome checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T18:22:46.022Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 25 targeted Writer tests, 4 Chrome checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T18:22:46.023Z"
doc_updated_by: "CODER"
description: "Check existing table and heading navigation, keyboard and mouse activation and focus against pinned Writer and correct confirmed mismatches."
sections:
  Summary: |-
    Align Writer Navigator content activation with upstream

    Check existing table and heading navigation, keyboard and mouse activation and focus against pinned Writer and correct confirmed mismatches.
  Scope: |-
    - In scope: Check existing table and heading navigation, keyboard and mouse activation and focus against pinned Writer and correct confirmed mismatches.
    - Out of scope: unrelated refactors not required for "Align Writer Navigator content activation with upstream".
  Plan: "Trace content activation and caret geometry. Match native heading alignment without affecting ordinary selection or table navigation. Prove keyboard and mouse behavior in Chrome."
  Verify Steps: "Compare tree activation and scrolling against pinned content.cxx. Run targeted Writer Navigator tests and Chrome checks for heading activation and selection. Check changed files with ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T18:21:39.952Z — VERIFY — ok

    By: CODER

    Note: Passed 25 targeted Writer tests, 4 Chrome checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:21:39.321Z, excerpt_hash=sha256:a990234ce09a67485b05e97acd0b725c2a540b60bb1fa4d113a563569e816186

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291818-1M4TAM/blueprint/resolved-snapshot.json
    - old_digest: d69978d1de93c5e58bc3b4f7ef5e7b326cc6b9ba3f54a84611aa03b440ffce67
    - current_digest: d69978d1de93c5e58bc3b4f7ef5e7b326cc6b9ba3f54a84611aa03b440ffce67
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291818-1M4TAM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291818-1M4TAM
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
    Command: cd apps/office && npm run test:writer -- WriterNavigator.test.tsx writer-cursor-reveal.test.ts WriterNavigatorNamed.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.1M4TAM.config.ts --workers=1 --project=writer writer-navigator.spec.ts --timeout=45000 -g "tracks one heading|through Navigate By|wraps physical page|selected bookmark"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-navigator.spec.ts apps/office/src/sw/browser/presentation/WriterNavigator.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-navigator.spec.ts apps/office/src/sw/browser/presentation/WriterNavigator.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-navigator.spec.ts apps/office/src/sw/browser/presentation/WriterNavigator.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts
    Result: pass
    Evidence: Compared pinned sw/source/uibase/utlui/content.cxx ActivateContentEntry and GotoContent (tdf#147041). Chrome first measured the activated heading 247.1875px below the viewport top. Enter and double-click now leave the heading caret visible within 2px of the top. Shift selection, bookmarks and ordinary page travel passed. Temporary installed Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Direct Navigator heading activation only. Table targets retain standard caret reveal and were not tested for viewport alignment in Chrome.
id_source: "generated"
---
## Summary

Align Writer Navigator content activation with upstream

Check existing table and heading navigation, keyboard and mouse activation and focus against pinned Writer and correct confirmed mismatches.

## Scope

- In scope: Check existing table and heading navigation, keyboard and mouse activation and focus against pinned Writer and correct confirmed mismatches.
- Out of scope: unrelated refactors not required for "Align Writer Navigator content activation with upstream".

## Plan

Trace content activation and caret geometry. Match native heading alignment without affecting ordinary selection or table navigation. Prove keyboard and mouse behavior in Chrome.

## Verify Steps

Compare tree activation and scrolling against pinned content.cxx. Run targeted Writer Navigator tests and Chrome checks for heading activation and selection. Check changed files with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T18:21:39.952Z — VERIFY — ok

By: CODER

Note: Passed 25 targeted Writer tests, 4 Chrome checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:21:39.321Z, excerpt_hash=sha256:a990234ce09a67485b05e97acd0b725c2a540b60bb1fa4d113a563569e816186

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291818-1M4TAM/blueprint/resolved-snapshot.json
- old_digest: d69978d1de93c5e58bc3b4f7ef5e7b326cc6b9ba3f54a84611aa03b440ffce67
- current_digest: d69978d1de93c5e58bc3b4f7ef5e7b326cc6b9ba3f54a84611aa03b440ffce67
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291818-1M4TAM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291818-1M4TAM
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
Command: cd apps/office && npm run test:writer -- WriterNavigator.test.tsx writer-cursor-reveal.test.ts WriterNavigatorNamed.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.1M4TAM.config.ts --workers=1 --project=writer writer-navigator.spec.ts --timeout=45000 -g "tracks one heading|through Navigate By|wraps physical page|selected bookmark"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-navigator.spec.ts apps/office/src/sw/browser/presentation/WriterNavigator.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-navigator.spec.ts apps/office/src/sw/browser/presentation/WriterNavigator.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-navigator.spec.ts apps/office/src/sw/browser/presentation/WriterNavigator.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts
Result: pass
Evidence: Compared pinned sw/source/uibase/utlui/content.cxx ActivateContentEntry and GotoContent (tdf#147041). Chrome first measured the activated heading 247.1875px below the viewport top. Enter and double-click now leave the heading caret visible within 2px of the top. Shift selection, bookmarks and ordinary page travel passed. Temporary installed Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Direct Navigator heading activation only. Table targets retain standard caret reveal and were not tested for viewport alignment in Chrome.
