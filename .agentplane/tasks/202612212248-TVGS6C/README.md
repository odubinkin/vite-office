---
id: "202612212248-TVGS6C"
title: "Audit Calc keyboard travel within marked ranges"
result_summary: "Preserved Calc Tab origin on blocked movement and skipped hidden spans during selection travel."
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
  updated_at: "2026-12-21T22:48:43.374Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T22:53:50.394Z"
  updated_by: "CODER"
  note: "Verified e6802da8e with 28 targeted Calc tests and 7 Chrome scenarios including merged and protected fields, wrap order and blocked movement. Typecheck, lint and build passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T22:53:50.886Z"
  updated_by: "EVALUATOR"
  note: "Calc preserves the Tab return column through blocked movement and traverses hidden spans efficiently."
  evaluated_sha: "e6802da8ee18b413a66d71410c5d43901105183b"
  blueprint_digest: "fb2eeaeafbae519918813ffba5100095ff01744e53823e2f0b5013f9182fe558"
  evidence_refs:
    - ".agentplane/tasks/202612212248-TVGS6C/README.md"
    - ".agentplane/tasks/202612212248-TVGS6C/quality/20261221-225350886-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212248-TVGS6C/quality/20261221-225350886-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212248-TVGS6C/quality/20261221-225350886-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212248-TVGS6C/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/source/ui/view/tabview2-protection.test.ts"
  findings:
    - "Both hidden-span probe tests and the Chrome sheet boundary reproduction failed before the patch and pass afterwards."
commit:
  hash: "e6802da8ee18b413a66d71410c5d43901105183b"
  message: "🐛 TVGS6C code: preserve Calc Tab origin at sheet edges and skip hidden spans during marked travel"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc Tab and Enter movement inside marked ranges across merged and hidden cells."
  -
    author: "CODER"
    body: "Verified: Passed 28 targeted Calc tests and 7 Chrome scenarios plus build, lint and typecheck."
events:
  -
    type: "status"
    at: "2026-12-21T22:48:43.731Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc Tab and Enter movement inside marked ranges across merged and hidden cells."
  -
    type: "verify"
    at: "2026-12-21T22:53:50.394Z"
    author: "CODER"
    state: "ok"
    note: "Verified e6802da8e with 28 targeted Calc tests and 7 Chrome scenarios including merged and protected fields, wrap order and blocked movement. Typecheck, lint and build passed."
  -
    type: "status"
    at: "2026-12-21T22:55:01.303Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 28 targeted Calc tests and 7 Chrome scenarios plus build, lint and typecheck."
doc_version: 3
doc_updated_at: "2026-12-21T22:55:01.303Z"
doc_updated_by: "CODER"
description: "Compare Tab and Enter traversal of existing Calc selections with native behavior across hidden, merged and disjoint cells. Repair confirmed differences and verify with focused tests."
sections:
  Summary: |-
    Audit Calc keyboard travel within marked ranges

    Compare Tab and Enter traversal of existing Calc selections with native behavior across hidden, merged and disjoint cells. Repair confirmed differences and verify with focused tests.
  Scope: |-
    - In scope: Compare Tab and Enter traversal of existing Calc selections with native behavior across hidden, merged and disjoint cells. Repair confirmed differences and verify with focused tests.
    - Out of scope: unrelated refactors not required for "Audit Calc keyboard travel within marked ranges".
  Plan: "Check Calc Tab and Enter movement inside marked ranges across merged and hidden cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace ScTabView and ScTable marked movement and keyboard handlers. Run targeted Calc navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T22:53:50.394Z — VERIFY — ok

    By: CODER

    Note: Verified e6802da8e with 28 targeted Calc tests and 7 Chrome scenarios including merged and protected fields, wrap order and blocked movement. Typecheck, lint and build passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T22:53:49.799Z, excerpt_hash=sha256:868405f049320d3bb58c5db48bf1bb9b8e8b1b0c70f8989ee09f403e98803e35

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212248-TVGS6C/blueprint/resolved-snapshot.json
    - old_digest: fb2eeaeafbae519918813ffba5100095ff01744e53823e2f0b5013f9182fe558
    - current_digest: fb2eeaeafbae519918813ffba5100095ff01744e53823e2f0b5013f9182fe558
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212248-TVGS6C

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212248-TVGS6C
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
  Findings: "ScTabView::SetCursor in tabview3.cxx skips CursorPosChanged on unchanged relative moves. Chrome reproduced Tab from XFC2 then blocked ArrowRight then Enter ending at XFD3 instead of XFC3. Preserve origin on clamped arrows and only assign it explicitly from FindNextUnprot. Follow ScTable::GetNextPos directional tie order in table1.cxx while using visibility runs to bypass 4094 hidden columns. Visibility probes fell from 8189 on Tab and 4095 on Enter to below 12 in both directions. npm run test:calc -- tabview2-protection.test calc-input-traversal.test tabview3.test --maxWorkers=1 passed 28 cases including upstream regression fixtures. Chrome Playwright calc/cell-selection.spec calc/protected-travel.spec filtered by travers|incoming axis|marked travel passed 7 cases. Temporary Chrome channel config removed. Vite build, typecheck, scoped ESLint, Prettier and git diff --check passed."
id_source: "generated"
---
## Summary

Audit Calc keyboard travel within marked ranges

Compare Tab and Enter traversal of existing Calc selections with native behavior across hidden, merged and disjoint cells. Repair confirmed differences and verify with focused tests.

## Scope

- In scope: Compare Tab and Enter traversal of existing Calc selections with native behavior across hidden, merged and disjoint cells. Repair confirmed differences and verify with focused tests.
- Out of scope: unrelated refactors not required for "Audit Calc keyboard travel within marked ranges".

## Plan

Check Calc Tab and Enter movement inside marked ranges across merged and hidden cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace ScTabView and ScTable marked movement and keyboard handlers. Run targeted Calc navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T22:53:50.394Z — VERIFY — ok

By: CODER

Note: Verified e6802da8e with 28 targeted Calc tests and 7 Chrome scenarios including merged and protected fields, wrap order and blocked movement. Typecheck, lint and build passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T22:53:49.799Z, excerpt_hash=sha256:868405f049320d3bb58c5db48bf1bb9b8e8b1b0c70f8989ee09f403e98803e35

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212248-TVGS6C/blueprint/resolved-snapshot.json
- old_digest: fb2eeaeafbae519918813ffba5100095ff01744e53823e2f0b5013f9182fe558
- current_digest: fb2eeaeafbae519918813ffba5100095ff01744e53823e2f0b5013f9182fe558
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212248-TVGS6C

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212248-TVGS6C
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

ScTabView::SetCursor in tabview3.cxx skips CursorPosChanged on unchanged relative moves. Chrome reproduced Tab from XFC2 then blocked ArrowRight then Enter ending at XFD3 instead of XFC3. Preserve origin on clamped arrows and only assign it explicitly from FindNextUnprot. Follow ScTable::GetNextPos directional tie order in table1.cxx while using visibility runs to bypass 4094 hidden columns. Visibility probes fell from 8189 on Tab and 4095 on Enter to below 12 in both directions. npm run test:calc -- tabview2-protection.test calc-input-traversal.test tabview3.test --maxWorkers=1 passed 28 cases including upstream regression fixtures. Chrome Playwright calc/cell-selection.spec calc/protected-travel.spec filtered by travers|incoming axis|marked travel passed 7 cases. Temporary Chrome channel config removed. Vite build, typecheck, scoped ESLint, Prettier and git diff --check passed.
