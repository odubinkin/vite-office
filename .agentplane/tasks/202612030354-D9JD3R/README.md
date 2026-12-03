---
id: "202612030354-D9JD3R"
title: "Connect Calc automatic worksheet outlines"
result_summary: "Connected formula-derived automatic worksheet outlines"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T03:54:40.714Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T04:03:45.254Z"
  updated_by: "CODER"
  note: "26 targeted tests in six Calc modules passed. Chromium exercised formula-driven row and column grouping and the generated controls. ODS round-trip, history, static checks and scoped registry evidence passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T04:03:59.879Z"
  updated_by: "EVALUATOR"
  note: "The original AutoOutline menu path uses the current Calc marks, formula references, native groups, visibility, and worksheet history."
  evaluated_sha: "1d8430b161ce87805d56c7b6dca2fa7c0a05e6ea"
  blueprint_digest: "6d48ca6efbf2780924f4367992e6cbca0130f79cf1c484f2af1af031d1b65580"
  evidence_refs:
    - ".agentplane/tasks/202612030354-D9JD3R/README.md"
    - ".agentplane/tasks/202612030354-D9JD3R/quality/20261203-040359879-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612030354-D9JD3R/quality/20261203-040359879-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612030354-D9JD3R/quality/20261203-040359879-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612030354-D9JD3R/blueprint/resolved-snapshot.json"
    - "26 scoped tests including formula reduction, existing outlines, ODS round-trip, undo, redo and repeat."
    - "Chromium displayed and collapsed generated groups. Types, lint, formatting, JSDoc, module boundaries, file size and scoped registry checks passed."
  findings:
    - "The first successful group on a summary row or column matches source behavior and is documented as CALC-966."
commit:
  hash: "1d8430b161ce87805d56c7b6dca2fa7c0a05e6ea"
  message: "✨ D9JD3R calc: connect automatic worksheet outlines"
comments:
  -
    author: "CODER"
    body: "Start: connect the native formula-derived Calc outline and history command."
  -
    author: "CODER"
    body: "Verified: source formula-derived automatic outlining through the Calc Data menu, native history, ODS persistence and 26 targeted tests."
events:
  -
    type: "status"
    at: "2026-12-03T03:54:41.248Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native formula-derived Calc outline and history command."
  -
    type: "verify"
    at: "2026-12-03T04:03:45.254Z"
    author: "CODER"
    state: "ok"
    note: "26 targeted tests in six Calc modules passed. Chromium exercised formula-driven row and column grouping and the generated controls. ODS round-trip, history, static checks and scoped registry evidence passed."
  -
    type: "status"
    at: "2026-12-03T04:06:43.301Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: source formula-derived automatic outlining through the Calc Data menu, native history, ODS persistence and 26 targeted tests."
doc_version: 3
doc_updated_at: "2026-12-03T04:06:43.302Z"
doc_updated_by: "CODER"
description: "Connect the source Data AutoOutline command to the native worksheet outline, formula-reference, geometry and history owners. Port original auto-outline derivation, selected boundaries, replacement and undo/redo. Verify the menu and persisted outline with targeted tests."
sections:
  Summary: |-
    Connect Calc automatic worksheet outlines

    Connect the source Data AutoOutline command to the native worksheet outline, formula-reference, geometry and history owners. Port original auto-outline derivation, selected boundaries, replacement and undo/redo. Verify the menu and persisted outline with targeted tests.
  Scope: |-
    - In scope: Connect the source Data AutoOutline command to the native worksheet outline, formula-reference, geometry and history owners. Port original auto-outline derivation, selected boundaries, replacement and undo/redo. Verify the menu and persisted outline with targeted tests.
    - Out of scope: unrelated refactors not required for "Connect Calc automatic worksheet outlines".
  Plan: "Port the formula-reference reduction and sparse native table derivation for row and column outlines. Expose the Calc view and document command with original range, replacement, undo and redo. Connect the generated menu placement and verify formula cases, selection, geometry and ODS round-trip."
  Verify Steps: |-
    1. Run targeted Calc formula-reference, outline, history and ODS tests.
    2. Exercise the existing Data menu in a local Chromium workbook and inspect generated groups.
    3. Run typecheck, scoped ESLint, Prettier, JSDoc, module boundaries, file size and registry verification.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T04:03:45.254Z — VERIFY — ok

    By: CODER

    Note: 26 targeted tests in six Calc modules passed. Chromium exercised formula-driven row and column grouping and the generated controls. ODS round-trip, history, static checks and scoped registry evidence passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T04:03:26.974Z, excerpt_hash=sha256:9f2b7d2e73f4fcbc3c0bc339cb6b277da6ef1ca3e0d1bd03ffde8ef8e21c688d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030354-D9JD3R/blueprint/resolved-snapshot.json
    - old_digest: 6d48ca6efbf2780924f4367992e6cbca0130f79cf1c484f2af1af031d1b65580
    - current_digest: 6d48ca6efbf2780924f4367992e6cbca0130f79cf1c484f2af1af031d1b65580
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612030354-D9JD3R

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612030354-D9JD3R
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
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-sheet-outline,calc-outline-window,calc-outline}.test.tsx src/sc/source/filter/xml/ods-outline.test.ts src/sc/source/core/tool/{aggregate-formula,reftokenhelper}.test.ts --maxWorkers=2.
      Result: pass. Covers contiguous RPN references, rejected gaps and overlaps, sparse ranges, bounding marks, source scan order, hidden and filtered groups, undo, redo, repeat, and ODS outline round-trip.
    - Command: Run npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort and open /calc in Playwright Chromium. Commit the row summary and two column summaries, then invoke Data > Group and Outline > AutoOutline.
      Result: pass. Exposed the native controls for rows 1–3 and columns B–D. A later formula in the same summary column did not add a group. The row outline control collapsed its generated group.
    - Command: npm run typecheck --workspace @vite-office/office, scoped ESLint/Prettier/JSDoc, node scripts/check-module-boundaries.mjs, node scripts/check-file-size.mjs, scoped capability/semantic/provenance validators, and git diff --check.
      Result: pass. The recorded LibreOffice capability and 13 affected production records were checked against the pinned baseline.
    - The source row and column scan uses the first successful insertion on each summary row and column. This behavior is retained and documented in CALC-966. The browser uses compressed geometry snapshots and its existing outline window. Native LibreOfficeKit notifications and direct UNO outline invocation are outside this path.
id_source: "generated"
---
## Summary

Connect Calc automatic worksheet outlines

Connect the source Data AutoOutline command to the native worksheet outline, formula-reference, geometry and history owners. Port original auto-outline derivation, selected boundaries, replacement and undo/redo. Verify the menu and persisted outline with targeted tests.

## Scope

- In scope: Connect the source Data AutoOutline command to the native worksheet outline, formula-reference, geometry and history owners. Port original auto-outline derivation, selected boundaries, replacement and undo/redo. Verify the menu and persisted outline with targeted tests.
- Out of scope: unrelated refactors not required for "Connect Calc automatic worksheet outlines".

## Plan

Port the formula-reference reduction and sparse native table derivation for row and column outlines. Expose the Calc view and document command with original range, replacement, undo and redo. Connect the generated menu placement and verify formula cases, selection, geometry and ODS round-trip.

## Verify Steps

1. Run targeted Calc formula-reference, outline, history and ODS tests.
2. Exercise the existing Data menu in a local Chromium workbook and inspect generated groups.
3. Run typecheck, scoped ESLint, Prettier, JSDoc, module boundaries, file size and registry verification.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T04:03:45.254Z — VERIFY — ok

By: CODER

Note: 26 targeted tests in six Calc modules passed. Chromium exercised formula-driven row and column grouping and the generated controls. ODS round-trip, history, static checks and scoped registry evidence passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T04:03:26.974Z, excerpt_hash=sha256:9f2b7d2e73f4fcbc3c0bc339cb6b277da6ef1ca3e0d1bd03ffde8ef8e21c688d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030354-D9JD3R/blueprint/resolved-snapshot.json
- old_digest: 6d48ca6efbf2780924f4367992e6cbca0130f79cf1c484f2af1af031d1b65580
- current_digest: 6d48ca6efbf2780924f4367992e6cbca0130f79cf1c484f2af1af031d1b65580
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612030354-D9JD3R

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612030354-D9JD3R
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

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-sheet-outline,calc-outline-window,calc-outline}.test.tsx src/sc/source/filter/xml/ods-outline.test.ts src/sc/source/core/tool/{aggregate-formula,reftokenhelper}.test.ts --maxWorkers=2.
  Result: pass. Covers contiguous RPN references, rejected gaps and overlaps, sparse ranges, bounding marks, source scan order, hidden and filtered groups, undo, redo, repeat, and ODS outline round-trip.
- Command: Run npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort and open /calc in Playwright Chromium. Commit the row summary and two column summaries, then invoke Data > Group and Outline > AutoOutline.
  Result: pass. Exposed the native controls for rows 1–3 and columns B–D. A later formula in the same summary column did not add a group. The row outline control collapsed its generated group.
- Command: npm run typecheck --workspace @vite-office/office, scoped ESLint/Prettier/JSDoc, node scripts/check-module-boundaries.mjs, node scripts/check-file-size.mjs, scoped capability/semantic/provenance validators, and git diff --check.
  Result: pass. The recorded LibreOffice capability and 13 affected production records were checked against the pinned baseline.
- The source row and column scan uses the first successful insertion on each summary row and column. This behavior is retained and documented in CALC-966. The browser uses compressed geometry snapshots and its existing outline window. Native LibreOfficeKit notifications and direct UNO outline invocation are outside this path.
