---
id: "202612211123-JCJCHS"
title: "Audit Calc cell arrow movement and range extension"
result_summary: "Aligned Calc selection feedback with native range movement."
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
  updated_at: "2026-12-21T11:23:40.731Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T11:28:44.396Z"
  updated_by: "CODER"
  note: "Verified d4adc5172 with 58 focused unit tests, 9 Chrome checks, build, types, scoped lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T11:28:44.892Z"
  updated_by: "EVALUATOR"
  note: "Calc shows the current selection when extending and shrinking ranges."
  evaluated_sha: "d4adc5172f2b7d409c78ccc60ca153a9f2ea2947"
  blueprint_digest: "9dee279a7952b96e4027f39162b6c0bf497c41c51a93ea6a146b4a1954f5db49"
  evidence_refs:
    - ".agentplane/tasks/202612211123-JCJCHS/README.md"
    - ".agentplane/tasks/202612211123-JCJCHS/quality/20261221-112844892-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211123-JCJCHS/quality/20261221-112844892-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211123-JCJCHS/quality/20261221-112844892-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211123-JCJCHS/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-name-box.test.tsx"
    - "apps/office/src/sc/source/ui/view/tabview2.ts"
  findings:
    - "The two stale name-box values reproduced in Chrome now match the selected ranges and repeated keyboard selection is published."
commit:
  hash: "d4adc5172f2b7d409c78ccc60ca153a9f2ea2947"
  message: "🐛 JCJCHS code: refresh Calc range feedback on Shift travel and repeated selections"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc arrow key movement and selection."
  -
    author: "CODER"
    body: "Verified: Calc cell navigation and range selection feedback pass the focused checks and static validation."
events:
  -
    type: "status"
    at: "2026-12-21T11:23:41.114Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc arrow key movement and selection."
  -
    type: "verify"
    at: "2026-12-21T11:28:44.396Z"
    author: "CODER"
    state: "ok"
    note: "Verified d4adc5172 with 58 focused unit tests, 9 Chrome checks, build, types, scoped lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T11:29:58.115Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc cell navigation and range selection feedback pass the focused checks and static validation."
doc_version: 3
doc_updated_at: "2026-12-21T11:29:58.116Z"
doc_updated_by: "CODER"
description: "Compare existing Calc keyboard cell movement and Shift selection against upstream ScTabView including merged and hidden cells. Correct mismatches without new commands, dialog or file workflow changes."
sections:
  Summary: |-
    Audit Calc cell arrow movement and range extension

    Compare existing Calc keyboard cell movement and Shift selection against upstream ScTabView including merged and hidden cells. Correct mismatches without new commands, dialog or file workflow changes.
  Scope: |-
    - In scope: Compare existing Calc keyboard cell movement and Shift selection against upstream ScTabView including merged and hidden cells. Correct mismatches without new commands, dialog or file workflow changes.
    - Out of scope: unrelated refactors not required for "Audit Calc cell arrow movement and range extension".
  Plan: "Check Calc directional travel and Shift selection against ScTabView, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace upstream Calc cursor and selection code. Run targeted Calc movement unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T11:28:44.396Z — VERIFY — ok

    By: CODER

    Note: Verified d4adc5172 with 58 focused unit tests, 9 Chrome checks, build, types, scoped lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T11:28:43.773Z, excerpt_hash=sha256:e8242681e4c5baf31e9d2752dd32a71d7d7774569ce5748bccc2abe2ef09660d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211123-JCJCHS/blueprint/resolved-snapshot.json
    - old_digest: 9dee279a7952b96e4027f39162b6c0bf497c41c51a93ea6a146b4a1954f5db49
    - current_digest: 9dee279a7952b96e4027f39162b6c0bf497c41c51a93ea6a146b4a1954f5db49
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211123-JCJCHS

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211123-JCJCHS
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
    Scope covers connected Calc cell movement, range extension and selection feedback. Reviewed vendor/libreoffice-reference/sc/source/ui/view/tabview2.cxx and tabview3.cxx for MoveCursorRel, ExpandBlock, MarkCursor and SelectionChanged, sc/source/ui/app/inputhdl.cxx for SetPosString and officecfg/registry/data/org/openoffice/Office/Accelerators.xcu for Shift+Backspace. Reproduced B2 instead of B2:B80 and B3 instead of B3:D4 in Chrome. Repeated ranges were also incorrectly suppressed because ResetMark retains old coordinates. Current marks now drive the existing position field after selection changes while the input draft remains independent of unrelated refreshes. No new command or file or dialog changes.

    Evidence from apps/office
    - npm run test:calc -- calc-name-box.test.tsx calc-deselect.test.tsx calc-deselect-bindings.test.tsx calc-cell-selection.test.tsx tabview2-protection.test.ts tabview3.test.ts calc-matrix-selection.test.tsx calc-workbench.test.tsx column-geometry.test.ts row-visibility.test.ts --maxWorkers=2
    - npm run typecheck
    - ../../node_modules/.bin/vite build
    - From root, node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --project=calc --reporter=list calc/cell-selection calc/formula-pointing --workers=2 with temporary Chrome channel config removed.
    - Prettier and ESLint --max-warnings 0 scoped to the six changed files and git diff --cached --check.

    Result was 58 unit tests and 9 Chrome checks passing, including reverse Shift travel over merges, hidden rows and columns, data jumps, named ranges and formula references. Corrected a test assumption about Escape after checking the original Shift+Backspace binding. Static checks passed. No full run.
id_source: "generated"
---
## Summary

Audit Calc cell arrow movement and range extension

Compare existing Calc keyboard cell movement and Shift selection against upstream ScTabView including merged and hidden cells. Correct mismatches without new commands, dialog or file workflow changes.

## Scope

- In scope: Compare existing Calc keyboard cell movement and Shift selection against upstream ScTabView including merged and hidden cells. Correct mismatches without new commands, dialog or file workflow changes.
- Out of scope: unrelated refactors not required for "Audit Calc cell arrow movement and range extension".

## Plan

Check Calc directional travel and Shift selection against ScTabView, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace upstream Calc cursor and selection code. Run targeted Calc movement unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T11:28:44.396Z — VERIFY — ok

By: CODER

Note: Verified d4adc5172 with 58 focused unit tests, 9 Chrome checks, build, types, scoped lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T11:28:43.773Z, excerpt_hash=sha256:e8242681e4c5baf31e9d2752dd32a71d7d7774569ce5748bccc2abe2ef09660d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211123-JCJCHS/blueprint/resolved-snapshot.json
- old_digest: 9dee279a7952b96e4027f39162b6c0bf497c41c51a93ea6a146b4a1954f5db49
- current_digest: 9dee279a7952b96e4027f39162b6c0bf497c41c51a93ea6a146b4a1954f5db49
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211123-JCJCHS

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211123-JCJCHS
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

Scope covers connected Calc cell movement, range extension and selection feedback. Reviewed vendor/libreoffice-reference/sc/source/ui/view/tabview2.cxx and tabview3.cxx for MoveCursorRel, ExpandBlock, MarkCursor and SelectionChanged, sc/source/ui/app/inputhdl.cxx for SetPosString and officecfg/registry/data/org/openoffice/Office/Accelerators.xcu for Shift+Backspace. Reproduced B2 instead of B2:B80 and B3 instead of B3:D4 in Chrome. Repeated ranges were also incorrectly suppressed because ResetMark retains old coordinates. Current marks now drive the existing position field after selection changes while the input draft remains independent of unrelated refreshes. No new command or file or dialog changes.

Evidence from apps/office
- npm run test:calc -- calc-name-box.test.tsx calc-deselect.test.tsx calc-deselect-bindings.test.tsx calc-cell-selection.test.tsx tabview2-protection.test.ts tabview3.test.ts calc-matrix-selection.test.tsx calc-workbench.test.tsx column-geometry.test.ts row-visibility.test.ts --maxWorkers=2
- npm run typecheck
- ../../node_modules/.bin/vite build
- From root, node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --project=calc --reporter=list calc/cell-selection calc/formula-pointing --workers=2 with temporary Chrome channel config removed.
- Prettier and ESLint --max-warnings 0 scoped to the six changed files and git diff --cached --check.

Result was 58 unit tests and 9 Chrome checks passing, including reverse Shift travel over merges, hidden rows and columns, data jumps, named ranges and formula references. Corrected a test assumption about Escape after checking the original Shift+Backspace binding. Static checks passed. No full run.
