---
id: "202612220629-PWPCJ9"
title: "Align Calc horizontal in-cell edit growth with EditGrowX"
result_summary: "Aligned Calc horizontal draft growth with EditGrowX."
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
  updated_at: "2026-12-22T06:29:47.919Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T06:37:22.585Z"
  updated_by: "CODER"
  note: "Verified dba952872 with 36 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T06:37:23.114Z"
  updated_by: "EVALUATOR"
  note: "Calc drafts expand to adjacent columns within the active pane."
  evaluated_sha: "dba9528725743ccc04ddea4c0b8daec9f1353e6b"
  blueprint_digest: "6457ebb19fb26e115be1f13aa00ee64fbaf843060a06b3e14541674c6a91a05a"
  evidence_refs:
    - ".agentplane/tasks/202612220629-PWPCJ9/README.md"
    - ".agentplane/tasks/202612220629-PWPCJ9/quality/20261222-063723114-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220629-PWPCJ9/quality/20261222-063723114-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220629-PWPCJ9/quality/20261222-063723114-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220629-PWPCJ9/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/alignment.spec.ts"
    - "apps/office/e2e/calc/live-pane-edit.ts"
    - "apps/office/src/sc/browser/presentation/calc-grid-axis.ts"
  findings:
    - "Five growth failures and one numeric wrap failure reproduced and corrected. Both split and frozen pane bounds checked."
commit:
  hash: "dba9528725743ccc04ddea4c0b8daec9f1353e6b"
  message: "🐛 PWPCJ9 code: grow Calc drafts across neighboring columns within the active pane"
comments:
  -
    author: "CODER"
    body: "Start: compare Calc horizontal editor growth with upstream."
  -
    author: "CODER"
    body: "Verified: 36 targeted tests, 19 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T06:29:48.299Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc horizontal editor growth with upstream."
  -
    type: "verify"
    at: "2026-12-22T06:37:22.585Z"
    author: "CODER"
    state: "ok"
    note: "Verified dba952872 with 36 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T06:38:44.503Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 36 targeted tests, 19 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T06:38:44.504Z"
doc_updated_by: "CODER"
description: "Audit existing live Calc edit width, directional growth, adjacent contents and pane constraints against upstream."
sections:
  Summary: |-
    Align Calc horizontal in-cell edit growth with EditGrowX

    Audit existing live Calc edit width, directional growth, adjacent contents and pane constraints against upstream.
  Scope: |-
    - In scope: Audit existing live Calc edit width, directional growth, adjacent contents and pane constraints against upstream.
    - Out of scope: unrelated refactors not required for "Align Calc horizontal in-cell edit growth with EditGrowX".
  Plan: "Compare existing Calc in-cell draft layout with EditGrowX, correct verified differences in horizontal sizing, alignment and bounds, cover real editor and pane behavior. Preserve file and dialog behavior."
  Verify Steps: "Trace EditGrowX. Run focused Chrome horizontal editor geometry, neighboring content and pane checks, targeted Calc input tests, scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T06:37:22.585Z — VERIFY — ok

    By: CODER

    Note: Verified dba952872 with 36 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:37:21.927Z, excerpt_hash=sha256:fb9b903a3dcb7b5177316b3129aec4198f61f69b3c342052ae6677c81e20b0e5

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220629-PWPCJ9/blueprint/resolved-snapshot.json
    - old_digest: 6457ebb19fb26e115be1f13aa00ee64fbaf843060a06b3e14541674c6a91a05a
    - current_digest: 6457ebb19fb26e115be1f13aa00ee64fbaf843060a06b3e14541674c6a91a05a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220629-PWPCJ9

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220629-PWPCJ9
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
  Findings: "ScViewData::EditGrowX adds adjacent column widths in the alignment direction within the active pane, regardless of occupied cells. Baseline Chrome drafts stayed at 81 pixels rather than 166 or 251. The initial numeric display exception also widened a wrapped numeric replacement to 251. Edits now use the direct wrap attribute. Verified alignment, RTL text, Ctrl+Enter, preserved neighboring values on Escape, both dividers and numeric replacement. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Align Calc horizontal in-cell edit growth with EditGrowX

Audit existing live Calc edit width, directional growth, adjacent contents and pane constraints against upstream.

## Scope

- In scope: Audit existing live Calc edit width, directional growth, adjacent contents and pane constraints against upstream.
- Out of scope: unrelated refactors not required for "Align Calc horizontal in-cell edit growth with EditGrowX".

## Plan

Compare existing Calc in-cell draft layout with EditGrowX, correct verified differences in horizontal sizing, alignment and bounds, cover real editor and pane behavior. Preserve file and dialog behavior.

## Verify Steps

Trace EditGrowX. Run focused Chrome horizontal editor geometry, neighboring content and pane checks, targeted Calc input tests, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T06:37:22.585Z — VERIFY — ok

By: CODER

Note: Verified dba952872 with 36 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:37:21.927Z, excerpt_hash=sha256:fb9b903a3dcb7b5177316b3129aec4198f61f69b3c342052ae6677c81e20b0e5

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220629-PWPCJ9/blueprint/resolved-snapshot.json
- old_digest: 6457ebb19fb26e115be1f13aa00ee64fbaf843060a06b3e14541674c6a91a05a
- current_digest: 6457ebb19fb26e115be1f13aa00ee64fbaf843060a06b3e14541674c6a91a05a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220629-PWPCJ9

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220629-PWPCJ9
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

ScViewData::EditGrowX adds adjacent column widths in the alignment direction within the active pane, regardless of occupied cells. Baseline Chrome drafts stayed at 81 pixels rather than 166 or 251. The initial numeric display exception also widened a wrapped numeric replacement to 251. Edits now use the direct wrap attribute. Verified alignment, RTL text, Ctrl+Enter, preserved neighboring values on Escape, both dividers and numeric replacement. Temporary Chrome configuration removed.
