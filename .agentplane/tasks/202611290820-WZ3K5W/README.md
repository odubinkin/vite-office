---
id: "202611290820-WZ3K5W"
title: "Connect Writer frame Options naming, print visibility and content alignment"
result_summary: "Connected the native frame name, Print and vertical content alignment to Writer Options, including Worker and ODT transport."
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
  updated_at: "2026-11-29T08:21:11.351Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T08:31:52.607Z"
  updated_by: "CODER"
  note: "35 focused Writer tests and all 8 frame-properties Chromium cases pass. The pinned ODT fixture round-trips all three alignments. Production build and touched static, policy and provenance checks pass."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T08:32:06.978Z"
  updated_by: "EVALUATOR"
  note: "Writer Options preserves the pinned frame name, print and content alignment contracts in document state and the normal UI."
  evaluated_sha: "99e12f8b16568466bfbe9577330ff0afedefdea5"
  blueprint_digest: "32a6391a84844b6c191d204d7e5afd0ba8d01221f55121037f602020cc90808b"
  evidence_refs:
    - ".agentplane/tasks/202611290820-WZ3K5W/README.md"
    - ".agentplane/tasks/202611290820-WZ3K5W/quality/20261129-083206978-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290820-WZ3K5W/quality/20261129-083206978-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290820-WZ3K5W/quality/20261129-083206978-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290820-WZ3K5W/blueprint/resolved-snapshot.json"
    - "35 focused Writer cases; 8 Chromium frame-properties cases; TypeScript and production build; static and source provenance checks"
  findings:
    - "Authored names and collision fallback use the registered frame; attributes survive history, Worker and ODT."
    - "The Chromium suite verifies logical content alignment, explicit print visibility and canceled or committed dialog edits."
commit:
  hash: "99e12f8b16568466bfbe9577330ff0afedefdea5"
  message: "🧩 WZ3K5W code: Connect Writer frame Options"
comments:
  -
    author: "CODER"
    body: "Start: connect upstream text-frame options for naming, print and content alignment from model to UI and ODT."
  -
    author: "CODER"
    body: "Verified: 35 focused Writer tests, 8 Chromium frame properties cases, production build and static checks pass."
events:
  -
    type: "status"
    at: "2026-11-29T08:21:17.413Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect upstream text-frame options for naming, print and content alignment from model to UI and ODT."
  -
    type: "verify"
    at: "2026-11-29T08:31:52.607Z"
    author: "CODER"
    state: "ok"
    note: "35 focused Writer tests and all 8 frame-properties Chromium cases pass. The pinned ODT fixture round-trips all three alignments. Production build and touched static, policy and provenance checks pass."
  -
    type: "status"
    at: "2026-11-29T08:33:15.908Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 35 focused Writer tests, 8 Chromium frame properties cases, production build and static checks pass."
doc_version: 3
doc_updated_at: "2026-11-29T08:33:15.909Z"
doc_updated_by: "CODER"
description: "Add the pinned text-frame Options controls for frame name, Print and content vertical alignment. Use native fly naming and pooled attributes; connect browser layout and print, ODT, and worker transport. Verify source rename behavior and native text-frame alignment fixture."
sections:
  Summary: |-
    Connect Writer frame Options naming, print visibility and content alignment

    Add the pinned text-frame Options controls for frame name, Print and content vertical alignment. Use native fly naming and pooled attributes; connect browser layout and print, ODT, and worker transport. Verify source rename behavior and native text-frame alignment fixture.
  Scope: |-
    - In scope: Add the pinned text-frame Options controls for frame name, Print and content vertical alignment. Use native fly naming and pooled attributes; connect browser layout and print, ODT, and worker transport. Verify source rename behavior and native text-frame alignment fixture.
    - Out of scope: unrelated refactors not required for "Connect Writer frame Options naming, print visibility and content alignment".
  Plan: "Add source-frame Options groups for name, Print and Content Alignment. Use the existing fly-name registry with native collision and post-format rename semantics, plus original pooled Print and TextVerticalAdjust items. Wire visual content alignment, print media and ODT/shared Worker transport. Preserve the source name history behavior and document any suspect consequences. Run a translated pinned ODT round-trip fixture and scoped browser tests."
  Verify Steps: |-
    1. Verify insert defaults, existing frame naming, collision fallback, cancel and native ordering. Check the Options dialog through ordinary Writer selection.
    2. Verify the native Print and TextVerticalAdjust defaults and direct item history, Worker and ODT round-trip. Port upstream testTextFrameVertAdjust against the original fixture.
    3. In Chromium measure actual aligned content, print visibility and frame name. Run touched native tests, production build and repository static checks. Exclude the full test suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T08:31:52.607Z — VERIFY — ok

    By: CODER

    Note: 35 focused Writer tests and all 8 frame-properties Chromium cases pass. The pinned ODT fixture round-trips all three alignments. Production build and touched static, policy and provenance checks pass.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T08:31:51.959Z, excerpt_hash=sha256:54b3d9e94c129aa1b3c798e0cc5c735e7743afb08317a015fb4bb39b8b1ad9c9

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290820-WZ3K5W/blueprint/resolved-snapshot.json
    - old_digest: 32a6391a84844b6c191d204d7e5afd0ba8d01221f55121037f602020cc90808b
    - current_digest: 32a6391a84844b6c191d204d7e5afd0ba8d01221f55121037f602020cc90808b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290820-WZ3K5W

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290820-WZ3K5W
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
    ### Pinned source and implementation

    - `sw/uiconfig/swriter/ui/frmaddpage.ui` and `sw/source/ui/frmdlg/frmpage.cxx` supply the Options group order, Print default, HTML visibility, and three UI alignment choices. `sw/source/core/layout/fly.cxx` applies Center and Bottom only when usable block space exceeds the content.
    - `sw/source/uibase/frmdlg/frmmgr.cxx` and `sw/source/core/doc/doclay.cxx` establish applying items before changing the registered frame name and generating an available name for an empty or occupied input. `sw/source/core/undo/unattr.cxx` resolves the format by its recorded name. The latter behavior is preserved and recorded as WRITER-802.
    - `xmloff/source/text/txtprmap.cxx` and `txtprhdl.cxx` define `style:print-content` and `draw:textarea-vertical-align`. Both settings use original WhichIds, native pooled defaults and existing Worker transport.
    - The browser uses native form elements and logical block alignment. Alternative text, decorative/read-only options and frame chaining are outside this task.

    ### Verification

    - Focused Writer Vitest (5 frame dialog, insert, frame styles and ODT modules): 35 passed. The fixture `sw/qa/extras/odfexport/data/textframe-vertadjust.odt` ports the three original alignment assertions from `testTextFrameVertAdjust` and verifies they survive Worker transport and ODT re-export.
    - Production build, touched ESLint/Prettier, dependency boundaries, JSDoc, file size, policy routing, Writer WhichIds, source provenance and `git diff --check` pass.
    - Chromium frame properties spec (8 passed) measured Bottom against the actual Top layout, verified screen and print visibility, restored alignment with Undo and Redo, and checked canceled and committed names using the normal Navigator selection and frame context menu.
id_source: "generated"
---
## Summary

Connect Writer frame Options naming, print visibility and content alignment

Add the pinned text-frame Options controls for frame name, Print and content vertical alignment. Use native fly naming and pooled attributes; connect browser layout and print, ODT, and worker transport. Verify source rename behavior and native text-frame alignment fixture.

## Scope

- In scope: Add the pinned text-frame Options controls for frame name, Print and content vertical alignment. Use native fly naming and pooled attributes; connect browser layout and print, ODT, and worker transport. Verify source rename behavior and native text-frame alignment fixture.
- Out of scope: unrelated refactors not required for "Connect Writer frame Options naming, print visibility and content alignment".

## Plan

Add source-frame Options groups for name, Print and Content Alignment. Use the existing fly-name registry with native collision and post-format rename semantics, plus original pooled Print and TextVerticalAdjust items. Wire visual content alignment, print media and ODT/shared Worker transport. Preserve the source name history behavior and document any suspect consequences. Run a translated pinned ODT round-trip fixture and scoped browser tests.

## Verify Steps

1. Verify insert defaults, existing frame naming, collision fallback, cancel and native ordering. Check the Options dialog through ordinary Writer selection.
2. Verify the native Print and TextVerticalAdjust defaults and direct item history, Worker and ODT round-trip. Port upstream testTextFrameVertAdjust against the original fixture.
3. In Chromium measure actual aligned content, print visibility and frame name. Run touched native tests, production build and repository static checks. Exclude the full test suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T08:31:52.607Z — VERIFY — ok

By: CODER

Note: 35 focused Writer tests and all 8 frame-properties Chromium cases pass. The pinned ODT fixture round-trips all three alignments. Production build and touched static, policy and provenance checks pass.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T08:31:51.959Z, excerpt_hash=sha256:54b3d9e94c129aa1b3c798e0cc5c735e7743afb08317a015fb4bb39b8b1ad9c9

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290820-WZ3K5W/blueprint/resolved-snapshot.json
- old_digest: 32a6391a84844b6c191d204d7e5afd0ba8d01221f55121037f602020cc90808b
- current_digest: 32a6391a84844b6c191d204d7e5afd0ba8d01221f55121037f602020cc90808b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290820-WZ3K5W

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290820-WZ3K5W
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

### Pinned source and implementation

- `sw/uiconfig/swriter/ui/frmaddpage.ui` and `sw/source/ui/frmdlg/frmpage.cxx` supply the Options group order, Print default, HTML visibility, and three UI alignment choices. `sw/source/core/layout/fly.cxx` applies Center and Bottom only when usable block space exceeds the content.
- `sw/source/uibase/frmdlg/frmmgr.cxx` and `sw/source/core/doc/doclay.cxx` establish applying items before changing the registered frame name and generating an available name for an empty or occupied input. `sw/source/core/undo/unattr.cxx` resolves the format by its recorded name. The latter behavior is preserved and recorded as WRITER-802.
- `xmloff/source/text/txtprmap.cxx` and `txtprhdl.cxx` define `style:print-content` and `draw:textarea-vertical-align`. Both settings use original WhichIds, native pooled defaults and existing Worker transport.
- The browser uses native form elements and logical block alignment. Alternative text, decorative/read-only options and frame chaining are outside this task.

### Verification

- Focused Writer Vitest (5 frame dialog, insert, frame styles and ODT modules): 35 passed. The fixture `sw/qa/extras/odfexport/data/textframe-vertadjust.odt` ports the three original alignment assertions from `testTextFrameVertAdjust` and verifies they survive Worker transport and ODT re-export.
- Production build, touched ESLint/Prettier, dependency boundaries, JSDoc, file size, policy routing, Writer WhichIds, source provenance and `git diff --check` pass.
- Chromium frame properties spec (8 passed) measured Bottom against the actual Top layout, verified screen and print visibility, restored alignment with Undo and Redo, and checked canceled and committed names using the normal Navigator selection and frame context menu.
