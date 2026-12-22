---
id: "202612220252-BYJPH8"
title: "Audit Writer and Calc toolbar quick help"
result_summary: "Aligned shared toolbar quick help with VCL and command catalogs."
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
  updated_at: "2026-12-22T02:52:19.440Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T03:02:38.928Z"
  updated_by: "CODER"
  note: "Verified 641d85a24 with 49 focused app tests, eight Chrome cases, resource generator and catalog checks, typecheck, build and lint."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T03:02:39.424Z"
  updated_by: "EVALUATOR"
  note: "Toolbar quick help follows VCL timing, pointer placement and accelerator text."
  evaluated_sha: "641d85a24bc8893a132a289cd9867e233d461b74"
  blueprint_digest: "3b342f7e76163ba3c8154c4c065a2191b8a87436b54574068750682acc11bdf6"
  evidence_refs:
    - ".agentplane/tasks/202612220252-BYJPH8/README.md"
    - ".agentplane/tasks/202612220252-BYJPH8/quality/20261222-030239424-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220252-BYJPH8/quality/20261222-030239424-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220252-BYJPH8/quality/20261222-030239424-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220252-BYJPH8/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/icon-tooltips.spec.ts"
    - "apps/office/src/framework/browser/presentation/OfficeTooltips.tsx"
  findings:
    - "Clock tests reproduce both original mismatches and verify the correction. Explicit panel text and dynamic history comments retain priority."
commit:
  hash: "641d85a24bc8893a132a289cd9867e233d461b74"
  message: "🐛 BYJPH8 code: match VCL toolbar quick help timing and command labels"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer and Calc toolbar quick help timing, shortcuts and dismissal."
  -
    author: "CODER"
    body: "Verified: Quick help timing and labels passed source checks, targeted tests and Chrome scenarios."
events:
  -
    type: "status"
    at: "2026-12-22T02:52:19.802Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc toolbar quick help timing, shortcuts and dismissal."
  -
    type: "verify"
    at: "2026-12-22T03:02:38.928Z"
    author: "CODER"
    state: "ok"
    note: "Verified 641d85a24 with 49 focused app tests, eight Chrome cases, resource generator and catalog checks, typecheck, build and lint."
  -
    type: "status"
    at: "2026-12-22T03:03:48.912Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Quick help timing and labels passed source checks, targeted tests and Chrome scenarios."
doc_version: 3
doc_updated_at: "2026-12-22T03:03:48.913Z"
doc_updated_by: "CODER"
description: "Compare timing, dismissal and shortcut text on existing toolbar tooltips with native VCL. Preserve dialog and file behavior."
sections:
  Summary: |-
    Audit Writer and Calc toolbar quick help

    Compare timing, dismissal and shortcut text on existing toolbar tooltips with native VCL. Preserve dialog and file behavior.
  Scope: |-
    - In scope: Compare timing, dismissal and shortcut text on existing toolbar tooltips with native VCL. Preserve dialog and file behavior.
    - Out of scope: unrelated refactors not required for "Audit Writer and Calc toolbar quick help".
  Plan: "Check Writer and Calc toolbar quick help timing, shortcuts and dismissal against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL Help and ToolBox quick help paths. Run targeted shared and Chrome toolbar checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T03:02:38.928Z — VERIFY — ok

    By: CODER

    Note: Verified 641d85a24 with 49 focused app tests, eight Chrome cases, resource generator and catalog checks, typecheck, build and lint.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T03:02:38.277Z, excerpt_hash=sha256:74e1e3b8fbdaae8cf3ab30ab20a6c7bd6e12e8d8f2474d41d3c2efe043600772

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220252-BYJPH8/blueprint/resolved-snapshot.json
    - old_digest: 3b342f7e76163ba3c8154c4c065a2191b8a87436b54574068750682acc11bdf6
    - current_digest: 3b342f7e76163ba3c8154c4c065a2191b8a87436b54574068750682acc11bdf6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220252-BYJPH8

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220252-BYJPH8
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
  Findings: "VCL ToolBox::RequestHelp and CommandInfoProvider::GetTooltipForCommand prefer the dedicated tooltip then popup label and command accelerator. The pointer position, 500 ms delay, same-window transitions and dismissal follow vcl/source/app/help.cxx, settings.cxx and window/winproc.cxx. The accessibilityoptions.cxx application override uses Common.xcs defaults (4 seconds). Preserve panel.ui More Options and SvxUndoRedoControl dynamic comments. Initial Chrome checks found immediate tips at 499 ms and missing shortcut labels in both suites. Final clock checks cover 499/500 ms, 3999/4000 ms, neighbor transition, exit, key dismissal, focus and geometry. Verified 63 Writer and 93 Calc generated help labels against XML. npm run check:calc-resources and check:writer-resources plus vitest run scripts/office-ui-command-catalog.test.ts passed. From apps/office ran npm run test:shared -- CommandToolbar.test CommandMenuBar.test keymapping.test SidebarPanel.test SidebarPanel-escape.test, test:writer -- shortcut-audit.test menubar-commands.test WriterUpstreamQuickControls.test and test:calc -- shortcut-audit.test calc-number-format-sidebar.test with --maxWorkers=1. Passed 36, 4 and 9. Vite build and Playwright icon-tooltips.spec toolbar-navigation.spec writer-search.spec name-box.spec functions-sidebar.spec -g 'quick help|history|split actions|Writer annotation menu opens|Name Box separates|Calc Functions places' --workers=1 passed eight. Removed temporary Chrome config. Scoped lint, typecheck and whitespace passed."
id_source: "generated"
---
## Summary

Audit Writer and Calc toolbar quick help

Compare timing, dismissal and shortcut text on existing toolbar tooltips with native VCL. Preserve dialog and file behavior.

## Scope

- In scope: Compare timing, dismissal and shortcut text on existing toolbar tooltips with native VCL. Preserve dialog and file behavior.
- Out of scope: unrelated refactors not required for "Audit Writer and Calc toolbar quick help".

## Plan

Check Writer and Calc toolbar quick help timing, shortcuts and dismissal against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL Help and ToolBox quick help paths. Run targeted shared and Chrome toolbar checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T03:02:38.928Z — VERIFY — ok

By: CODER

Note: Verified 641d85a24 with 49 focused app tests, eight Chrome cases, resource generator and catalog checks, typecheck, build and lint.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T03:02:38.277Z, excerpt_hash=sha256:74e1e3b8fbdaae8cf3ab30ab20a6c7bd6e12e8d8f2474d41d3c2efe043600772

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220252-BYJPH8/blueprint/resolved-snapshot.json
- old_digest: 3b342f7e76163ba3c8154c4c065a2191b8a87436b54574068750682acc11bdf6
- current_digest: 3b342f7e76163ba3c8154c4c065a2191b8a87436b54574068750682acc11bdf6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220252-BYJPH8

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220252-BYJPH8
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

VCL ToolBox::RequestHelp and CommandInfoProvider::GetTooltipForCommand prefer the dedicated tooltip then popup label and command accelerator. The pointer position, 500 ms delay, same-window transitions and dismissal follow vcl/source/app/help.cxx, settings.cxx and window/winproc.cxx. The accessibilityoptions.cxx application override uses Common.xcs defaults (4 seconds). Preserve panel.ui More Options and SvxUndoRedoControl dynamic comments. Initial Chrome checks found immediate tips at 499 ms and missing shortcut labels in both suites. Final clock checks cover 499/500 ms, 3999/4000 ms, neighbor transition, exit, key dismissal, focus and geometry. Verified 63 Writer and 93 Calc generated help labels against XML. npm run check:calc-resources and check:writer-resources plus vitest run scripts/office-ui-command-catalog.test.ts passed. From apps/office ran npm run test:shared -- CommandToolbar.test CommandMenuBar.test keymapping.test SidebarPanel.test SidebarPanel-escape.test, test:writer -- shortcut-audit.test menubar-commands.test WriterUpstreamQuickControls.test and test:calc -- shortcut-audit.test calc-number-format-sidebar.test with --maxWorkers=1. Passed 36, 4 and 9. Vite build and Playwright icon-tooltips.spec toolbar-navigation.spec writer-search.spec name-box.spec functions-sidebar.spec -g 'quick help|history|split actions|Writer annotation menu opens|Name Box separates|Calc Functions places' --workers=1 passed eight. Removed temporary Chrome config. Scoped lint, typecheck and whitespace passed.
