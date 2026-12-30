---
id: "202612300004-H9BNQ8"
title: "Audit Writer table cursor travel with selections"
result_summary: "Continue Writer backward word travel across leading whitespace in table cells"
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
  updated_at: "2026-12-30T00:06:48.095Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T00:10:33.965Z"
  updated_by: "CODER"
  note: "Passed 16 Writer geometry unit tests, 12 Chrome table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T00:10:34.484Z"
  updated_by: "EVALUATOR"
  note: "Continue Writer backward word travel across leading whitespace in table cells"
  evaluated_sha: "5ccbc569144052aab6956f8833e329e6ba502b0c"
  blueprint_digest: "554b6f01efbe63d1ebcdd7c518f00fc619c41e1ea5789e30ce2ba63a7be48a3b"
  evidence_refs:
    - ".agentplane/tasks/202612300004-H9BNQ8/README.md"
    - ".agentplane/tasks/202612300004-H9BNQ8/quality/20261230-001034484-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300004-H9BNQ8/quality/20261230-001034484-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300004-H9BNQ8/quality/20261230-001034484-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300004-H9BNQ8/blueprint/resolved-snapshot.json"
    - "5ccbc569144052aab6956f8833e329e6ba502b0c"
  findings:
    - "Passed 16 Writer geometry unit tests, 12 Chrome table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "5ccbc569144052aab6956f8833e329e6ba502b0c"
  message: "🐛 H9BNQ8 code: Continue Writer backward word travel across leading whitespace in table cells"
comments:
  -
    author: "CODER"
    body: "Start: Correct the existing Writer table word travel and verify it against pinned resources."
  -
    author: "CODER"
    body: "Verified: Passed 16 Writer geometry unit tests, 12 Chrome table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T00:06:48.455Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Writer table word travel and verify it against pinned resources."
  -
    type: "verify"
    at: "2026-12-30T00:10:33.965Z"
    author: "CODER"
    state: "ok"
    note: "Passed 16 Writer geometry unit tests, 12 Chrome table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T00:11:39.447Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 16 Writer geometry unit tests, 12 Chrome table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T00:11:39.448Z"
doc_updated_by: "CODER"
description: "Check connected arrow and selection handling for Writer table text against pinned Writer sources. Correct confirmed mismatches, including direction changes and cell boundaries, and cover with targeted tests."
sections:
  Summary: |-
    Audit Writer table cursor travel with selections

    Check connected arrow and selection handling for Writer table text against pinned Writer sources. Correct confirmed mismatches, including direction changes and cell boundaries, and cover with targeted tests.
  Scope: |-
    - In scope: Check connected arrow and selection handling for Writer table text against pinned Writer sources. Correct confirmed mismatches, including direction changes and cell boundaries, and cover with targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Writer table cursor travel with selections".
  Plan: "Trace backward word travel in Writer table selections against PrvWrd_ and GoPrevWordWT. Preserve the no-word result for navigation across cell and paragraph boundaries, keeping deletion independent. Test both Shift selection and plain travel."
  Verify Steps: "Compare pinned wrtsh4.cxx, swcrsr.cxx and break iterator previousWord. Run targeted Writer geometry unit and table navigation Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T00:10:33.965Z — VERIFY — ok

    By: CODER

    Note: Passed 16 Writer geometry unit tests, 12 Chrome table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T00:10:33.317Z, excerpt_hash=sha256:9844bc60b2ea8596f41581e848f0defa8512fd58bc400fcd933b699ce2a2b8fd

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300004-H9BNQ8/blueprint/resolved-snapshot.json
    - old_digest: 554b6f01efbe63d1ebcdd7c518f00fc619c41e1ea5789e30ce2ba63a7be48a3b
    - current_digest: 554b6f01efbe63d1ebcdd7c518f00fc619c41e1ea5789e30ce2ba63a7be48a3b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300004-H9BNQ8

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300004-H9BNQ8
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.H9BNQ8.config.ts --project writer --workers=1 --timeout=45000 writer-table-travel.spec.ts writer-table-navigation.spec.ts -g "leading spaces"
    Result: fail before fix. Both Shift and plain backward travel stayed in the second cell. Passed after fix.
    Command: cd apps/office && npm run test:writer -- writer-geometry --maxWorkers=1 --testTimeout=120000
    Result: split whitespace-only paragraph initially returned the fragment offset 2 instead of paragraph start 0. Passed all 16 after correction.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.H9BNQ8.config.ts --project writer --workers=1 --timeout=45000 writer-table-travel.spec.ts writer-table-navigation.spec.ts -g "word|modified arrows|paragraph arrows|leading spaces"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/e2e/writer-table-travel.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/e2e/writer-table-travel.spec.ts
    Result: pass
    Evidence: Pinned sw/source/uibase/wrtsh/wrtsh4.cxx PrvWrd_ continues after a failed GoPrevWord while PrvWrdForDelete stops at paragraph start. sw/source/core/crsr/swcrsr.cxx GoPrevWordWT rejects negative offsets from breakiteratorImpl.cxx and breakiterator_unicode.cxx previousWord. Real ODT tests verify the exact insertion position and selected boxes.
    Scope: Existing Writer word travel and selection. Temporary local Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Writer table cursor travel with selections

Check connected arrow and selection handling for Writer table text against pinned Writer sources. Correct confirmed mismatches, including direction changes and cell boundaries, and cover with targeted tests.

## Scope

- In scope: Check connected arrow and selection handling for Writer table text against pinned Writer sources. Correct confirmed mismatches, including direction changes and cell boundaries, and cover with targeted tests.
- Out of scope: unrelated refactors not required for "Audit Writer table cursor travel with selections".

## Plan

Trace backward word travel in Writer table selections against PrvWrd_ and GoPrevWordWT. Preserve the no-word result for navigation across cell and paragraph boundaries, keeping deletion independent. Test both Shift selection and plain travel.

## Verify Steps

Compare pinned wrtsh4.cxx, swcrsr.cxx and break iterator previousWord. Run targeted Writer geometry unit and table navigation Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T00:10:33.965Z — VERIFY — ok

By: CODER

Note: Passed 16 Writer geometry unit tests, 12 Chrome table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T00:10:33.317Z, excerpt_hash=sha256:9844bc60b2ea8596f41581e848f0defa8512fd58bc400fcd933b699ce2a2b8fd

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300004-H9BNQ8/blueprint/resolved-snapshot.json
- old_digest: 554b6f01efbe63d1ebcdd7c518f00fc619c41e1ea5789e30ce2ba63a7be48a3b
- current_digest: 554b6f01efbe63d1ebcdd7c518f00fc619c41e1ea5789e30ce2ba63a7be48a3b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300004-H9BNQ8

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300004-H9BNQ8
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.H9BNQ8.config.ts --project writer --workers=1 --timeout=45000 writer-table-travel.spec.ts writer-table-navigation.spec.ts -g "leading spaces"
Result: fail before fix. Both Shift and plain backward travel stayed in the second cell. Passed after fix.
Command: cd apps/office && npm run test:writer -- writer-geometry --maxWorkers=1 --testTimeout=120000
Result: split whitespace-only paragraph initially returned the fragment offset 2 instead of paragraph start 0. Passed all 16 after correction.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.H9BNQ8.config.ts --project writer --workers=1 --timeout=45000 writer-table-travel.spec.ts writer-table-navigation.spec.ts -g "word|modified arrows|paragraph arrows|leading spaces"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/e2e/writer-table-travel.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/e2e/writer-table-travel.spec.ts
Result: pass
Evidence: Pinned sw/source/uibase/wrtsh/wrtsh4.cxx PrvWrd_ continues after a failed GoPrevWord while PrvWrdForDelete stops at paragraph start. sw/source/core/crsr/swcrsr.cxx GoPrevWordWT rejects negative offsets from breakiteratorImpl.cxx and breakiterator_unicode.cxx previousWord. Real ODT tests verify the exact insertion position and selected boxes.
Scope: Existing Writer word travel and selection. Temporary local Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
