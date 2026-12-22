---
id: "202612220932-XVACAF"
title: "Audit Writer arrow selection across table paragraphs"
result_summary: "Aligned Writer single-box downward travel with SwCursor."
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
  updated_at: "2026-12-22T09:32:40.038Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T09:41:35.864Z"
  updated_by: "CODER"
  note: "Verified 2ee999225 with 80 targeted tests, 16 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T09:41:36.409Z"
  updated_by: "EVALUATOR"
  note: "Single-box Shift Down resolves the correct nested column and paragraph edge."
  evaluated_sha: "2ee999225cd24279f939c7ce851a1e3a1cf8de00"
  blueprint_digest: "75c575d1f15658af86dc00c4204215cf9a9c9315dee0082a9d2f4f708f9671ba"
  evidence_refs:
    - ".agentplane/tasks/202612220932-XVACAF/README.md"
    - ".agentplane/tasks/202612220932-XVACAF/quality/20261222-094136409-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220932-XVACAF/quality/20261222-094136409-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220932-XVACAF/quality/20261222-094136409-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220932-XVACAF/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-geometry.ts"
  findings:
    - "The nested merged row regression selected Left before the fix and Right after it."
commit:
  hash: "2ee999225cd24279f939c7ce851a1e3a1cf8de00"
  message: "🐛 XVACAF code: use the final cell paragraph for Writer single-box downward travel"
comments:
  -
    author: "CODER"
    body: "Start: compare table paragraph cursor travel and selection with upstream."
  -
    author: "CODER"
    body: "Verified: 80 targeted tests, 16 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T09:32:40.397Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare table paragraph cursor travel and selection with upstream."
  -
    type: "verify"
    at: "2026-12-22T09:41:35.864Z"
    author: "CODER"
    state: "ok"
    note: "Verified 2ee999225 with 80 targeted tests, 16 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T09:42:52.156Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 80 targeted tests, 16 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T09:42:52.156Z"
doc_updated_by: "CODER"
description: "Compare connected Writer cursor travel across multiple paragraphs in table cells with SwCursor and fix verified differences."
sections:
  Summary: |-
    Audit Writer arrow selection across table paragraphs

    Compare connected Writer cursor travel across multiple paragraphs in table cells with SwCursor and fix verified differences.
  Scope: |-
    - In scope: Compare connected Writer cursor travel across multiple paragraphs in table cells with SwCursor and fix verified differences.
    - Out of scope: unrelated refactors not required for "Audit Writer arrow selection across table paragraphs".
  Plan: "Compare Writer table paragraph arrow travel and selection with upstream, reproduce mismatches, correct connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwCursor and Writer keyboard routing. Run targeted Writer tests, targeted browser checks, scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T09:41:35.864Z — VERIFY — ok

    By: CODER

    Note: Verified 2ee999225 with 80 targeted tests, 16 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T09:41:35.047Z, excerpt_hash=sha256:6c389fd8c1a7c095774aa1326dafcd7931b98fbb757c7ac4299281b64e744e10

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220932-XVACAF/blueprint/resolved-snapshot.json
    - old_digest: 75c575d1f15658af86dc00c4204215cf9a9c9315dee0082a9d2f4f708f9671ba
    - current_digest: 75c575d1f15658af86dc00c4204215cf9a9c9315dee0082a9d2f4f708f9671ba
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220932-XVACAF

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220932-XVACAF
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
    SwCursor::UpDown moves to the last paragraph before UnitDown when a table cursor returns to one box. lcl_UpDown uses the actual caret in nested tables. The original code selected Left instead of Right under a merged box. SwCursor::IsSelOvr restores the original point when exiting into body text. The imported ODT included a trailing paragraph, so the no-following-frame edge was verified separately at geometry level.
    Command: cd apps/office && npm run test:writer -- writer-geometry.test native-table-traversal.test native-table-selection.test native-table-cursor-rings.test
    Result: pass. Evidence: 80 tests. Scope: Writer geometry, cursor and table selection.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --workers=1 --reporter=list writer-table-travel.spec -g 'multi-paragraph cell|nested merged row|Shift vertical travel|Shift travel|Shift arrows|Shift End and Home'
    Result: pass. Evidence: 16 passed in Chrome. Scope: Writer keyboard selection and viewport. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Audit Writer arrow selection across table paragraphs

Compare connected Writer cursor travel across multiple paragraphs in table cells with SwCursor and fix verified differences.

## Scope

- In scope: Compare connected Writer cursor travel across multiple paragraphs in table cells with SwCursor and fix verified differences.
- Out of scope: unrelated refactors not required for "Audit Writer arrow selection across table paragraphs".

## Plan

Compare Writer table paragraph arrow travel and selection with upstream, reproduce mismatches, correct connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwCursor and Writer keyboard routing. Run targeted Writer tests, targeted browser checks, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T09:41:35.864Z — VERIFY — ok

By: CODER

Note: Verified 2ee999225 with 80 targeted tests, 16 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T09:41:35.047Z, excerpt_hash=sha256:6c389fd8c1a7c095774aa1326dafcd7931b98fbb757c7ac4299281b64e744e10

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220932-XVACAF/blueprint/resolved-snapshot.json
- old_digest: 75c575d1f15658af86dc00c4204215cf9a9c9315dee0082a9d2f4f708f9671ba
- current_digest: 75c575d1f15658af86dc00c4204215cf9a9c9315dee0082a9d2f4f708f9671ba
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220932-XVACAF

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220932-XVACAF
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

SwCursor::UpDown moves to the last paragraph before UnitDown when a table cursor returns to one box. lcl_UpDown uses the actual caret in nested tables. The original code selected Left instead of Right under a merged box. SwCursor::IsSelOvr restores the original point when exiting into body text. The imported ODT included a trailing paragraph, so the no-following-frame edge was verified separately at geometry level.
Command: cd apps/office && npm run test:writer -- writer-geometry.test native-table-traversal.test native-table-selection.test native-table-cursor-rings.test
Result: pass. Evidence: 80 tests. Scope: Writer geometry, cursor and table selection.
Command: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --workers=1 --reporter=list writer-table-travel.spec -g 'multi-paragraph cell|nested merged row|Shift vertical travel|Shift travel|Shift arrows|Shift End and Home'
Result: pass. Evidence: 16 passed in Chrome. Scope: Writer keyboard selection and viewport. Temporary Chrome config removed.
