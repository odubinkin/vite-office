---
id: "202612211002-8TAQ4G"
title: "Audit connected Writer and Calc toolbar and sidebar button presentation"
result_summary: "Corrected the Calc Number Format sidebar image button and verified keyboard interaction."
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
  updated_at: "2026-12-21T10:02:58.468Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T10:08:31.657Z"
  updated_by: "CODER"
  note: "Verified a342b345c with 22 targeted unit checks and 3 Chrome checks plus types, lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T10:08:32.191Z"
  updated_by: "EVALUATOR"
  note: "Calc Number Format now shows the native panel options glyph and opens cell formatting from the keyboard."
  evaluated_sha: "a342b345c290d4a4286e60266e054b980a7e4535"
  blueprint_digest: "395f97a78c804f1cf350384d413a3f513f1d9d9ee47414443323d4363c91bb92"
  evidence_refs:
    - ".agentplane/tasks/202612211002-8TAQ4G/README.md"
    - ".agentplane/tasks/202612211002-8TAQ4G/quality/20261221-100832191-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211002-8TAQ4G/quality/20261221-100832191-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211002-8TAQ4G/quality/20261221-100832191-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211002-8TAQ4G/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/formatting-toolbar.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-number-format-sidebar.test.tsx"
  findings:
    - "A missing registry image caused a 49 pixel text label inside a 28 pixel button. A shared title control now supplies its own image."
commit:
  hash: "a342b345c290d4a4286e60266e054b980a7e4535"
  message: "🐛 8TAQ4G code: use the native sidebar options icon for Calc number formatting"
comments:
  -
    author: "CODER"
    body: "Start: compare rendered command buttons and native image and text designations on the connected office surfaces."
  -
    author: "CODER"
    body: "Verified: shared options icon avoids overflow and retains panel dispatch in focused Writer and Calc checks."
events:
  -
    type: "status"
    at: "2026-12-21T10:02:58.829Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare rendered command buttons and native image and text designations on the connected office surfaces."
  -
    type: "verify"
    at: "2026-12-21T10:08:31.657Z"
    author: "CODER"
    state: "ok"
    note: "Verified a342b345c with 22 targeted unit checks and 3 Chrome checks plus types, lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T10:09:42.815Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: shared options icon avoids overflow and retains panel dispatch in focused Writer and Calc checks."
doc_version: 3
doc_updated_at: "2026-12-21T10:09:42.817Z"
doc_updated_by: "CODER"
description: "Inventory browser command buttons on the existing Writer and Calc surfaces, compare visible labels and icons to native resources, fix confirmed image command fallbacks and verify interactions without expanding command coverage."
sections:
  Summary: |-
    Audit connected Writer and Calc toolbar and sidebar button presentation

    Inventory browser command buttons on the existing Writer and Calc surfaces, compare visible labels and icons to native resources, fix confirmed image command fallbacks and verify interactions without expanding command coverage.
  Scope: |-
    - In scope: Inventory browser command buttons on the existing Writer and Calc surfaces, compare visible labels and icons to native resources, fix confirmed image command fallbacks and verify interactions without expanding command coverage.
    - Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar and sidebar button presentation".
  Plan: "Inspect rendered buttons across both editors and sidebar decks. Trace mismatches to native toolbar resources, correct existing presentation and verify command activation and accessible names."
  Verify Steps: "Inspect native resources, run targeted Chrome toolbar checks and related unit tests, scoped ESLint, office types and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T10:08:31.657Z — VERIFY — ok

    By: CODER

    Note: Verified a342b345c with 22 targeted unit checks and 3 Chrome checks plus types, lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T10:08:30.964Z, excerpt_hash=sha256:bc8477a0e641346a4bb9e6238b442fafbd7d71cc17e12bcbd49a7ef5f2c24e12

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211002-8TAQ4G/blueprint/resolved-snapshot.json
    - old_digest: 395f97a78c804f1cf350384d413a3f513f1d9d9ee47414443323d4363c91bb92
    - current_digest: 395f97a78c804f1cf350384d413a3f513f1d9d9ee47414443323d4363c91bb92
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211002-8TAQ4G

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211002-8TAQ4G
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
    Scope covers visible standard and formatting controls, Writer table controls and the Properties, Styles and Functions decks. A temporary browser inventory found the Calc Number Format options control displaying Format Cells at 49 px scroll width inside a 28 px button. The vendored sfx2/uiconfig/ui/panel.ui mandates a More Options image and officecfg/registry/data/org/openoffice/Office/UI/Sidebar.xcu maps the Calc panel to .uno:FormatCellDialog. PanelTitleBar.cxx and FocusManager.cxx preserve panel dispatch and keyboard traversal. Writer paragraph options already used this image. Both now share the title control. Writer table options currently use the correct image but a different accessible label, to be addressed separately with the affected selectors.
    Command in apps/office: npm run test:calc -- calc-number-format-sidebar.test.tsx
    Result: fail before, pass after. Evidence: missing More Options and then 7 checks passed.
    Command in apps/office: npm run test:writer -- WriterPropertiesPanel.test.tsx writer-view-sidebar-escape.test.tsx
    Result: pass. Evidence: 15 focused checks.
    Command from root: (cd apps/office && ../../node_modules/.bin/vite build) && node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list calc/formatting-toolbar.spec.ts
    Result: pass. Evidence: three Chrome checks including button dimensions, Tab and Enter, plus formatting at two viewport sizes. Removed the temporary inventory and local Chrome configuration.
    Command in apps/office: ../../node_modules/.bin/eslint $(git diff --name-only --relative) --max-warnings 0
    Command in apps/office: npm run typecheck
    Command from root: git diff --cached --check
    Result: pass. Evidence: no diagnostics. Inventory does not include every document context.
id_source: "generated"
---
## Summary

Audit connected Writer and Calc toolbar and sidebar button presentation

Inventory browser command buttons on the existing Writer and Calc surfaces, compare visible labels and icons to native resources, fix confirmed image command fallbacks and verify interactions without expanding command coverage.

## Scope

- In scope: Inventory browser command buttons on the existing Writer and Calc surfaces, compare visible labels and icons to native resources, fix confirmed image command fallbacks and verify interactions without expanding command coverage.
- Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar and sidebar button presentation".

## Plan

Inspect rendered buttons across both editors and sidebar decks. Trace mismatches to native toolbar resources, correct existing presentation and verify command activation and accessible names.

## Verify Steps

Inspect native resources, run targeted Chrome toolbar checks and related unit tests, scoped ESLint, office types and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T10:08:31.657Z — VERIFY — ok

By: CODER

Note: Verified a342b345c with 22 targeted unit checks and 3 Chrome checks plus types, lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T10:08:30.964Z, excerpt_hash=sha256:bc8477a0e641346a4bb9e6238b442fafbd7d71cc17e12bcbd49a7ef5f2c24e12

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211002-8TAQ4G/blueprint/resolved-snapshot.json
- old_digest: 395f97a78c804f1cf350384d413a3f513f1d9d9ee47414443323d4363c91bb92
- current_digest: 395f97a78c804f1cf350384d413a3f513f1d9d9ee47414443323d4363c91bb92
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211002-8TAQ4G

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211002-8TAQ4G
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

Scope covers visible standard and formatting controls, Writer table controls and the Properties, Styles and Functions decks. A temporary browser inventory found the Calc Number Format options control displaying Format Cells at 49 px scroll width inside a 28 px button. The vendored sfx2/uiconfig/ui/panel.ui mandates a More Options image and officecfg/registry/data/org/openoffice/Office/UI/Sidebar.xcu maps the Calc panel to .uno:FormatCellDialog. PanelTitleBar.cxx and FocusManager.cxx preserve panel dispatch and keyboard traversal. Writer paragraph options already used this image. Both now share the title control. Writer table options currently use the correct image but a different accessible label, to be addressed separately with the affected selectors.
Command in apps/office: npm run test:calc -- calc-number-format-sidebar.test.tsx
Result: fail before, pass after. Evidence: missing More Options and then 7 checks passed.
Command in apps/office: npm run test:writer -- WriterPropertiesPanel.test.tsx writer-view-sidebar-escape.test.tsx
Result: pass. Evidence: 15 focused checks.
Command from root: (cd apps/office && ../../node_modules/.bin/vite build) && node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list calc/formatting-toolbar.spec.ts
Result: pass. Evidence: three Chrome checks including button dimensions, Tab and Enter, plus formatting at two viewport sizes. Removed the temporary inventory and local Chrome configuration.
Command in apps/office: ../../node_modules/.bin/eslint $(git diff --name-only --relative) --max-warnings 0
Command in apps/office: npm run typecheck
Command from root: git diff --cached --check
Result: pass. Evidence: no diagnostics. Inventory does not include every document context.
