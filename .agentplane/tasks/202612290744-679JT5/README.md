---
id: "202612290744-679JT5"
title: "Keep Calc named range dialogs readable and usable across viewport sizes"
result_summary: "Keep Calc name dialogs and label warnings visible on small screens"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 12
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T07:45:37.019Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T07:54:08.591Z"
  updated_by: "CODER"
  note: "Passed 16 Calc unit tests, one Chromium workflow across five dialogs, Vite build, scoped ESLint and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T07:54:10.844Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc name dialogs and label warnings visible on small screens"
  evaluated_sha: "6c9c9cb573ae789e867e989354d07404f7a916fc"
  blueprint_digest: "8ef92870dfeafe6bd94ec8ef7022e636b1fbe36075f8b78d72bd0dc20d93763b"
  evidence_refs:
    - ".agentplane/tasks/202612290744-679JT5/README.md"
    - ".agentplane/tasks/202612290744-679JT5/quality/20261229-075410844-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290744-679JT5/quality/20261229-075410844-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290744-679JT5/quality/20261229-075410844-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290744-679JT5/blueprint/resolved-snapshot.json"
    - "6c9c9cb573ae789e867e989354d07404f7a916fc"
  findings:
    - "Passed 16 Calc unit tests, one Chromium workflow across five dialogs, Vite build, scoped ESLint and git diff --check."
commit:
  hash: "6c9c9cb573ae789e867e989354d07404f7a916fc"
  message: "🐛 679JT5 code: Keep Calc name dialogs and label warnings visible on small screens"
comments:
  -
    author: "CODER"
    body: "Start: Verify named range dialog controls and worksheet selection."
  -
    author: "CODER"
    body: "Verified: Passed 16 Calc unit tests, one Chromium workflow across five dialogs, Vite build, scoped ESLint and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T07:45:40.649Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify named range dialog controls and worksheet selection."
  -
    type: "verify"
    at: "2026-12-29T07:54:08.591Z"
    author: "CODER"
    state: "ok"
    note: "Passed 16 Calc unit tests, one Chromium workflow across five dialogs, Vite build, scoped ESLint and git diff --check."
  -
    type: "status"
    at: "2026-12-29T07:58:32.871Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 16 Calc unit tests, one Chromium workflow across five dialogs, Vite build, scoped ESLint and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T07:58:32.875Z"
doc_updated_by: "CODER"
description: "Audit the existing name and label dialogs for clipping and style consistency and check worksheet picking."
sections:
  Summary: "Check existing Calc name and label dialog layouts."
  Scope: "Calc namedlg presentation and focused browser coverage."
  Plan: "Reproduce named range dialog layout problems. Apply shared panels and preserve grid selection. Check narrow and short viewports."
  Verify Steps: "Run focused Calc name tests and Chromium dialog scenarios, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T07:54:08.591Z — VERIFY — ok

    By: CODER

    Note: Passed 16 Calc unit tests, one Chromium workflow across five dialogs, Vite build, scoped ESLint and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T07:54:05.830Z, excerpt_hash=sha256:9e04df9c8bbfa6dfa24f55b9ec2b864deaf6b2f16084a0b31d657d5b385e83d7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290744-679JT5/blueprint/resolved-snapshot.json
    - old_digest: 8ef92870dfeafe6bd94ec8ef7022e636b1fbe36075f8b78d72bd0dc20d93763b
    - current_digest: 8ef92870dfeafe6bd94ec8ef7022e636b1fbe36075f8b78d72bd0dc20d93763b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290744-679JT5

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290744-679JT5
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and rerun focused tests."
  Findings: |-
    Command: npm run test:calc -- calc-label-ranges.test calc-named-ranges.test calc-name-box.test --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 calc/dialog-surfaces.spec.ts -g "Calc name dialogs"
    Command: git diff --check && (cd apps/office && ../../node_modules/.bin/eslint src/sc/browser/presentation/namedlg/Sc{ColRowNameRangesDlg,NameCreateDlg,NameDefDlg,NameDialogs}.tsx e2e/calc/dialog-surfaces.spec.ts --max-warnings 0)
    Result: pass
    Evidence: Define Name Add and Invalid range OK each had a viewport intersection ratio of zero before their fixes. Chromium verified all five panels at 640x360 and 320x600, worksheet picking, formula insertion and dismissing the warning separately.
    Scope: Calc Sheet name and label dialogs and focused coverage only.
id_source: "generated"
---
## Summary

Check existing Calc name and label dialog layouts.

## Scope

Calc namedlg presentation and focused browser coverage.

## Plan

Reproduce named range dialog layout problems. Apply shared panels and preserve grid selection. Check narrow and short viewports.

## Verify Steps

Run focused Calc name tests and Chromium dialog scenarios, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T07:54:08.591Z — VERIFY — ok

By: CODER

Note: Passed 16 Calc unit tests, one Chromium workflow across five dialogs, Vite build, scoped ESLint and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T07:54:05.830Z, excerpt_hash=sha256:9e04df9c8bbfa6dfa24f55b9ec2b864deaf6b2f16084a0b31d657d5b385e83d7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290744-679JT5/blueprint/resolved-snapshot.json
- old_digest: 8ef92870dfeafe6bd94ec8ef7022e636b1fbe36075f8b78d72bd0dc20d93763b
- current_digest: 8ef92870dfeafe6bd94ec8ef7022e636b1fbe36075f8b78d72bd0dc20d93763b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290744-679JT5

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290744-679JT5
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and rerun focused tests.

## Findings

Command: npm run test:calc -- calc-label-ranges.test calc-named-ranges.test calc-name-box.test --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 calc/dialog-surfaces.spec.ts -g "Calc name dialogs"
Command: git diff --check && (cd apps/office && ../../node_modules/.bin/eslint src/sc/browser/presentation/namedlg/Sc{ColRowNameRangesDlg,NameCreateDlg,NameDefDlg,NameDialogs}.tsx e2e/calc/dialog-surfaces.spec.ts --max-warnings 0)
Result: pass
Evidence: Define Name Add and Invalid range OK each had a viewport intersection ratio of zero before their fixes. Chromium verified all five panels at 640x360 and 320x600, worksheet picking, formula insertion and dismissing the warning separately.
Scope: Calc Sheet name and label dialogs and focused coverage only.
