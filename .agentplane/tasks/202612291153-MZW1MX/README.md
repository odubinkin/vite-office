---
id: "202612291153-MZW1MX"
title: "Audit connected Writer and Calc toolbar icon fallbacks"
result_summary: "Restore Colibre command images in Writer and Calc toolbar overflow"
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
  updated_at: "2026-12-29T11:53:34.316Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T12:02:45.051Z"
  updated_by: "CODER"
  note: "Passed 37 targeted shared tests in 5 files, 19 Chrome toolbar scenarios, Vite build, exact SVG comparisons, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T12:02:47.268Z"
  updated_by: "EVALUATOR"
  note: "Restore Colibre command images in Writer and Calc toolbar overflow"
  evaluated_sha: "0c8134c730eef05dd09c85b9ea96f8fe62ea25de"
  blueprint_digest: "ca15b4eb629cc5217a35b4d6c3f4b1a49d948b2f6618a4184877e3090fa8b7ef"
  evidence_refs:
    - ".agentplane/tasks/202612291153-MZW1MX/README.md"
    - ".agentplane/tasks/202612291153-MZW1MX/quality/20261229-120247268-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291153-MZW1MX/quality/20261229-120247268-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291153-MZW1MX/quality/20261229-120247268-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291153-MZW1MX/blueprint/resolved-snapshot.json"
    - "0c8134c730eef05dd09c85b9ea96f8fe62ea25de"
  findings:
    - "Passed 37 targeted shared tests in 5 files, 19 Chrome toolbar scenarios, Vite build, exact SVG comparisons, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "0c8134c730eef05dd09c85b9ea96f8fe62ea25de"
  message: "🐛 MZW1MX code: Restore Colibre command images in Writer and Calc toolbar overflow"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct existing toolbar icon mismatches."
  -
    author: "CODER"
    body: "Verified: Passed 37 targeted shared tests in 5 files, 19 Chrome toolbar scenarios, Vite build, exact SVG comparisons, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T11:53:35.368Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct existing toolbar icon mismatches."
  -
    type: "verify"
    at: "2026-12-29T12:02:45.051Z"
    author: "CODER"
    state: "ok"
    note: "Passed 37 targeted shared tests in 5 files, 19 Chrome toolbar scenarios, Vite build, exact SVG comparisons, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T12:06:14.621Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 37 targeted shared tests in 5 files, 19 Chrome toolbar scenarios, Vite build, exact SVG comparisons, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T12:06:14.622Z"
doc_updated_by: "CODER"
description: "Identify remaining text substitutions and missing or incorrect icons on existing Writer and Calc toolbar controls. Compare with pinned toolbar definitions and icon resources, repair confirmed gaps and verify accessible names and rendering."
sections:
  Summary: |-
    Audit connected Writer and Calc toolbar icon fallbacks

    Identify remaining text substitutions and missing or incorrect icons on existing Writer and Calc toolbar controls. Compare with pinned toolbar definitions and icon resources, repair confirmed gaps and verify accessible names and rendering.
  Scope: |-
    - In scope: Identify remaining text substitutions and missing or incorrect icons on existing Writer and Calc toolbar controls. Compare with pinned toolbar definitions and icon resources, repair confirmed gaps and verify accessible names and rendering.
    - Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar icon fallbacks".
  Plan: "Compare connected toolbar icons to pinned resources, reproduce discrepancies in targeted tests, fix existing toolbar presentation, run targeted checks and close."
  Verify Steps: |-
    1. Compare toolbar commands with pinned UI definitions and icon resources.
    2. Run targeted toolbar checks including browser rendering and accessible names.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T12:02:45.051Z — VERIFY — ok

    By: CODER

    Note: Passed 37 targeted shared tests in 5 files, 19 Chrome toolbar scenarios, Vite build, exact SVG comparisons, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T12:02:42.416Z, excerpt_hash=sha256:3bd392886d772f190e8503fcc2241f1dbd5bc333a428b572c8d2f1e16bc52b9f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291153-MZW1MX/blueprint/resolved-snapshot.json
    - old_digest: ca15b4eb629cc5217a35b4d6c3f4b1a49d948b2f6618a4184877e3090fa8b7ef
    - current_digest: ca15b4eb629cc5217a35b4d6c3f4b1a49d948b2f6618a4184877e3090fa8b7ef
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291153-MZW1MX

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291153-MZW1MX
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
    Command: cd apps/office && npm run test:shared -- FontNameBox.test native-font-size-box.test StyleToolboxSelect.test ComboBox.test CommandToolbar.test --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.MZW1MX.config.ts --workers=2 --project=shared shared/toolbar-navigation.spec.ts --timeout=120000
    Command: for asset in cmd/sc_charfontname.svg cmd/sc_scaletext.svg cmd/sc_styleapply.svg sfx2/res/chevron.svg; do cmp vendor/libreoffice-reference/icon-themes/colibre_svg/$asset apps/office/src/icon-themes/colibre_svg/$asset || exit 1; done
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSelects.tsx apps/office/src/svx/browser/tbxctrls/FontSizeBox.tsx apps/office/src/svx/browser/tbxctrls/StyleToolboxSelect.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSelects.tsx apps/office/src/svx/browser/tbxctrls/FontSizeBox.tsx apps/office/src/svx/browser/tbxctrls/StyleToolboxSelect.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts
    Result: pass
    Evidence: Compared 112 standard and formatting glyph registrations with Colibre links. Pinned VCL ToolBox::UpdateCustomMenu passes the command image to clipped entries. Writer textobjectbar.xml and Calc formatobjectbar.xml identify the selectors. Colibre links map FontHeight to scaletext. ImplDrawMoreIndicator uses CHEVRON from vcl/inc/bitmaps.hlst. Before correction three Writer selectors and two Calc selectors lost their images in the clipped menu and the indicator used substitute artwork. At 320 pixels both menus now show the decoded images with accessible labels and the native 14 by 16 chevron view box. The temporary Playwright config copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing command images and overflow handling, no additional UI commands.
id_source: "generated"
---
## Summary

Audit connected Writer and Calc toolbar icon fallbacks

Identify remaining text substitutions and missing or incorrect icons on existing Writer and Calc toolbar controls. Compare with pinned toolbar definitions and icon resources, repair confirmed gaps and verify accessible names and rendering.

## Scope

- In scope: Identify remaining text substitutions and missing or incorrect icons on existing Writer and Calc toolbar controls. Compare with pinned toolbar definitions and icon resources, repair confirmed gaps and verify accessible names and rendering.
- Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar icon fallbacks".

## Plan

Compare connected toolbar icons to pinned resources, reproduce discrepancies in targeted tests, fix existing toolbar presentation, run targeted checks and close.

## Verify Steps

1. Compare toolbar commands with pinned UI definitions and icon resources.
2. Run targeted toolbar checks including browser rendering and accessible names.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T12:02:45.051Z — VERIFY — ok

By: CODER

Note: Passed 37 targeted shared tests in 5 files, 19 Chrome toolbar scenarios, Vite build, exact SVG comparisons, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T12:02:42.416Z, excerpt_hash=sha256:3bd392886d772f190e8503fcc2241f1dbd5bc333a428b572c8d2f1e16bc52b9f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291153-MZW1MX/blueprint/resolved-snapshot.json
- old_digest: ca15b4eb629cc5217a35b4d6c3f4b1a49d948b2f6618a4184877e3090fa8b7ef
- current_digest: ca15b4eb629cc5217a35b4d6c3f4b1a49d948b2f6618a4184877e3090fa8b7ef
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291153-MZW1MX

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291153-MZW1MX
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
Command: cd apps/office && npm run test:shared -- FontNameBox.test native-font-size-box.test StyleToolboxSelect.test ComboBox.test CommandToolbar.test --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.MZW1MX.config.ts --workers=2 --project=shared shared/toolbar-navigation.spec.ts --timeout=120000
Command: for asset in cmd/sc_charfontname.svg cmd/sc_scaletext.svg cmd/sc_styleapply.svg sfx2/res/chevron.svg; do cmp vendor/libreoffice-reference/icon-themes/colibre_svg/$asset apps/office/src/icon-themes/colibre_svg/$asset || exit 1; done
Command: git diff --check && node_modules/.bin/eslint apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSelects.tsx apps/office/src/svx/browser/tbxctrls/FontSizeBox.tsx apps/office/src/svx/browser/tbxctrls/StyleToolboxSelect.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx apps/office/src/vcl/browser/ComboBox.tsx apps/office/src/svx/browser/tbxctrls/FontSelects.tsx apps/office/src/svx/browser/tbxctrls/FontSizeBox.tsx apps/office/src/svx/browser/tbxctrls/StyleToolboxSelect.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts
Result: pass
Evidence: Compared 112 standard and formatting glyph registrations with Colibre links. Pinned VCL ToolBox::UpdateCustomMenu passes the command image to clipped entries. Writer textobjectbar.xml and Calc formatobjectbar.xml identify the selectors. Colibre links map FontHeight to scaletext. ImplDrawMoreIndicator uses CHEVRON from vcl/inc/bitmaps.hlst. Before correction three Writer selectors and two Calc selectors lost their images in the clipped menu and the indicator used substitute artwork. At 320 pixels both menus now show the decoded images with accessible labels and the native 14 by 16 chevron view box. The temporary Playwright config copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing command images and overflow handling, no additional UI commands.
