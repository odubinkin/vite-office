---
id: "202611290952-PQKHR6"
title: "Connect Calc conditional-format overlap routing and typed presets"
result_summary: "Connected original conditional-format overlap routing and typed preset slots in Calc."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "conditional-format"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T09:52:49.623Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T10:01:19.375Z"
  updated_by: "CODER"
  note: "66 Calc tests passed in 10 affected files with one worker. Final overlap and typed preset regressions passed again. Office types, scoped formatting, ESLint and JSDoc, dependencies, file sizes, routing, Calc inventory and provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T10:01:21.456Z"
  updated_by: "EVALUATOR"
  note: "Conditional format overlap routing and native signed preset dispatch match the approved scope."
  evaluated_sha: "f09524dce2c094e04c3428debd7a11af3b8ad3cf"
  blueprint_digest: "ee763250eb5964db140f2edf4ede2d51a3d1d7f2ea92527af13e67a46ce3c3b2"
  evidence_refs:
    - ".agentplane/tasks/202611290952-PQKHR6/README.md"
    - ".agentplane/tasks/202611290952-PQKHR6/quality/20261129-100121456-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290952-PQKHR6/quality/20261129-100121456-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290952-PQKHR6/quality/20261129-100121456-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290952-PQKHR6/blueprint/resolved-snapshot.json"
    - "66 affected tests in 10 files, two final regressions and seven scoped provenance owners"
  findings:
    - "The tdf164722 port, exact matches, overlap choices, signed preset rules and history passed. CALC-920 and CALC-921 record preserved upstream response quirks."
commit:
  hash: "f09524dce2c094e04c3428debd7a11af3b8ad3cf"
  message: "🧩 PQKHR6 code: port conditional format overlap and presets"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: Calc conditional format overlaps and native signed presets passed 66 focused tests, final regressions and static checks."
events:
  -
    type: "status"
    at: "2026-11-29T09:52:59.530Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-29T10:01:19.375Z"
    author: "CODER"
    state: "ok"
    note: "66 Calc tests passed in 10 affected files with one worker. Final overlap and typed preset regressions passed again. Office types, scoped formatting, ESLint and JSDoc, dependencies, file sizes, routing, Calc inventory and provenance passed."
  -
    type: "status"
    at: "2026-11-29T10:03:16.955Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc conditional format overlaps and native signed presets passed 66 focused tests, final regressions and static checks."
doc_version: 3
doc_updated_at: "2026-11-29T10:03:16.957Z"
doc_updated_by: "CODER"
description: "Port ScCellShell conditional-format range discovery, overlap question and direct parameterized rule application with native tables."
sections:
  Summary: |-
    Connect Calc conditional-format overlap routing and typed presets

    Port ScCellShell conditional-format range discovery, overlap question and direct parameterized rule application with native tables.
  Scope: "Conditional-format selection and overlap routing, original Yes/No question, parameterized Color Scale, Data Bar and Icon Set UNO dispatch with native themes, integration into current sheet dialogs and document history, focused tests and parity registry. Record any newly found source quirks."
  Plan: "Port ScCellShell selection and preset tables, use the live conditional-format descriptor and document replacement history, wire the native question and manager, and adapt upstream tests. Preserve the existing direct menu resource."
  Verify Steps: "Verify exact matching range, overlapping single and multiple existing formats, No accepting a new overlapping range, dismissal, tdf164722 after Undo, and signed native preset arguments and rule data. Run affected conditional-format, workbench, ODS and core tests with one worker, Office typecheck, scoped ESLint Prettier and JSDoc, dependency and file size checks, policy routing and Calc inventory and provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T10:01:19.375Z — VERIFY — ok

    By: CODER

    Note: 66 Calc tests passed in 10 affected files with one worker. Final overlap and typed preset regressions passed again. Office types, scoped formatting, ESLint and JSDoc, dependencies, file sizes, routing, Calc inventory and provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T10:00:59.933Z, excerpt_hash=sha256:a8631fac3b1e0706ddc2ee95a988c5ed2b489e0910e16e007a05fd07b94e12ef

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290952-PQKHR6/blueprint/resolved-snapshot.json
    - old_digest: ee763250eb5964db140f2edf4ede2d51a3d1d7f2ea92527af13e67a46ce3c3b2
    - current_digest: ee763250eb5964db140f2edf4ede2d51a3d1d7f2ea92527af13e67a46ce3c3b2
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290952-PQKHR6

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290952-PQKHR6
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
    Calc resolves live rule groups using the active cell's original conditional keys. An exact selection opens that format directly. When the active cell has formatting but its selection differs, Yes opens the existing rule or the manager for multiple groups, and No stages a new rule for the current selection. The original Undo operation removes the rule's live indices so reopening a Color Scale behaves as tested in tdf164722.

    The three parameterized UNO slots accept the signed IconSet property and use the original preset tables, threshold construction, and conditional format replacement history. The pinned toolbar XML keeps its direct dialog commands. CALC-920 records the original empty replacement for unknown scale/bar themes and CALC-921 records the non-Yes overlap response. The tests cover the adapted source regression, exact selection, both overlap branches, dismissal, signed limits, Undo and ODS.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-conditional-format,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-data-bars,ods-icon-sets,ods-statistical-conditions,ods-legacy-conditions}.test.ts src/sc/source/core/data/{fillinfo,conditio.entry,conditional-copy}.test.ts src/sc/source/filter/oox/condformatbuffer.colorscale.test.ts
      Result: pass. Evidence: 66 tests in 10 files. Scope: original browser workflows, copy and conditional rules, ODS and XLSX readers. The overlap and typed preset tests were also rerun after the accessible description ID and theme index lookup refinements.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped ESLint, Prettier, JSDoc, provenance and semantics, git diff --check.
      Result: pass. Evidence: 8 authored sources passed scoped JSDoc, 7 runtime owners passed provenance, and Calc inventory reported zero semantic violations.
id_source: "generated"
---
## Summary

Connect Calc conditional-format overlap routing and typed presets

Port ScCellShell conditional-format range discovery, overlap question and direct parameterized rule application with native tables.

## Scope

Conditional-format selection and overlap routing, original Yes/No question, parameterized Color Scale, Data Bar and Icon Set UNO dispatch with native themes, integration into current sheet dialogs and document history, focused tests and parity registry. Record any newly found source quirks.

## Plan

Port ScCellShell selection and preset tables, use the live conditional-format descriptor and document replacement history, wire the native question and manager, and adapt upstream tests. Preserve the existing direct menu resource.

## Verify Steps

Verify exact matching range, overlapping single and multiple existing formats, No accepting a new overlapping range, dismissal, tdf164722 after Undo, and signed native preset arguments and rule data. Run affected conditional-format, workbench, ODS and core tests with one worker, Office typecheck, scoped ESLint Prettier and JSDoc, dependency and file size checks, policy routing and Calc inventory and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T10:01:19.375Z — VERIFY — ok

By: CODER

Note: 66 Calc tests passed in 10 affected files with one worker. Final overlap and typed preset regressions passed again. Office types, scoped formatting, ESLint and JSDoc, dependencies, file sizes, routing, Calc inventory and provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T10:00:59.933Z, excerpt_hash=sha256:a8631fac3b1e0706ddc2ee95a988c5ed2b489e0910e16e007a05fd07b94e12ef

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290952-PQKHR6/blueprint/resolved-snapshot.json
- old_digest: ee763250eb5964db140f2edf4ede2d51a3d1d7f2ea92527af13e67a46ce3c3b2
- current_digest: ee763250eb5964db140f2edf4ede2d51a3d1d7f2ea92527af13e67a46ce3c3b2
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290952-PQKHR6

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290952-PQKHR6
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

Calc resolves live rule groups using the active cell's original conditional keys. An exact selection opens that format directly. When the active cell has formatting but its selection differs, Yes opens the existing rule or the manager for multiple groups, and No stages a new rule for the current selection. The original Undo operation removes the rule's live indices so reopening a Color Scale behaves as tested in tdf164722.

The three parameterized UNO slots accept the signed IconSet property and use the original preset tables, threshold construction, and conditional format replacement history. The pinned toolbar XML keeps its direct dialog commands. CALC-920 records the original empty replacement for unknown scale/bar themes and CALC-921 records the non-Yes overlap response. The tests cover the adapted source regression, exact selection, both overlap branches, dismissal, signed limits, Undo and ODS.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-conditional-format,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-data-bars,ods-icon-sets,ods-statistical-conditions,ods-legacy-conditions}.test.ts src/sc/source/core/data/{fillinfo,conditio.entry,conditional-copy}.test.ts src/sc/source/filter/oox/condformatbuffer.colorscale.test.ts
  Result: pass. Evidence: 66 tests in 10 files. Scope: original browser workflows, copy and conditional rules, ODS and XLSX readers. The overlap and typed preset tests were also rerun after the accessible description ID and theme index lookup refinements.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped ESLint, Prettier, JSDoc, provenance and semantics, git diff --check.
  Result: pass. Evidence: 8 authored sources passed scoped JSDoc, 7 runtime owners passed provenance, and Calc inventory reported zero semantic violations.
