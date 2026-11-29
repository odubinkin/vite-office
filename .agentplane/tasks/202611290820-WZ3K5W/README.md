---
id: "202611290820-WZ3K5W"
title: "Connect Writer frame Options naming, print visibility and content alignment"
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
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T08:21:11.351Z"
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
    body: "Start: connect upstream text-frame options for naming, print and content alignment from model to UI and ODT."
events:
  -
    type: "status"
    at: "2026-11-29T08:21:17.413Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect upstream text-frame options for naming, print and content alignment from model to UI and ODT."
doc_version: 3
doc_updated_at: "2026-11-29T08:21:17.413Z"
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
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: ""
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
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
