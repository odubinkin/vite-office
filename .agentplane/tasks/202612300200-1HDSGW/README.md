---
id: "202612300200-1HDSGW"
title: "Audit Writer Tab travel and row insertion around merged table cells"
result_summary: "Restore Writer merged cell traversal position through undo and redo"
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
  updated_at: "2026-12-30T02:00:36.804Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T02:04:37.851Z"
  updated_by: "CODER"
  note: "Passed 67 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T02:04:38.372Z"
  updated_by: "EVALUATOR"
  note: "Restore Writer merged cell traversal position through undo and redo"
  evaluated_sha: "a0c22faf6f570d66420cece9b39379df9ff222d1"
  blueprint_digest: "e8c2a3c60986619153c25667613a2be8d68192742d2ec6f5a5d0ea88db81bf15"
  evidence_refs:
    - ".agentplane/tasks/202612300200-1HDSGW/README.md"
    - ".agentplane/tasks/202612300200-1HDSGW/quality/20261230-020438372-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300200-1HDSGW/quality/20261230-020438372-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300200-1HDSGW/quality/20261230-020438372-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300200-1HDSGW/blueprint/resolved-snapshot.json"
    - "a0c22faf6f570d66420cece9b39379df9ff222d1"
  findings:
    - "Passed 67 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "a0c22faf6f570d66420cece9b39379df9ff222d1"
  message: "🐛 1HDSGW code: Restore Writer merged cell traversal position through undo and redo"
comments:
  -
    author: "CODER"
    body: "Start: Audit Writer Tab and Shift Tab across merged and protected cells and row boundaries."
  -
    author: "CODER"
    body: "Verified: Passed 67 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T02:00:37.163Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit Writer Tab and Shift Tab across merged and protected cells and row boundaries."
  -
    type: "verify"
    at: "2026-12-30T02:04:37.851Z"
    author: "CODER"
    state: "ok"
    note: "Passed 67 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T02:05:45.636Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 67 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T02:05:45.636Z"
doc_updated_by: "CODER"
description: "Compare connected Writer Tab and Shift Tab across merged cells and row boundaries to upstream. Fix verified traversal or insertion errors without adding commands."
sections:
  Summary: |-
    Audit Writer Tab travel and row insertion around merged table cells

    Compare connected Writer Tab and Shift Tab across merged cells and row boundaries to upstream. Fix verified traversal or insertion errors without adding commands.
  Scope: |-
    - In scope: Compare connected Writer Tab and Shift Tab across merged cells and row boundaries to upstream. Fix verified traversal or insertion errors without adding commands.
    - Out of scope: unrelated refactors not required for "Audit Writer Tab travel and row insertion around merged table cells".
  Plan: "Trace Writer edit-window Tab through shell, cell traversal and row append. Exercise merged and protected boundary cases, fix confirmed mismatches and guard ordinary traversal and history."
  Verify Steps: "Compare pinned Writer table and cursor sources. Run targeted Writer table tests and Chrome navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T02:04:37.851Z — VERIFY — ok

    By: CODER

    Note: Passed 67 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:04:37.201Z, excerpt_hash=sha256:8f20dcedf5c91c84ef60bb8382d8b5091a93ab652cb29e9894d56fca72b8dad3

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300200-1HDSGW/blueprint/resolved-snapshot.json
    - old_digest: e8c2a3c60986619153c25667613a2be8d68192742d2ec6f5a5d0ea88db81bf15
    - current_digest: e8c2a3c60986619153c25667613a2be8d68192742d2ec6f5a5d0ea88db81bf15
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300200-1HDSGW

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300200-1HDSGW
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.1HDSGW.config.ts --project writer --workers=1 --timeout=35000 writer-table-travel.spec.ts -g "final covered"
    Command: cd apps/office && npm run test:writer -- native-table-traversal -t "final covered" --maxWorkers=1 --testTimeout=120000
    Result: fail before fix. Tab after undo entered Left1 and left two rows instead of inserting a third row.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.1HDSGW.config.ts --project writer --workers=1 --timeout=35000 writer-table-travel.spec.ts -g "final covered|Tab traverses|Tab and Shift Tab|Writer Tab|after Tab|resume the covered|paragraph arrows skip a covered"
    Command: cd apps/office && npm run test:writer -- native-table-traversal native-table-shell-owner native-insert-table-history native-table-selection-ownership undobj.test --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts
    Result: pass
    Evidence: Pinned swcrsr.hxx GetCursorRowSpanOffset, swcrsr.cxx cursor copy and GoPrevNextCell, trvltbl.cxx GoNextCell, edtwin.cxx NextCell and PrevCell. Preserve the logical continuation with the saved cursor so restored traversal resolves the correct row behind the visible master. Chrome verified Tab, Shift Tab, undo and typing in the newly reinserted row. Unit checks also verify redo clears the offset outside the merge.
    Scope: existing Writer cursor state and history. Inferred undo behavior from the native cursor and travel semantics. No live desktop LibreOffice execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Writer Tab travel and row insertion around merged table cells

Compare connected Writer Tab and Shift Tab across merged cells and row boundaries to upstream. Fix verified traversal or insertion errors without adding commands.

## Scope

- In scope: Compare connected Writer Tab and Shift Tab across merged cells and row boundaries to upstream. Fix verified traversal or insertion errors without adding commands.
- Out of scope: unrelated refactors not required for "Audit Writer Tab travel and row insertion around merged table cells".

## Plan

Trace Writer edit-window Tab through shell, cell traversal and row append. Exercise merged and protected boundary cases, fix confirmed mismatches and guard ordinary traversal and history.

## Verify Steps

Compare pinned Writer table and cursor sources. Run targeted Writer table tests and Chrome navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T02:04:37.851Z — VERIFY — ok

By: CODER

Note: Passed 67 targeted Writer tests, 11 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:04:37.201Z, excerpt_hash=sha256:8f20dcedf5c91c84ef60bb8382d8b5091a93ab652cb29e9894d56fca72b8dad3

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300200-1HDSGW/blueprint/resolved-snapshot.json
- old_digest: e8c2a3c60986619153c25667613a2be8d68192742d2ec6f5a5d0ea88db81bf15
- current_digest: e8c2a3c60986619153c25667613a2be8d68192742d2ec6f5a5d0ea88db81bf15
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300200-1HDSGW

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300200-1HDSGW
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.1HDSGW.config.ts --project writer --workers=1 --timeout=35000 writer-table-travel.spec.ts -g "final covered"
Command: cd apps/office && npm run test:writer -- native-table-traversal -t "final covered" --maxWorkers=1 --testTimeout=120000
Result: fail before fix. Tab after undo entered Left1 and left two rows instead of inserting a third row.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.1HDSGW.config.ts --project writer --workers=1 --timeout=35000 writer-table-travel.spec.ts -g "final covered|Tab traverses|Tab and Shift Tab|Writer Tab|after Tab|resume the covered|paragraph arrows skip a covered"
Command: cd apps/office && npm run test:writer -- native-table-traversal native-table-shell-owner native-insert-table-history native-table-selection-ownership undobj.test --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts apps/office/e2e/writer-table-travel.spec.ts
Result: pass
Evidence: Pinned swcrsr.hxx GetCursorRowSpanOffset, swcrsr.cxx cursor copy and GoPrevNextCell, trvltbl.cxx GoNextCell, edtwin.cxx NextCell and PrevCell. Preserve the logical continuation with the saved cursor so restored traversal resolves the correct row behind the visible master. Chrome verified Tab, Shift Tab, undo and typing in the newly reinserted row. Unit checks also verify redo clears the offset outside the merge.
Scope: existing Writer cursor state and history. Inferred undo behavior from the native cursor and travel semantics. No live desktop LibreOffice execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
