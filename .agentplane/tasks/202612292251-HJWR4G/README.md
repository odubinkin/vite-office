---
id: "202612292251-HJWR4G"
title: "Match Writer mouse word selection to pinned cursor boundaries"
result_summary: "Use Writer word boundaries for double clicks and restore the anchor on empty drags"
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
  updated_at: "2026-12-29T22:52:03.173Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T22:55:31.831Z"
  updated_by: "CODER"
  note: "Passed 23 targeted Writer unit tests, 18 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T22:55:32.350Z"
  updated_by: "EVALUATOR"
  note: "Use Writer word boundaries for double clicks and restore the anchor on empty drags"
  evaluated_sha: "fbcb641a388c7789cf9789e4e41253d13012ce56"
  blueprint_digest: "1c072a62e85807448854230d2919163e15382024b95a3bb1c0060cf9ed44b167"
  evidence_refs:
    - ".agentplane/tasks/202612292251-HJWR4G/README.md"
    - ".agentplane/tasks/202612292251-HJWR4G/quality/20261229-225532350-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292251-HJWR4G/quality/20261229-225532350-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292251-HJWR4G/quality/20261229-225532350-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292251-HJWR4G/blueprint/resolved-snapshot.json"
    - "fbcb641a388c7789cf9789e4e41253d13012ce56"
  findings:
    - "Passed 23 targeted Writer unit tests, 18 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "fbcb641a388c7789cf9789e4e41253d13012ce56"
  message: "🐛 HJWR4G code: Use Writer word boundaries for double clicks and restore the anchor on empty drags"
comments:
  -
    author: "CODER"
    body: "Start: Trace Writer word mouse selection and test punctuation, whitespace and drag endpoints."
  -
    author: "CODER"
    body: "Verified: Passed 23 targeted Writer unit tests, 18 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T22:52:03.529Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace Writer word mouse selection and test punctuation, whitespace and drag endpoints."
  -
    type: "verify"
    at: "2026-12-29T22:55:31.831Z"
    author: "CODER"
    state: "ok"
    note: "Passed 23 targeted Writer unit tests, 18 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T22:56:35.995Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 23 targeted Writer unit tests, 18 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T22:56:35.996Z"
doc_updated_by: "CODER"
description: "Audit double click and whole-word dragging in connected Writer body and table cells against pinned selection logic. Correct confirmed mismatches and cover browser and geometry cases."
sections:
  Summary: |-
    Match Writer mouse word selection to pinned cursor boundaries

    Audit double click and whole-word dragging in connected Writer body and table cells against pinned selection logic. Correct confirmed mismatches and cover browser and geometry cases.
  Scope: |-
    - In scope: Audit double click and whole-word dragging in connected Writer body and table cells against pinned selection logic. Correct confirmed mismatches and cover browser and geometry cases.
    - Out of scope: unrelated refactors not required for "Match Writer mouse word selection to pinned cursor boundaries".
  Plan: "Compare Writer double-click and whole-word drag selection with SwCursor::SelectWordWT. Reproduce selection differences in body and table cells, use the existing locale-aware iterator and verify text replacement and click cycles."
  Verify Steps: "Compare pinned selection and word rules. Run targeted Writer geometry and language tests, Chrome repeated-click and table word scenarios, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T22:55:31.831Z — VERIFY — ok

    By: CODER

    Note: Passed 23 targeted Writer unit tests, 18 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:55:31.186Z, excerpt_hash=sha256:58decba77a6d5685dfdf101daa4b3096e9566ed77c26abb0d7dcfff98fb3c9c7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292251-HJWR4G/blueprint/resolved-snapshot.json
    - old_digest: 1c072a62e85807448854230d2919163e15382024b95a3bb1c0060cf9ed44b167
    - current_digest: 1c072a62e85807448854230d2919163e15382024b95a3bb1c0060cf9ed44b167
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292251-HJWR4G

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292251-HJWR4G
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.HJWR4G.config.ts --workers=1 --timeout=45000 writer-repeated-click.spec.ts -g "Writer selects identifier|Writer restores the initial word"
    Result: fail before implementation. Clicking beta selected alpha_beta in body and cell text. Corrected empty paragraph test locator and reproduced selection of word last instead of word.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts writer-table-geometry.test.ts native-text-language.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.HJWR4G.config.ts --workers=1 --timeout=45000 writer-repeated-click.spec.ts writer-table-navigation.spec.ts -g "Writer selects |Writer extends a |Writer scrolls a stationary|Writer restores the initial word|Writer word |Writer modified arrows"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-repeated-click.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-repeated-click.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-repeated-click.spec.ts
    Result: pass
    Evidence: Pinned sw/source/core/crsr/swcrsr.cxx SelectWordWT resolves the hit language and uses backward lookup at paragraph end. sw/source/uibase/wrtsh/select.cxx ExtSelWrd restores the initial word on failed destination selection. Verified English and Hungarian rules, punctuation, whitespace, click cycle, drag reversal, automatic scrolling and replacement.
    Scope: Existing Writer mouse word selection in table cells and body paragraphs. Sentence and paragraph selection unchanged. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Match Writer mouse word selection to pinned cursor boundaries

Audit double click and whole-word dragging in connected Writer body and table cells against pinned selection logic. Correct confirmed mismatches and cover browser and geometry cases.

## Scope

- In scope: Audit double click and whole-word dragging in connected Writer body and table cells against pinned selection logic. Correct confirmed mismatches and cover browser and geometry cases.
- Out of scope: unrelated refactors not required for "Match Writer mouse word selection to pinned cursor boundaries".

## Plan

Compare Writer double-click and whole-word drag selection with SwCursor::SelectWordWT. Reproduce selection differences in body and table cells, use the existing locale-aware iterator and verify text replacement and click cycles.

## Verify Steps

Compare pinned selection and word rules. Run targeted Writer geometry and language tests, Chrome repeated-click and table word scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T22:55:31.831Z — VERIFY — ok

By: CODER

Note: Passed 23 targeted Writer unit tests, 18 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:55:31.186Z, excerpt_hash=sha256:58decba77a6d5685dfdf101daa4b3096e9566ed77c26abb0d7dcfff98fb3c9c7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292251-HJWR4G/blueprint/resolved-snapshot.json
- old_digest: 1c072a62e85807448854230d2919163e15382024b95a3bb1c0060cf9ed44b167
- current_digest: 1c072a62e85807448854230d2919163e15382024b95a3bb1c0060cf9ed44b167
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292251-HJWR4G

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292251-HJWR4G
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.HJWR4G.config.ts --workers=1 --timeout=45000 writer-repeated-click.spec.ts -g "Writer selects identifier|Writer restores the initial word"
Result: fail before implementation. Clicking beta selected alpha_beta in body and cell text. Corrected empty paragraph test locator and reproduced selection of word last instead of word.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts writer-table-geometry.test.ts native-text-language.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.HJWR4G.config.ts --workers=1 --timeout=45000 writer-repeated-click.spec.ts writer-table-navigation.spec.ts -g "Writer selects |Writer extends a |Writer scrolls a stationary|Writer restores the initial word|Writer word |Writer modified arrows"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-repeated-click.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-repeated-click.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-repeated-click.spec.ts
Result: pass
Evidence: Pinned sw/source/core/crsr/swcrsr.cxx SelectWordWT resolves the hit language and uses backward lookup at paragraph end. sw/source/uibase/wrtsh/select.cxx ExtSelWrd restores the initial word on failed destination selection. Verified English and Hungarian rules, punctuation, whitespace, click cycle, drag reversal, automatic scrolling and replacement.
Scope: Existing Writer mouse word selection in table cells and body paragraphs. Sentence and paragraph selection unchanged. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
