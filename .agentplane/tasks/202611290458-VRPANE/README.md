---
id: "202611290458-VRPANE"
title: "Connect Writer Wrap tab for selected frames and images"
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
  - "Run focused native model and dialog tests, Writer resources, browser coverage, TypeScript, build and static checks."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T04:59:02.855Z"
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
    at: "2026-11-29T04:59:07.762Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T04:59:07.762Z"
doc_updated_by: "CODER"
description: "Expose the native Format > Wrap > TextWrap route and its Settings, Spacing and Options for selected fly frames and graphics. Apply native surround, opacity, spacing and overlap items together through the existing undo owner."
sections:
  Summary: |-
    Connect Writer Wrap tab for selected frames and images

    Expose the native Format > Wrap > TextWrap route and its Settings, Spacing and Options for selected fly frames and graphics. Apply native surround, opacity, spacing and overlap items together through the existing undo owner.
  Scope: |-
    - In scope: Expose the native Format > Wrap > TextWrap route and its Settings, Spacing and Options for selected fly frames and graphics. Apply native surround, opacity, spacing and overlap items together through the existing undo owner.
    - Out of scope: unrelated refactors not required for "Connect Writer Wrap tab for selected frames and images".
  Plan: |-
    1. Map the original TextWrap slot, Wrap tab controls and frame/graphic admission.
    2. Use Sfx dialog item exchange for the native Wrap page and apply output to the retained selected fly with one undo action.
    3. Verify core items, dialog behavior, menu hierarchy and browser effects with targeted checks.
  Verify Steps: "Run focused Wrap dialog, native selected-frame slots, fly paint and generated resource tests. Exercise Format > Wrap dialog in Chromium for a selected fly. Verify acceptance, cancellation, mode-dependent controls, native item output and Undo. Run both type checks, build, scoped lint/format, dependency and provenance checks."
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

Connect Writer Wrap tab for selected frames and images

Expose the native Format > Wrap > TextWrap route and its Settings, Spacing and Options for selected fly frames and graphics. Apply native surround, opacity, spacing and overlap items together through the existing undo owner.

## Scope

- In scope: Expose the native Format > Wrap > TextWrap route and its Settings, Spacing and Options for selected fly frames and graphics. Apply native surround, opacity, spacing and overlap items together through the existing undo owner.
- Out of scope: unrelated refactors not required for "Connect Writer Wrap tab for selected frames and images".

## Plan

1. Map the original TextWrap slot, Wrap tab controls and frame/graphic admission.
2. Use Sfx dialog item exchange for the native Wrap page and apply output to the retained selected fly with one undo action.
3. Verify core items, dialog behavior, menu hierarchy and browser effects with targeted checks.

## Verify Steps

Run focused Wrap dialog, native selected-frame slots, fly paint and generated resource tests. Exercise Format > Wrap dialog in Chromium for a selected fly. Verify acceptance, cancellation, mode-dependent controls, native item output and Undo. Run both type checks, build, scoped lint/format, dependency and provenance checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
