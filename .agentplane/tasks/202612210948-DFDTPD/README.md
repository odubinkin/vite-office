---
id: "202612210948-DFDTPD"
title: "Align Writer Find toolbar controls with native search controllers"
result_summary: "Aligned Writer Find bar controls and visible selection with input focus."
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
  updated_at: "2026-12-21T09:49:00.313Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T09:56:24.801Z"
  updated_by: "CODER"
  note: "Verified f658b4ee4 with 32 focused Writer unit checks, three Chrome scenarios, types, scoped lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T09:56:25.320Z"
  updated_by: "EVALUATOR"
  note: "Writer Find bar follows native image and text commands and keeps search matches visible in Chrome."
  evaluated_sha: "f658b4ee4e414efb0d01371c8bf7948d1baed5a8"
  blueprint_digest: "a5e260308f472914d95fcbf1522fd072d8f737f69019226b03b334061d05cff0"
  evidence_refs:
    - ".agentplane/tasks/202612210948-DFDTPD/README.md"
    - ".agentplane/tasks/202612210948-DFDTPD/quality/20261221-095625320-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612210948-DFDTPD/quality/20261221-095625320-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612210948-DFDTPD/quality/20261221-095625320-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612210948-DFDTPD/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-search-toolbar.spec.ts"
    - "apps/office/src/sw/browser/presentation/WriterSearchPreferences.test.tsx"
  findings:
    - "Field focus now retains the visible Writer result through CSS highlights and keeps the repeat accelerator."
commit:
  hash: "f658b4ee4e414efb0d01371c8bf7948d1baed5a8"
  message: "🐛 DFDTPD code: restore Writer Find bar icons and highlight matches while typing"
comments:
  -
    author: "CODER"
    body: "Start: trace Writer Find toolbar controls and isolate toolbar changes from dialog behavior."
  -
    author: "CODER"
    body: "Verified: native Find toolbar presentation and keyboard selection pass focused Writer and Chrome checks."
events:
  -
    type: "status"
    at: "2026-12-21T09:49:00.674Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Writer Find toolbar controls and isolate toolbar changes from dialog behavior."
  -
    type: "verify"
    at: "2026-12-21T09:56:24.801Z"
    author: "CODER"
    state: "ok"
    note: "Verified f658b4ee4 with 32 focused Writer unit checks, three Chrome scenarios, types, scoped lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T09:57:35.569Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Find toolbar presentation and keyboard selection pass focused Writer and Chrome checks."
doc_version: 3
doc_updated_at: "2026-12-21T09:57:35.570Z"
doc_updated_by: "CODER"
description: "Audit connected Find toolbar command icons, labels, focus and keyboard behavior against vendored Writer resources. Preserve the separate dialog."
sections:
  Summary: |-
    Align Writer Find toolbar controls with native search controllers

    Audit connected Find toolbar command icons, labels, focus and keyboard behavior against vendored Writer resources. Preserve the separate dialog.
  Scope: |-
    - In scope: Audit connected Find toolbar command icons, labels, focus and keyboard behavior against vendored Writer resources. Preserve the separate dialog.
    - Out of scope: unrelated refactors not required for "Align Writer Find toolbar controls with native search controllers".
  Plan: "Compare native toolbar command images and controller handling with WriterSearch. Correct toolbar-only mismatches and verify accessible names, keyboard and focus in targeted tests."
  Verify Steps: "Inspect native Writer Find resources and controllers. Run focused WriterSearch tests, scoped ESLint, office types and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T09:56:24.801Z — VERIFY — ok

    By: CODER

    Note: Verified f658b4ee4 with 32 focused Writer unit checks, three Chrome scenarios, types, scoped lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T09:56:24.137Z, excerpt_hash=sha256:edcc13997bf2c23e4f7e3d8c183120efc6d29c490e427c421ca5486ee844e047

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210948-DFDTPD/blueprint/resolved-snapshot.json
    - old_digest: a5e260308f472914d95fcbf1522fd072d8f737f69019226b03b334061d05cff0
    - current_digest: a5e260308f472914d95fcbf1522fd072d8f737f69019226b03b334061d05cff0
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612210948-DFDTPD

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612210948-DFDTPD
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
    Scope covers Writer Find bar icons, keyboard search, repeat and painting of the selected text while the Find input has focus. The shared dialog retains its original text controls. Vendored sw/uiconfig/swriter/toolbar/findbar.xml, GenericCommands.xcu, icon-themes/colibre/links.txt and colibre_svg/cmd, svx/source/tbxctrls/tbunosearchcontrollers.cxx and sw/qa/uitest/findBar/tdf138232.py establish the command presentation and Find All caret behavior. The implementation uses the existing Lucide library for icons. Initial tests found no Close Find Bar control and a Chrome screenshot showed no visible selection despite a three-character Writer mark. Restoring focus moved the browser selection into the input. The existing custom highlight registry now paints the primary result while that field owns focus.
    Command in apps/office: npm run test:writer -- WriterSearchPreferences.test.tsx WriterSearch.test.tsx --maxWorkers=2
    Command in apps/office: npm run test:writer -- WriterMenuBar.test.tsx -t "keeps the Find Bar open"
    Result: pass. Evidence: 31 search checks and one targeted menu check. Modified F selects the entry and still reaches the frame accelerator.
    Command from root after vite build: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-search -g "Writer Find toolbar keeps|Writer finds the pinned TextFrame|Writer Find and Replace restores"
    Result: pass. Evidence: three Chrome scenarios including match positions 8 and 0, two highlighted results, continued typing and cleanup. The new toolbar scenario passed again after moving to a dedicated spec. Temporary installed-Chrome config removed. Other browsers were not exercised.
    Command in apps/office: npm run typecheck
    Command in apps/office: ../../node_modules/.bin/eslint $(git diff --name-only --relative) --max-warnings 0
    Command in apps/office: ../../node_modules/.bin/eslint e2e/writer-search-toolbar.spec.ts src/sw/browser/presentation/WriterMenuBar.test.tsx --max-warnings 0
    Command from root: git diff --cached --check
    Result: pass. Evidence: no diagnostics.
id_source: "generated"
---
## Summary

Align Writer Find toolbar controls with native search controllers

Audit connected Find toolbar command icons, labels, focus and keyboard behavior against vendored Writer resources. Preserve the separate dialog.

## Scope

- In scope: Audit connected Find toolbar command icons, labels, focus and keyboard behavior against vendored Writer resources. Preserve the separate dialog.
- Out of scope: unrelated refactors not required for "Align Writer Find toolbar controls with native search controllers".

## Plan

Compare native toolbar command images and controller handling with WriterSearch. Correct toolbar-only mismatches and verify accessible names, keyboard and focus in targeted tests.

## Verify Steps

Inspect native Writer Find resources and controllers. Run focused WriterSearch tests, scoped ESLint, office types and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T09:56:24.801Z — VERIFY — ok

By: CODER

Note: Verified f658b4ee4 with 32 focused Writer unit checks, three Chrome scenarios, types, scoped lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T09:56:24.137Z, excerpt_hash=sha256:edcc13997bf2c23e4f7e3d8c183120efc6d29c490e427c421ca5486ee844e047

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210948-DFDTPD/blueprint/resolved-snapshot.json
- old_digest: a5e260308f472914d95fcbf1522fd072d8f737f69019226b03b334061d05cff0
- current_digest: a5e260308f472914d95fcbf1522fd072d8f737f69019226b03b334061d05cff0
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612210948-DFDTPD

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612210948-DFDTPD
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

Scope covers Writer Find bar icons, keyboard search, repeat and painting of the selected text while the Find input has focus. The shared dialog retains its original text controls. Vendored sw/uiconfig/swriter/toolbar/findbar.xml, GenericCommands.xcu, icon-themes/colibre/links.txt and colibre_svg/cmd, svx/source/tbxctrls/tbunosearchcontrollers.cxx and sw/qa/uitest/findBar/tdf138232.py establish the command presentation and Find All caret behavior. The implementation uses the existing Lucide library for icons. Initial tests found no Close Find Bar control and a Chrome screenshot showed no visible selection despite a three-character Writer mark. Restoring focus moved the browser selection into the input. The existing custom highlight registry now paints the primary result while that field owns focus.
Command in apps/office: npm run test:writer -- WriterSearchPreferences.test.tsx WriterSearch.test.tsx --maxWorkers=2
Command in apps/office: npm run test:writer -- WriterMenuBar.test.tsx -t "keeps the Find Bar open"
Result: pass. Evidence: 31 search checks and one targeted menu check. Modified F selects the entry and still reaches the frame accelerator.
Command from root after vite build: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-search -g "Writer Find toolbar keeps|Writer finds the pinned TextFrame|Writer Find and Replace restores"
Result: pass. Evidence: three Chrome scenarios including match positions 8 and 0, two highlighted results, continued typing and cleanup. The new toolbar scenario passed again after moving to a dedicated spec. Temporary installed-Chrome config removed. Other browsers were not exercised.
Command in apps/office: npm run typecheck
Command in apps/office: ../../node_modules/.bin/eslint $(git diff --name-only --relative) --max-warnings 0
Command in apps/office: ../../node_modules/.bin/eslint e2e/writer-search-toolbar.spec.ts src/sw/browser/presentation/WriterMenuBar.test.tsx --max-warnings 0
Command from root: git diff --cached --check
Result: pass. Evidence: no diagnostics.
