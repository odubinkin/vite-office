---
id: "202611290525-T50TY2"
title: "Connect as-character text fly frames to Writer editing and line layout"
result_summary: "Connected editable as-character text frames, their original Anchor command and native history, browser line bounds and caret ownership, and ODT import/export."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
  - "writer"
verify:
  - "Run selected fly anchor, paragraph selection and measurement checks, pinned inline frame document coverage and focused production Chromium."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T05:26:02.393Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T05:40:19.384Z"
  updated_by: "CODER"
  note: "Targeted Writer and shared browser measurement tests, all three Chromium Anchor scenarios, upstream ODT/Worker round trip, TypeScript build, lint, format, module boundaries and provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T05:40:19.920Z"
  updated_by: "EVALUATOR"
  note: "Writer edits, anchors, and retains original as-character text frames."
  evaluated_sha: "1c83b51565626bc56190b7acd7aa57f35f174db6"
  blueprint_digest: "755942589527992e9444493224206912e968cda60ad97267eff8d2ef3c4564f0"
  evidence_refs:
    - ".agentplane/tasks/202611290525-T50TY2/README.md"
    - ".agentplane/tasks/202611290525-T50TY2/quality/20261129-054019920-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290525-T50TY2/quality/20261129-054019920-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290525-T50TY2/quality/20261129-054019920-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290525-T50TY2/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-fly-anchor.spec.ts"
    - "apps/office/src/sw/source/filter/xml/odt-inline-text-frame.test.ts"
  findings:
    - "The original frame uses one Writer marker while supplying line bounds and a separate editable section. Browser history and the ODT round trip use the native frame ownership."
commit:
  hash: "1c83b51565626bc56190b7acd7aa57f35f174db6"
  message: "🧩 T50TY2 code: Document frame round-trip assertion"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: targeted Writer and shared measurement tests, Chromium Anchor and ODT editing scenarios, ODT and Worker frame round trip, and static checks passed."
events:
  -
    type: "status"
    at: "2026-11-29T05:26:10.997Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-29T05:40:19.384Z"
    author: "CODER"
    state: "ok"
    note: "Targeted Writer and shared browser measurement tests, all three Chromium Anchor scenarios, upstream ODT/Worker round trip, TypeScript build, lint, format, module boundaries and provenance passed."
  -
    type: "status"
    at: "2026-11-29T05:41:27.845Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: targeted Writer and shared measurement tests, Chromium Anchor and ODT editing scenarios, ODT and Worker frame round trip, and static checks passed."
doc_version: 3
doc_updated_at: "2026-11-29T05:41:27.846Z"
doc_updated_by: "CODER"
description: "Paint original text-frame sections as single native inline portions, measure their visual line contribution, retain cursor mapping and editable content, and enable the original As Character command with format undo."
sections:
  Summary: |-
    Connect as-character text fly frames to Writer editing and line layout

    Paint original text-frame sections as single native inline portions, measure their visual line contribution, retain cursor mapping and editable content, and enable the original As Character command with format undo.
  Scope: |-
    - In scope: Paint original text-frame sections as single native inline portions, measure their visual line contribution, retain cursor mapping and editable content, and enable the original As Character command with format undo.
    - Out of scope: unrelated refactors not required for "Connect as-character text fly frames to Writer editing and line layout".
  Plan: |-
    1. Project the existing text fly marker as one inline portion and render original section content with page/table geometry.
    2. Integrate the frame with native browser measurement and caret mapping. Enable As Character through the original anchor shell and undo mechanism.
    3. Validate native item identity, rendered geometry, editing and pinned import/export behavior in focused tests.
  Verify Steps: "Run targeted native anchor, inline marker, paragraph selection/device measurement, frame and codec tests. Run focused Chromium for inline frame selection, editing, anchor conversion, Undo/Redo and the related floating/inline graphic path. Run TypeScript, build, scoped lint/format, module boundaries and provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T05:40:19.384Z — VERIFY — ok

    By: CODER

    Note: Targeted Writer and shared browser measurement tests, all three Chromium Anchor scenarios, upstream ODT/Worker round trip, TypeScript build, lint, format, module boundaries and provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:40:12.370Z, excerpt_hash=sha256:57a344862b50ccba48d81270e84423adc68a010d4eb73413970c25b4fe2ce0ec

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290525-T50TY2/blueprint/resolved-snapshot.json
    - old_digest: 755942589527992e9444493224206912e968cda60ad97267eff8d2ef3c4564f0
    - current_digest: 755942589527992e9444493224206912e968cda60ad97267eff8d2ef3c4564f0
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290525-T50TY2

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290525-T50TY2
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
    ### Implementation

    - The selected original Writer text fly can be anchored As Character from Format or the selected-object context menu. Writer retains the existing SwFlyFrameFormat and section, using a SwTextFlyCnt hint for one model character.
    - Writer projects the native inline frame into its enclosing text fragment and uses the same content renderer for editable text and tables in floating and inline fly sections. Browser line measurement reserves the inline frame box. Model-to-DOM and DOM-to-model selection retain the marker and exclude text belonging to the nested fly section. Opening the nested editing host preserves its own selection.
    - ODF imports as-character draw:text-box frames with the same original Writer frame insertion used by graphics. ODT export includes text frames occupying inline markers. The Worker transfer retains the original format, section and marker.
    - Source evidence derives from the pinned SwFlyCntPortion layout in sw/source/core/text/porfly.cxx and the original xmloff/source/text/XMLTextFrameContext.cxx handling of TextContentAnchorType_AS_CHARACTER. The three-frame fixture is from sw/qa/extras/ooxmlexport/ooxmlexport2.cxx testTextFrames. It verifies the frame count, content and marker through the app's supported ODT round trip. DOCX drawing tests were exercised as regression checks.

    ### Verification

    - Targeted Writer test partitions completed with 54 tests in 9 files (anchors, original frame ownership, inline attr, DOM selection, line measurement, independent columns, context menus and ODT bitmap), 23 tests in 2 files (ODT inline raster and DOCX drawing), 17 tests in 3 files (edit window plus selection and measurement repeat), and 14 tests in 4 files (ODT text-frame round trip plus selected frame/raster regressions).
    - Targeted VCL shared geometry passed 3 tests in the browser text-line measurement file.
    - Chromium passed 3 scenarios in writer-fly-anchor.spec.ts with one worker. Coverage includes selected picture anchor round trip, selected text-frame anchor with history, and importing, painting and editing the as-character frame within text from pinned textframes.odt followed by Undo.
    - TypeScript (workspace build and tools), production Vite build, changed-file ESLint and Prettier, JSDoc, module boundaries, file sizes, source tree, source provenance, routing and git diff whitespace checks passed.
    - The targeted edit-window run exposed two stale test doubles after the preceding selected-frame feature added native shell calls. The doubles now cover that existing contract and the rerun passes.
id_source: "generated"
---
## Summary

Connect as-character text fly frames to Writer editing and line layout

Paint original text-frame sections as single native inline portions, measure their visual line contribution, retain cursor mapping and editable content, and enable the original As Character command with format undo.

## Scope

- In scope: Paint original text-frame sections as single native inline portions, measure their visual line contribution, retain cursor mapping and editable content, and enable the original As Character command with format undo.
- Out of scope: unrelated refactors not required for "Connect as-character text fly frames to Writer editing and line layout".

## Plan

1. Project the existing text fly marker as one inline portion and render original section content with page/table geometry.
2. Integrate the frame with native browser measurement and caret mapping. Enable As Character through the original anchor shell and undo mechanism.
3. Validate native item identity, rendered geometry, editing and pinned import/export behavior in focused tests.

## Verify Steps

Run targeted native anchor, inline marker, paragraph selection/device measurement, frame and codec tests. Run focused Chromium for inline frame selection, editing, anchor conversion, Undo/Redo and the related floating/inline graphic path. Run TypeScript, build, scoped lint/format, module boundaries and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T05:40:19.384Z — VERIFY — ok

By: CODER

Note: Targeted Writer and shared browser measurement tests, all three Chromium Anchor scenarios, upstream ODT/Worker round trip, TypeScript build, lint, format, module boundaries and provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:40:12.370Z, excerpt_hash=sha256:57a344862b50ccba48d81270e84423adc68a010d4eb73413970c25b4fe2ce0ec

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290525-T50TY2/blueprint/resolved-snapshot.json
- old_digest: 755942589527992e9444493224206912e968cda60ad97267eff8d2ef3c4564f0
- current_digest: 755942589527992e9444493224206912e968cda60ad97267eff8d2ef3c4564f0
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290525-T50TY2

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290525-T50TY2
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

### Implementation

- The selected original Writer text fly can be anchored As Character from Format or the selected-object context menu. Writer retains the existing SwFlyFrameFormat and section, using a SwTextFlyCnt hint for one model character.
- Writer projects the native inline frame into its enclosing text fragment and uses the same content renderer for editable text and tables in floating and inline fly sections. Browser line measurement reserves the inline frame box. Model-to-DOM and DOM-to-model selection retain the marker and exclude text belonging to the nested fly section. Opening the nested editing host preserves its own selection.
- ODF imports as-character draw:text-box frames with the same original Writer frame insertion used by graphics. ODT export includes text frames occupying inline markers. The Worker transfer retains the original format, section and marker.
- Source evidence derives from the pinned SwFlyCntPortion layout in sw/source/core/text/porfly.cxx and the original xmloff/source/text/XMLTextFrameContext.cxx handling of TextContentAnchorType_AS_CHARACTER. The three-frame fixture is from sw/qa/extras/ooxmlexport/ooxmlexport2.cxx testTextFrames. It verifies the frame count, content and marker through the app's supported ODT round trip. DOCX drawing tests were exercised as regression checks.

### Verification

- Targeted Writer test partitions completed with 54 tests in 9 files (anchors, original frame ownership, inline attr, DOM selection, line measurement, independent columns, context menus and ODT bitmap), 23 tests in 2 files (ODT inline raster and DOCX drawing), 17 tests in 3 files (edit window plus selection and measurement repeat), and 14 tests in 4 files (ODT text-frame round trip plus selected frame/raster regressions).
- Targeted VCL shared geometry passed 3 tests in the browser text-line measurement file.
- Chromium passed 3 scenarios in writer-fly-anchor.spec.ts with one worker. Coverage includes selected picture anchor round trip, selected text-frame anchor with history, and importing, painting and editing the as-character frame within text from pinned textframes.odt followed by Undo.
- TypeScript (workspace build and tools), production Vite build, changed-file ESLint and Prettier, JSDoc, module boundaries, file sizes, source tree, source provenance, routing and git diff whitespace checks passed.
- The targeted edit-window run exposed two stale test doubles after the preceding selected-frame feature added native shell calls. The doubles now cover that existing contract and the rerun passes.
