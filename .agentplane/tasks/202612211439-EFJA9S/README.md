---
id: "202612211439-EFJA9S"
title: "Review Writer viewport keyboard travel"
result_summary: "Aligned reversible Writer screen travel, selection and split paragraph focus with native behavior."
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
  updated_at: "2026-12-21T14:39:25.176Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T14:50:58.200Z"
  updated_by: "CODER"
  note: "Verified c67c66e7e with 70 targeted unit and 18 browser checks plus production build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T14:50:58.683Z"
  updated_by: "EVALUATOR"
  note: "Writer content travel follows screen geometry and resolves split paragraph ownership."
  evaluated_sha: "c67c66e7ea34f9b0a216c6734dba4cc98504c0fe"
  blueprint_digest: "a0f0e9a0cac35a63e87e08a632cabe0620fa75afcac86dcf43b51056b66f1ef5"
  evidence_refs:
    - ".agentplane/tasks/202612211439-EFJA9S/README.md"
    - ".agentplane/tasks/202612211439-EFJA9S/quality/20261221-145058683-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211439-EFJA9S/quality/20261221-145058683-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211439-EFJA9S/quality/20261221-145058683-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211439-EFJA9S/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-navigation.spec.ts"
    - "apps/office/e2e/writer-viewport.spec.ts"
  findings:
    - "The active fragment now follows native right-margin affinity. Chrome retained the second column through repeated screen moves and returned to the original caret."
commit:
  hash: "c67c66e7ea34f9b0a216c6734dba4cc98504c0fe"
  message: "🐛 EFJA9S code: follow Writer screen travel and physical page cursor boundaries"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer keyboard travel and viewport alignment."
  -
    author: "CODER"
    body: "Verified: Writer screen and physical page navigation passed targeted checks."
events:
  -
    type: "status"
    at: "2026-12-21T14:39:25.537Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer keyboard travel and viewport alignment."
  -
    type: "verify"
    at: "2026-12-21T14:50:58.200Z"
    author: "CODER"
    state: "ok"
    note: "Verified c67c66e7e with 70 targeted unit and 18 browser checks plus production build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-21T14:52:08.859Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer screen and physical page navigation passed targeted checks."
doc_version: 3
doc_updated_at: "2026-12-21T14:52:08.859Z"
doc_updated_by: "CODER"
description: "Compare already connected Writer keyboard travel across screens in body text and tables with native behavior and correct mismatches, preserving dialog and file behavior."
sections:
  Summary: |-
    Review Writer viewport keyboard travel

    Compare already connected Writer keyboard travel across screens in body text and tables with native behavior and correct mismatches, preserving dialog and file behavior.
  Scope: |-
    - In scope: Compare already connected Writer keyboard travel across screens in body text and tables with native behavior and correct mismatches, preserving dialog and file behavior.
    - Out of scope: unrelated refactors not required for "Review Writer viewport keyboard travel".
  Plan: "Check keyboard travel across Writer screens, selection and scroll against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer shell and viewport handlers. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T14:50:58.200Z — VERIFY — ok

    By: CODER

    Note: Verified c67c66e7e with 70 targeted unit and 18 browser checks plus production build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T14:50:57.573Z, excerpt_hash=sha256:99fe2e0c4f557847bead5bafbf905913d0a5ebce70c0cd202b7948649715a87e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211439-EFJA9S/blueprint/resolved-snapshot.json
    - old_digest: a0f0e9a0cac35a63e87e08a632cabe0620fa75afcac86dcf43b51056b66f1ef5
    - current_digest: a0f0e9a0cac35a63e87e08a632cabe0620fa75afcac86dcf43b51056b66f1ef5
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211439-EFJA9S

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211439-EFJA9S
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
  Findings: "Traced sw/source/uibase/uiview/viewport.cxx, view2.cxx, wrtsh/move.cxx PushCursor and PopCursor, sw/source/core/layout/trvlfrm.cxx GetNextPrevContentPos and crsrsh.hxx IsCursorVisible. The default Shift+PageDown missed the expected position by 228.49px on a 17px glyph. Alt+PageDown scrolled to page two but left DOM focus at the preceding shared fragment. Chrome now confirms physical alignment, horizontal clipping, directional page reversal, table column retention and manual scroll recovery. Corrected a stale table Tab expectation against edtwin.cxx KEY_MOD1 and KEY_MOD2. In apps/office ran npm run test:writer -- native-line-margin native-cursor-frame-chain writer-geometry.test.ts browser-writer-edit-window.test.ts WriterGotoPage WriterNavigator.test.tsx native-table-tab --maxWorkers=1 (70 passed), vite build and npm run typecheck. Chrome Playwright targeted 18 cases in writer-viewport, writer-table-navigation and writer-navigator. Scoped ESLint, Prettier and cached whitespace checks passed. Temporary Playwright configuration removed."
id_source: "generated"
---
## Summary

Review Writer viewport keyboard travel

Compare already connected Writer keyboard travel across screens in body text and tables with native behavior and correct mismatches, preserving dialog and file behavior.

## Scope

- In scope: Compare already connected Writer keyboard travel across screens in body text and tables with native behavior and correct mismatches, preserving dialog and file behavior.
- Out of scope: unrelated refactors not required for "Review Writer viewport keyboard travel".

## Plan

Check keyboard travel across Writer screens, selection and scroll against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer shell and viewport handlers. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T14:50:58.200Z — VERIFY — ok

By: CODER

Note: Verified c67c66e7e with 70 targeted unit and 18 browser checks plus production build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T14:50:57.573Z, excerpt_hash=sha256:99fe2e0c4f557847bead5bafbf905913d0a5ebce70c0cd202b7948649715a87e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211439-EFJA9S/blueprint/resolved-snapshot.json
- old_digest: a0f0e9a0cac35a63e87e08a632cabe0620fa75afcac86dcf43b51056b66f1ef5
- current_digest: a0f0e9a0cac35a63e87e08a632cabe0620fa75afcac86dcf43b51056b66f1ef5
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211439-EFJA9S

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211439-EFJA9S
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

Traced sw/source/uibase/uiview/viewport.cxx, view2.cxx, wrtsh/move.cxx PushCursor and PopCursor, sw/source/core/layout/trvlfrm.cxx GetNextPrevContentPos and crsrsh.hxx IsCursorVisible. The default Shift+PageDown missed the expected position by 228.49px on a 17px glyph. Alt+PageDown scrolled to page two but left DOM focus at the preceding shared fragment. Chrome now confirms physical alignment, horizontal clipping, directional page reversal, table column retention and manual scroll recovery. Corrected a stale table Tab expectation against edtwin.cxx KEY_MOD1 and KEY_MOD2. In apps/office ran npm run test:writer -- native-line-margin native-cursor-frame-chain writer-geometry.test.ts browser-writer-edit-window.test.ts WriterGotoPage WriterNavigator.test.tsx native-table-tab --maxWorkers=1 (70 passed), vite build and npm run typecheck. Chrome Playwright targeted 18 cases in writer-viewport, writer-table-navigation and writer-navigator. Scoped ESLint, Prettier and cached whitespace checks passed. Temporary Playwright configuration removed.
