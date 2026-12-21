---
id: "202612212109-H64NJ5"
title: "Audit Calc cell comment indicators and hover behavior"
result_summary: "Aligned Calc note indicator zoom, transient display timing and dismissal."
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
  updated_at: "2026-12-21T21:09:20.389Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T21:13:38.820Z"
  updated_by: "CODER"
  note: "Verified ba9bbe0fc with six targeted Calc checks, three Chrome scenarios, build, typecheck, ESLint and diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T21:13:39.307Z"
  updated_by: "EVALUATOR"
  note: "Calc matches native transient comment delays, keyboard priority and indicator sizing."
  evaluated_sha: "ba9bbe0fc8fd769a6dc00338b801aeeb4bfd7afb"
  blueprint_digest: "1ea6575552974222451c2a7fb83d5b0588d15939eb80a3d1d06697da0cc7ac60"
  evidence_refs:
    - ".agentplane/tasks/202612212109-H64NJ5/README.md"
    - ".agentplane/tasks/202612212109-H64NJ5/quality/20261221-211339307-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212109-H64NJ5/quality/20261221-211339307-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212109-H64NJ5/quality/20261221-211339307-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212109-H64NJ5/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/comment-overlay.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-options.test.tsx"
  findings:
    - "Explicit clock boundaries passed alongside Chrome pointer, keyboard, wheel and zoom scenarios."
commit:
  hash: "ba9bbe0fc8fd769a6dc00338b801aeeb4bfd7afb"
  message: "🐛 H64NJ5 code: match Calc comment overlay timing, dismissal and zoom"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc cell comment indicators and transient hover behavior."
  -
    author: "CODER"
    body: "Verified: Calc comment overlay checks passed six targeted unit tests, three Chrome scenarios, typecheck, Vite build and scoped lint."
events:
  -
    type: "status"
    at: "2026-12-21T21:09:20.749Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc cell comment indicators and transient hover behavior."
  -
    type: "verify"
    at: "2026-12-21T21:13:38.820Z"
    author: "CODER"
    state: "ok"
    note: "Verified ba9bbe0fc with six targeted Calc checks, three Chrome scenarios, build, typecheck, ESLint and diff checks."
  -
    type: "status"
    at: "2026-12-21T21:14:47.453Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc comment overlay checks passed six targeted unit tests, three Chrome scenarios, typecheck, Vite build and scoped lint."
doc_version: 3
doc_updated_at: "2026-12-21T21:14:47.454Z"
doc_updated_by: "CODER"
description: "Compare existing Calc grid comment indicators and transient note interaction with pinned upstream, align confirmed discrepancies and verify with focused unit and browser checks."
sections:
  Summary: |-
    Audit Calc cell comment indicators and hover behavior

    Compare existing Calc grid comment indicators and transient note interaction with pinned upstream, align confirmed discrepancies and verify with focused unit and browser checks.
  Scope: |-
    - In scope: Compare existing Calc grid comment indicators and transient note interaction with pinned upstream, align confirmed discrepancies and verify with focused unit and browser checks.
    - Out of scope: unrelated refactors not required for "Audit Calc cell comment indicators and hover behavior".
  Plan: "Check Calc cell comment indicators and transient hover behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScGridWindow and note marker handlers. Run targeted Calc grid comment unit and Chrome interaction checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T21:13:38.820Z — VERIFY — ok

    By: CODER

    Note: Verified ba9bbe0fc with six targeted Calc checks, three Chrome scenarios, build, typecheck, ESLint and diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:13:38.182Z, excerpt_hash=sha256:4cbe01c254624a6c33baed8807368aeeea4caa862622e6b52e61bd4e1c28411f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212109-H64NJ5/blueprint/resolved-snapshot.json
    - old_digest: 1ea6575552974222451c2a7fb83d5b0588d15939eb80a3d1d06697da0cc7ac60
    - current_digest: 1ea6575552974222451c2a7fb83d5b0588d15939eb80a3d1d06697da0cc7ac60
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212109-H64NJ5

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212109-H64NJ5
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
  Findings: "Compared gridwin5.cxx ShowNoteMarker, gridwin.cxx mouse down and ScrollPixel, tabvwsh4.cxx key handling, notemark.cxx timers and output.cxx DrawNoteMarks. Chrome reproduced a missing adjacent tip at 550 ms and a fixed 7 px indicator at 150% zoom. Unified marker lifetime, retained keyboard priority, restored 800 and 70 ms delays, grid press and scroll dismissal, and zoom-sensitive geometry. Ran npm run test:calc -- calc-options.test -t 'comment|caption' --maxWorkers=1 (6 passed), Vite build, typecheck, scoped ESLint, git diff --check and Playwright calc/comment-overlay calc/autofilter-button (3 passed, temporary Chrome config removed)."
id_source: "generated"
---
## Summary

Audit Calc cell comment indicators and hover behavior

Compare existing Calc grid comment indicators and transient note interaction with pinned upstream, align confirmed discrepancies and verify with focused unit and browser checks.

## Scope

- In scope: Compare existing Calc grid comment indicators and transient note interaction with pinned upstream, align confirmed discrepancies and verify with focused unit and browser checks.
- Out of scope: unrelated refactors not required for "Audit Calc cell comment indicators and hover behavior".

## Plan

Check Calc cell comment indicators and transient hover behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScGridWindow and note marker handlers. Run targeted Calc grid comment unit and Chrome interaction checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T21:13:38.820Z — VERIFY — ok

By: CODER

Note: Verified ba9bbe0fc with six targeted Calc checks, three Chrome scenarios, build, typecheck, ESLint and diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:13:38.182Z, excerpt_hash=sha256:4cbe01c254624a6c33baed8807368aeeea4caa862622e6b52e61bd4e1c28411f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212109-H64NJ5/blueprint/resolved-snapshot.json
- old_digest: 1ea6575552974222451c2a7fb83d5b0588d15939eb80a3d1d06697da0cc7ac60
- current_digest: 1ea6575552974222451c2a7fb83d5b0588d15939eb80a3d1d06697da0cc7ac60
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212109-H64NJ5

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212109-H64NJ5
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

Compared gridwin5.cxx ShowNoteMarker, gridwin.cxx mouse down and ScrollPixel, tabvwsh4.cxx key handling, notemark.cxx timers and output.cxx DrawNoteMarks. Chrome reproduced a missing adjacent tip at 550 ms and a fixed 7 px indicator at 150% zoom. Unified marker lifetime, retained keyboard priority, restored 800 and 70 ms delays, grid press and scroll dismissal, and zoom-sensitive geometry. Ran npm run test:calc -- calc-options.test -t 'comment|caption' --maxWorkers=1 (6 passed), Vite build, typecheck, scoped ESLint, git diff --check and Playwright calc/comment-overlay calc/autofilter-button (3 passed, temporary Chrome config removed).
