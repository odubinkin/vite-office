---
id: "202612291756-QMJ209"
title: "Audit Writer viewport retention during document edits"
result_summary: "Keep Writer on the closest surviving table headline after repagination"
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
  updated_at: "2026-12-29T17:56:33.322Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T18:01:56.854Z"
  updated_by: "CODER"
  note: "Passed 44 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T18:01:57.369Z"
  updated_by: "EVALUATOR"
  note: "Keep Writer on the closest surviving table headline after repagination"
  evaluated_sha: "287981fb1ee5817e6327caf64cb4ea0ccdbeca52"
  blueprint_digest: "963cc408da5a61583e710be8edb2f60723c594c218f077ea71171e345329f3d7"
  evidence_refs:
    - ".agentplane/tasks/202612291756-QMJ209/README.md"
    - ".agentplane/tasks/202612291756-QMJ209/quality/20261229-180157369-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291756-QMJ209/quality/20261229-180157369-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291756-QMJ209/quality/20261229-180157369-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291756-QMJ209/blueprint/resolved-snapshot.json"
    - "287981fb1ee5817e6327caf64cb4ea0ccdbeca52"
  findings:
    - "Passed 44 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "287981fb1ee5817e6327caf64cb4ea0ccdbeca52"
  message: "🐛 QMJ209 code: Keep Writer on the closest surviving table headline after repagination"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct viewport changes in existing Writer editing flows."
  -
    author: "CODER"
    body: "Verified: Passed 44 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T17:56:33.685Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct viewport changes in existing Writer editing flows."
  -
    type: "verify"
    at: "2026-12-29T18:01:56.854Z"
    author: "CODER"
    state: "ok"
    note: "Passed 44 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T18:03:04.067Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 44 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T18:03:04.068Z"
doc_updated_by: "CODER"
description: "Compare Writer scroll handling against upstream and correct remaining unexpected viewport changes in existing editing flows with focused browser evidence."
sections:
  Summary: |-
    Audit Writer viewport retention during document edits

    Compare Writer scroll handling against upstream and correct remaining unexpected viewport changes in existing editing flows with focused browser evidence.
  Scope: |-
    - In scope: Compare Writer scroll handling against upstream and correct remaining unexpected viewport changes in existing editing flows with focused browser evidence.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport retention during document edits".
  Plan: "Compare viewport behavior to pinned Writer, reproduce discrepancies in targeted tests, fix existing document scroll handling, run targeted checks and close."
  Verify Steps: |-
    1. Compare viewport updates to pinned Writer cursor and view sources.
    2. Run targeted Writer tests including a multipage Chrome viewport check.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T18:01:56.854Z — VERIFY — ok

    By: CODER

    Note: Passed 44 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:01:56.214Z, excerpt_hash=sha256:bfda5f92b276494267a13081a50c7c1b5e8057a51ef848218d4fca313c2e5aba

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291756-QMJ209/blueprint/resolved-snapshot.json
    - old_digest: 963cc408da5a61583e710be8edb2f60723c594c218f077ea71171e345329f3d7
    - current_digest: 963cc408da5a61583e710be8edb2f60723c594c218f077ea71171e345329f3d7
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291756-QMJ209

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291756-QMJ209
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
    Command: cd apps/office && npm run test:writer -- native-headline-selection native-table-attribute-headline writer-cursor-reveal --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.QMJ209.config.ts --workers=1 --project=writer writer-table-headlines.spec.ts writer-table-travel.spec.ts --timeout=45000 -g "repeated table headlines edit|headline-adjacent|nearest physical headline|follow heading edits stay|headline arrows retain|Tab retains the physical headline"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-headlines.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-headlines.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-headlines.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx
    Result: pass
    Evidence: Compared pinned frmtool.cxx GetFrameOfModify, crsrsh.cxx UpdateCursor and viewport.cxx CalcPt. Chrome reproduced a jump to page 1 instead of 3 when undo removed the selected repeat. Preserved geometry-based resolution when measurable and used closest physical page when the previous frame was detached. Verified on 390 and 1280 pixel widths with arrow, Tab and history checks. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Writer selection restoration for repeated table headings and regression coverage.
id_source: "generated"
---
## Summary

Audit Writer viewport retention during document edits

Compare Writer scroll handling against upstream and correct remaining unexpected viewport changes in existing editing flows with focused browser evidence.

## Scope

- In scope: Compare Writer scroll handling against upstream and correct remaining unexpected viewport changes in existing editing flows with focused browser evidence.
- Out of scope: unrelated refactors not required for "Audit Writer viewport retention during document edits".

## Plan

Compare viewport behavior to pinned Writer, reproduce discrepancies in targeted tests, fix existing document scroll handling, run targeted checks and close.

## Verify Steps

1. Compare viewport updates to pinned Writer cursor and view sources.
2. Run targeted Writer tests including a multipage Chrome viewport check.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T18:01:56.854Z — VERIFY — ok

By: CODER

Note: Passed 44 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:01:56.214Z, excerpt_hash=sha256:bfda5f92b276494267a13081a50c7c1b5e8057a51ef848218d4fca313c2e5aba

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291756-QMJ209/blueprint/resolved-snapshot.json
- old_digest: 963cc408da5a61583e710be8edb2f60723c594c218f077ea71171e345329f3d7
- current_digest: 963cc408da5a61583e710be8edb2f60723c594c218f077ea71171e345329f3d7
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291756-QMJ209

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291756-QMJ209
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
Command: cd apps/office && npm run test:writer -- native-headline-selection native-table-attribute-headline writer-cursor-reveal --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.QMJ209.config.ts --workers=1 --project=writer writer-table-headlines.spec.ts writer-table-travel.spec.ts --timeout=45000 -g "repeated table headlines edit|headline-adjacent|nearest physical headline|follow heading edits stay|headline arrows retain|Tab retains the physical headline"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-headlines.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-headlines.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-headlines.spec.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx
Result: pass
Evidence: Compared pinned frmtool.cxx GetFrameOfModify, crsrsh.cxx UpdateCursor and viewport.cxx CalcPt. Chrome reproduced a jump to page 1 instead of 3 when undo removed the selected repeat. Preserved geometry-based resolution when measurable and used closest physical page when the previous frame was detached. Verified on 390 and 1280 pixel widths with arrow, Tab and history checks. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Writer selection restoration for repeated table headings and regression coverage.
