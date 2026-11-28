---
id: "202611281839-P7VP35"
title: "Connect native Writer wrap commands for selected frames and images"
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
  - "Run focused Writer frame, graphic, view and command resource tests, Chromium wrap menu flow, TypeScript, build and scoped static and provenance checks."
plan_approval:
  state: "approved"
  updated_at: "2026-11-28T18:39:20.148Z"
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
    at: "2026-11-28T18:39:25.828Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-28T18:39:25.828Z"
doc_updated_by: "CODER"
description: "Expose the native Writer wrap mode, background, contour and first-paragraph commands through generated menus and selected frame state. Reuse the existing SwFormatSurround, RES_OPAQUE and document format history."
sections:
  Summary: |-
    Connect native Writer wrap commands for selected frames and images

    Expose the native Writer wrap mode, background, contour and first-paragraph commands through generated menus and selected frame state. Reuse the existing SwFormatSurround, RES_OPAQUE and document format history.
  Scope: |-
    - In scope: Expose the native Writer wrap mode, background, contour and first-paragraph commands through generated menus and selected frame state. Reuse the existing SwFormatSurround, RES_OPAQUE and document format history.
    - Out of scope: unrelated refactors not required for "Connect native Writer wrap commands for selected frames and images".
  Plan: "Trace SwBaseShell wrap command and state switches. Connect native selected-frame items and existing format undo to the represented menu surfaces, then verify model and browser behavior. Preserve existing browser layout capabilities."
  Verify Steps: "Run affected Writer frame layout, graphic model, frame commands and Navigator unit tests. Verify all represented wrap commands, inline/protection admission, original output items, Undo/Redo and generated resource order. Run one focused Chromium flow for an actual floating image. Run TypeScript, production build, Writer resources, lint, format, module boundaries, size and scoped provenance."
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

Connect native Writer wrap commands for selected frames and images

Expose the native Writer wrap mode, background, contour and first-paragraph commands through generated menus and selected frame state. Reuse the existing SwFormatSurround, RES_OPAQUE and document format history.

## Scope

- In scope: Expose the native Writer wrap mode, background, contour and first-paragraph commands through generated menus and selected frame state. Reuse the existing SwFormatSurround, RES_OPAQUE and document format history.
- Out of scope: unrelated refactors not required for "Connect native Writer wrap commands for selected frames and images".

## Plan

Trace SwBaseShell wrap command and state switches. Connect native selected-frame items and existing format undo to the represented menu surfaces, then verify model and browser behavior. Preserve existing browser layout capabilities.

## Verify Steps

Run affected Writer frame layout, graphic model, frame commands and Navigator unit tests. Verify all represented wrap commands, inline/protection admission, original output items, Undo/Redo and generated resource order. Run one focused Chromium flow for an actual floating image. Run TypeScript, production build, Writer resources, lint, format, module boundaries, size and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
