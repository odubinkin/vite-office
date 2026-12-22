---
id: "202612220337-RQWGV9"
title: "Align shared formatting palette split button tracking"
result_summary: "Aligned Writer and Calc split palettes, border style activation, width and anchoring with upstream toolbar handlers."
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
  updated_at: "2026-12-22T03:37:31.043Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T03:46:42.487Z"
  updated_by: "CODER"
  note: "Verified 66a97f173 with 15 focused unit checks and 17 targeted Chrome cases plus scoped lint, build, typecheck and whitespace validation."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T03:46:42.982Z"
  updated_by: "EVALUATOR"
  note: "Split palette controls now distinguish a short command, long hold, and arrow press."
  evaluated_sha: "66a97f173c55654fab6667f0433821cd49e14f36"
  blueprint_digest: "b1c453e00e0dc0c8478dd561b58bb7acc416e62780ead72e8da07611f9df79e4"
  evidence_refs:
    - ".agentplane/tasks/202612220337-RQWGV9/README.md"
    - ".agentplane/tasks/202612220337-RQWGV9/quality/20261222-034642982-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220337-RQWGV9/quality/20261222-034642982-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220337-RQWGV9/quality/20261222-034642982-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220337-RQWGV9/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/toolbar-popup-focus.spec.ts"
    - "apps/office/src/svx/browser/tbxctrls/border-popup.test.tsx"
    - "apps/office/e2e/calc/borders.spec.ts"
  findings:
    - "The 249 and 250 ms samples, release without reapplying, disabled state, border drag and editor focus checks pass."
commit:
  hash: "66a97f173c55654fab6667f0433821cd49e14f36"
  message: "🐛 RQWGV9 code: track split palette presses and Calc border style releases"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer and Calc formatting palette mouse activation, hold and focus."
  -
    author: "CODER"
    body: "Verified: Verified split palette activation with 15 focused unit tests and 17 Chrome cases including keyboard focus, cancellation and drag choice."
events:
  -
    type: "status"
    at: "2026-12-22T03:37:31.403Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc formatting palette mouse activation, hold and focus."
  -
    type: "verify"
    at: "2026-12-22T03:46:42.487Z"
    author: "CODER"
    state: "ok"
    note: "Verified 66a97f173 with 15 focused unit checks and 17 targeted Chrome cases plus scoped lint, build, typecheck and whitespace validation."
  -
    type: "status"
    at: "2026-12-22T03:47:53.699Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified split palette activation with 15 focused unit tests and 17 Chrome cases including keyboard focus, cancellation and drag choice."
doc_version: 3
doc_updated_at: "2026-12-22T03:47:53.699Z"
doc_updated_by: "CODER"
description: "Audit existing color, currency and border controls in Writer and Calc against VCL split and dropdown-only toolbar gestures. Preserve command coverage, dialogs and file I/O."
sections:
  Summary: |-
    Align shared formatting palette split button tracking

    Audit existing color, currency and border controls in Writer and Calc against VCL split and dropdown-only toolbar gestures. Preserve command coverage, dialogs and file I/O.
  Scope: |-
    - In scope: Audit existing color, currency and border controls in Writer and Calc against VCL split and dropdown-only toolbar gestures. Preserve command coverage, dialogs and file I/O.
    - Out of scope: unrelated refactors not required for "Align shared formatting palette split button tracking".
  Plan: "Check Writer and Calc formatting palette mouse activation, hold and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL ToolBox, color, currency and border controller handlers. Run targeted formatting control unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T03:46:42.487Z — VERIFY — ok

    By: CODER

    Note: Verified 66a97f173 with 15 focused unit checks and 17 targeted Chrome cases plus scoped lint, build, typecheck and whitespace validation.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T03:46:41.835Z, excerpt_hash=sha256:82684e7449b481df4456754c31e5bc22e73cf61f90c51019041845a44ca97b3c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220337-RQWGV9/blueprint/resolved-snapshot.json
    - old_digest: b1c453e00e0dc0c8478dd561b58bb7acc416e62780ead72e8da07611f9df79e4
    - current_digest: b1c453e00e0dc0c8478dd561b58bb7acc416e62780ead72e8da07611f9df79e4
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220337-RQWGV9

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220337-RQWGV9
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
  Findings: "VCL toolbox.cxx starts the 250 ms long click on a split command and opens its 11 px dropdown on press. SVX tbcontrl.cxx initializes color, currency and both frame controls with DROPDOWN. Controller.xcu maps .uno:LineStyle to FrameToolBoxControl. Sc formatsh.cxx disables it without a line. The flat style list in SvxLineWindow_Impl accepts release over an entry per svtools ValueSet::MouseButtonUp. Chrome originally found no palette during arrow press in either suite and a drag to Dashed left a solid border. A mounted test also reproduced focus returning to the summary after primary activation. Verified 66a97f173 with test:shared ColorControl.test border-popup.test (12), test:calc scalc/ui-resources.test calc-autosum-menu.test filtered to formatting placements and two AutoSum cases (3), and 17 Chrome cases selected in toolbar-popup-focus, borders, colors, formatting-toolbar and toolbar-menu-press. Timed hold, cancellation, disabled state, keyboard focus, typed selection and 390/1280 px layout passed. Removed local Chrome config. Vite build, npm run typecheck, scoped ESLint, Prettier and cached whitespace checks passed."
id_source: "generated"
---
## Summary

Align shared formatting palette split button tracking

Audit existing color, currency and border controls in Writer and Calc against VCL split and dropdown-only toolbar gestures. Preserve command coverage, dialogs and file I/O.

## Scope

- In scope: Audit existing color, currency and border controls in Writer and Calc against VCL split and dropdown-only toolbar gestures. Preserve command coverage, dialogs and file I/O.
- Out of scope: unrelated refactors not required for "Align shared formatting palette split button tracking".

## Plan

Check Writer and Calc formatting palette mouse activation, hold and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL ToolBox, color, currency and border controller handlers. Run targeted formatting control unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T03:46:42.487Z — VERIFY — ok

By: CODER

Note: Verified 66a97f173 with 15 focused unit checks and 17 targeted Chrome cases plus scoped lint, build, typecheck and whitespace validation.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T03:46:41.835Z, excerpt_hash=sha256:82684e7449b481df4456754c31e5bc22e73cf61f90c51019041845a44ca97b3c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220337-RQWGV9/blueprint/resolved-snapshot.json
- old_digest: b1c453e00e0dc0c8478dd561b58bb7acc416e62780ead72e8da07611f9df79e4
- current_digest: b1c453e00e0dc0c8478dd561b58bb7acc416e62780ead72e8da07611f9df79e4
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220337-RQWGV9

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220337-RQWGV9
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

VCL toolbox.cxx starts the 250 ms long click on a split command and opens its 11 px dropdown on press. SVX tbcontrl.cxx initializes color, currency and both frame controls with DROPDOWN. Controller.xcu maps .uno:LineStyle to FrameToolBoxControl. Sc formatsh.cxx disables it without a line. The flat style list in SvxLineWindow_Impl accepts release over an entry per svtools ValueSet::MouseButtonUp. Chrome originally found no palette during arrow press in either suite and a drag to Dashed left a solid border. A mounted test also reproduced focus returning to the summary after primary activation. Verified 66a97f173 with test:shared ColorControl.test border-popup.test (12), test:calc scalc/ui-resources.test calc-autosum-menu.test filtered to formatting placements and two AutoSum cases (3), and 17 Chrome cases selected in toolbar-popup-focus, borders, colors, formatting-toolbar and toolbar-menu-press. Timed hold, cancellation, disabled state, keyboard focus, typed selection and 390/1280 px layout passed. Removed local Chrome config. Vite build, npm run typecheck, scoped ESLint, Prettier and cached whitespace checks passed.
