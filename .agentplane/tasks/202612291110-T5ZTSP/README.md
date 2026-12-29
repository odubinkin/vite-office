---
id: "202612291110-T5ZTSP"
title: "Audit Writer arrow travel across merged table cells"
result_summary: "Retain Writer arrow coordinates across intervening narrow tables"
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
  updated_at: "2026-12-29T11:10:51.371Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T11:20:44.468Z"
  updated_by: "CODER"
  note: "Passed 22 related Writer browser cases and the corrected regression separately, Vite build, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T11:20:45.646Z"
  updated_by: "EVALUATOR"
  note: "Retain Writer arrow coordinates across intervening narrow tables"
  evaluated_sha: "7799afd07754962f0b49b390c11d46fa0c6e7b02"
  blueprint_digest: "c943d32eecd99bb7480a2c079ef6f1e76c48d70b5ebcbfb349d5cdadc5041102"
  evidence_refs:
    - ".agentplane/tasks/202612291110-T5ZTSP/README.md"
    - ".agentplane/tasks/202612291110-T5ZTSP/quality/20261229-112045646-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291110-T5ZTSP/quality/20261229-112045646-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291110-T5ZTSP/quality/20261229-112045646-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291110-T5ZTSP/blueprint/resolved-snapshot.json"
    - "7799afd07754962f0b49b390c11d46fa0c6e7b02"
  findings:
    - "Passed 22 related Writer browser cases and the corrected regression separately, Vite build, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "7799afd07754962f0b49b390c11d46fa0c6e7b02"
  message: "🐛 T5ZTSP code: Retain Writer arrow coordinates across intervening narrow tables"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Writer table tracking in existing arrow navigation."
  -
    author: "CODER"
    body: "Verified: Passed 22 related Writer browser cases and the corrected regression separately, Vite build, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T11:10:52.044Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer table tracking in existing arrow navigation."
  -
    type: "verify"
    at: "2026-12-29T11:20:44.468Z"
    author: "CODER"
    state: "ok"
    note: "Passed 22 related Writer browser cases and the corrected regression separately, Vite build, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T11:22:13.874Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 22 related Writer browser cases and the corrected regression separately, Vite build, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T11:22:13.875Z"
doc_updated_by: "CODER"
description: "Compare existing Writer vertical arrow navigation, caret position and viewport behavior at merged table boundaries against the pinned source. Reproduce and fix confirmed differences."
sections:
  Summary: |-
    Audit Writer arrow travel across merged table cells

    Compare existing Writer vertical arrow navigation, caret position and viewport behavior at merged table boundaries against the pinned source. Reproduce and fix confirmed differences.
  Scope: |-
    - In scope: Compare existing Writer vertical arrow navigation, caret position and viewport behavior at merged table boundaries against the pinned source. Reproduce and fix confirmed differences.
    - Out of scope: unrelated refactors not required for "Audit Writer arrow travel across merged table cells".
  Plan: "Compare Writer table transitions to pinned Writer, reproduce discrepancies in targeted tests, fix existing cursor travel, run targeted checks and close."
  Verify Steps: |-
    1. Compare arrow travel with pinned Writer cursor and layout source.
    2. Run targeted Writer navigation tests including a table boundary regression.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T11:20:44.468Z — VERIFY — ok

    By: CODER

    Note: Passed 22 related Writer browser cases and the corrected regression separately, Vite build, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T11:20:42.475Z, excerpt_hash=sha256:a6a2e9ed655ef1fca22aa80904b182eb3d3b37016b8ce5ccf3401ee58eea9619

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291110-T5ZTSP/blueprint/resolved-snapshot.json
    - old_digest: c943d32eecd99bb7480a2c079ef6f1e76c48d70b5ebcbfb349d5cdadc5041102
    - current_digest: c943d32eecd99bb7480a2c079ef6f1e76c48d70b5ebcbfb349d5cdadc5041102
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291110-T5ZTSP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291110-T5ZTSP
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
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.T5ZTSP.config.ts --project writer --workers=2 writer-table-travel.spec.ts -g "vertical travel|crosses a merged column|skips covered fragments of a merged cell|Shift down uses the final caret|table arrows retain column|Vertical arrows follow|RTL table text" writer-table-navigation.spec.ts --timeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.T5ZTSP.config.ts --project writer --workers=1 writer-table-travel.spec.ts -g "narrow intervening"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/e2e/writer-table-travel.spec.ts
    Result: pass after fixture correction
    Evidence: Pinned sw/source/core/layout/trvlfrm.cxx lcl_UpDown clamps only the initial candidate and translates coordinates between outer tables. The browser run passed 22 existing cases. The new fixture initially used automatic widths. With fixed left alignment and measured widths the same test failed on the isolated baseline build at Narrow0 instead of After1 and passed on the changed build, including reverse travel, direct entry, viewport and editing. Bundled Chromium was unavailable. Temporary config copied from .agentplane/tmp/playwright.local.config.ts selected installed Chrome and was removed after testing.
    Scope: Existing vertical Writer arrow travel across adjacent and merged table frames.
id_source: "generated"
---
## Summary

Audit Writer arrow travel across merged table cells

Compare existing Writer vertical arrow navigation, caret position and viewport behavior at merged table boundaries against the pinned source. Reproduce and fix confirmed differences.

## Scope

- In scope: Compare existing Writer vertical arrow navigation, caret position and viewport behavior at merged table boundaries against the pinned source. Reproduce and fix confirmed differences.
- Out of scope: unrelated refactors not required for "Audit Writer arrow travel across merged table cells".

## Plan

Compare Writer table transitions to pinned Writer, reproduce discrepancies in targeted tests, fix existing cursor travel, run targeted checks and close.

## Verify Steps

1. Compare arrow travel with pinned Writer cursor and layout source.
2. Run targeted Writer navigation tests including a table boundary regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T11:20:44.468Z — VERIFY — ok

By: CODER

Note: Passed 22 related Writer browser cases and the corrected regression separately, Vite build, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T11:20:42.475Z, excerpt_hash=sha256:a6a2e9ed655ef1fca22aa80904b182eb3d3b37016b8ce5ccf3401ee58eea9619

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291110-T5ZTSP/blueprint/resolved-snapshot.json
- old_digest: c943d32eecd99bb7480a2c079ef6f1e76c48d70b5ebcbfb349d5cdadc5041102
- current_digest: c943d32eecd99bb7480a2c079ef6f1e76c48d70b5ebcbfb349d5cdadc5041102
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291110-T5ZTSP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291110-T5ZTSP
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

Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.T5ZTSP.config.ts --project writer --workers=2 writer-table-travel.spec.ts -g "vertical travel|crosses a merged column|skips covered fragments of a merged cell|Shift down uses the final caret|table arrows retain column|Vertical arrows follow|RTL table text" writer-table-navigation.spec.ts --timeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.T5ZTSP.config.ts --project writer --workers=1 writer-table-travel.spec.ts -g "narrow intervening"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/e2e/writer-table-travel.spec.ts
Result: pass after fixture correction
Evidence: Pinned sw/source/core/layout/trvlfrm.cxx lcl_UpDown clamps only the initial candidate and translates coordinates between outer tables. The browser run passed 22 existing cases. The new fixture initially used automatic widths. With fixed left alignment and measured widths the same test failed on the isolated baseline build at Narrow0 instead of After1 and passed on the changed build, including reverse travel, direct entry, viewport and editing. Bundled Chromium was unavailable. Temporary config copied from .agentplane/tmp/playwright.local.config.ts selected installed Chrome and was removed after testing.
Scope: Existing vertical Writer arrow travel across adjacent and merged table frames.
