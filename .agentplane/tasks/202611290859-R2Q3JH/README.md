---
id: "202611290859-R2Q3JH"
title: "Connect Writer paragraph and list styles to the Styles sidebar"
result_summary: "Connected Writer paragraph and list styles to the original Styles sidebar, its native menu entry points, and document history and persistence."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
  - "writer"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T08:59:26.081Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T09:08:31.383Z"
  updated_by: "CODER"
  note: "30 focused Writer, 17 shared sidebar, 2 resource and 6 Chromium tests pass. Named list identity survives Worker and ODT. Production build and static checks pass."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T09:08:45.679Z"
  updated_by: "EVALUATOR"
  note: "Writer Styles uses the original menu targets and native paragraph, frame and named-list family providers."
  evaluated_sha: "ae6433d55627f8c7a5d162977fe90db97b5be771"
  blueprint_digest: "1024f1f5e8f04cfcabfc64bad02920d32f559c57146229820f4e600398137ba8"
  evidence_refs:
    - ".agentplane/tasks/202611290859-R2Q3JH/README.md"
    - ".agentplane/tasks/202611290859-R2Q3JH/quality/20261129-090845679-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290859-R2Q3JH/quality/20261129-090845679-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290859-R2Q3JH/quality/20261129-090845679-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290859-R2Q3JH/blueprint/resolved-snapshot.json"
    - "30 Writer, 17 shared sidebar, 2 resource, and 6 Chromium cases; production build and static checks."
  findings:
    - "Both main menus show the retained Styles deck, and normal activation edits actual Writer styles."
    - "Native evidence verifies starter list identity, history, protected selection and Worker/ODT round-trips."
commit:
  hash: "ae6433d55627f8c7a5d162977fe90db97b5be771"
  message: "🧩 R2Q3JH code: Connect Writer paragraph and list styles"
comments:
  -
    author: "CODER"
    body: "Start: connect DesignerDialog and original paragraph, frame and list-style family state to the Styles sidebar."
  -
    author: "CODER"
    body: "Verified: 30 Writer, 17 shared sidebar, 2 resource and 6 Chromium tests passed, plus production and static checks."
events:
  -
    type: "status"
    at: "2026-11-29T08:59:30.922Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect DesignerDialog and original paragraph, frame and list-style family state to the Styles sidebar."
  -
    type: "verify"
    at: "2026-11-29T09:08:31.383Z"
    author: "CODER"
    state: "ok"
    note: "30 focused Writer, 17 shared sidebar, 2 resource and 6 Chromium tests pass. Named list identity survives Worker and ODT. Production build and static checks pass."
  -
    type: "status"
    at: "2026-11-29T09:09:50.099Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 30 Writer, 17 shared sidebar, 2 resource and 6 Chromium tests passed, plus production and static checks."
doc_version: 3
doc_updated_at: "2026-11-29T09:09:50.100Z"
doc_updated_by: "CODER"
description: "Expose original Manage Styles entry points and the existing paragraph and numbering style mechanisms through native style family state, applying list styles on the actual document and preserving the shared sidebar activation behavior."
sections:
  Summary: |-
    Connect Writer paragraph and list styles to the Styles sidebar

    Expose original Manage Styles entry points and the existing paragraph and numbering style mechanisms through native style family state, applying list styles on the actual document and preserving the shared sidebar activation behavior.
  Scope: |-
    - In scope: Expose original Manage Styles entry points and the existing paragraph and numbering style mechanisms through native style family state, applying list styles on the actual document and preserving the shared sidebar activation behavior.
    - Out of scope: unrelated refactors not required for "Connect Writer paragraph and list styles to the Styles sidebar".
  Plan: "Restore the pinned DesignerDialog and ViewSidebarStyles menu commands and route sidebar state through the existing owner. Generalize the Styles list to the represented paragraph, frame and numbering families and reuse native pool and style state. Route named list styles through the existing core list mechanisms. Verify ordinary browser entry, menu behavior and document history/filter state."
  Verify Steps: |-
    1. Verify native Open Styles commands in both original menus, with first activation, repeated activation, dock closure, and retained sidebar selection. Exercise all represented families from the dock.
    2. Verify paragraph and named numbering style dispatch, number-off, family selection state, protected/read-only admission, list identity, Undo/Redo, and ODT/Worker persistence where applicable.
    3. Run focused Writer, shared sidebar, resource, and Chromium tests and production/static checks. Exclude the full suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T09:08:31.383Z — VERIFY — ok

    By: CODER

    Note: 30 focused Writer, 17 shared sidebar, 2 resource and 6 Chromium tests pass. Named list identity survives Worker and ODT. Production build and static checks pass.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T09:08:30.766Z, excerpt_hash=sha256:976b5a343ff3c6524f6681e9eac8ec319df6baff31aa3012de0372f9963630a2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290859-R2Q3JH/blueprint/resolved-snapshot.json
    - old_digest: 1024f1f5e8f04cfcabfc64bad02920d32f559c57146229820f4e600398137ba8
    - current_digest: 1024f1f5e8f04cfcabfc64bad02920d32f559c57146229820f4e600398137ba8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290859-R2Q3JH

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290859-R2Q3JH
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
    ### Source and behavior

    - `GenericCommands.xcu` redirects View > Styles to DesignerDialog. The generated Writer menu keeps that entry and Styles > Manage Styles at their source positions and resolves both to SID_STYLE_DESIGNER. `sfx2/source/view/viewfrm.cxx` shows the sidebar and selects the StyleListPanel without toggling it off.
    - `sfx2/uiconfig/ui/templatepanel.ui` supplies the family toolbar, paragraph actions and flat style list. Writer binds the three supported families to the original paragraph, frame and list style slots. A view's selected family remains available when its deck is reopened.
    - `sw/source/uibase/app/docst.cxx` identifies No List specially and otherwise calls SetCurNumRule with the style's existing default list identity and indentation reset. The Writer binding reuses native list history and preserves the named rule and shared identity through Worker and ODT.
    - This scope adds paragraph and list families, the original Styles opening paths, and the existing paragraph by-example actions. It does not expand the separate style creation/editing implementation for other families.

    ### Verification

    - `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-stylist.test.ts src/sw/source/uibase/shells/native-frame-style-apply.test.ts src/sw/uiconfig/swriter/menubar/menubar-commands.test.ts src/sw/browser/presentation/writer-view-sidebar-deck.test.tsx src/sw/browser/presentation/writer-view-sidebar-navigation.test.tsx src/sw/source/uibase/shells/native-list-context.test.ts --maxWorkers 2`: 30 passed. Verifies named list identity, No List, protected table and read-only paths, state selection, history and transport.
    - `npm run test:shared -w @vite-office/office -- src/sfx2/browser/presentation/SidebarDeck.test.tsx src/sfx2/browser/presentation/SidebarDeck-scroll.test.tsx --maxWorkers 2`: 17 passed. `npm run check:writer-resources` regenerated consistently and its 2 focused tests passed.
    - Chromium frame/sidebar selection: 4 passed. Covers both menu entries, retaining List Styles, double-click application, paragraph naming dialog, frame style retention and Properties deck closure at desktop and narrow widths.
    - Production build, touched ESLint/Prettier, dependency, file-size, provenance, source tree, JSDoc, policy, and Git whitespace checks passed.
    - `npx playwright test -c output/playwright/writer-inline-frame.config.ts apps/office/e2e/writer-style-by-example.spec.ts`: both existing browser cases passed, including style creation/update history and edit focus.
id_source: "generated"
---
## Summary

Connect Writer paragraph and list styles to the Styles sidebar

Expose original Manage Styles entry points and the existing paragraph and numbering style mechanisms through native style family state, applying list styles on the actual document and preserving the shared sidebar activation behavior.

## Scope

- In scope: Expose original Manage Styles entry points and the existing paragraph and numbering style mechanisms through native style family state, applying list styles on the actual document and preserving the shared sidebar activation behavior.
- Out of scope: unrelated refactors not required for "Connect Writer paragraph and list styles to the Styles sidebar".

## Plan

Restore the pinned DesignerDialog and ViewSidebarStyles menu commands and route sidebar state through the existing owner. Generalize the Styles list to the represented paragraph, frame and numbering families and reuse native pool and style state. Route named list styles through the existing core list mechanisms. Verify ordinary browser entry, menu behavior and document history/filter state.

## Verify Steps

1. Verify native Open Styles commands in both original menus, with first activation, repeated activation, dock closure, and retained sidebar selection. Exercise all represented families from the dock.
2. Verify paragraph and named numbering style dispatch, number-off, family selection state, protected/read-only admission, list identity, Undo/Redo, and ODT/Worker persistence where applicable.
3. Run focused Writer, shared sidebar, resource, and Chromium tests and production/static checks. Exclude the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T09:08:31.383Z — VERIFY — ok

By: CODER

Note: 30 focused Writer, 17 shared sidebar, 2 resource and 6 Chromium tests pass. Named list identity survives Worker and ODT. Production build and static checks pass.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T09:08:30.766Z, excerpt_hash=sha256:976b5a343ff3c6524f6681e9eac8ec319df6baff31aa3012de0372f9963630a2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290859-R2Q3JH/blueprint/resolved-snapshot.json
- old_digest: 1024f1f5e8f04cfcabfc64bad02920d32f559c57146229820f4e600398137ba8
- current_digest: 1024f1f5e8f04cfcabfc64bad02920d32f559c57146229820f4e600398137ba8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290859-R2Q3JH

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290859-R2Q3JH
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

### Source and behavior

- `GenericCommands.xcu` redirects View > Styles to DesignerDialog. The generated Writer menu keeps that entry and Styles > Manage Styles at their source positions and resolves both to SID_STYLE_DESIGNER. `sfx2/source/view/viewfrm.cxx` shows the sidebar and selects the StyleListPanel without toggling it off.
- `sfx2/uiconfig/ui/templatepanel.ui` supplies the family toolbar, paragraph actions and flat style list. Writer binds the three supported families to the original paragraph, frame and list style slots. A view's selected family remains available when its deck is reopened.
- `sw/source/uibase/app/docst.cxx` identifies No List specially and otherwise calls SetCurNumRule with the style's existing default list identity and indentation reset. The Writer binding reuses native list history and preserves the named rule and shared identity through Worker and ODT.
- This scope adds paragraph and list families, the original Styles opening paths, and the existing paragraph by-example actions. It does not expand the separate style creation/editing implementation for other families.

### Verification

- `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-stylist.test.ts src/sw/source/uibase/shells/native-frame-style-apply.test.ts src/sw/uiconfig/swriter/menubar/menubar-commands.test.ts src/sw/browser/presentation/writer-view-sidebar-deck.test.tsx src/sw/browser/presentation/writer-view-sidebar-navigation.test.tsx src/sw/source/uibase/shells/native-list-context.test.ts --maxWorkers 2`: 30 passed. Verifies named list identity, No List, protected table and read-only paths, state selection, history and transport.
- `npm run test:shared -w @vite-office/office -- src/sfx2/browser/presentation/SidebarDeck.test.tsx src/sfx2/browser/presentation/SidebarDeck-scroll.test.tsx --maxWorkers 2`: 17 passed. `npm run check:writer-resources` regenerated consistently and its 2 focused tests passed.
- Chromium frame/sidebar selection: 4 passed. Covers both menu entries, retaining List Styles, double-click application, paragraph naming dialog, frame style retention and Properties deck closure at desktop and narrow widths.
- Production build, touched ESLint/Prettier, dependency, file-size, provenance, source tree, JSDoc, policy, and Git whitespace checks passed.
- `npx playwright test -c output/playwright/writer-inline-frame.config.ts apps/office/e2e/writer-style-by-example.spec.ts`: both existing browser cases passed, including style creation/update history and edit focus.
