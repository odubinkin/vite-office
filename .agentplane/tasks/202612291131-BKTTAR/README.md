---
id: "202612291131-BKTTAR"
title: "Preserve Writer selection visibility over authored table backgrounds"
result_summary: "Paint Writer cell selections above document fills and preserve print colors"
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
  updated_at: "2026-12-29T11:31:17.427Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T11:36:39.074Z"
  updated_by: "CODER"
  note: "Passed 113 targeted Writer tests in 12 files, 8 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T11:36:40.395Z"
  updated_by: "EVALUATOR"
  note: "Paint Writer cell selections above document fills and preserve print colors"
  evaluated_sha: "ac672ad9d9d185ddae2663c9388cbe00146b26a2"
  blueprint_digest: "eab8ef43dfa57335a364942b24e0c29fb1414b586825961f9e5bd2f5bd68c176"
  evidence_refs:
    - ".agentplane/tasks/202612291131-BKTTAR/README.md"
    - ".agentplane/tasks/202612291131-BKTTAR/quality/20261229-113640395-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291131-BKTTAR/quality/20261229-113640395-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291131-BKTTAR/quality/20261229-113640395-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291131-BKTTAR/blueprint/resolved-snapshot.json"
    - "ac672ad9d9d185ddae2663c9388cbe00146b26a2"
  findings:
    - "Passed 113 targeted Writer tests in 12 files, 8 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "ac672ad9d9d185ddae2663c9388cbe00146b26a2"
  message: "🐛 BKTTAR code: Paint Writer cell selections above document fills and preserve print colors"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Writer selection visibility over formatted cells."
  -
    author: "CODER"
    body: "Verified: Passed 113 targeted Writer tests in 12 files, 8 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T11:31:17.886Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer selection visibility over formatted cells."
  -
    type: "verify"
    at: "2026-12-29T11:36:39.074Z"
    author: "CODER"
    state: "ok"
    note: "Passed 113 targeted Writer tests in 12 files, 8 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T11:38:32.701Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 113 targeted Writer tests in 12 files, 8 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T11:38:32.702Z"
doc_updated_by: "CODER"
description: "Check existing Writer table selection paint over cell and row fills and borders against pinned overlay behavior. Correct visual conflicts and verify selection dismissal without mutating document formatting."
sections:
  Summary: |-
    Preserve Writer selection visibility over authored table backgrounds

    Check existing Writer table selection paint over cell and row fills and borders against pinned overlay behavior. Correct visual conflicts and verify selection dismissal without mutating document formatting.
  Scope: |-
    - In scope: Check existing Writer table selection paint over cell and row fills and borders against pinned overlay behavior. Correct visual conflicts and verify selection dismissal without mutating document formatting.
    - Out of scope: unrelated refactors not required for "Preserve Writer selection visibility over authored table backgrounds".
  Plan: "Compare Writer table selection painting to pinned Writer, reproduce discrepancies in targeted tests, fix existing highlight rendering, run targeted checks and close."
  Verify Steps: |-
    1. Compare table selection paint with pinned Writer overlay source.
    2. Run targeted Writer selection tests and a browser regression for cell fills and Escape.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T11:36:39.074Z — VERIFY — ok

    By: CODER

    Note: Passed 113 targeted Writer tests in 12 files, 8 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T11:36:37.692Z, excerpt_hash=sha256:10172c183de736186e9a3d8e0df2c859ad570b64671e9ff3f417a6df4b028091

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291131-BKTTAR/blueprint/resolved-snapshot.json
    - old_digest: eab8ef43dfa57335a364942b24e0c29fb1414b586825961f9e5bd2f5bd68c176
    - current_digest: eab8ef43dfa57335a364942b24e0c29fb1414b586825961f9e5bd2f5bd68c176
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291131-BKTTAR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291131-BKTTAR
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
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- WriterTableBackground native-table-selection native-table-cursor-rings native-headline-selection native-merge-cells native-table-pointer --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.BKTTAR.config.ts --project writer --workers=1 writer-table-travel.spec.ts -g "selection over authored|extends past covered fragments|Writer row selection paints|Escape releases a backward table|Writer protects selected cells|Writer headline arrows retain|Table Cell Background Color" writer-native-table-selection.spec.ts writer-viewport.spec.ts --timeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/vcl/browser/styles.css apps/office/e2e/writer-table-travel.spec.ts
    Result: pass
    Evidence: Pinned viscrs.cxx SwSelPaintRects draws a transparent system highlight overlay. overlayselection.cxx inverts high contrast selections and Common.xcs specifies 75 percent transparency. Before correction both cell background samples were unchanged on selection and both print fills became transparent. Chrome now shows the selection on bordered and borderless fills and in forced colors, preserves both fills under print media and restores both samples after Escape. The temporary config copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Screen selection and print styling of existing Writer table cells. Chrome print media emulation only. The browser uses the CSS system highlight and individual cell outlines.
id_source: "generated"
---
## Summary

Preserve Writer selection visibility over authored table backgrounds

Check existing Writer table selection paint over cell and row fills and borders against pinned overlay behavior. Correct visual conflicts and verify selection dismissal without mutating document formatting.

## Scope

- In scope: Check existing Writer table selection paint over cell and row fills and borders against pinned overlay behavior. Correct visual conflicts and verify selection dismissal without mutating document formatting.
- Out of scope: unrelated refactors not required for "Preserve Writer selection visibility over authored table backgrounds".

## Plan

Compare Writer table selection painting to pinned Writer, reproduce discrepancies in targeted tests, fix existing highlight rendering, run targeted checks and close.

## Verify Steps

1. Compare table selection paint with pinned Writer overlay source.
2. Run targeted Writer selection tests and a browser regression for cell fills and Escape.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T11:36:39.074Z — VERIFY — ok

By: CODER

Note: Passed 113 targeted Writer tests in 12 files, 8 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T11:36:37.692Z, excerpt_hash=sha256:10172c183de736186e9a3d8e0df2c859ad570b64671e9ff3f417a6df4b028091

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291131-BKTTAR/blueprint/resolved-snapshot.json
- old_digest: eab8ef43dfa57335a364942b24e0c29fb1414b586825961f9e5bd2f5bd68c176
- current_digest: eab8ef43dfa57335a364942b24e0c29fb1414b586825961f9e5bd2f5bd68c176
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291131-BKTTAR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291131-BKTTAR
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

Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- WriterTableBackground native-table-selection native-table-cursor-rings native-headline-selection native-merge-cells native-table-pointer --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.BKTTAR.config.ts --project writer --workers=1 writer-table-travel.spec.ts -g "selection over authored|extends past covered fragments|Writer row selection paints|Escape releases a backward table|Writer protects selected cells|Writer headline arrows retain|Table Cell Background Color" writer-native-table-selection.spec.ts writer-viewport.spec.ts --timeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/vcl/browser/styles.css apps/office/e2e/writer-table-travel.spec.ts
Result: pass
Evidence: Pinned viscrs.cxx SwSelPaintRects draws a transparent system highlight overlay. overlayselection.cxx inverts high contrast selections and Common.xcs specifies 75 percent transparency. Before correction both cell background samples were unchanged on selection and both print fills became transparent. Chrome now shows the selection on bordered and borderless fills and in forced colors, preserves both fills under print media and restores both samples after Escape. The temporary config copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Screen selection and print styling of existing Writer table cells. Chrome print media emulation only. The browser uses the CSS system highlight and individual cell outlines.
