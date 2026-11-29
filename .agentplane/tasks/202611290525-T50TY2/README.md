---
id: "202611290525-T50TY2"
title: "Connect as-character text fly frames to Writer editing and line layout"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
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
  state: "pending"
  updated_at: null
  updated_by: null
  note: null
  attempts: 0
commit: null
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-11-29T05:26:10.997Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T05:26:10.997Z"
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
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: ""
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
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
