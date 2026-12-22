---
id: "202612220827-H8GBZK"
title: "Align Calc color toolbar and recent swatches with upstream"
result_summary: "Aligned Calc paint slots and shared palette preferences."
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
  updated_at: "2026-12-22T08:27:48.115Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T08:33:49.039Z"
  updated_by: "CODER"
  note: "Verified bec738382 with 9 shared, 8 Calc and 34 Writer targeted tests, 15 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T08:33:49.534Z"
  updated_by: "EVALUATOR"
  note: "Calc paint choices survive toolbar replacement and palette settings follow the browser profile."
  evaluated_sha: "bec73838207eb7e7056d34f8843e5a24ebc9c0e4"
  blueprint_digest: "f11dca89bb393c65e8fa670d5c04e689a1a580dcb365f5ff7364b89bf0c10f37"
  evidence_refs:
    - ".agentplane/tasks/202612220827-H8GBZK/README.md"
    - ".agentplane/tasks/202612220827-H8GBZK/quality/20261222-083349534-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220827-H8GBZK/quality/20261222-083349534-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220827-H8GBZK/quality/20261222-083349534-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220827-H8GBZK/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/colors.spec.ts"
    - "apps/office/src/svx/browser/tbxctrls/ColorControl.test.tsx"
    - "apps/office/e2e/shared/toolbar-popup-focus.spec.ts"
  findings:
    - "Confirmed both original Chrome regressions fixed, keyboard entry for border paint and direct actions after reload."
commit:
  hash: "bec73838207eb7e7056d34f8843e5a24ebc9c0e4"
  message: "🐛 H8GBZK code: retain Calc paint slots and share toolbox palette preferences"
comments:
  -
    author: "CODER"
    body: "Start: compare Calc paint slots and palette behavior against upstream."
  -
    author: "CODER"
    body: "Verified: 51 targeted tests, 15 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T08:27:48.477Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc paint slots and palette behavior against upstream."
  -
    type: "verify"
    at: "2026-12-22T08:33:49.039Z"
    author: "CODER"
    state: "ok"
    note: "Verified bec738382 with 9 shared, 8 Calc and 34 Writer targeted tests, 15 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T08:35:01.580Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 51 targeted tests, 15 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T08:35:01.581Z"
doc_updated_by: "CODER"
description: "Audit existing font, background and border palette selection and repeat controls, including remounts and recent colors."
sections:
  Summary: |-
    Align Calc color toolbar and recent swatches with upstream

    Audit existing font, background and border palette selection and repeat controls, including remounts and recent colors.
  Scope: |-
    - In scope: Audit existing font, background and border palette selection and repeat controls, including remounts and recent colors.
    - Out of scope: unrelated refactors not required for "Align Calc color toolbar and recent swatches with upstream".
  Plan: "Compare existing Calc color controls with upstream, including slot defaults, observer lifecycle and profile recent choices. Correct confirmed differences in connected controls and check shared Writer behavior. Preserve dialog and file workflows."
  Verify Steps: "Trace toolbox color activation and palette history in upstream. Verify focused color tests, real Calc toolbar actions in Chrome, types, scoped lint and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T08:33:49.039Z — VERIFY — ok

    By: CODER

    Note: Verified bec738382 with 9 shared, 8 Calc and 34 Writer targeted tests, 15 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T08:33:48.373Z, excerpt_hash=sha256:0db83358de3a636b7564561b2f63d5e9e04e67efc94561fbd287ba2a50443449

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220827-H8GBZK/blueprint/resolved-snapshot.json
    - old_digest: f11dca89bb393c65e8fa670d5c04e689a1a580dcb365f5ff7364b89bf0c10f37
    - current_digest: f11dca89bb393c65e8fa670d5c04e689a1a580dcb365f5ff7364b89bf0c10f37
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220827-H8GBZK

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220827-H8GBZK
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
  Findings: "ToolboxButtonColorUpdaterBase::Init and Notify prioritize document colors, initialize missing slots from ToolboxButtonColor and broadcast new choices. ColorWindow uses profile palettes and recent swatches and omits automatic paint on frame lines. Chrome reproduced a reset to Dark Red 2 on reload and a lost palette selection. Shared the listener across Writer and Calc, retained document values, restored stored slot choices and verified resets, independent slots, invalid preferences and actual keyboard focus. Explicitly selected Standard for a Writer swatch test that previously depended on local palette state. Removed temporary Chrome configuration."
id_source: "generated"
---
## Summary

Align Calc color toolbar and recent swatches with upstream

Audit existing font, background and border palette selection and repeat controls, including remounts and recent colors.

## Scope

- In scope: Audit existing font, background and border palette selection and repeat controls, including remounts and recent colors.
- Out of scope: unrelated refactors not required for "Align Calc color toolbar and recent swatches with upstream".

## Plan

Compare existing Calc color controls with upstream, including slot defaults, observer lifecycle and profile recent choices. Correct confirmed differences in connected controls and check shared Writer behavior. Preserve dialog and file workflows.

## Verify Steps

Trace toolbox color activation and palette history in upstream. Verify focused color tests, real Calc toolbar actions in Chrome, types, scoped lint and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T08:33:49.039Z — VERIFY — ok

By: CODER

Note: Verified bec738382 with 9 shared, 8 Calc and 34 Writer targeted tests, 15 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T08:33:48.373Z, excerpt_hash=sha256:0db83358de3a636b7564561b2f63d5e9e04e67efc94561fbd287ba2a50443449

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220827-H8GBZK/blueprint/resolved-snapshot.json
- old_digest: f11dca89bb393c65e8fa670d5c04e689a1a580dcb365f5ff7364b89bf0c10f37
- current_digest: f11dca89bb393c65e8fa670d5c04e689a1a580dcb365f5ff7364b89bf0c10f37
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220827-H8GBZK

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220827-H8GBZK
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

ToolboxButtonColorUpdaterBase::Init and Notify prioritize document colors, initialize missing slots from ToolboxButtonColor and broadcast new choices. ColorWindow uses profile palettes and recent swatches and omits automatic paint on frame lines. Chrome reproduced a reset to Dark Red 2 on reload and a lost palette selection. Shared the listener across Writer and Calc, retained document values, restored stored slot choices and verified resets, independent slots, invalid preferences and actual keyboard focus. Explicitly selected Standard for a Writer swatch test that previously depended on local palette state. Removed temporary Chrome configuration.
