---
id: "202612300012-KGQNDP"
title: "Align Writer forward word commands in table cells"
result_summary: "Preserve Writer word deletion and release selections at internal cell edges"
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
  updated_at: "2026-12-30T00:13:15.287Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T00:16:22.512Z"
  updated_by: "CODER"
  note: "Passed 45 Writer geometry and cell editing tests, 14 Chrome table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T00:16:23.030Z"
  updated_by: "EVALUATOR"
  note: "Preserve Writer word deletion and release selections at internal cell edges"
  evaluated_sha: "e15becefb9452efecf7805f0cd5d4f76badf00d7"
  blueprint_digest: "6ab96e0c6d00ef3654dbc877f3549070c5d96a7bdc37beea690a64e34b9af091"
  evidence_refs:
    - ".agentplane/tasks/202612300012-KGQNDP/README.md"
    - ".agentplane/tasks/202612300012-KGQNDP/quality/20261230-001623030-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300012-KGQNDP/quality/20261230-001623030-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300012-KGQNDP/quality/20261230-001623030-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300012-KGQNDP/blueprint/resolved-snapshot.json"
    - "e15becefb9452efecf7805f0cd5d4f76badf00d7"
  findings:
    - "Passed 45 Writer geometry and cell editing tests, 14 Chrome table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "e15becefb9452efecf7805f0cd5d4f76badf00d7"
  message: "🐛 KGQNDP code: Preserve Writer word deletion and release selections at internal cell edges"
comments:
  -
    author: "CODER"
    body: "Start: Correct the existing Writer table word commands and verify it against pinned resources."
  -
    author: "CODER"
    body: "Verified: Passed 45 Writer geometry and cell editing tests, 14 Chrome table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T00:13:15.669Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Writer table word commands and verify it against pinned resources."
  -
    type: "verify"
    at: "2026-12-30T00:16:22.512Z"
    author: "CODER"
    state: "ok"
    note: "Passed 45 Writer geometry and cell editing tests, 14 Chrome table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T00:17:28.523Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 45 Writer geometry and cell editing tests, 14 Chrome table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T00:17:28.523Z"
doc_updated_by: "CODER"
description: "Compare existing forward word navigation, selection and deletion with pinned Writer. Correct confirmed boundary mismatches, verify real edits and undo in Writer tables."
sections:
  Summary: |-
    Align Writer forward word commands in table cells

    Compare existing forward word navigation, selection and deletion with pinned Writer. Correct confirmed boundary mismatches, verify real edits and undo in Writer tables.
  Scope: |-
    - In scope: Compare existing forward word navigation, selection and deletion with pinned Writer. Correct confirmed boundary mismatches, verify real edits and undo in Writer tables.
    - Out of scope: unrelated refactors not required for "Align Writer forward word commands in table cells".
  Plan: "Trace word travel and forward deletion through Writer table edges and whitespace. Preserve completed motion when a cell boundary blocks deletion and clear stale selections at internal boundaries. Test editing, adjacent text and undo."
  Verify Steps: "Compare pinned delete.cxx, wrtsh4.cxx, crsrsh.cxx and eddel.cxx. Run targeted Writer word and native table editing unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T00:16:22.512Z — VERIFY — ok

    By: CODER

    Note: Passed 45 Writer geometry and cell editing tests, 14 Chrome table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T00:16:21.861Z, excerpt_hash=sha256:c9b90799a8a3ed7d645b9bb954a91210577113e498b9ee12305eb760ac3c1760

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300012-KGQNDP/blueprint/resolved-snapshot.json
    - old_digest: 6ab96e0c6d00ef3654dbc877f3549070c5d96a7bdc37beea690a64e34b9af091
    - current_digest: 6ab96e0c6d00ef3654dbc877f3549070c5d96a7bdc37beea690a64e34b9af091
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300012-KGQNDP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300012-KGQNDP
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.KGQNDP.config.ts --project writer --workers=1 --timeout=45000 writer-table-travel.spec.ts writer-table-navigation.spec.ts -g "word deletion at a cell edge"
    Result: failed before fix. Forward deletion left both trailing nonbreaking spaces and a blocked command retained its mark. Both passed after correction.
    Command: cd apps/office && npm run test:writer -- writer-geometry native-table-editing --maxWorkers=1 --testTimeout=120000
    Result: passed 45 tests after aligning document-edge assertions with MakeTableNode inserting after the body paragraph.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.KGQNDP.config.ts --project writer --workers=1 --timeout=45000 writer-table-travel.spec.ts writer-table-navigation.spec.ts -g "word|modified arrows|paragraph arrows|leading spaces"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/docvw/edtwin.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/docvw/edtwin.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/docvw/edtwin.ts
    Result: pass
    Evidence: Pinned sw/source/uibase/wrtsh/delete.cxx DelNxtWord and DelPrvWord enter standard mode outside document limits per core/crsr/crsrsh.cxx. NxtWrdForDelete in wrtsh4.cxx advances twice at a word end before trailing spaces. core/edit/eddel.cxx DeleteSel bounds deletion by box. Chrome tests cover forward word travel and selection, exact whitespace, undo, following insertion and neighboring text.
    Scope: Existing Writer table word commands. Temporary local Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Writer forward word commands in table cells

Compare existing forward word navigation, selection and deletion with pinned Writer. Correct confirmed boundary mismatches, verify real edits and undo in Writer tables.

## Scope

- In scope: Compare existing forward word navigation, selection and deletion with pinned Writer. Correct confirmed boundary mismatches, verify real edits and undo in Writer tables.
- Out of scope: unrelated refactors not required for "Align Writer forward word commands in table cells".

## Plan

Trace word travel and forward deletion through Writer table edges and whitespace. Preserve completed motion when a cell boundary blocks deletion and clear stale selections at internal boundaries. Test editing, adjacent text and undo.

## Verify Steps

Compare pinned delete.cxx, wrtsh4.cxx, crsrsh.cxx and eddel.cxx. Run targeted Writer word and native table editing unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T00:16:22.512Z — VERIFY — ok

By: CODER

Note: Passed 45 Writer geometry and cell editing tests, 14 Chrome table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T00:16:21.861Z, excerpt_hash=sha256:c9b90799a8a3ed7d645b9bb954a91210577113e498b9ee12305eb760ac3c1760

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300012-KGQNDP/blueprint/resolved-snapshot.json
- old_digest: 6ab96e0c6d00ef3654dbc877f3549070c5d96a7bdc37beea690a64e34b9af091
- current_digest: 6ab96e0c6d00ef3654dbc877f3549070c5d96a7bdc37beea690a64e34b9af091
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300012-KGQNDP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300012-KGQNDP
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.KGQNDP.config.ts --project writer --workers=1 --timeout=45000 writer-table-travel.spec.ts writer-table-navigation.spec.ts -g "word deletion at a cell edge"
Result: failed before fix. Forward deletion left both trailing nonbreaking spaces and a blocked command retained its mark. Both passed after correction.
Command: cd apps/office && npm run test:writer -- writer-geometry native-table-editing --maxWorkers=1 --testTimeout=120000
Result: passed 45 tests after aligning document-edge assertions with MakeTableNode inserting after the body paragraph.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.KGQNDP.config.ts --project writer --workers=1 --timeout=45000 writer-table-travel.spec.ts writer-table-navigation.spec.ts -g "word|modified arrows|paragraph arrows|leading spaces"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/docvw/edtwin.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/docvw/edtwin.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/docvw/edtwin.ts
Result: pass
Evidence: Pinned sw/source/uibase/wrtsh/delete.cxx DelNxtWord and DelPrvWord enter standard mode outside document limits per core/crsr/crsrsh.cxx. NxtWrdForDelete in wrtsh4.cxx advances twice at a word end before trailing spaces. core/edit/eddel.cxx DeleteSel bounds deletion by box. Chrome tests cover forward word travel and selection, exact whitespace, undo, following insertion and neighboring text.
Scope: Existing Writer table word commands. Temporary local Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
