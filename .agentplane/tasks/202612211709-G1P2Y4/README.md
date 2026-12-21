---
id: "202612211709-G1P2Y4"
title: "Align Calc status press and zoom slider interactions"
result_summary: "Aligned Calc status press timing, slider hit regions and popup focus with upstream."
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
  updated_at: "2026-12-21T17:09:51.322Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T17:13:44.435Z"
  updated_by: "CODER"
  note: "Verified db04171ee with six unit and eight Chrome cases plus Vite, typecheck, scoped lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T17:13:44.919Z"
  updated_by: "EVALUATOR"
  note: "Calc status controls follow native press and zoom hit handling."
  evaluated_sha: "db04171ee772d5e059d744b8e24aafbcccc07b96"
  blueprint_digest: "731b9d273c64db05ee0a8937ce3b4472f2e05c2e3a8899100be8f772414025d6"
  evidence_refs:
    - ".agentplane/tasks/202612211709-G1P2Y4/README.md"
    - ".agentplane/tasks/202612211709-G1P2Y4/quality/20261221-171344919-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211709-G1P2Y4/quality/20261221-171344919-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211709-G1P2Y4/quality/20261221-171344919-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211709-G1P2Y4/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/status-controls.spec.ts"
    - "apps/office/e2e/calc/zoom-status.spec.ts"
  findings:
    - "Reproduced five failures before the change, now passing alongside Shift+F10 menu and conditional icon zoom checks."
commit:
  hash: "db04171ee772d5e059d744b8e24aafbcccc07b96"
  message: "🐛 G1P2Y4 code: match Calc status press timing, zoom hit regions and popup focus"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc status fields and zoom slider interaction timing and focus."
  -
    author: "CODER"
    body: "Verified: Calc status and zoom checks passed including keyboard menu and pointer focus tests."
events:
  -
    type: "status"
    at: "2026-12-21T17:09:51.684Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc status fields and zoom slider interaction timing and focus."
  -
    type: "verify"
    at: "2026-12-21T17:13:44.435Z"
    author: "CODER"
    state: "ok"
    note: "Verified db04171ee with six unit and eight Chrome cases plus Vite, typecheck, scoped lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T17:14:54.949Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc status and zoom checks passed including keyboard menu and pointer focus tests."
doc_version: 3
doc_updated_at: "2026-12-21T17:14:54.950Z"
doc_updated_by: "CODER"
description: "Review already connected Calc status fields and zoom handling against VCL and svx. Correct input timing, focus and slider discrepancies without dialog or file workflow changes."
sections:
  Summary: |-
    Align Calc status press and zoom slider interactions

    Review already connected Calc status fields and zoom handling against VCL and svx. Correct input timing, focus and slider discrepancies without dialog or file workflow changes.
  Scope: |-
    - In scope: Review already connected Calc status fields and zoom handling against VCL and svx. Correct input timing, focus and slider discrepancies without dialog or file workflow changes.
    - Out of scope: unrelated refactors not required for "Align Calc status press and zoom slider interactions".
  Plan: "Check Calc status fields and zoom slider interaction timing and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL and svx status handlers. Run targeted Calc status and zoom unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T17:13:44.435Z — VERIFY — ok

    By: CODER

    Note: Verified db04171ee with six unit and eight Chrome cases plus Vite, typecheck, scoped lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:13:43.798Z, excerpt_hash=sha256:c3c13e1035e68fde4d3baed7b1f4cb0b9bc1c36292d93cf111285084798f7dcd

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211709-G1P2Y4/blueprint/resolved-snapshot.json
    - old_digest: 731b9d273c64db05ee0a8937ce3b4472f2e05c2e3a8899100be8f772414025d6
    - current_digest: 731b9d273c64db05ee0a8937ce3b4472f2e05c2e3a8899100be8f772414025d6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211709-G1P2Y4

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211709-G1P2Y4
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
  Findings: "Traced StatusBar::MouseButtonDown, ScAutoCalculateControl::Click, svx zoomctrl.cxx and zoomsliderctrl.cxx MouseButtonDown and MouseMove. Before changes five Chrome scenarios failed for delayed activation, step margin clicks and grid focus. The slider uses 20px end areas with centered 10px image hits and a separate track drag. Verified npm run test:calc -- calc-status-bar.test.tsx calc-zoom.test.tsx --maxWorkers=1 (6 passed), Vite build, scoped Prettier and ESLint, npm run typecheck, git diff --cached --check and Playwright calc/status-controls calc/zoom-status calc/ods-icon-sets (8 passed using temporary Chrome config, removed). No full suite or workflow changes."
id_source: "generated"
---
## Summary

Align Calc status press and zoom slider interactions

Review already connected Calc status fields and zoom handling against VCL and svx. Correct input timing, focus and slider discrepancies without dialog or file workflow changes.

## Scope

- In scope: Review already connected Calc status fields and zoom handling against VCL and svx. Correct input timing, focus and slider discrepancies without dialog or file workflow changes.
- Out of scope: unrelated refactors not required for "Align Calc status press and zoom slider interactions".

## Plan

Check Calc status fields and zoom slider interaction timing and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL and svx status handlers. Run targeted Calc status and zoom unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T17:13:44.435Z — VERIFY — ok

By: CODER

Note: Verified db04171ee with six unit and eight Chrome cases plus Vite, typecheck, scoped lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:13:43.798Z, excerpt_hash=sha256:c3c13e1035e68fde4d3baed7b1f4cb0b9bc1c36292d93cf111285084798f7dcd

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211709-G1P2Y4/blueprint/resolved-snapshot.json
- old_digest: 731b9d273c64db05ee0a8937ce3b4472f2e05c2e3a8899100be8f772414025d6
- current_digest: 731b9d273c64db05ee0a8937ce3b4472f2e05c2e3a8899100be8f772414025d6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211709-G1P2Y4

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211709-G1P2Y4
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

Traced StatusBar::MouseButtonDown, ScAutoCalculateControl::Click, svx zoomctrl.cxx and zoomsliderctrl.cxx MouseButtonDown and MouseMove. Before changes five Chrome scenarios failed for delayed activation, step margin clicks and grid focus. The slider uses 20px end areas with centered 10px image hits and a separate track drag. Verified npm run test:calc -- calc-status-bar.test.tsx calc-zoom.test.tsx --maxWorkers=1 (6 passed), Vite build, scoped Prettier and ESLint, npm run typecheck, git diff --cached --check and Playwright calc/status-controls calc/zoom-status calc/ods-icon-sets (8 passed using temporary Chrome config, removed). No full suite or workflow changes.
