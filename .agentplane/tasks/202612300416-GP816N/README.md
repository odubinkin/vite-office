---
id: "202612300416-GP816N"
title: "Align Writer table edit viewport and cursor restoration"
result_summary: "Reveal the Writer table cursor after cell protection changes and history"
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
  updated_at: "2026-12-30T04:16:58.378Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T04:20:38.312Z"
  updated_by: "CODER"
  note: "Passed 7 targeted Chrome scenarios, 22 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T04:20:38.837Z"
  updated_by: "EVALUATOR"
  note: "Reveal the Writer table cursor after cell protection changes and history"
  evaluated_sha: "ea495ff20bccf8d518475b79915663a595c6ab0f"
  blueprint_digest: "22101667ff88e7992296b68744b608f750a6e1e67f5ae95fd2fea8850de6c48f"
  evidence_refs:
    - ".agentplane/tasks/202612300416-GP816N/README.md"
    - ".agentplane/tasks/202612300416-GP816N/quality/20261230-042038837-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300416-GP816N/quality/20261230-042038837-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300416-GP816N/quality/20261230-042038837-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300416-GP816N/blueprint/resolved-snapshot.json"
    - "ea495ff20bccf8d518475b79915663a595c6ab0f"
  findings:
    - "Passed 7 targeted Chrome scenarios, 22 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "ea495ff20bccf8d518475b79915663a595c6ab0f"
  message: "🐛 GP816N code: Reveal the Writer table cursor after cell protection changes and history"
comments:
  -
    author: "CODER"
    body: "Start: Check Writer table editing, viewport and history."
  -
    author: "CODER"
    body: "Verified: Passed 7 targeted Chrome scenarios, 22 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T04:16:58.748Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer table editing, viewport and history."
  -
    type: "verify"
    at: "2026-12-30T04:20:38.312Z"
    author: "CODER"
    state: "ok"
    note: "Passed 7 targeted Chrome scenarios, 22 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T04:21:44.699Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 7 targeted Chrome scenarios, 22 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T04:21:44.699Z"
doc_updated_by: "CODER"
description: "Audit connected Writer table editing and history actions below the first viewport for cursor and scroll jumps. Repair confirmed discrepancies and cover with targeted checks."
sections:
  Summary: |-
    Align Writer table edit viewport and cursor restoration

    Audit connected Writer table editing and history actions below the first viewport for cursor and scroll jumps. Repair confirmed discrepancies and cover with targeted checks.
  Scope: |-
    - In scope: Audit connected Writer table editing and history actions below the first viewport for cursor and scroll jumps. Repair confirmed discrepancies and cover with targeted checks.
    - Out of scope: unrelated refactors not required for "Align Writer table edit viewport and cursor restoration".
  Plan: "Trace Writer table edit and history viewport and cursor changes below the first screen. Reproduce and repair discrepancies and cover boundary movements."
  Verify Steps: "Compare pinned Writer sources. Run targeted Writer table tests and Chrome editing scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T04:20:38.312Z — VERIFY — ok

    By: CODER

    Note: Passed 7 targeted Chrome scenarios, 22 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:20:37.663Z, excerpt_hash=sha256:cadc2a53daf9d02fb6d46c68dcdd1c1f7ad95584887cf8919bb5282477a77d2a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300416-GP816N/blueprint/resolved-snapshot.json
    - old_digest: 22101667ff88e7992296b68744b608f750a6e1e67f5ae95fd2fea8850de6c48f
    - current_digest: 22101667ff88e7992296b68744b608f750a6e1e67f5ae95fd2fea8850de6c48f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300416-GP816N

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300416-GP816N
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.GP816N.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts -g "stationary table caret"
    Result: fail before fix. After scrolling away from the protected cell, Unprotect Cells, Undo and Redo left the active paragraph outside the viewport.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.GP816N.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts writer-native-table-tab.spec.ts -g "stationary table caret|protected comment|restores Add to List|table metric viewport|structural table edits with Insert Rows Below"
    Command: cd apps/office && npm run test:writer -- native-table-properties.test native-merge-cells.test native-row-height-owner-history.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/wrtsh/native-table-properties.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/wrtsh/native-table-properties.test.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/wrtsh/native-table-properties.test.ts
    Result: pass. 7 Chrome scenarios and 22 targeted Writer tests.
    Evidence: Pinned sw/source/core/frmedt/fetab.cxx ProtectCells and UnProtectCells end with EndAllActionAndCall. crsrsh.cxx EndAction requests SCROLLWIN for non-idle actions and UpdateCursor makes the selection visible. Verified later-page unprotect and history through subsequent typing, selection protection, unchanged Navigator reveal revision, failed requests and neighboring structural and metric commands.
    Scope: Active table cell protection and history. Named Navigator commands keep existing scroll behavior. Compared pinned sources without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Writer table edit viewport and cursor restoration

Audit connected Writer table editing and history actions below the first viewport for cursor and scroll jumps. Repair confirmed discrepancies and cover with targeted checks.

## Scope

- In scope: Audit connected Writer table editing and history actions below the first viewport for cursor and scroll jumps. Repair confirmed discrepancies and cover with targeted checks.
- Out of scope: unrelated refactors not required for "Align Writer table edit viewport and cursor restoration".

## Plan

Trace Writer table edit and history viewport and cursor changes below the first screen. Reproduce and repair discrepancies and cover boundary movements.

## Verify Steps

Compare pinned Writer sources. Run targeted Writer table tests and Chrome editing scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T04:20:38.312Z — VERIFY — ok

By: CODER

Note: Passed 7 targeted Chrome scenarios, 22 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:20:37.663Z, excerpt_hash=sha256:cadc2a53daf9d02fb6d46c68dcdd1c1f7ad95584887cf8919bb5282477a77d2a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300416-GP816N/blueprint/resolved-snapshot.json
- old_digest: 22101667ff88e7992296b68744b608f750a6e1e67f5ae95fd2fea8850de6c48f
- current_digest: 22101667ff88e7992296b68744b608f750a6e1e67f5ae95fd2fea8850de6c48f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300416-GP816N

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300416-GP816N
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.GP816N.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts -g "stationary table caret"
Result: fail before fix. After scrolling away from the protected cell, Unprotect Cells, Undo and Redo left the active paragraph outside the viewport.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.GP816N.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts writer-native-table-tab.spec.ts -g "stationary table caret|protected comment|restores Add to List|table metric viewport|structural table edits with Insert Rows Below"
Command: cd apps/office && npm run test:writer -- native-table-properties.test native-merge-cells.test native-row-height-owner-history.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/wrtsh/native-table-properties.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/wrtsh/native-table-properties.test.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/wrtsh/native-table-properties.test.ts
Result: pass. 7 Chrome scenarios and 22 targeted Writer tests.
Evidence: Pinned sw/source/core/frmedt/fetab.cxx ProtectCells and UnProtectCells end with EndAllActionAndCall. crsrsh.cxx EndAction requests SCROLLWIN for non-idle actions and UpdateCursor makes the selection visible. Verified later-page unprotect and history through subsequent typing, selection protection, unchanged Navigator reveal revision, failed requests and neighboring structural and metric commands.
Scope: Active table cell protection and history. Named Navigator commands keep existing scroll behavior. Compared pinned sources without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
