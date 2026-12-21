---
id: "202612210606-G59R43"
title: "Audit and correct upstream behavior of connected office UI"
result_summary: "Repaired reproduced Writer and Calc UI discrepancies and added behavioral regression checks."
status: "DONE"
priority: "high"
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
  updated_at: "2026-12-21T06:06:48.019Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T06:28:39.081Z"
  updated_by: "CODER"
  note: "Compared vendored sources, verified production build, focused lint and office tests, including 21 final Chrome cases with both numbering fixtures. Implementation 43b04dfc4."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T06:28:39.770Z"
  updated_by: "EVALUATOR"
  note: "Confirmed fixes for the audited controls and keyboard and viewport regressions."
  evaluated_sha: "43b04dfc42c7e70c873a4b57745f36c20d0c83fb"
  blueprint_digest: "2127599c82b2615df48bbe7c179175c6e5d9af32a6ee7dd36e86f36d1cd97d5b"
  evidence_refs:
    - ".agentplane/tasks/202612210606-G59R43/README.md"
    - ".agentplane/tasks/202612210606-G59R43/quality/20261221-062839770-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612210606-G59R43/quality/20261221-062839770-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612210606-G59R43/quality/20261221-062839770-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612210606-G59R43/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-navigation.spec.ts"
    - "apps/office/e2e/writer-viewport.spec.ts"
  findings:
    - "Focused browser and model tests cover reproduced discrepancies with no new command registrations."
commit:
  hash: "43b04dfc42c7e70c873a4b57745f36c20d0c83fb"
  message: "🐛 G59R43 code: align Writer table navigation, viewport and office controls with upstream"
comments:
  -
    author: "CODER"
    body: "Start: Compare existing controls and editing behavior to vendored LibreOffice and add regression coverage."
  -
    author: "CODER"
    body: "Verified: Corrected and tested Writer table cursor, picker, scrolling, toolbar icons and Calc leading-edge selection in 43b04dfc4."
events:
  -
    type: "status"
    at: "2026-12-21T06:06:48.387Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare existing controls and editing behavior to vendored LibreOffice and add regression coverage."
  -
    type: "verify"
    at: "2026-12-21T06:28:39.081Z"
    author: "CODER"
    state: "ok"
    note: "Compared vendored sources, verified production build, focused lint and office tests, including 21 final Chrome cases with both numbering fixtures. Implementation 43b04dfc4."
  -
    type: "status"
    at: "2026-12-21T06:30:44.763Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Corrected and tested Writer table cursor, picker, scrolling, toolbar icons and Calc leading-edge selection in 43b04dfc4."
doc_version: 3
doc_updated_at: "2026-12-21T06:30:44.764Z"
doc_updated_by: "CODER"
description: "Trace existing UI against upstream, correct discrepancies including toolbar icons, table interaction and Writer scroll, and cover with regression tests without adding UI commands."
sections:
  Summary: |-
    Audit and correct upstream behavior of connected office UI

    Trace existing UI against upstream, correct discrepancies including toolbar icons, table interaction and Writer scroll, and cover with regression tests without adding UI commands.
  Scope: |-
    - In scope: Trace existing UI against upstream, correct discrepancies including toolbar icons, table interaction and Writer scroll, and cover with regression tests without adding UI commands.
    - Out of scope: unrelated refactors not required for "Audit and correct upstream behavior of connected office UI".
  Plan: "Audit connected Writer, Calc and shared UI against vendored sources, repair confirmed behavior gaps in existing paths and verify with targeted tests."
  Verify Steps: |-
    1. Compare connected controls with vendored LibreOffice resources and event paths.
    2. Run focused Vitest and Playwright regression tests covering affected UI, including toolbar rendering, cell navigation and viewport persistence.
    3. Run git diff --check and review remaining gaps.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T06:28:39.081Z — VERIFY — ok

    By: CODER

    Note: Compared vendored sources, verified production build, focused lint and office tests, including 21 final Chrome cases with both numbering fixtures. Implementation 43b04dfc4.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T06:28:38.260Z, excerpt_hash=sha256:424c4eb4e4a13d58cbc044390305b2eb7c15e01eb66349f060fc713b8a117249

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210606-G59R43/blueprint/resolved-snapshot.json
    - old_digest: 2127599c82b2615df48bbe7c179175c6e5d9af32a6ee7dd36e86f36d1cd97d5b
    - current_digest: 2127599c82b2615df48bbe7c179175c6e5d9af32a6ee7dd36e86f36d1cd97d5b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612210606-G59R43

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612210606-G59R43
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
    - Compared sw/uiconfig/swriter/toolbar/tableobjectbar.xml, svx/source/tbxctrls/layctrl.cxx (TableWidget::KeyInput), sw/source/core/crsr/swcrsr.cxx (SwCursor::UpDown), sw/source/core/layout/trvlfrm.cxx (lcl_UpDown), sw/source/uibase/docvw/edtwin.cxx and sc/source/ui/view/tabview3.cxx (MoveCursorRel) in vendor/libreoffice-reference.
    - Chrome reproduced a wrong-column move from B1 to A2, an extra horizontal stop on the table wrapper, a dropped Calc range at A1, and a transient 2053 to 411 px scroll clamp on first comment. The editor now keeps the last measured page extent until pagination stabilizes. Icon replacements use existing Lucide components.
    - Command: cd apps/office && npm run test:writer -- browser-writer-edit-window.test.ts writer-selection.test.ts WriterCommandToolbar.test.tsx WriterPageLayout.test.tsx native-table-flow-controls.test.tsx WriterPlainTextEditor.test.tsx writer-geometry.test.ts native-table-editing.test.tsx native-table-pointer.test.tsx
      Result: pass. Evidence: 57 tests. Scope: Writer selection, layout, commands and tables.
    - Command: cd apps/office && npm run test:writer -- WriterUpstreamQuickControls.test.tsx native-insert-table-command.test.tsx browser-writer-edit-window.test.ts writer-selection.test.ts writer-geometry.test.ts
      Result: pass. Evidence: 22 tests. Scope: table picker, editing and geometry.
    - Command: cd apps/office && npm run test:calc -- calc-input-traversal.test.tsx ui-resources.test.tsx calc-reference-input
      Result: pass. Evidence: 13 tests. Scope: Calc cursor traversal and formatting toolbar.
    - Command: npm run check:file-size && npm run check:source-tree && npm run check:dependencies && npm run check:source-provenance
      Result: pass on rerun. Evidence: 116 required paths and 3999 registered modules. Scope: repository boundaries. Consolidated cursor geometry in writer-geometry and moved row measurement into writer-line-measurement.
    - Browser runs used the installed Chrome channel with an otherwise unchanged temporary Playwright config. Two original Calc text-glyph expectations were replaced with SVG assertions. A 53-test desktop/mobile sweep then passed. A separate 40-test sweep passed 38, with two numbering fixtures needing the repository root as working directory.
    - Command: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list --workers=3 writer-numbering-toolbar writer-table-navigation writer-viewport writer-line-spacing writer-native-table-editing writer-native-insert-table writer-native-table-tab writer-responsive-sidebar calc/cell-selection
      Result: pass. Evidence: 21 tests including both numbering fixtures, table boundaries and viewport. Scope: production Chrome at desktop and narrow widths. The local config imported playwright.config.ts and set use.channel to chrome because the pinned headless shell was absent.
    - Command: cd apps/office && npm run typecheck && ../../node_modules/.bin/vite build
      Result: pass. Evidence: no type errors, 6049 modules transformed. Scope: office build.
    - Command: git diff --cached --check
      Result: pass. Evidence: clean 20-file change. Scope: 43b04dfc4. Commit hook required explicit AGENTPLANE_TASK_ID on main.
    - Verification is bounded to these connected UI paths. Full parity for mixed writing modes, nested tables, protected selections and all menu/dialog states remains unverified.
id_source: "generated"
---
## Summary

Audit and correct upstream behavior of connected office UI

Trace existing UI against upstream, correct discrepancies including toolbar icons, table interaction and Writer scroll, and cover with regression tests without adding UI commands.

## Scope

- In scope: Trace existing UI against upstream, correct discrepancies including toolbar icons, table interaction and Writer scroll, and cover with regression tests without adding UI commands.
- Out of scope: unrelated refactors not required for "Audit and correct upstream behavior of connected office UI".

## Plan

Audit connected Writer, Calc and shared UI against vendored sources, repair confirmed behavior gaps in existing paths and verify with targeted tests.

## Verify Steps

1. Compare connected controls with vendored LibreOffice resources and event paths.
2. Run focused Vitest and Playwright regression tests covering affected UI, including toolbar rendering, cell navigation and viewport persistence.
3. Run git diff --check and review remaining gaps.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T06:28:39.081Z — VERIFY — ok

By: CODER

Note: Compared vendored sources, verified production build, focused lint and office tests, including 21 final Chrome cases with both numbering fixtures. Implementation 43b04dfc4.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T06:28:38.260Z, excerpt_hash=sha256:424c4eb4e4a13d58cbc044390305b2eb7c15e01eb66349f060fc713b8a117249

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210606-G59R43/blueprint/resolved-snapshot.json
- old_digest: 2127599c82b2615df48bbe7c179175c6e5d9af32a6ee7dd36e86f36d1cd97d5b
- current_digest: 2127599c82b2615df48bbe7c179175c6e5d9af32a6ee7dd36e86f36d1cd97d5b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612210606-G59R43

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612210606-G59R43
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

- Compared sw/uiconfig/swriter/toolbar/tableobjectbar.xml, svx/source/tbxctrls/layctrl.cxx (TableWidget::KeyInput), sw/source/core/crsr/swcrsr.cxx (SwCursor::UpDown), sw/source/core/layout/trvlfrm.cxx (lcl_UpDown), sw/source/uibase/docvw/edtwin.cxx and sc/source/ui/view/tabview3.cxx (MoveCursorRel) in vendor/libreoffice-reference.
- Chrome reproduced a wrong-column move from B1 to A2, an extra horizontal stop on the table wrapper, a dropped Calc range at A1, and a transient 2053 to 411 px scroll clamp on first comment. The editor now keeps the last measured page extent until pagination stabilizes. Icon replacements use existing Lucide components.
- Command: cd apps/office && npm run test:writer -- browser-writer-edit-window.test.ts writer-selection.test.ts WriterCommandToolbar.test.tsx WriterPageLayout.test.tsx native-table-flow-controls.test.tsx WriterPlainTextEditor.test.tsx writer-geometry.test.ts native-table-editing.test.tsx native-table-pointer.test.tsx
  Result: pass. Evidence: 57 tests. Scope: Writer selection, layout, commands and tables.
- Command: cd apps/office && npm run test:writer -- WriterUpstreamQuickControls.test.tsx native-insert-table-command.test.tsx browser-writer-edit-window.test.ts writer-selection.test.ts writer-geometry.test.ts
  Result: pass. Evidence: 22 tests. Scope: table picker, editing and geometry.
- Command: cd apps/office && npm run test:calc -- calc-input-traversal.test.tsx ui-resources.test.tsx calc-reference-input
  Result: pass. Evidence: 13 tests. Scope: Calc cursor traversal and formatting toolbar.
- Command: npm run check:file-size && npm run check:source-tree && npm run check:dependencies && npm run check:source-provenance
  Result: pass on rerun. Evidence: 116 required paths and 3999 registered modules. Scope: repository boundaries. Consolidated cursor geometry in writer-geometry and moved row measurement into writer-line-measurement.
- Browser runs used the installed Chrome channel with an otherwise unchanged temporary Playwright config. Two original Calc text-glyph expectations were replaced with SVG assertions. A 53-test desktop/mobile sweep then passed. A separate 40-test sweep passed 38, with two numbering fixtures needing the repository root as working directory.
- Command: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list --workers=3 writer-numbering-toolbar writer-table-navigation writer-viewport writer-line-spacing writer-native-table-editing writer-native-insert-table writer-native-table-tab writer-responsive-sidebar calc/cell-selection
  Result: pass. Evidence: 21 tests including both numbering fixtures, table boundaries and viewport. Scope: production Chrome at desktop and narrow widths. The local config imported playwright.config.ts and set use.channel to chrome because the pinned headless shell was absent.
- Command: cd apps/office && npm run typecheck && ../../node_modules/.bin/vite build
  Result: pass. Evidence: no type errors, 6049 modules transformed. Scope: office build.
- Command: git diff --cached --check
  Result: pass. Evidence: clean 20-file change. Scope: 43b04dfc4. Commit hook required explicit AGENTPLANE_TASK_ID on main.
- Verification is bounded to these connected UI paths. Full parity for mixed writing modes, nested tables, protected selections and all menu/dialog states remains unverified.
