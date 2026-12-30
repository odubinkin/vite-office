---
id: "202612300911-ZXHQXS"
title: "Audit Writer dialog focus and scroll during document changes"
result_summary: "Reveal Writer bookmark destinations while retaining dialog focus"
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
  updated_at: "2026-12-30T09:12:05.846Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T09:16:05.735Z"
  updated_by: "CODER"
  note: "Passed 41 targeted Writer tests and 7 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T09:16:06.338Z"
  updated_by: "EVALUATOR"
  note: "Reveal Writer bookmark destinations while retaining dialog focus"
  evaluated_sha: "e94ad66277ffc45a10a96fc075e5199b171fb196"
  blueprint_digest: "2394e9efb47999e72a59f5a7126a111de43cbbd2e03a7e89bdf8c2d9e1a77750"
  evidence_refs:
    - ".agentplane/tasks/202612300911-ZXHQXS/README.md"
    - ".agentplane/tasks/202612300911-ZXHQXS/quality/20261230-091606338-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300911-ZXHQXS/quality/20261230-091606338-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300911-ZXHQXS/quality/20261230-091606338-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300911-ZXHQXS/blueprint/resolved-snapshot.json"
    - "e94ad66277ffc45a10a96fc075e5199b171fb196"
  findings:
    - "Passed 41 targeted Writer tests and 7 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "e94ad66277ffc45a10a96fc075e5199b171fb196"
  message: "🐛 ZXHQXS code: Reveal Writer bookmark destinations while retaining dialog focus"
comments:
  -
    author: "CODER"
    body: "Start: Check Writer dialog focus and viewport handling."
  -
    author: "CODER"
    body: "Verified: Passed 41 targeted Writer tests and 7 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T09:12:06.211Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer dialog focus and viewport handling."
  -
    type: "verify"
    at: "2026-12-30T09:16:05.735Z"
    author: "CODER"
    state: "ok"
    note: "Passed 41 targeted Writer tests and 7 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T09:17:13.382Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 41 targeted Writer tests and 7 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T09:17:13.383Z"
doc_updated_by: "CODER"
description: "Trace existing Writer dialogs and document focus in long documents. Correct confirmed upstream mismatches when returning to the editor or applying edits and verify with targeted tests."
sections:
  Summary: |-
    Audit Writer dialog focus and scroll during document changes

    Trace existing Writer dialogs and document focus in long documents. Correct confirmed upstream mismatches when returning to the editor or applying edits and verify with targeted tests.
  Scope: |-
    - In scope: Trace existing Writer dialogs and document focus in long documents. Correct confirmed upstream mismatches when returning to the editor or applying edits and verify with targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Writer dialog focus and scroll during document changes".
  Plan: "Compare Writer document focus and viewport handling around dialogs with upstream. Reproduce and correct return and caret travel on long documents."
  Verify Steps: "Compare pinned Writer sources. Run targeted Chrome dialog and viewport scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T09:16:05.735Z — VERIFY — ok

    By: CODER

    Note: Passed 41 targeted Writer tests and 7 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T09:16:04.998Z, excerpt_hash=sha256:8641266d9097a3eafbf9576f0decdcc8385deb634731198044043802f0b66e87

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300911-ZXHQXS/blueprint/resolved-snapshot.json
    - old_digest: 2394e9efb47999e72a59f5a7126a111de43cbbd2e03a7e89bdf8c2d9e1a77750
    - current_digest: 2394e9efb47999e72a59f5a7126a111de43cbbd2e03a7e89bdf8c2d9e1a77750
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300911-ZXHQXS

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300911-ZXHQXS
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
    Scope: Writer dialog focus and scrolling on long documents. Pinned sw/source/ui/misc/bookmark.cxx GotoSelectedBookmark and sw/source/core/crsr/crbm.cxx GotoMark request SCROLLWIN even for the same destination without closing the dialog. Compared source without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.ZXHQXS.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.ZXHQXS.config.ts --project writer --workers=1 --timeout=60000 writer-viewport.spec.ts -g "bookmark navigation"
    Result: fail before fix. Both the body range and the table insertion point remained outside the viewport after Go to.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.ZXHQXS.config.ts --project writer --workers=1 --timeout=60000 writer-viewport.spec.ts writer-bookmark-dialog.spec.ts -g "bookmark|follows hyperlink formatting"
    Command: cd apps/office && npm run test:writer -- textsh1.test.ts WriterBookmarkDialog.test.tsx view-navigation.test.ts --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/src/sw/source/uibase/shells/textsh1-commands.ts apps/office/src/sw/source/uibase/shells/textsh1.test.ts apps/office/e2e/writer-viewport.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/src/sw/source/uibase/shells/textsh1-commands.ts apps/office/src/sw/source/uibase/shells/textsh1.test.ts apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/src/sw/source/uibase/shells/textsh1-commands.ts apps/office/src/sw/source/uibase/shells/textsh1.test.ts apps/office/e2e/writer-viewport.spec.ts
    Result: pass. Verified click, repeated Enter after manual scrolling, Escape without travel, focus restoration, replacement of a bookmarked range and typing at a table bookmark. Also checked Navigator, existing bookmark dialog tests and hyperlink edits. Removed temporary Chrome config.
id_source: "generated"
---
## Summary

Audit Writer dialog focus and scroll during document changes

Trace existing Writer dialogs and document focus in long documents. Correct confirmed upstream mismatches when returning to the editor or applying edits and verify with targeted tests.

## Scope

- In scope: Trace existing Writer dialogs and document focus in long documents. Correct confirmed upstream mismatches when returning to the editor or applying edits and verify with targeted tests.
- Out of scope: unrelated refactors not required for "Audit Writer dialog focus and scroll during document changes".

## Plan

Compare Writer document focus and viewport handling around dialogs with upstream. Reproduce and correct return and caret travel on long documents.

## Verify Steps

Compare pinned Writer sources. Run targeted Chrome dialog and viewport scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T09:16:05.735Z — VERIFY — ok

By: CODER

Note: Passed 41 targeted Writer tests and 7 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T09:16:04.998Z, excerpt_hash=sha256:8641266d9097a3eafbf9576f0decdcc8385deb634731198044043802f0b66e87

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300911-ZXHQXS/blueprint/resolved-snapshot.json
- old_digest: 2394e9efb47999e72a59f5a7126a111de43cbbd2e03a7e89bdf8c2d9e1a77750
- current_digest: 2394e9efb47999e72a59f5a7126a111de43cbbd2e03a7e89bdf8c2d9e1a77750
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300911-ZXHQXS

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300911-ZXHQXS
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

Scope: Writer dialog focus and scrolling on long documents. Pinned sw/source/ui/misc/bookmark.cxx GotoSelectedBookmark and sw/source/core/crsr/crbm.cxx GotoMark request SCROLLWIN even for the same destination without closing the dialog. Compared source without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.ZXHQXS.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.ZXHQXS.config.ts --project writer --workers=1 --timeout=60000 writer-viewport.spec.ts -g "bookmark navigation"
Result: fail before fix. Both the body range and the table insertion point remained outside the viewport after Go to.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.ZXHQXS.config.ts --project writer --workers=1 --timeout=60000 writer-viewport.spec.ts writer-bookmark-dialog.spec.ts -g "bookmark|follows hyperlink formatting"
Command: cd apps/office && npm run test:writer -- textsh1.test.ts WriterBookmarkDialog.test.tsx view-navigation.test.ts --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/src/sw/source/uibase/shells/textsh1-commands.ts apps/office/src/sw/source/uibase/shells/textsh1.test.ts apps/office/e2e/writer-viewport.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/src/sw/source/uibase/shells/textsh1-commands.ts apps/office/src/sw/source/uibase/shells/textsh1.test.ts apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/writer-view.tsx apps/office/src/sw/source/uibase/shells/textsh1-commands.ts apps/office/src/sw/source/uibase/shells/textsh1.test.ts apps/office/e2e/writer-viewport.spec.ts
Result: pass. Verified click, repeated Enter after manual scrolling, Escape without travel, focus restoration, replacement of a bookmarked range and typing at a table bookmark. Also checked Navigator, existing bookmark dialog tests and hyperlink edits. Removed temporary Chrome config.
