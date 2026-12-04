---
id: "202612040642-5XVWAN"
title: "Connect Calc Shuffle and Refresh Range for worksheet database operations"
result_summary: "114 distinct tests in 13 affected suites, 65 source markers and static checks passed"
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
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T06:43:09.438Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T07:00:07.617Z"
  updated_by: "CODER"
  note: "114 distinct tests in 13 affected Calc suites passed following the bounded pinned-fixture rerun. TypeScript, scoped ESLint, Prettier, JSDoc, resources, module boundaries, file size, whitespace and 65 source markers passed. Preserved CALC-1047 through CALC-1049."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T07:00:24.140Z"
  updated_by: "EVALUATOR"
  note: "Verified native Calc Shuffle and local Refresh Range through worksheet dispatch, stored data and history."
  evaluated_sha: "9df8e10af399384cb4ea41b4d950f57885516cf0"
  blueprint_digest: "60a3f675d2f5849cfd44192430369371859909702aa652faf4ef32220b9d1978"
  evidence_refs:
    - ".agentplane/tasks/202612040642-5XVWAN/README.md"
    - ".agentplane/tasks/202612040642-5XVWAN/quality/20261204-070024140-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040642-5XVWAN/quality/20261204-070024140-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040642-5XVWAN/quality/20261204-070024140-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040642-5XVWAN/blueprint/resolved-snapshot.json"
    - "114 distinct tests in 13 affected suites"
    - "65 resolved source markers and 23 runtime modules"
  findings:
    - "Source order, copied results and original history agree with the checked paths, including CALC-1047 through CALC-1049. Both temporarily unavailable pinned sort scenarios passed on retry."
commit:
  hash: "9df8e10af399384cb4ea41b4d950f57885516cf0"
  message: "✨ 5XVWAN calc: connect native Shuffle and Refresh Range"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: native Shuffle and Refresh Range, worksheet descriptor replay and source history behavior."
events:
  -
    type: "status"
    at: "2026-12-04T06:43:22.355Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T07:00:07.617Z"
    author: "CODER"
    state: "ok"
    note: "114 distinct tests in 13 affected Calc suites passed following the bounded pinned-fixture rerun. TypeScript, scoped ESLint, Prettier, JSDoc, resources, module boundaries, file size, whitespace and 65 source markers passed. Preserved CALC-1047 through CALC-1049."
  -
    type: "status"
    at: "2026-12-04T07:01:33.605Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Shuffle and Refresh Range, worksheet descriptor replay and source history behavior."
doc_version: 3
doc_updated_at: "2026-12-04T07:01:33.606Z"
doc_updated_by: "CODER"
description: "Connect the original Data Shuffle and Refresh Range slots to native worksheet database descriptors, selection and history. Use the existing sort permutation, query and subtotal services, preserve original operation order and show the original range confirmation. Limit Refresh to the current local worksheet data sources and verify targeted regressions."
sections:
  Summary: |-
    Connect Calc Shuffle and Refresh Range for worksheet database operations

    Connect the original Data Shuffle and Refresh Range slots to native worksheet database descriptors, selection and history. Use the existing sort permutation, query and subtotal services, preserve original operation order and show the original range confirmation. Limit Refresh to the current local worksheet data sources and verify targeted regressions.
  Scope: |-
    - In scope: Connect the original Data Shuffle and Refresh Range slots to native worksheet database descriptors, selection and history. Use the existing sort permutation, query and subtotal services, preserve original operation order and show the original range confirmation. Limit Refresh to the current local worksheet data sources and verify targeted regressions.
    - Out of scope: unrelated refactors not required for "Connect Calc Shuffle and Refresh Range for worksheet database operations".
  Plan: |-
    1. Map the two pinned dispatcher routes, source database lookup and reordering and repeat-DB owners. Reuse the original structured parameters, shared sort-range confirmation, and real query/subtotal implementations.
    2. Connect Shuffle through the ordinary worksheet sort operation with a typed random permutation. Preserve native header detection, whole-row movement inside the range, destination settings, retained descriptor, and deterministic replay of the actual permuted rows through Undo/Redo.
    3. Connect Refresh Range to existing worksheet database ranges including native eligibility, range marking and the documented order of subtotal removal, sort, live query criteria and subtotal regeneration. Restore the saved source area and native document database metadata through a single Refresh Range action. Preserve native copied query behavior for supported local sources. External data import and pivot mechanisms remain outside this worksheet block.
    4. Replay pinned source branches with real workbook tests, capture suspicious source behavior if demonstrated, and validate target tests and scoped provenance before closing.
  Verify Steps: "Check the pinned cellsh2.cxx, table3.cxx, SortOperation.cxx, dbfunc3.cxx and undodat.cxx routes and original command labels. Exercise the shared range warning and Cancel, row integrity, original header determination, native formats and hidden row movement, Shuffle descriptor and Undo/Redo, Refresh Range disabled and enabled states, reapplication of stored sort, regular and advanced filter criteria and subtotals in native order, copy destinations and single-action native history. Use affected Calc browser, reordering, query, subtotal and ODS database suites with one worker. Run TypeScript, scoped ESLint, Prettier, JSDoc, resources, module boundaries, file size, provenance and whitespace checks. Record source gaps and approved omissions."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T07:00:07.617Z — VERIFY — ok

    By: CODER

    Note: 114 distinct tests in 13 affected Calc suites passed following the bounded pinned-fixture rerun. TypeScript, scoped ESLint, Prettier, JSDoc, resources, module boundaries, file size, whitespace and 65 source markers passed. Preserved CALC-1047 through CALC-1049.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T07:00:06.967Z, excerpt_hash=sha256:cec2061589c27dcbec5090fb38a0405881d502fb006c373f27730fb17b1a94d0

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040642-5XVWAN/blueprint/resolved-snapshot.json
    - old_digest: 60a3f675d2f5849cfd44192430369371859909702aa652faf4ef32220b9d1978
    - current_digest: 60a3f675d2f5849cfd44192430369371859909702aa652faf4ef32220b9d1978
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040642-5XVWAN

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040642-5XVWAN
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
    - Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-database-repeat,calc-database-range,calc-quick-sort,calc-autofilter,calc-advanced-filter,calc-query-copy,calc-subtotals}.test.tsx src/sc/source/core/data/{table3.sort,table3.subtotal,clipboard-undo-copy,document.rows}.test.ts src/sc/source/filter/xml/{ods-database-descriptors,ods-database-ranges}.test.ts`. Repeated the same command restricted to `src/sc/browser/presentation/{calc-quick-sort,calc-database-repeat}.test.tsx` after the pinned reference became available.
    - Result: pass after retry.
    - Evidence: 114 distinct tests across 13 affected suites. The first pass recorded 111 successes with two ENOENT failures while the shared pinned reference was temporarily absent. The two-suite rerun passed all 32 tests, including both pinned 500-row cases and the additional stored sort copy case. Shuffle, Cancel, saved type reuse, row metadata, Refresh, Repeat, advanced criteria, subtotal regeneration, fixed copied output and shrink-on-Undo were exercised.
    - Scope: source database operations and affected view, sort, query, ODS, clipboard and structural suites. Full suite omitted as instructed.

    - Command: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/db-repeat-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/db-repeat-paths.txt`, `node output/calc-next/db-repeat-jsdoc.mjs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/db-repeat-provenance.ts` and `git diff --check`.
    - Result: pass.
    - Evidence: 25 scoped source files, 23 runtime modules, 65 resolved source markers and zero runtime semantic violations. Fixed the inherited Subtotals label lookup and typed test selector uncovered by TypeScript.
    - Scope: Worksheet-backed database data and represented fixed copy query targets. External imports, pivot refresh and move-on-size filter destinations remain beyond the represented local services.

    - Upstream findings: CALC-1047 tracks the retained random order type. CALC-1048 tracks output outside the restored source rows. CALC-1049 tracks the wrapped shortened-range count. The code preserves the source behavior within the native worksheet APIs.
id_source: "generated"
---
## Summary

Connect Calc Shuffle and Refresh Range for worksheet database operations

Connect the original Data Shuffle and Refresh Range slots to native worksheet database descriptors, selection and history. Use the existing sort permutation, query and subtotal services, preserve original operation order and show the original range confirmation. Limit Refresh to the current local worksheet data sources and verify targeted regressions.

## Scope

- In scope: Connect the original Data Shuffle and Refresh Range slots to native worksheet database descriptors, selection and history. Use the existing sort permutation, query and subtotal services, preserve original operation order and show the original range confirmation. Limit Refresh to the current local worksheet data sources and verify targeted regressions.
- Out of scope: unrelated refactors not required for "Connect Calc Shuffle and Refresh Range for worksheet database operations".

## Plan

1. Map the two pinned dispatcher routes, source database lookup and reordering and repeat-DB owners. Reuse the original structured parameters, shared sort-range confirmation, and real query/subtotal implementations.
2. Connect Shuffle through the ordinary worksheet sort operation with a typed random permutation. Preserve native header detection, whole-row movement inside the range, destination settings, retained descriptor, and deterministic replay of the actual permuted rows through Undo/Redo.
3. Connect Refresh Range to existing worksheet database ranges including native eligibility, range marking and the documented order of subtotal removal, sort, live query criteria and subtotal regeneration. Restore the saved source area and native document database metadata through a single Refresh Range action. Preserve native copied query behavior for supported local sources. External data import and pivot mechanisms remain outside this worksheet block.
4. Replay pinned source branches with real workbook tests, capture suspicious source behavior if demonstrated, and validate target tests and scoped provenance before closing.

## Verify Steps

Check the pinned cellsh2.cxx, table3.cxx, SortOperation.cxx, dbfunc3.cxx and undodat.cxx routes and original command labels. Exercise the shared range warning and Cancel, row integrity, original header determination, native formats and hidden row movement, Shuffle descriptor and Undo/Redo, Refresh Range disabled and enabled states, reapplication of stored sort, regular and advanced filter criteria and subtotals in native order, copy destinations and single-action native history. Use affected Calc browser, reordering, query, subtotal and ODS database suites with one worker. Run TypeScript, scoped ESLint, Prettier, JSDoc, resources, module boundaries, file size, provenance and whitespace checks. Record source gaps and approved omissions.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T07:00:07.617Z — VERIFY — ok

By: CODER

Note: 114 distinct tests in 13 affected Calc suites passed following the bounded pinned-fixture rerun. TypeScript, scoped ESLint, Prettier, JSDoc, resources, module boundaries, file size, whitespace and 65 source markers passed. Preserved CALC-1047 through CALC-1049.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T07:00:06.967Z, excerpt_hash=sha256:cec2061589c27dcbec5090fb38a0405881d502fb006c373f27730fb17b1a94d0

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040642-5XVWAN/blueprint/resolved-snapshot.json
- old_digest: 60a3f675d2f5849cfd44192430369371859909702aa652faf4ef32220b9d1978
- current_digest: 60a3f675d2f5849cfd44192430369371859909702aa652faf4ef32220b9d1978
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040642-5XVWAN

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040642-5XVWAN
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

- Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-database-repeat,calc-database-range,calc-quick-sort,calc-autofilter,calc-advanced-filter,calc-query-copy,calc-subtotals}.test.tsx src/sc/source/core/data/{table3.sort,table3.subtotal,clipboard-undo-copy,document.rows}.test.ts src/sc/source/filter/xml/{ods-database-descriptors,ods-database-ranges}.test.ts`. Repeated the same command restricted to `src/sc/browser/presentation/{calc-quick-sort,calc-database-repeat}.test.tsx` after the pinned reference became available.
- Result: pass after retry.
- Evidence: 114 distinct tests across 13 affected suites. The first pass recorded 111 successes with two ENOENT failures while the shared pinned reference was temporarily absent. The two-suite rerun passed all 32 tests, including both pinned 500-row cases and the additional stored sort copy case. Shuffle, Cancel, saved type reuse, row metadata, Refresh, Repeat, advanced criteria, subtotal regeneration, fixed copied output and shrink-on-Undo were exercised.
- Scope: source database operations and affected view, sort, query, ODS, clipboard and structural suites. Full suite omitted as instructed.

- Command: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/db-repeat-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/db-repeat-paths.txt`, `node output/calc-next/db-repeat-jsdoc.mjs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/db-repeat-provenance.ts` and `git diff --check`.
- Result: pass.
- Evidence: 25 scoped source files, 23 runtime modules, 65 resolved source markers and zero runtime semantic violations. Fixed the inherited Subtotals label lookup and typed test selector uncovered by TypeScript.
- Scope: Worksheet-backed database data and represented fixed copy query targets. External imports, pivot refresh and move-on-size filter destinations remain beyond the represented local services.

- Upstream findings: CALC-1047 tracks the retained random order type. CALC-1048 tracks output outside the restored source rows. CALC-1049 tracks the wrapped shortened-range count. The code preserves the source behavior within the native worksheet APIs.
