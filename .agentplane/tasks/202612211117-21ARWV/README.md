---
id: "202612211117-21ARWV"
title: "Audit Writer vertical caret travel across visual lines"
result_summary: "Aligned Writer vertical cursor travel with native preferred column handling."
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
  updated_at: "2026-12-21T11:17:42.799Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T11:21:57.863Z"
  updated_by: "CODER"
  note: "Verified deb8761b3 with 43 focused unit tests, 22 Chrome cases plus 4 overlapping checks, build, types, scoped lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T11:21:58.367Z"
  updated_by: "EVALUATOR"
  note: "Writer keeps the preferred visual column across body and cell boundaries."
  evaluated_sha: "deb8761b3cc94869fd334c9772dbb49631d3011c"
  blueprint_digest: "a1c46ec610877e0983dd4e5049190ac07116401a6f36747181d3351dd1e75085"
  evidence_refs:
    - ".agentplane/tasks/202612211117-21ARWV/README.md"
    - ".agentplane/tasks/202612211117-21ARWV/quality/20261221-112158367-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211117-21ARWV/quality/20261221-112158367-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211117-21ARWV/quality/20261221-112158367-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211117-21ARWV/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/e2e/native-line-margin.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-geometry.ts"
  findings:
    - "Reproduced offset 1 instead of 5 and verified the corrected result in both directions."
commit:
  hash: "deb8761b3cc94869fd334c9772dbb49631d3011c"
  message: "🐛 21ARWV code: retain Writer vertical caret position across body and table lines"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer line navigation and preferred horizontal position."
  -
    author: "CODER"
    body: "Verified: Writer line travel across body and table boundaries passes focused tests and static checks."
events:
  -
    type: "status"
    at: "2026-12-21T11:17:43.160Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer line navigation and preferred horizontal position."
  -
    type: "verify"
    at: "2026-12-21T11:21:57.863Z"
    author: "CODER"
    state: "ok"
    note: "Verified deb8761b3 with 43 focused unit tests, 22 Chrome cases plus 4 overlapping checks, build, types, scoped lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T11:23:12.472Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer line travel across body and table boundaries passes focused tests and static checks."
doc_version: 3
doc_updated_at: "2026-12-21T11:23:12.473Z"
doc_updated_by: "CODER"
description: "Compare connected Writer Up and Down keys and selection with native line and paragraph travel, including tables. Fix discrepancies without changing dialogs or file workflows."
sections:
  Summary: |-
    Audit Writer vertical caret travel across visual lines

    Compare connected Writer Up and Down keys and selection with native line and paragraph travel, including tables. Fix discrepancies without changing dialogs or file workflows.
  Scope: |-
    - In scope: Compare connected Writer Up and Down keys and selection with native line and paragraph travel, including tables. Fix discrepancies without changing dialogs or file workflows.
    - Out of scope: unrelated refactors not required for "Audit Writer vertical caret travel across visual lines".
  Plan: "Check vertical caret movement across wrapped lines, paragraphs and tables in Writer against SwCursorShell, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace native cursor movement. Run focused Writer keyboard tests and browser scenarios. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T11:21:57.863Z — VERIFY — ok

    By: CODER

    Note: Verified deb8761b3 with 43 focused unit tests, 22 Chrome cases plus 4 overlapping checks, build, types, scoped lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T11:21:57.240Z, excerpt_hash=sha256:fc321075db3a3447493016424804a8c2f619f1504f2145056cb47cc871dfa1dc

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211117-21ARWV/blueprint/resolved-snapshot.json
    - old_digest: a1c46ec610877e0983dd4e5049190ac07116401a6f36747181d3351dd1e75085
    - current_digest: a1c46ec610877e0983dd4e5049190ac07116401a6f36747181d3351dd1e75085
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211117-21ARWV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211117-21ARWV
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
    Scope covers Writer vertical arrow travel in the existing document editor. Compared SwCursor::UpDown in sw/source/core/crsr/swcrsr.cxx, SwCursorShell::UpDown and UpdateCursor in crsrsh.cxx and SwTextFrame::UnitUp_ and UnitDown_ in sw/source/core/text/frmcrsr.cxx under vendor/libreoffice-reference. Before the change, the Chrome body-to-cell regression landed at offset 1 instead of 5. A common frame-relative coordinate now survives short lines across the body and table, including a first successful boundary key. The next unsuccessful movement clears it. Dialogs and file workflows are unchanged.

    Evidence from apps/office
    - npm run test:writer -- browser-writer-edit-window.test.ts writer-geometry.test.ts writer-selection.test.ts native-line-margin.test.tsx native-section-navigation.test.tsx native-table-selection.test.tsx native-label-affinity.test.tsx --maxWorkers=2
    - npm run typecheck
    - ../../node_modules/.bin/vite build
    - From root, node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --project=writer --reporter=list writer-table-travel writer-table-navigation native-line-margin --workers=2
    - The additional cases ran against the same preview with --config apps/office/playwright.travel.config.ts --project=writer writer-table-travel native-line-margin -g "body line travel|visual-line Home|from body through". Both temporary Chrome channel configs were removed.
    - Prettier and ESLint --max-warnings 0 scoped to the four changed files and git diff --cached --check.

    Result was 43 unit tests, 22 targeted Chrome cases and 4 overlapping focused checks passing. The latter cover both viewport widths with wrapped lines, Shift reversal, body and cell transitions, edge key repetition and typing. Static checks passed. No full suite.
id_source: "generated"
---
## Summary

Audit Writer vertical caret travel across visual lines

Compare connected Writer Up and Down keys and selection with native line and paragraph travel, including tables. Fix discrepancies without changing dialogs or file workflows.

## Scope

- In scope: Compare connected Writer Up and Down keys and selection with native line and paragraph travel, including tables. Fix discrepancies without changing dialogs or file workflows.
- Out of scope: unrelated refactors not required for "Audit Writer vertical caret travel across visual lines".

## Plan

Check vertical caret movement across wrapped lines, paragraphs and tables in Writer against SwCursorShell, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace native cursor movement. Run focused Writer keyboard tests and browser scenarios. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T11:21:57.863Z — VERIFY — ok

By: CODER

Note: Verified deb8761b3 with 43 focused unit tests, 22 Chrome cases plus 4 overlapping checks, build, types, scoped lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T11:21:57.240Z, excerpt_hash=sha256:fc321075db3a3447493016424804a8c2f619f1504f2145056cb47cc871dfa1dc

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211117-21ARWV/blueprint/resolved-snapshot.json
- old_digest: a1c46ec610877e0983dd4e5049190ac07116401a6f36747181d3351dd1e75085
- current_digest: a1c46ec610877e0983dd4e5049190ac07116401a6f36747181d3351dd1e75085
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211117-21ARWV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211117-21ARWV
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

Scope covers Writer vertical arrow travel in the existing document editor. Compared SwCursor::UpDown in sw/source/core/crsr/swcrsr.cxx, SwCursorShell::UpDown and UpdateCursor in crsrsh.cxx and SwTextFrame::UnitUp_ and UnitDown_ in sw/source/core/text/frmcrsr.cxx under vendor/libreoffice-reference. Before the change, the Chrome body-to-cell regression landed at offset 1 instead of 5. A common frame-relative coordinate now survives short lines across the body and table, including a first successful boundary key. The next unsuccessful movement clears it. Dialogs and file workflows are unchanged.

Evidence from apps/office
- npm run test:writer -- browser-writer-edit-window.test.ts writer-geometry.test.ts writer-selection.test.ts native-line-margin.test.tsx native-section-navigation.test.tsx native-table-selection.test.tsx native-label-affinity.test.tsx --maxWorkers=2
- npm run typecheck
- ../../node_modules/.bin/vite build
- From root, node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --project=writer --reporter=list writer-table-travel writer-table-navigation native-line-margin --workers=2
- The additional cases ran against the same preview with --config apps/office/playwright.travel.config.ts --project=writer writer-table-travel native-line-margin -g "body line travel|visual-line Home|from body through". Both temporary Chrome channel configs were removed.
- Prettier and ESLint --max-warnings 0 scoped to the four changed files and git diff --cached --check.

Result was 43 unit tests, 22 targeted Chrome cases and 4 overlapping focused checks passing. The latter cover both viewport widths with wrapped lines, Shift reversal, body and cell transitions, edge key repetition and typing. Static checks passed. No full suite.
