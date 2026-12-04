---
id: "202612040246-GFGC6A"
title: "Connect Calc linked-area refresh to native FitBlock"
result_summary: "connected Calc area-link refresh to native FitBlock and structural undo"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 11
origin:
  system: "manual"
depends_on:
  - "202612040228-JG9075"
tags:
  - "area-links"
  - "calc"
  - "structural-editing"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T02:46:54.407Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T03:01:48.007Z"
  updated_by: "CODER"
  note: "71 targeted Calc tests in 9 suites passed. Typecheck, Calc resources, boundaries, file size, scoped lint, formatting, JSDoc, provenance and diff passed. Manual Update and Modify, original FitBlock order, reference growth and link undo/redo verified."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T03:02:07.369Z"
  updated_by: "EVALUATOR"
  note: "Area-link Update and Modify, native FitBlock, formula growth, structural history and ODS persistence verified."
  evaluated_sha: "8e9cf2ae1aaa028c3536f56c6ad1f1df55fcb331"
  blueprint_digest: "69bd6201ec89396a40e1e54aeab5fb8221f8a8ed29537c73409fc98bdf52563b"
  evidence_refs:
    - ".agentplane/tasks/202612040246-GFGC6A/README.md"
    - ".agentplane/tasks/202612040246-GFGC6A/quality/20261204-030207369-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040246-GFGC6A/quality/20261204-030207369-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040246-GFGC6A/quality/20261204-030207369-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040246-GFGC6A/blueprint/resolved-snapshot.json"
    - "output/calc-next/fitblock-final-calc.log"
    - "output/calc-next/fitblock-provenance.log"
  findings:
    - "71 targeted tests pass. Pinned graph and source markers cover FitBlock, reference owners and registered area-link history. The original three suspected behaviors are recorded and preserved."
commit:
  hash: "8e9cf2ae1aaa028c3536f56c6ad1f1df55fcb331"
  message: "✨ GFGC6A calc: refresh linked ranges through native FitBlock"
comments:
  -
    author: "CODER"
    body: "Start: map native FitBlock execution and wire it to external area refresh and undo."
  -
    author: "CODER"
    body: "Verified: Edit Links area Update and Modify, native FitBlock and reference growth, ODS and structural history across 71 targeted tests."
events:
  -
    type: "status"
    at: "2026-12-04T02:47:08.208Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: map native FitBlock execution and wire it to external area refresh and undo."
  -
    type: "verify"
    at: "2026-12-04T03:01:48.007Z"
    author: "CODER"
    state: "ok"
    note: "71 targeted Calc tests in 9 suites passed. Typecheck, Calc resources, boundaries, file size, scoped lint, formatting, JSDoc, provenance and diff passed. Manual Update and Modify, original FitBlock order, reference growth and link undo/redo verified."
  -
    type: "status"
    at: "2026-12-04T03:03:23.001Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Edit Links area Update and Modify, native FitBlock and reference growth, ODS and structural history across 71 targeted tests."
doc_version: 3
doc_updated_at: "2026-12-04T03:03:23.003Z"
doc_updated_by: "CODER"
description: "Complete the native FitBlock structural operation and connect area-link refresh, resized destination ownership and undo to the existing Calc links workflows and document stores."
sections:
  Summary: |-
    Connect Calc linked-area refresh to native FitBlock

    Complete the native FitBlock structural operation and connect area-link refresh, resized destination ownership and undo to the existing Calc links workflows and document stores.
  Scope: "Complete the native ScDocument FitBlock operation for linked external ranges. Route original area-link first import and subsequent refresh through their native structural versus non-structural paths, preserving destination bounds, neighboring cells, sparse formulas, overlaps and undo/redo. Reuse the current Calc external-data picker, transport and refresh route, and preserve the intentional browser file policy."
  Plan: "Compare native FitBlock interval execution and reference expansion, area-link ownership, first import, refresh and ScUndoUpdateAreaLink. Implement the bounded resize and connect the current refresh workflow and history. Preserve original mutation order and local file handling. Add focused document and workflow regressions and run the declared static checks."
  Verify Steps: "1. Run focused document FitBlock regressions for all resize directions, merged-range admission, original reference expansion and neighboring ranges. 2. Run Calc area-link insertion and refresh UI, registry, ODS loading, and undo/redo tests, including representative pinned native regressions. 3. Verify typecheck, scoped lint, Prettier, JSDoc, file size, boundaries, Calc resources, source provenance and diff, and record remaining services outside scope."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T03:01:48.007Z — VERIFY — ok

    By: CODER

    Note: 71 targeted Calc tests in 9 suites passed. Typecheck, Calc resources, boundaries, file size, scoped lint, formatting, JSDoc, provenance and diff passed. Manual Update and Modify, original FitBlock order, reference growth and link undo/redo verified.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T03:01:47.321Z, excerpt_hash=sha256:663ad8557fb558040fa5883eff94f08896bd743e893e6018ad05a6dc26248418

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040246-GFGC6A/blueprint/resolved-snapshot.json
    - old_digest: 69bd6201ec89396a40e1e54aeab5fb8221f8a8ed29537c73409fc98bdf52563b
    - current_digest: 69bd6201ec89396a40e1e54aeab5fb8221f8a8ed29537c73409fc98bdf52563b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040246-GFGC6A

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040246-GFGC6A
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the implementation commit to restore the previous non-structural area-link refresh and existing CanFitBlock admission. No document migration or external publication is planned."
  Findings: |-
    Calc Edit Links Update and Modify now accept registered area links through the existing browser file picker. The same source admission preserves the current Calc worksheet-link behavior and the first import's original overwrite mode. Area refresh uses the authoritative ScDocument FitBlock strip geometry and operation order. Formula, column and global name owners handle native reference growth. Area history replays the inverse fit and restores original workbook formula and area content snapshots. It matches recorded file, filter, options and range source by the native starting cell.

    CALC-1014 records how structural replay can change the recorded destination after metadata is restored. CALC-1015 records the distinct global and local name updates. CALC-1016 records the structural refresh note-clear and undo snapshot masks. All three preserve pinned behavior. The original column undo flags include OBJECTS, which the native column storage ignores. The column copy regression retains the actual no-op for a drawing-only request and the existing checks for unrepresented clone and link modes.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose document.fit-block calc-links calc-external-data ods-area-links clipboard-undo-copy document.reference-shift document.columns document.rows document.formula`.
    - Result: pass.
    - Evidence: 71 tests in nine files in `output/calc-next/fitblock-final-calc.log`, including direct FitBlock geometry and formula extent cases and browser-mediated area Update and Modify with history and ODS round-trip. The shared routes rerun the original tdf114995 and tdf157897 ports.
    - Scope: row and column movement, range fit admission, global and local names, note masks, clipboard undo, source picker, link replay and persisted source identity.

    - Command: `npm run typecheck`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, scoped ESLint, Prettier, JSDoc, runtime and source provenance, and `git diff --check`.
    - Result: pass.
    - Evidence: `output/calc-next/fitblock-{typecheck,resources,boundaries,size,lint,format-final,jsdoc,provenance}.log`. Twenty runtime records and four capability records resolve 131 evidence markers with zero semantic violations. Pinned graph nodes are in `output/calc-next/fitblock-upstream-graph.log`.
    - Scope: affected code, pinned operations and CUI controls, associated registry records, and repository size and module boundaries.

    The browser continues to acquire a freshly selected local file for manual refresh. Timed/remote connections and desktop drawing and note-caption services use their separate owners. Only targeted suites ran.
id_source: "generated"
---
## Summary

Connect Calc linked-area refresh to native FitBlock

Complete the native FitBlock structural operation and connect area-link refresh, resized destination ownership and undo to the existing Calc links workflows and document stores.

## Scope

Complete the native ScDocument FitBlock operation for linked external ranges. Route original area-link first import and subsequent refresh through their native structural versus non-structural paths, preserving destination bounds, neighboring cells, sparse formulas, overlaps and undo/redo. Reuse the current Calc external-data picker, transport and refresh route, and preserve the intentional browser file policy.

## Plan

Compare native FitBlock interval execution and reference expansion, area-link ownership, first import, refresh and ScUndoUpdateAreaLink. Implement the bounded resize and connect the current refresh workflow and history. Preserve original mutation order and local file handling. Add focused document and workflow regressions and run the declared static checks.

## Verify Steps

1. Run focused document FitBlock regressions for all resize directions, merged-range admission, original reference expansion and neighboring ranges. 2. Run Calc area-link insertion and refresh UI, registry, ODS loading, and undo/redo tests, including representative pinned native regressions. 3. Verify typecheck, scoped lint, Prettier, JSDoc, file size, boundaries, Calc resources, source provenance and diff, and record remaining services outside scope.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T03:01:48.007Z — VERIFY — ok

By: CODER

Note: 71 targeted Calc tests in 9 suites passed. Typecheck, Calc resources, boundaries, file size, scoped lint, formatting, JSDoc, provenance and diff passed. Manual Update and Modify, original FitBlock order, reference growth and link undo/redo verified.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T03:01:47.321Z, excerpt_hash=sha256:663ad8557fb558040fa5883eff94f08896bd743e893e6018ad05a6dc26248418

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040246-GFGC6A/blueprint/resolved-snapshot.json
- old_digest: 69bd6201ec89396a40e1e54aeab5fb8221f8a8ed29537c73409fc98bdf52563b
- current_digest: 69bd6201ec89396a40e1e54aeab5fb8221f8a8ed29537c73409fc98bdf52563b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040246-GFGC6A

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040246-GFGC6A
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the implementation commit to restore the previous non-structural area-link refresh and existing CanFitBlock admission. No document migration or external publication is planned.

## Findings

Calc Edit Links Update and Modify now accept registered area links through the existing browser file picker. The same source admission preserves the current Calc worksheet-link behavior and the first import's original overwrite mode. Area refresh uses the authoritative ScDocument FitBlock strip geometry and operation order. Formula, column and global name owners handle native reference growth. Area history replays the inverse fit and restores original workbook formula and area content snapshots. It matches recorded file, filter, options and range source by the native starting cell.

CALC-1014 records how structural replay can change the recorded destination after metadata is restored. CALC-1015 records the distinct global and local name updates. CALC-1016 records the structural refresh note-clear and undo snapshot masks. All three preserve pinned behavior. The original column undo flags include OBJECTS, which the native column storage ignores. The column copy regression retains the actual no-op for a drawing-only request and the existing checks for unrepresented clone and link modes.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose document.fit-block calc-links calc-external-data ods-area-links clipboard-undo-copy document.reference-shift document.columns document.rows document.formula`.
- Result: pass.
- Evidence: 71 tests in nine files in `output/calc-next/fitblock-final-calc.log`, including direct FitBlock geometry and formula extent cases and browser-mediated area Update and Modify with history and ODS round-trip. The shared routes rerun the original tdf114995 and tdf157897 ports.
- Scope: row and column movement, range fit admission, global and local names, note masks, clipboard undo, source picker, link replay and persisted source identity.

- Command: `npm run typecheck`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, scoped ESLint, Prettier, JSDoc, runtime and source provenance, and `git diff --check`.
- Result: pass.
- Evidence: `output/calc-next/fitblock-{typecheck,resources,boundaries,size,lint,format-final,jsdoc,provenance}.log`. Twenty runtime records and four capability records resolve 131 evidence markers with zero semantic violations. Pinned graph nodes are in `output/calc-next/fitblock-upstream-graph.log`.
- Scope: affected code, pinned operations and CUI controls, associated registry records, and repository size and module boundaries.

The browser continues to acquire a freshly selected local file for manual refresh. Timed/remote connections and desktop drawing and note-caption services use their separate owners. Only targeted suites ran.
