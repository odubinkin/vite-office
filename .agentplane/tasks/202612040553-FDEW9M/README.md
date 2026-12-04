---
id: "202612040553-FDEW9M"
title: "Connect the native Calc Sort dialog and worksheet sort options"
result_summary: "100 tests in 11 affected suites, 71 provenance markers and static checks passed."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "sort"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T05:54:05.467Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T06:15:50.848Z"
  updated_by: "CODER"
  note: "100 focused Calc scenarios passed in 11 suites. Scoped lint, format and JSDoc, TypeScript, resources, dependencies, file size, whitespace and 71 provenance markers passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T06:16:02.526Z"
  updated_by: "EVALUATOR"
  note: "Original Sort dialog, typed request and represented worksheet output match the approved task."
  evaluated_sha: "340dac96249e621b570a932a642b9c4d8437f9a9"
  blueprint_digest: "127328c980a7c42f54f85235f8adff67f83d7fdcf3444d990e35365403b8238a"
  evidence_refs:
    - ".agentplane/tasks/202612040553-FDEW9M/README.md"
    - ".agentplane/tasks/202612040553-FDEW9M/quality/20261204-061602526-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040553-FDEW9M/quality/20261204-061602526-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040553-FDEW9M/quality/20261204-061602526-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040553-FDEW9M/blueprint/resolved-snapshot.json"
    - "output/calc-next/sort-dialog-final-tests.log"
    - "output/calc-next/sort-dialog-provenance.log"
  findings:
    - "All 100 final scenarios passed, including native natural sort, destination history, collation and repaired baseline clipboard matrix and note paths."
commit:
  hash: "340dac96249e621b570a932a642b9c4d8437f9a9"
  message: "✨ FDEW9M calc: connect native Sort dialog and worksheet options"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: the source Calc Sort dialog, typed request and represented worksheet options passed the final focused run."
events:
  -
    type: "status"
    at: "2026-12-04T05:54:13.236Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T06:15:50.848Z"
    author: "CODER"
    state: "ok"
    note: "100 focused Calc scenarios passed in 11 suites. Scoped lint, format and JSDoc, TypeScript, resources, dependencies, file size, whitespace and 71 provenance markers passed."
  -
    type: "status"
    at: "2026-12-04T06:17:23.910Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: the source Calc Sort dialog, typed request and represented worksheet options passed the final focused run."
doc_version: 3
doc_updated_at: "2026-12-04T06:17:23.911Z"
doc_updated_by: "CODER"
description: "Expose the original Data Sort command, Criteria and Options pages and typed request contract. Complete the represented sort mechanics for multiple keys, both axes, native case and natural/custom comparison, format options and copy destinations. Verify against pinned Calc UI scenarios without a full test run."
sections:
  Summary: |-
    Connect the native Calc Sort dialog and worksheet sort options

    Expose the original Data Sort command, Criteria and Options pages and typed request contract. Complete the represented sort mechanics for multiple keys, both axes, native case and natural/custom comparison, format options and copy destinations. Verify against pinned Calc UI scenarios without a full test run.
  Scope: |-
    - In scope: Expose the original Data Sort command, Criteria and Options pages and typed request contract. Complete the represented sort mechanics for multiple keys, both axes, native case and natural/custom comparison, format options and copy destinations. Verify against pinned Calc UI scenarios without a full test run.
    - Out of scope: unrelated refactors not required for "Connect the native Calc Sort dialog and worksheet sort options".
  Plan: "Connect the existing Data Sort menu and toolbar metadata to the pinned ScSortDlg Criteria and Options pages, including typed ScSortItem data exchange and original Basic/UNO request flags. Share existing database range discovery and Sort Range confirmation. Carry the original multi-key comparisons and copy-result settings into the native row or column reordering and history owners. Port the pinned decimal/integer natural comparison and use native JS locale collation where suitable. Keep the pinned default reference-update setting, record source quirks and verify only the affected modules."
  Verify Steps: "Replay the pinned naturalSort.py, tdf91305.py and applicable sorting.py Criteria and Options scenarios. Verify field defaults and growth, both directions, header and format controls, natural decimal versus integer and custom comparisons, copy destination parsing and source preservation, formula and note retention, original typed requests, Cancel and Undo/Redo. Run only affected Calc sort, database, ODS descriptors and formula suites. Check TypeScript, scoped ESLint, format and JSDoc, Calc resources, dependencies, file size, provenance and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T06:15:50.848Z — VERIFY — ok

    By: CODER

    Note: 100 focused Calc scenarios passed in 11 suites. Scoped lint, format and JSDoc, TypeScript, resources, dependencies, file size, whitespace and 71 provenance markers passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T06:15:49.757Z, excerpt_hash=sha256:79bbe55b020c63339a4da7d5ac00d60ccd9f6106c027eae8bbeffa364ba80e24

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040553-FDEW9M/blueprint/resolved-snapshot.json
    - old_digest: 127328c980a7c42f54f85235f8adff67f83d7fdcf3444d990e35365403b8238a
    - current_digest: 127328c980a7c42f54f85235f8adff67f83d7fdcf3444d990e35365403b8238a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040553-FDEW9M

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040553-FDEW9M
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
    Data Sort opens the original Criteria and Options pages after native database range resolution and any Sort Range confirmation. Criteria respect the cursor field, source labels, direction and an additional undefined key. Options update the original typed parameter and validate the first destination endpoint. The original UNO/Basic arguments still dispatch directly and retain the NumberBehavior override over the legacy NaturalSort flag.

    The native core supports the represented row and column permutations, multiple keys, decimal and integer natural comparison, custom lists, case sensitivity, boundary comments and formats, and the source default reference policy. Copy results reuses clipboard and history owners, retains relative formulas and supports another sheet. It records Copy and Sort as separate native history actions. CALC-1045 records the retained copied data after a subsequent merged-cell sort error.

    The baseline clipboard suite independently reproduced an eager initialization of matrix element traits before their shared scalar owners and a stale expectation that implemented note-only insertion would be rejected. Matrix traits now bind the shared scalar and flag blocks at first matrix construction. The existing clipboard admission scenario verifies note-only insertion and still checks the explicit unsupported drawing-only path.

    - Command: affected Vitest suites selected in output/calc-next/sort-dialog-testpaths.txt, one worker. Result: pass. Evidence: 100 tests across 11 suites, including original naturalSort.py, tdf91305.py, sorting.py criteria, named-range copy, comma decimal behavior, stable sorting, token and clipboard regressions.
    - Command: npm run typecheck, npm run check:dependencies, npm run check:file-size, npm run check:calc-resources, scoped ESLint, Prettier, JSDoc and git diff --check. Result: pass. Evidence: 23 scoped authored files and original Calc resources.
    - Command: node_modules/.bin/tsx output/calc-next/sort-dialog-provenance.ts. Result: pass. Evidence: 71 markers and 20 runtime modules, with no semantic violations.

    The browser uses Intl-supported locale algorithms and the shared disabled Help control. Anchored drawing relocation, sheet-view-specific ordering, active subtotal regeneration and the non-default reference-update setting remain outside this verified block. No full test suite ran.
id_source: "generated"
---
## Summary

Connect the native Calc Sort dialog and worksheet sort options

Expose the original Data Sort command, Criteria and Options pages and typed request contract. Complete the represented sort mechanics for multiple keys, both axes, native case and natural/custom comparison, format options and copy destinations. Verify against pinned Calc UI scenarios without a full test run.

## Scope

- In scope: Expose the original Data Sort command, Criteria and Options pages and typed request contract. Complete the represented sort mechanics for multiple keys, both axes, native case and natural/custom comparison, format options and copy destinations. Verify against pinned Calc UI scenarios without a full test run.
- Out of scope: unrelated refactors not required for "Connect the native Calc Sort dialog and worksheet sort options".

## Plan

Connect the existing Data Sort menu and toolbar metadata to the pinned ScSortDlg Criteria and Options pages, including typed ScSortItem data exchange and original Basic/UNO request flags. Share existing database range discovery and Sort Range confirmation. Carry the original multi-key comparisons and copy-result settings into the native row or column reordering and history owners. Port the pinned decimal/integer natural comparison and use native JS locale collation where suitable. Keep the pinned default reference-update setting, record source quirks and verify only the affected modules.

## Verify Steps

Replay the pinned naturalSort.py, tdf91305.py and applicable sorting.py Criteria and Options scenarios. Verify field defaults and growth, both directions, header and format controls, natural decimal versus integer and custom comparisons, copy destination parsing and source preservation, formula and note retention, original typed requests, Cancel and Undo/Redo. Run only affected Calc sort, database, ODS descriptors and formula suites. Check TypeScript, scoped ESLint, format and JSDoc, Calc resources, dependencies, file size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T06:15:50.848Z — VERIFY — ok

By: CODER

Note: 100 focused Calc scenarios passed in 11 suites. Scoped lint, format and JSDoc, TypeScript, resources, dependencies, file size, whitespace and 71 provenance markers passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T06:15:49.757Z, excerpt_hash=sha256:79bbe55b020c63339a4da7d5ac00d60ccd9f6106c027eae8bbeffa364ba80e24

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040553-FDEW9M/blueprint/resolved-snapshot.json
- old_digest: 127328c980a7c42f54f85235f8adff67f83d7fdcf3444d990e35365403b8238a
- current_digest: 127328c980a7c42f54f85235f8adff67f83d7fdcf3444d990e35365403b8238a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040553-FDEW9M

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040553-FDEW9M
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

Data Sort opens the original Criteria and Options pages after native database range resolution and any Sort Range confirmation. Criteria respect the cursor field, source labels, direction and an additional undefined key. Options update the original typed parameter and validate the first destination endpoint. The original UNO/Basic arguments still dispatch directly and retain the NumberBehavior override over the legacy NaturalSort flag.

The native core supports the represented row and column permutations, multiple keys, decimal and integer natural comparison, custom lists, case sensitivity, boundary comments and formats, and the source default reference policy. Copy results reuses clipboard and history owners, retains relative formulas and supports another sheet. It records Copy and Sort as separate native history actions. CALC-1045 records the retained copied data after a subsequent merged-cell sort error.

The baseline clipboard suite independently reproduced an eager initialization of matrix element traits before their shared scalar owners and a stale expectation that implemented note-only insertion would be rejected. Matrix traits now bind the shared scalar and flag blocks at first matrix construction. The existing clipboard admission scenario verifies note-only insertion and still checks the explicit unsupported drawing-only path.

- Command: affected Vitest suites selected in output/calc-next/sort-dialog-testpaths.txt, one worker. Result: pass. Evidence: 100 tests across 11 suites, including original naturalSort.py, tdf91305.py, sorting.py criteria, named-range copy, comma decimal behavior, stable sorting, token and clipboard regressions.
- Command: npm run typecheck, npm run check:dependencies, npm run check:file-size, npm run check:calc-resources, scoped ESLint, Prettier, JSDoc and git diff --check. Result: pass. Evidence: 23 scoped authored files and original Calc resources.
- Command: node_modules/.bin/tsx output/calc-next/sort-dialog-provenance.ts. Result: pass. Evidence: 71 markers and 20 runtime modules, with no semantic violations.

The browser uses Intl-supported locale algorithms and the shared disabled Help control. Anchored drawing relocation, sheet-view-specific ordering, active subtotal regeneration and the non-default reference-update setting remain outside this verified block. No full test suite ran.
