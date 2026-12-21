---
id: "202612211130-S7ZZ81"
title: "Audit remaining Writer and Calc toolbar button faces"
result_summary: "Aligned formatting and contextual toolbar images with pinned Colibre assets."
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
  updated_at: "2026-12-21T11:30:29.463Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T11:39:31.470Z"
  updated_by: "CODER"
  note: "Verified 20a18da8e with 43 unit tests, 13 Chrome scenarios, native asset comparison, build, typecheck, lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T11:39:31.984Z"
  updated_by: "EVALUATOR"
  note: "Shared formatting and contextual buttons use the native Colibre assets and render within the current button sizes."
  evaluated_sha: "20a18da8efff62bba12ace52938e46c6b003952d"
  blueprint_digest: "6ed35d1a74c10ae6c2dc9d4e6188946ea72c87b5b01c3253f9df41d2c56eea00"
  evidence_refs:
    - ".agentplane/tasks/202612211130-S7ZZ81/README.md"
    - ".agentplane/tasks/202612211130-S7ZZ81/quality/20261221-113931984-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211130-S7ZZ81/quality/20261221-113931984-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211130-S7ZZ81/quality/20261221-113931984-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211130-S7ZZ81/blueprint/resolved-snapshot.json"
    - "apps/office/src/framework/browser/presentation/formatting-command-icons.tsx"
    - "apps/office/e2e/shared/command-images.ts"
  findings:
    - "Checked 73 identities, decoded toolbar images and inspected active state contrast in built Writer and Calc."
commit:
  hash: "20a18da8efff62bba12ace52938e46c6b003952d"
  message: "🐛 S7ZZ81 code: share native Colibre images across Writer and Calc formatting controls"
comments:
  -
    author: "CODER"
    body: "Start: review connected toolbar button faces and native icon mappings."
  -
    author: "CODER"
    body: "Verified: native images in Writer and Calc formatting and contextual toolbars pass focused browser, unit and static checks."
events:
  -
    type: "status"
    at: "2026-12-21T11:30:29.825Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: review connected toolbar button faces and native icon mappings."
  -
    type: "verify"
    at: "2026-12-21T11:39:31.470Z"
    author: "CODER"
    state: "ok"
    note: "Verified 20a18da8e with 43 unit tests, 13 Chrome scenarios, native asset comparison, build, typecheck, lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T11:40:50.356Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native images in Writer and Calc formatting and contextual toolbars pass focused browser, unit and static checks."
doc_version: 3
doc_updated_at: "2026-12-21T11:40:50.357Z"
doc_updated_by: "CODER"
description: "Inspect the built toolbar surfaces, including contextual controls and sidebar toolbars. Compare remaining text or generic icon substitutes with upstream UI definitions and correct mismatches. Exclude dialogs, file operations and new commands."
sections:
  Summary: |-
    Audit remaining Writer and Calc toolbar button faces

    Inspect the built toolbar surfaces, including contextual controls and sidebar toolbars. Compare remaining text or generic icon substitutes with upstream UI definitions and correct mismatches. Exclude dialogs, file operations and new commands.
  Scope: |-
    - In scope: Inspect the built toolbar surfaces, including contextual controls and sidebar toolbars. Compare remaining text or generic icon substitutes with upstream UI definitions and correct mismatches. Exclude dialogs, file operations and new commands.
    - Out of scope: unrelated refactors not required for "Audit remaining Writer and Calc toolbar button faces".
  Plan: "Check Writer and Calc toolbar faces and contextual controls against native resources, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Compare upstream toolbar and icon definitions. Inspect built controls and run targeted unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T11:39:31.470Z — VERIFY — ok

    By: CODER

    Note: Verified 20a18da8e with 43 unit tests, 13 Chrome scenarios, native asset comparison, build, typecheck, lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T11:39:30.847Z, excerpt_hash=sha256:4ff360bd68c3aeffe91a53d89bf7aa994cba8c88d2f3361f277787012299f647

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211130-S7ZZ81/blueprint/resolved-snapshot.json
    - old_digest: 6ed35d1a74c10ae6c2dc9d4e6188946ea72c87b5b01c3253f9df41d2c56eea00
    - current_digest: 6ed35d1a74c10ae6c2dc9d4e6188946ea72c87b5b01c3253f9df41d2c56eea00
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211130-S7ZZ81

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211130-S7ZZ81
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
    Scope covers the existing formatting toolbars, Writer table and list contexts and corresponding sidebar controls. The built standard toolbars showed no text fallbacks on the default Writer and Calc documents. Existing standard toolbar controls with established application-specific symbols were left intact except for shared formatting commands. Table buttons used generic arrows and grids for insert and delete operations and inconsistent symbols across surfaces. The shared registry now uses 66 pinned Colibre SVGs for 73 UNO identities. Checked every command against the direct sc_ filename or vendor/libreoffice-reference/icon-themes/colibre/links.txt alias and the corresponding colibre_svg/cmd file. Inspected built browser screenshots of Writer table and Calc formatting bars. Retained a light active fill for multicolored commands after observing poor contrast on dark indigo. No added slots, dialogs or file workflow changes.

    Evidence from apps/office
    - npm run test:writer -- WriterNumObjectBar.test.tsx WriterCommandToolbar.test.tsx WriterPropertiesPanel.test.tsx native-table-sidebar.test.tsx writer-paragraph-toolbar.test.tsx --maxWorkers=2
    - npm run test:calc -- ui-resources.test.tsx calc-borders.test.tsx calc-number-format-sidebar.test.tsx calc-optional-icons.test.tsx --maxWorkers=2
    - npm run test:shared -- ColorControl.test.tsx CommandToolbar.test.tsx --maxWorkers=2
    - npm run typecheck and ../../node_modules/.bin/vite build
    - From root, node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-table-navigation writer-numbering-toolbar calc/formatting-toolbar writer-table-sidebar-metrics shared/icon-tooltips --workers=2 with temporary Chrome channel override removed.
    - Prettier and ESLint --max-warnings 0 on the changed TypeScript sources and git diff --cached --check.

    Result was 43 focused unit tests and 13 Chrome scenarios passing. Browser assertions decode the actual glyph URLs, check 16px dimensions and exclude visible textual fallbacks. Build and static checks passed. No full suite.
id_source: "generated"
---
## Summary

Audit remaining Writer and Calc toolbar button faces

Inspect the built toolbar surfaces, including contextual controls and sidebar toolbars. Compare remaining text or generic icon substitutes with upstream UI definitions and correct mismatches. Exclude dialogs, file operations and new commands.

## Scope

- In scope: Inspect the built toolbar surfaces, including contextual controls and sidebar toolbars. Compare remaining text or generic icon substitutes with upstream UI definitions and correct mismatches. Exclude dialogs, file operations and new commands.
- Out of scope: unrelated refactors not required for "Audit remaining Writer and Calc toolbar button faces".

## Plan

Check Writer and Calc toolbar faces and contextual controls against native resources, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Compare upstream toolbar and icon definitions. Inspect built controls and run targeted unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T11:39:31.470Z — VERIFY — ok

By: CODER

Note: Verified 20a18da8e with 43 unit tests, 13 Chrome scenarios, native asset comparison, build, typecheck, lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T11:39:30.847Z, excerpt_hash=sha256:4ff360bd68c3aeffe91a53d89bf7aa994cba8c88d2f3361f277787012299f647

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211130-S7ZZ81/blueprint/resolved-snapshot.json
- old_digest: 6ed35d1a74c10ae6c2dc9d4e6188946ea72c87b5b01c3253f9df41d2c56eea00
- current_digest: 6ed35d1a74c10ae6c2dc9d4e6188946ea72c87b5b01c3253f9df41d2c56eea00
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211130-S7ZZ81

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211130-S7ZZ81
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

Scope covers the existing formatting toolbars, Writer table and list contexts and corresponding sidebar controls. The built standard toolbars showed no text fallbacks on the default Writer and Calc documents. Existing standard toolbar controls with established application-specific symbols were left intact except for shared formatting commands. Table buttons used generic arrows and grids for insert and delete operations and inconsistent symbols across surfaces. The shared registry now uses 66 pinned Colibre SVGs for 73 UNO identities. Checked every command against the direct sc_ filename or vendor/libreoffice-reference/icon-themes/colibre/links.txt alias and the corresponding colibre_svg/cmd file. Inspected built browser screenshots of Writer table and Calc formatting bars. Retained a light active fill for multicolored commands after observing poor contrast on dark indigo. No added slots, dialogs or file workflow changes.

Evidence from apps/office
- npm run test:writer -- WriterNumObjectBar.test.tsx WriterCommandToolbar.test.tsx WriterPropertiesPanel.test.tsx native-table-sidebar.test.tsx writer-paragraph-toolbar.test.tsx --maxWorkers=2
- npm run test:calc -- ui-resources.test.tsx calc-borders.test.tsx calc-number-format-sidebar.test.tsx calc-optional-icons.test.tsx --maxWorkers=2
- npm run test:shared -- ColorControl.test.tsx CommandToolbar.test.tsx --maxWorkers=2
- npm run typecheck and ../../node_modules/.bin/vite build
- From root, node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-table-navigation writer-numbering-toolbar calc/formatting-toolbar writer-table-sidebar-metrics shared/icon-tooltips --workers=2 with temporary Chrome channel override removed.
- Prettier and ESLint --max-warnings 0 on the changed TypeScript sources and git diff --cached --check.

Result was 43 focused unit tests and 13 Chrome scenarios passing. Browser assertions decode the actual glyph URLs, check 16px dimensions and exclude visible textual fallbacks. Build and static checks passed. No full suite.
