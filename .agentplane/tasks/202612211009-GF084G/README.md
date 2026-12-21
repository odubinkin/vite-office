---
id: "202612211009-GF084G"
title: "Align Writer Table panel More Options command and distinguish the object toolbar"
result_summary: "Aligned Writer table panel button naming and verified existing command dispatch."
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
  updated_at: "2026-12-21T10:10:05.906Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T10:13:18.077Z"
  updated_by: "CODER"
  note: "Verified a1ccdfa93 with 164 focused unit checks and 9 Chromium scenarios, scoped lint, typecheck and whitespace review."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T10:13:18.568Z"
  updated_by: "EVALUATOR"
  note: "Writer Table panel now uses the shared native options trigger."
  evaluated_sha: "a1ccdfa93dbb9f1bbf470e29225120eac6a2bac4"
  blueprint_digest: "c3a517ed2c2122e4055aa8417d5b7337ca8e81d5d367ca1f34ff3a69129d9f46"
  evidence_refs:
    - ".agentplane/tasks/202612211009-GF084G/README.md"
    - ".agentplane/tasks/202612211009-GF084G/quality/20261221-101318568-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211009-GF084G/quality/20261221-101318568-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211009-GF084G/quality/20261221-101318568-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211009-GF084G/blueprint/resolved-snapshot.json"
    - "apps/office/src/sw/browser/sidebar/TableEditPanel.tsx"
    - "apps/office/e2e/writer-native-table-selection.spec.ts"
  findings:
    - "The title bar and the object toolbar have their own distinct accessible names and activation paths."
commit:
  hash: "a1ccdfa93dbb9f1bbf470e29225120eac6a2bac4"
  message: "🐛 GF084G code: distinguish Writer table panel options from the table toolbar command"
comments:
  -
    author: "CODER"
    body: "Start: use the shared panel title button for Writer table properties and update affected selectors."
  -
    author: "CODER"
    body: "Verified: Writer Table panel More Options and contextual toolbar commands remain distinct and keyboard accessible."
events:
  -
    type: "status"
    at: "2026-12-21T10:10:06.274Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: use the shared panel title button for Writer table properties and update affected selectors."
  -
    type: "verify"
    at: "2026-12-21T10:13:18.077Z"
    author: "CODER"
    state: "ok"
    note: "Verified a1ccdfa93 with 164 focused unit checks and 9 Chromium scenarios, scoped lint, typecheck and whitespace review."
  -
    type: "status"
    at: "2026-12-21T10:14:26.972Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer Table panel More Options and contextual toolbar commands remain distinct and keyboard accessible."
doc_version: 3
doc_updated_at: "2026-12-21T10:14:26.972Z"
doc_updated_by: "CODER"
description: "Use the native panel title control in TableEditPanel and migrate its direct consumers in approximately 46 focused Writer unit and browser test files to identify the panel toolbox. Keep object toolbar and dialog names unchanged."
sections:
  Summary: |-
    Align Writer Table panel More Options command and distinguish the object toolbar

    Use the native panel title control in TableEditPanel and migrate its direct consumers in approximately 46 focused Writer unit and browser test files to identify the panel toolbox. Keep object toolbar and dialog names unchanged.
  Scope: |-
    - In scope: Use the native panel title control in TableEditPanel and migrate its direct consumers in approximately 46 focused Writer unit and browser test files to identify the panel toolbox. Keep object toolbar and dialog names unchanged.
    - Out of scope: unrelated refactors not required for "Align Writer Table panel More Options command and distinguish the object toolbar".
  Plan: "Verify native panel trigger resources. Reuse SidebarMoreOptions in TableEditPanel, update only the directly affected table panel selectors in Writer unit and E2E tests, and verify title, activation, context changes and keyboard entry."
  Verify Steps: "Run targeted Writer unit checks on the affected table panel consumers, Chrome table sidebar and selection checks, scoped ESLint, office types and diff whitespace. Inspect test selector changes for unintended edits."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T10:13:18.077Z — VERIFY — ok

    By: CODER

    Note: Verified a1ccdfa93 with 164 focused unit checks and 9 Chromium scenarios, scoped lint, typecheck and whitespace review.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T10:13:17.405Z, excerpt_hash=sha256:81e597385e3da004a6d69e35a633f8c141a40ba56a6a389b17f40d02e532c638

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211009-GF084G/blueprint/resolved-snapshot.json
    - old_digest: c3a517ed2c2122e4055aa8417d5b7337ca8e81d5d367ca1f34ff3a69129d9f46
    - current_digest: c3a517ed2c2122e4055aa8417d5b7337ca8e81d5d367ca1f34ff3a69129d9f46
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211009-GF084G

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211009-GF084G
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
    Scope covers the Writer Table panel toolbox. Vendored sfx2/uiconfig/ui/panel.ui specifies the accessible name, image and tooltip. officecfg/registry/data/org/openoffice/Office/UI/Sidebar.xcu binds TableEditPanel to .uno:TableDialog. Only TableEditPanel changed in production. Reviewed removed and added lines in 46 direct test consumers to distinguish the panel action from the existing Table Properties object toolbar button. Retained dialog assertions and added keyboard activation and contextual visibility checks.
    Command before implementation from apps/office: npm run test:writer -- native-table-selection.test.tsx -t 'caret alone'
    Result: fail. Evidence: native More Options name missing.
    Command from apps/office before staging: files="$(git diff --name-only --relative | grep '\.test\.tsx$')"; npm run test:writer -- ${=files} --maxWorkers=2
    Result: pass. Evidence: all 164 checks in the 26 changed unit files passed.
    Command from root: (cd apps/office && ../../node_modules/.bin/vite build) && node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-native-table-selection writer-properties-sidebar --workers=2
    Result: pass. Evidence: 9 targeted Chrome checks including panel Tab, Enter, object toolbar name and two screen widths. The temporary installed-Chrome configuration was removed. Playwright discovery checked the 20 affected spec files. Only the targeted selection and sidebar scenarios ran.
    Command in apps/office: files="$(git diff --name-only --relative)"; ../../node_modules/.bin/eslint ${=files} --max-warnings 0
    Command in apps/office: npm run typecheck
    Command at root: git diff --cached --check
    Result: pass. Evidence: no diagnostics.
id_source: "generated"
---
## Summary

Align Writer Table panel More Options command and distinguish the object toolbar

Use the native panel title control in TableEditPanel and migrate its direct consumers in approximately 46 focused Writer unit and browser test files to identify the panel toolbox. Keep object toolbar and dialog names unchanged.

## Scope

- In scope: Use the native panel title control in TableEditPanel and migrate its direct consumers in approximately 46 focused Writer unit and browser test files to identify the panel toolbox. Keep object toolbar and dialog names unchanged.
- Out of scope: unrelated refactors not required for "Align Writer Table panel More Options command and distinguish the object toolbar".

## Plan

Verify native panel trigger resources. Reuse SidebarMoreOptions in TableEditPanel, update only the directly affected table panel selectors in Writer unit and E2E tests, and verify title, activation, context changes and keyboard entry.

## Verify Steps

Run targeted Writer unit checks on the affected table panel consumers, Chrome table sidebar and selection checks, scoped ESLint, office types and diff whitespace. Inspect test selector changes for unintended edits.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T10:13:18.077Z — VERIFY — ok

By: CODER

Note: Verified a1ccdfa93 with 164 focused unit checks and 9 Chromium scenarios, scoped lint, typecheck and whitespace review.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T10:13:17.405Z, excerpt_hash=sha256:81e597385e3da004a6d69e35a633f8c141a40ba56a6a389b17f40d02e532c638

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211009-GF084G/blueprint/resolved-snapshot.json
- old_digest: c3a517ed2c2122e4055aa8417d5b7337ca8e81d5d367ca1f34ff3a69129d9f46
- current_digest: c3a517ed2c2122e4055aa8417d5b7337ca8e81d5d367ca1f34ff3a69129d9f46
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211009-GF084G

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211009-GF084G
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

Scope covers the Writer Table panel toolbox. Vendored sfx2/uiconfig/ui/panel.ui specifies the accessible name, image and tooltip. officecfg/registry/data/org/openoffice/Office/UI/Sidebar.xcu binds TableEditPanel to .uno:TableDialog. Only TableEditPanel changed in production. Reviewed removed and added lines in 46 direct test consumers to distinguish the panel action from the existing Table Properties object toolbar button. Retained dialog assertions and added keyboard activation and contextual visibility checks.
Command before implementation from apps/office: npm run test:writer -- native-table-selection.test.tsx -t 'caret alone'
Result: fail. Evidence: native More Options name missing.
Command from apps/office before staging: files="$(git diff --name-only --relative | grep '\.test\.tsx$')"; npm run test:writer -- ${=files} --maxWorkers=2
Result: pass. Evidence: all 164 checks in the 26 changed unit files passed.
Command from root: (cd apps/office && ../../node_modules/.bin/vite build) && node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-native-table-selection writer-properties-sidebar --workers=2
Result: pass. Evidence: 9 targeted Chrome checks including panel Tab, Enter, object toolbar name and two screen widths. The temporary installed-Chrome configuration was removed. Playwright discovery checked the 20 affected spec files. Only the targeted selection and sidebar scenarios ran.
Command in apps/office: files="$(git diff --name-only --relative)"; ../../node_modules/.bin/eslint ${=files} --max-warnings 0
Command in apps/office: npm run typecheck
Command at root: git diff --cached --check
Result: pass. Evidence: no diagnostics.
