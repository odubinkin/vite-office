---
id: "202612211947-HVGW3K"
title: "Audit Calc clipboard selection and cursor feedback"
result_summary: "Aligned Calc Enter paste, source stripe feedback and shifted paste cursor placement."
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
  updated_at: "2026-12-21T19:47:05.541Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T19:53:49.661Z"
  updated_by: "CODER"
  note: "Verified 48204a0ee with 65 focused Calc tests and two Chrome clipboard cases plus build, lint and typecheck."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T19:53:50.150Z"
  updated_by: "EVALUATOR"
  note: "Fresh Calc profiles use schema defaults with saved overrides, native stripe feedback and shifted paste cursor placement."
  evaluated_sha: "48204a0ee94efdae7eb0c5da35ceb88d2500d306"
  blueprint_digest: "ffc531b6fd7cffc9601d3a147a2c8e29d0d927c8a3f92ed6dfd59a96b733d2ec"
  evidence_refs:
    - ".agentplane/tasks/202612211947-HVGW3K/README.md"
    - ".agentplane/tasks/202612211947-HVGW3K/quality/20261221-195350150-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211947-HVGW3K/quality/20261221-195350150-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211947-HVGW3K/quality/20261221-195350150-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211947-HVGW3K/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/copy-source.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-paste-shift.test.tsx"
  findings:
    - "Reproduced missing copy border and C3 cursor before the fix. Verified border geometry, Escape, isolated clipboard clearing and marked-cell Enter traversal."
commit:
  hash: "48204a0ee94efdae7eb0c5da35ceb88d2500d306"
  message: "🐛 HVGW3K code: restore Calc Enter paste defaults, source stripes and shifted cursor"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc clipboard selection and feedback during copy, paste and Escape."
  -
    author: "CODER"
    body: "Verified: Calc source border and Enter paste passed 65 targeted unit checks and two isolated Chrome clipboard scenarios."
events:
  -
    type: "status"
    at: "2026-12-21T19:47:05.901Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc clipboard selection and feedback during copy, paste and Escape."
  -
    type: "verify"
    at: "2026-12-21T19:53:49.661Z"
    author: "CODER"
    state: "ok"
    note: "Verified 48204a0ee with 65 focused Calc tests and two Chrome clipboard cases plus build, lint and typecheck."
  -
    type: "status"
    at: "2026-12-21T19:54:56.910Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc source border and Enter paste passed 65 targeted unit checks and two isolated Chrome clipboard scenarios."
doc_version: 3
doc_updated_at: "2026-12-21T19:54:56.913Z"
doc_updated_by: "CODER"
description: "Compare connected Calc copy, cut and paste selection, focus, Escape and clipboard overlays against upstream and fix discrepancies with targeted checks."
sections:
  Summary: |-
    Audit Calc clipboard selection and cursor feedback

    Compare connected Calc copy, cut and paste selection, focus, Escape and clipboard overlays against upstream and fix discrepancies with targeted checks.
  Scope: |-
    - In scope: Compare connected Calc copy, cut and paste selection, focus, Escape and clipboard overlays against upstream and fix discrepancies with targeted checks.
    - Out of scope: unrelated refactors not required for "Audit Calc clipboard selection and cursor feedback".
  Plan: "Check Calc clipboard selection and feedback during copy, paste and Escape against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc clipboard overlays, selection and keyboard handling. Run targeted Calc clipboard unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T19:53:49.661Z — VERIFY — ok

    By: CODER

    Note: Verified 48204a0ee with 65 focused Calc tests and two Chrome clipboard cases plus build, lint and typecheck.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T19:53:49.069Z, excerpt_hash=sha256:9cbea3ce6026b2a7f178ffbb592adf5b92994dfce389ab4f345c58a3b84ed777

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211947-HVGW3K/blueprint/resolved-snapshot.json
    - old_digest: ffc531b6fd7cffc9601d3a147a2c8e29d0d927c8a3f92ed6dfd59a96b733d2ec
    - current_digest: ffc531b6fd7cffc9601d3a147a2c8e29d0d927c8a3f92ed6dfd59a96b733d2ec
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211947-HVGW3K

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211947-HVGW3K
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
  Findings: "Calc.xcs enables EnterPasteMode through ScInputCfg::ReadCfg even though the raw constructor starts disabled. gridwin.cxx draws the source from the leading grid line. overlayobject.cxx swaps the two Common.xcs stripe defaults every 500ms. viewfun3.cxx uses default MarkRange cursor placement for shifted and packed paste. Before 48204a0ee Chrome showed no source border and a Shift Down paste left C3 active in C2:C3. Afterward npm run test:calc -- calc-paste-options.test.tsx calc-paste-shift.test.tsx calc-disjoint-paste.test.tsx calc-arithmetic-paste.test.tsx calc-paste-link.test.tsx calc-paste-notes.test.tsx calc-disjoint-copy.test.tsx calc-text-to-columns.test.tsx --maxWorkers=1 passed 65 cases. Playwright calc/copy-source passed both Chrome cases including reduced motion, Escape and an isolated Enter transfer. MoveCursorEnter and ScTable::GetNextPos keep Enter within the marked destination. Vite build, typecheck, scoped ESLint and git diff --check passed. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Audit Calc clipboard selection and cursor feedback

Compare connected Calc copy, cut and paste selection, focus, Escape and clipboard overlays against upstream and fix discrepancies with targeted checks.

## Scope

- In scope: Compare connected Calc copy, cut and paste selection, focus, Escape and clipboard overlays against upstream and fix discrepancies with targeted checks.
- Out of scope: unrelated refactors not required for "Audit Calc clipboard selection and cursor feedback".

## Plan

Check Calc clipboard selection and feedback during copy, paste and Escape against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc clipboard overlays, selection and keyboard handling. Run targeted Calc clipboard unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T19:53:49.661Z — VERIFY — ok

By: CODER

Note: Verified 48204a0ee with 65 focused Calc tests and two Chrome clipboard cases plus build, lint and typecheck.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T19:53:49.069Z, excerpt_hash=sha256:9cbea3ce6026b2a7f178ffbb592adf5b92994dfce389ab4f345c58a3b84ed777

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211947-HVGW3K/blueprint/resolved-snapshot.json
- old_digest: ffc531b6fd7cffc9601d3a147a2c8e29d0d927c8a3f92ed6dfd59a96b733d2ec
- current_digest: ffc531b6fd7cffc9601d3a147a2c8e29d0d927c8a3f92ed6dfd59a96b733d2ec
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211947-HVGW3K

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211947-HVGW3K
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

Calc.xcs enables EnterPasteMode through ScInputCfg::ReadCfg even though the raw constructor starts disabled. gridwin.cxx draws the source from the leading grid line. overlayobject.cxx swaps the two Common.xcs stripe defaults every 500ms. viewfun3.cxx uses default MarkRange cursor placement for shifted and packed paste. Before 48204a0ee Chrome showed no source border and a Shift Down paste left C3 active in C2:C3. Afterward npm run test:calc -- calc-paste-options.test.tsx calc-paste-shift.test.tsx calc-disjoint-paste.test.tsx calc-arithmetic-paste.test.tsx calc-paste-link.test.tsx calc-paste-notes.test.tsx calc-disjoint-copy.test.tsx calc-text-to-columns.test.tsx --maxWorkers=1 passed 65 cases. Playwright calc/copy-source passed both Chrome cases including reduced motion, Escape and an isolated Enter transfer. MoveCursorEnter and ScTable::GetNextPos keep Enter within the marked destination. Vite build, typecheck, scoped ESLint and git diff --check passed. Temporary Chrome configuration removed.
