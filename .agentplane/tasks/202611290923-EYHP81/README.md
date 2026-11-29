---
id: "202611290923-EYHP81"
title: "Connect Writer character styles to the Styles sidebar"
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
  updated_at: "2026-11-29T09:23:51.468Z"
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
    body: "Start: connect the native Character Styles family with caret, selection and undo."
events:
  -
    type: "status"
    at: "2026-11-29T09:23:56.503Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native Character Styles family with caret, selection and undo."
doc_version: 3
doc_updated_at: "2026-11-29T09:23:56.503Z"
doc_updated_by: "CODER"
description: "Expose the native character-style family, current style, selection and caret application, modifiers and undo through the original Writer style request."
sections:
  Summary: |-
    Connect Writer character styles to the Styles sidebar

    Expose the native character-style family, current style, selection and caret application, modifiers and undo through the original Writer style request.
  Scope: |-
    - In scope: Expose the native character-style family, current style, selection and caret application, modifiers and undo through the original Writer style request.
    - Out of scope: unrelated refactors not required for "Connect Writer character styles to the Styles sidebar".
  Plan: |-
    1. Wire the CharStyle state slot and original StyleApply family resolution to character format owners.
    2. Connect the native text attribute application path, caret and selection, modifiers and undo. Keep the existing UNO/filter APIs intact.
    3. Expose the character family in the existing native Styles deck structure and cover the command, ODT and browser behavior with focused tests.
  Verify Steps: |-
    1. Run targeted Writer tests for the native style command, character hints, formatting history and ODT character import/export. Verify uniform and mixed state, selection and caret, modifiers, and undo/redo.
    2. Build the office workspace and run Writer Styles sidebar Chromium scenarios. Verify family order, activation and selected character style.
    3. Check source provenance, dependencies, file size and formatting of touched code and confirm a clean final checkout.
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

Connect Writer character styles to the Styles sidebar

Expose the native character-style family, current style, selection and caret application, modifiers and undo through the original Writer style request.

## Scope

- In scope: Expose the native character-style family, current style, selection and caret application, modifiers and undo through the original Writer style request.
- Out of scope: unrelated refactors not required for "Connect Writer character styles to the Styles sidebar".

## Plan

1. Wire the CharStyle state slot and original StyleApply family resolution to character format owners.
2. Connect the native text attribute application path, caret and selection, modifiers and undo. Keep the existing UNO/filter APIs intact.
3. Expose the character family in the existing native Styles deck structure and cover the command, ODT and browser behavior with focused tests.

## Verify Steps

1. Run targeted Writer tests for the native style command, character hints, formatting history and ODT character import/export. Verify uniform and mixed state, selection and caret, modifiers, and undo/redo.
2. Build the office workspace and run Writer Styles sidebar Chromium scenarios. Verify family order, activation and selected character style.
3. Check source provenance, dependencies, file size and formatting of touched code and confirm a clean final checkout.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
