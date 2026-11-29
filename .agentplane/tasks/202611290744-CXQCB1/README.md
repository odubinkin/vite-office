---
id: "202611290744-CXQCB1"
title: "Connect Writer page-bound text frames and default click insertion"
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
  updated_at: "2026-11-29T07:44:28.263Z"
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
    body: "Start: connect physical-page fly ownership through interactive Writer insertion, rendering, history and ODT."
events:
  -
    type: "status"
    at: "2026-11-29T07:44:33.036Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect physical-page fly ownership through interactive Writer insertion, rendering, history and ODT."
doc_version: 3
doc_updated_at: "2026-11-29T07:44:33.036Z"
doc_updated_by: "CODER"
description: "Connect the existing native physical-page anchor to laid-out Writer text frames, interactive drawing fallback, native click defaults, frame undo and ODT round-trip. Preserve paragraph placement and existing file workflows."
sections:
  Summary: |-
    Connect Writer page-bound text frames and default click insertion

    Connect the existing native physical-page anchor to laid-out Writer text frames, interactive drawing fallback, native click defaults, frame undo and ODT round-trip. Preserve paragraph placement and existing file workflows.
  Scope: |-
    - In scope: Connect the existing native physical-page anchor to laid-out Writer text frames, interactive drawing fallback, native click defaults, frame undo and ODT round-trip. Preserve paragraph placement and existing file workflows.
    - Out of scope: unrelated refactors not required for "Connect Writer page-bound text frames and default click insertion".
  Plan: "Resolve native drawn placements to a paragraph or physical page and support the source 1000-twip click default. Index and paint page-bound text frames on their physical page, retain page anchors through history, and use the original ODT text:anchor-page-number and body frame placement. Add focused history, ODT and browser scenarios. Preserve existing paragraph and file workflows."
  Verify Steps: |-
    1. Check physical page anchor identity, rectangle geometry and Undo/Redo for a page-bound text frame.
    2. Save and reopen a physical-page text frame with the standard ODT page anchor and original content. Verify a page-bound text frame mounts on its own physical page and the menu click creates the native default frame.
    3. Run touched Writer and Chromium cases, production build, provenance and static checks. Full suite is excluded.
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

Connect Writer page-bound text frames and default click insertion

Connect the existing native physical-page anchor to laid-out Writer text frames, interactive drawing fallback, native click defaults, frame undo and ODT round-trip. Preserve paragraph placement and existing file workflows.

## Scope

- In scope: Connect the existing native physical-page anchor to laid-out Writer text frames, interactive drawing fallback, native click defaults, frame undo and ODT round-trip. Preserve paragraph placement and existing file workflows.
- Out of scope: unrelated refactors not required for "Connect Writer page-bound text frames and default click insertion".

## Plan

Resolve native drawn placements to a paragraph or physical page and support the source 1000-twip click default. Index and paint page-bound text frames on their physical page, retain page anchors through history, and use the original ODT text:anchor-page-number and body frame placement. Add focused history, ODT and browser scenarios. Preserve existing paragraph and file workflows.

## Verify Steps

1. Check physical page anchor identity, rectangle geometry and Undo/Redo for a page-bound text frame.
2. Save and reopen a physical-page text frame with the standard ODT page anchor and original content. Verify a page-bound text frame mounts on its own physical page and the menu click creates the native default frame.
3. Run touched Writer and Chromium cases, production build, provenance and static checks. Full suite is excluded.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
