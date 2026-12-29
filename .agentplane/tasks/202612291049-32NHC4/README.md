---
id: "202612291049-32NHC4"
title: "Audit Calc reference outline mouse interaction"
result_summary: "Keep Calc reference drags in the captured split pane"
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
  updated_at: "2026-12-29T10:49:50.776Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T10:55:38.417Z"
  updated_by: "CODER"
  note: "Passed 45 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T10:55:39.886Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc reference drags in the captured split pane"
  evaluated_sha: "37b6e57a16b8bc0eaaaf64d28b413c2581b6fe6d"
  blueprint_digest: "c341c117d748198dc7bab067d8b547e0b73fda29416fbc7ae6ce20cdf64c16a5"
  evidence_refs:
    - ".agentplane/tasks/202612291049-32NHC4/README.md"
    - ".agentplane/tasks/202612291049-32NHC4/quality/20261229-105539886-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291049-32NHC4/quality/20261229-105539886-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291049-32NHC4/quality/20261229-105539886-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291049-32NHC4/blueprint/resolved-snapshot.json"
    - "37b6e57a16b8bc0eaaaf64d28b413c2581b6fe6d"
  findings:
    - "Passed 45 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "37b6e57a16b8bc0eaaaf64d28b413c2581b6fe6d"
  message: "🐛 32NHC4 code: Keep Calc reference drags in the captured split pane"
comments:
  -
    author: "CODER"
    body: "Start: trace Calc table command selection boundaries using pinned sources and targeted regressions."
  -
    author: "CODER"
    body: "Verified: Passed 45 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T10:49:51.377Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Calc table command selection boundaries using pinned sources and targeted regressions."
  -
    type: "verify"
    at: "2026-12-29T10:55:38.417Z"
    author: "CODER"
    state: "ok"
    note: "Passed 45 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T10:57:49.736Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 45 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T10:57:49.737Z"
doc_updated_by: "CODER"
description: "Compare existing Calc range finder outline hit testing and drag behavior for merged and mirrored sheets with pinned upstream. Fix confirmed discrepancies and verify through targeted tests."
sections:
  Summary: |-
    Audit Calc reference outline mouse interaction

    Compare existing Calc range finder outline hit testing and drag behavior for merged and mirrored sheets with pinned upstream. Fix confirmed discrepancies and verify through targeted tests.
  Scope: |-
    - In scope: Compare existing Calc range finder outline hit testing and drag behavior for merged and mirrored sheets with pinned upstream. Fix confirmed discrepancies and verify through targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Calc reference outline mouse interaction".
  Plan: "Trace range finder mouse interaction through Calc commands, reproduce reference outline discrepancies, correct affected range handling and add targeted regression coverage."
  Verify Steps: "Compare against pinned Calc selection handling. Run targeted Calc regression tests for reference hit testing and drag behavior, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T10:55:38.417Z — VERIFY — ok

    By: CODER

    Note: Passed 45 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T10:55:36.852Z, excerpt_hash=sha256:c448a7595bda66444c73ce89a5d70065d4331bc128067d6f81058dbae4548a72

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291049-32NHC4/blueprint/resolved-snapshot.json
    - old_digest: c341c117d748198dc7bab067d8b547e0b73fda29416fbc7ae6ce20cdf64c16a5
    - current_digest: c341c117d748198dc7bab067d8b547e0b73fda29416fbc7ae6ce20cdf64c16a5
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291049-32NHC4

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291049-32NHC4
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
    Command: cd apps/office && npm run test:calc -- calc-range-finder.test calc-page-break-drag.test calc-pointer-selection.test calc-pane-commands.test calc-formula-pointing.test inputhdl.rangefinder.test calc-auto-fill.test --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/calc-grid-pointer.ts apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/calc-grid-pointer.ts apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx
    Result: pass
    Evidence: Pinned gridwin.cxx HitRangeFinder tests the merged cell corner and RFMouseMove scrolls and samples the owning window even on release. gridwin2.cxx PagebreakMove shares the pane rules. Before correction crossing a normal divider retained row offset zero instead of scrolling the captured pane. Mounted LTR and RTL tests for both axes verify the merged corner, formula, scroll origins and stable F6 edit address on movement and release.
    Scope: Normal split pane drag tracking for existing Calc references and the shared page break path.
id_source: "generated"
---
## Summary

Audit Calc reference outline mouse interaction

Compare existing Calc range finder outline hit testing and drag behavior for merged and mirrored sheets with pinned upstream. Fix confirmed discrepancies and verify through targeted tests.

## Scope

- In scope: Compare existing Calc range finder outline hit testing and drag behavior for merged and mirrored sheets with pinned upstream. Fix confirmed discrepancies and verify through targeted tests.
- Out of scope: unrelated refactors not required for "Audit Calc reference outline mouse interaction".

## Plan

Trace range finder mouse interaction through Calc commands, reproduce reference outline discrepancies, correct affected range handling and add targeted regression coverage.

## Verify Steps

Compare against pinned Calc selection handling. Run targeted Calc regression tests for reference hit testing and drag behavior, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T10:55:38.417Z — VERIFY — ok

By: CODER

Note: Passed 45 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T10:55:36.852Z, excerpt_hash=sha256:c448a7595bda66444c73ce89a5d70065d4331bc128067d6f81058dbae4548a72

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291049-32NHC4/blueprint/resolved-snapshot.json
- old_digest: c341c117d748198dc7bab067d8b547e0b73fda29416fbc7ae6ce20cdf64c16a5
- current_digest: c341c117d748198dc7bab067d8b547e0b73fda29416fbc7ae6ce20cdf64c16a5
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291049-32NHC4

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291049-32NHC4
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

Command: cd apps/office && npm run test:calc -- calc-range-finder.test calc-page-break-drag.test calc-pointer-selection.test calc-pane-commands.test calc-formula-pointing.test inputhdl.rangefinder.test calc-auto-fill.test --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/calc-grid-pointer.ts apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/calc-grid-pointer.ts apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx
Result: pass
Evidence: Pinned gridwin.cxx HitRangeFinder tests the merged cell corner and RFMouseMove scrolls and samples the owning window even on release. gridwin2.cxx PagebreakMove shares the pane rules. Before correction crossing a normal divider retained row offset zero instead of scrolling the captured pane. Mounted LTR and RTL tests for both axes verify the merged corner, formula, scroll origins and stable F6 edit address on movement and release.
Scope: Normal split pane drag tracking for existing Calc references and the shared page break path.
