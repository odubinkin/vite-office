---
id: "202612220123-JZ8ETP"
title: "Review Writer Home and End in wrapped table cells"
result_summary: "Aligned Writer terminal line handling in body and table paragraphs after Shift+Enter."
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
  updated_at: "2026-12-22T01:23:46.818Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T01:28:26.007Z"
  updated_by: "CODER"
  note: "Verified ec72fe5ac with 74 focused Writer cases and 6 Chrome workflows, typecheck, scoped ESLint, build and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T01:28:26.500Z"
  updated_by: "EVALUATOR"
  note: "Writer keeps terminal line ownership in body and cell paragraphs."
  evaluated_sha: "ec72fe5ac7657a23dec6f03d08a6adbb8d302f02"
  blueprint_digest: "a3cb286748d23d66262db17b542ac2f0ef77fa583d764d95380ae4a487899abb"
  evidence_refs:
    - ".agentplane/tasks/202612220123-JZ8ETP/README.md"
    - ".agentplane/tasks/202612220123-JZ8ETP/quality/20261222-012826500-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220123-JZ8ETP/quality/20261222-012826500-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220123-JZ8ETP/quality/20261222-012826500-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220123-JZ8ETP/blueprint/resolved-snapshot.json"
    - "apps/office/src/sw/browser/editor/native-line-margin.test.tsx"
    - "apps/office/e2e/writer-table-navigation.spec.ts"
  findings:
    - "Verified Home End, selection, vertical travel and continued typing after single and repeated breaks, including a wrapped cell."
commit:
  hash: "ec72fe5ac7657a23dec6f03d08a6adbb8d302f02"
  message: "🐛 JZ8ETP code: keep Writer caret on the empty line after a final line break"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer Home and End travel and Shift selection in wrapped table paragraphs."
  -
    author: "CODER"
    body: "Verified: 74 focused Writer tests, 6 Chrome workflows, typecheck, scoped lint, build and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T01:23:47.184Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer Home and End travel and Shift selection in wrapped table paragraphs."
  -
    type: "verify"
    at: "2026-12-22T01:28:26.007Z"
    author: "CODER"
    state: "ok"
    note: "Verified ec72fe5ac with 74 focused Writer cases and 6 Chrome workflows, typecheck, scoped ESLint, build and whitespace."
  -
    type: "status"
    at: "2026-12-22T01:29:36.287Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 74 focused Writer tests, 6 Chrome workflows, typecheck, scoped lint, build and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T01:29:36.287Z"
doc_updated_by: "CODER"
description: "Compare connected line boundary travel and selection in Writer table content with native Writer. Preserve file and dialog behavior."
sections:
  Summary: |-
    Review Writer Home and End in wrapped table cells

    Compare connected line boundary travel and selection in Writer table content with native Writer. Preserve file and dialog behavior.
  Scope: |-
    - In scope: Compare connected line boundary travel and selection in Writer table content with native Writer. Preserve file and dialog behavior.
    - Out of scope: unrelated refactors not required for "Review Writer Home and End in wrapped table cells".
  Plan: "Check Writer Home and End travel and Shift selection in wrapped table paragraphs against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer cursor line movement and browser layout handlers. Run targeted Writer line navigation and Chrome table workflows. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T01:28:26.007Z — VERIFY — ok

    By: CODER

    Note: Verified ec72fe5ac with 74 focused Writer cases and 6 Chrome workflows, typecheck, scoped ESLint, build and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:28:25.360Z, excerpt_hash=sha256:0a126d2821f4b7f6d716c219a4e02d32f150e14587d18efaa7f9c0d79086fe6a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220123-JZ8ETP/blueprint/resolved-snapshot.json
    - old_digest: a3cb286748d23d66262db17b542ac2f0ef77fa583d764d95380ae4a487899abb
    - current_digest: a3cb286748d23d66262db17b542ac2f0ef77fa583d764d95380ae4a487899abb
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220123-JZ8ETP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220123-JZ8ETP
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
  Findings: "Compared SwTextFrame::LeftMargin and RightMargin in frmcrsr.cxx and final CH_BREAK handling in frmform.cxx. Before the fix Shift+Home selected preceding content on an empty final line in both body and table. The model now retains the paragraph mark line with no extra text. Only the final frame receives that line. Ran npm run test:writer -- native-line-margin.test native-paragraph-lines.test native-cursor-frame-chain.test native-frame-position-mapping.test cell-paragraph-rendering.test --maxWorkers=1 (74 passed) in apps/office, typecheck, scoped lint, vite build and Playwright writer-table-navigation.spec writer-paragraph-break-controls.spec writer-native-cursor-frame-chain.spec -g 'trailing break|inserts a line break|follow Home|table arrows|wrapped' --workers=1 (6 passed with temporary Chrome config removed)."
id_source: "generated"
---
## Summary

Review Writer Home and End in wrapped table cells

Compare connected line boundary travel and selection in Writer table content with native Writer. Preserve file and dialog behavior.

## Scope

- In scope: Compare connected line boundary travel and selection in Writer table content with native Writer. Preserve file and dialog behavior.
- Out of scope: unrelated refactors not required for "Review Writer Home and End in wrapped table cells".

## Plan

Check Writer Home and End travel and Shift selection in wrapped table paragraphs against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer cursor line movement and browser layout handlers. Run targeted Writer line navigation and Chrome table workflows. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T01:28:26.007Z — VERIFY — ok

By: CODER

Note: Verified ec72fe5ac with 74 focused Writer cases and 6 Chrome workflows, typecheck, scoped ESLint, build and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:28:25.360Z, excerpt_hash=sha256:0a126d2821f4b7f6d716c219a4e02d32f150e14587d18efaa7f9c0d79086fe6a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220123-JZ8ETP/blueprint/resolved-snapshot.json
- old_digest: a3cb286748d23d66262db17b542ac2f0ef77fa583d764d95380ae4a487899abb
- current_digest: a3cb286748d23d66262db17b542ac2f0ef77fa583d764d95380ae4a487899abb
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220123-JZ8ETP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220123-JZ8ETP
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

Compared SwTextFrame::LeftMargin and RightMargin in frmcrsr.cxx and final CH_BREAK handling in frmform.cxx. Before the fix Shift+Home selected preceding content on an empty final line in both body and table. The model now retains the paragraph mark line with no extra text. Only the final frame receives that line. Ran npm run test:writer -- native-line-margin.test native-paragraph-lines.test native-cursor-frame-chain.test native-frame-position-mapping.test cell-paragraph-rendering.test --maxWorkers=1 (74 passed) in apps/office, typecheck, scoped lint, vite build and Playwright writer-table-navigation.spec writer-paragraph-break-controls.spec writer-native-cursor-frame-chain.spec -g 'trailing break|inserts a line break|follow Home|table arrows|wrapped' --workers=1 (6 passed with temporary Chrome config removed).
