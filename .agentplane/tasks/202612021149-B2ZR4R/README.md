---
id: "202612021149-B2ZR4R"
title: "Connect Calc arrow, Tab and Enter cursor commands"
result_summary: "Connected native Calc Arrow Tab and Enter movement and protected input traversal"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202612021138-9ZSVTD"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T11:49:39.257Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T12:00:54.014Z"
  updated_by: "CODER"
  note: "49 focused scenarios across ten Calc files passed. Native traversal fixtures, typed Sfx movement, edit validation, protection, static checks, and Calc inventory verified."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T12:01:08.792Z"
  updated_by: "EVALUATOR"
  note: "Calc relative, Enter and Tab movement are connected to the native worksheet and editing paths in the approved scope."
  evaluated_sha: "771fe1a7c83bb5737ca019449af83ddbd630fe55"
  blueprint_digest: "2e2e5e65f75c7af5b724908e2f313b4a1db5b4394610802223e2b65f042752af"
  evidence_refs:
    - ".agentplane/tasks/202612021149-B2ZR4R/README.md"
    - ".agentplane/tasks/202612021149-B2ZR4R/quality/20261202-120108792-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021149-B2ZR4R/quality/20261202-120108792-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021149-B2ZR4R/quality/20261202-120108792-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021149-B2ZR4R/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-input-traversal.test.tsx"
    - "49 targeted scenarios and zero Calc inventory semantic violations"
  findings:
    - "Pinned protected and marked traversal positions, typed arrows, edit validation and the original adding-mode hiding regression pass."
commit:
  hash: "771fe1a7c83bb5737ca019449af83ddbd630fe55"
  message: "🧩 B2ZR4R code: connect Calc arrow and input traversal commands"
comments:
  -
    author: "CODER"
    body: "Start: bind relative cursor slots and source traversal for Enter and Tab."
  -
    author: "CODER"
    body: "Verified: connected original relative, protected Tab and Enter traversal commands through Calc Sfx and the browser grid. Passed 49 targeted Calc scenarios."
events:
  -
    type: "status"
    at: "2026-12-02T11:49:39.615Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: bind relative cursor slots and source traversal for Enter and Tab."
  -
    type: "verify"
    at: "2026-12-02T12:00:54.014Z"
    author: "CODER"
    state: "ok"
    note: "49 focused scenarios across ten Calc files passed. Native traversal fixtures, typed Sfx movement, edit validation, protection, static checks, and Calc inventory verified."
  -
    type: "status"
    at: "2026-12-02T12:02:05.144Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: connected original relative, protected Tab and Enter traversal commands through Calc Sfx and the browser grid. Passed 49 targeted Calc scenarios."
doc_version: 3
doc_updated_at: "2026-12-02T12:02:05.144Z"
doc_updated_by: "CODER"
description: "Expose native relative cursor and selected slots through Sfx. Port Calc cell traversal for Tab and Enter, marked and protected ranges, directional wrapping and the Tab start column. Preserve edit commits, typed repetition, fixed pane and RTL behavior; port applicable native regressions and document suspicious source edge conditions."
sections:
  Summary: |-
    Connect Calc arrow, Tab and Enter cursor commands

    Expose native relative cursor and selected slots through Sfx. Port Calc cell traversal for Tab and Enter, marked and protected ranges, directional wrapping and the Tab start column. Preserve edit commits, typed repetition, fixed pane and RTL behavior; port applicable native regressions and document suspicious source edge conditions.
  Scope: |-
    - In scope: Expose native relative cursor and selected slots through Sfx. Port Calc cell traversal for Tab and Enter, marked and protected ranges, directional wrapping and the Tab start column. Preserve edit commits, typed repetition, fixed pane and RTL behavior; port applicable native regressions and document suspicious source edge conditions.
    - Out of scope: unrelated refactors not required for "Connect Calc arrow, Tab and Enter cursor commands".
  Plan: "Bind the native relative and input-navigation commands to the current Calc shell and mounted grid/editor. Port ScTable row/column traversal and the ScTabView Tab/Enter origin through native cursor selection owners. Preserve known schema defaults and original typed requests, document source edge conditions, and verify the focused workbench and core paths."
  Verify Steps: "Run focused Calc keyboard, merged and protected cursor, input validation, selection mode, and page regression suites with one worker. Verify typed repeats, selected variants, Tab origin and mark retention, wrapped protected traversal, RTL and keyboard versus API selection behavior. Run office typecheck and scoped lint, format, docs, source provenance, dependency, file-size, pinned Calc resources and parity checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T12:00:54.014Z — VERIFY — ok

    By: CODER

    Note: 49 focused scenarios across ten Calc files passed. Native traversal fixtures, typed Sfx movement, edit validation, protection, static checks, and Calc inventory verified.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T12:00:53.371Z, excerpt_hash=sha256:3cd9f11c515c7cf0cea173d41653f075718bfc975528c4cce751b9283174e171

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021149-B2ZR4R/blueprint/resolved-snapshot.json
    - old_digest: 2e2e5e65f75c7af5b724908e2f313b4a1db5b4394610802223e2b65f042752af
    - current_digest: 2e2e5e65f75c7af5b724908e2f313b4a1db5b4394610802223e2b65f042752af
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021149-B2ZR4R

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021149-B2ZR4R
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
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{input-traversal,workbench,input-mode,input-group,validation-input,selection-mode,page-cursor,cursor-commands}.test.tsx src/sc/source/ui/view/tabview2-protection.test.ts src/sc/source/core/data/attarray.test.ts`
    - Result: pass, 49 scenarios in 10 affected files. Includes pinned tdf95306, tdf122232, tdf123052, tdf132057, and the horizontal cursor sequence of tdf131455. Tab form positions, Enter return, API mode, arrow repeats, edit validation, and page/selection regressions passed.
    - Command: office typecheck; scoped ESLint, formatting and JSDoc; module boundaries, file size, resource and policy routing checks; scoped runtime semantics/provenance, Calc parity inventory, and `git diff --check`.
    - Result: pass. Eleven owners include eight pinned source mappings. The Calc registry reports zero semantic violations.
    - Disposition: CALC-945 records preserved protection differences between axes. The tdf132057 and tdf131455 tests preserve native protected ranges, geometry, initial cursors and occupied positions using cached values or numeric placeholders in place of formulas. Their drawing content is omitted only in the fixtures. Configurable Enter direction and host Scroll Lock are outside this slice.
    - Skipped: Full workspace test run under the active goal instruction.
id_source: "generated"
---
## Summary

Connect Calc arrow, Tab and Enter cursor commands

Expose native relative cursor and selected slots through Sfx. Port Calc cell traversal for Tab and Enter, marked and protected ranges, directional wrapping and the Tab start column. Preserve edit commits, typed repetition, fixed pane and RTL behavior; port applicable native regressions and document suspicious source edge conditions.

## Scope

- In scope: Expose native relative cursor and selected slots through Sfx. Port Calc cell traversal for Tab and Enter, marked and protected ranges, directional wrapping and the Tab start column. Preserve edit commits, typed repetition, fixed pane and RTL behavior; port applicable native regressions and document suspicious source edge conditions.
- Out of scope: unrelated refactors not required for "Connect Calc arrow, Tab and Enter cursor commands".

## Plan

Bind the native relative and input-navigation commands to the current Calc shell and mounted grid/editor. Port ScTable row/column traversal and the ScTabView Tab/Enter origin through native cursor selection owners. Preserve known schema defaults and original typed requests, document source edge conditions, and verify the focused workbench and core paths.

## Verify Steps

Run focused Calc keyboard, merged and protected cursor, input validation, selection mode, and page regression suites with one worker. Verify typed repeats, selected variants, Tab origin and mark retention, wrapped protected traversal, RTL and keyboard versus API selection behavior. Run office typecheck and scoped lint, format, docs, source provenance, dependency, file-size, pinned Calc resources and parity checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T12:00:54.014Z — VERIFY — ok

By: CODER

Note: 49 focused scenarios across ten Calc files passed. Native traversal fixtures, typed Sfx movement, edit validation, protection, static checks, and Calc inventory verified.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T12:00:53.371Z, excerpt_hash=sha256:3cd9f11c515c7cf0cea173d41653f075718bfc975528c4cce751b9283174e171

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021149-B2ZR4R/blueprint/resolved-snapshot.json
- old_digest: 2e2e5e65f75c7af5b724908e2f313b4a1db5b4394610802223e2b65f042752af
- current_digest: 2e2e5e65f75c7af5b724908e2f313b4a1db5b4394610802223e2b65f042752af
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021149-B2ZR4R

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021149-B2ZR4R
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

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{input-traversal,workbench,input-mode,input-group,validation-input,selection-mode,page-cursor,cursor-commands}.test.tsx src/sc/source/ui/view/tabview2-protection.test.ts src/sc/source/core/data/attarray.test.ts`
- Result: pass, 49 scenarios in 10 affected files. Includes pinned tdf95306, tdf122232, tdf123052, tdf132057, and the horizontal cursor sequence of tdf131455. Tab form positions, Enter return, API mode, arrow repeats, edit validation, and page/selection regressions passed.
- Command: office typecheck; scoped ESLint, formatting and JSDoc; module boundaries, file size, resource and policy routing checks; scoped runtime semantics/provenance, Calc parity inventory, and `git diff --check`.
- Result: pass. Eleven owners include eight pinned source mappings. The Calc registry reports zero semantic violations.
- Disposition: CALC-945 records preserved protection differences between axes. The tdf132057 and tdf131455 tests preserve native protected ranges, geometry, initial cursors and occupied positions using cached values or numeric placeholders in place of formulas. Their drawing content is omitted only in the fixtures. Configurable Enter direction and host Scroll Lock are outside this slice.
- Skipped: Full workspace test run under the active goal instruction.
