---
id: "202611290735-0ST2HW"
title: "Complete Writer interactive frame text transfer and drawing modifiers"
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
  updated_at: "2026-11-29T07:36:18.852Z"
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
    body: "Start: Wire the existing native Writer text transfer into interactive frame creation and match the pinned drawing gestures."
events:
  -
    type: "status"
    at: "2026-11-29T07:36:23.732Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Wire the existing native Writer text transfer into interactive frame creation and match the pinned drawing gestures."
doc_version: 3
doc_updated_at: "2026-11-29T07:36:23.732Z"
doc_updated_by: "CODER"
description: "Connect interactive frame creation to the existing native supported text selection move and one undo action. Match the pinned post-transfer anchor contract, Shift orthogonal and Alt centered draw gestures, including preview and commit. Verify focused shell and Chromium behavior."
sections:
  Summary: |-
    Complete Writer interactive frame text transfer and drawing modifiers

    Connect interactive frame creation to the existing native supported text selection move and one undo action. Match the pinned post-transfer anchor contract, Shift orthogonal and Alt centered draw gestures, including preview and commit. Verify focused shell and Chromium behavior.
  Scope: |-
    - In scope: Connect interactive frame creation to the existing native supported text selection move and one undo action. Match the pinned post-transfer anchor contract, Shift orthogonal and Alt centered draw gestures, including preview and commit. Verify focused shell and Chromium behavior.
    - Out of scope: unrelated refactors not required for "Complete Writer interactive frame text transfer and drawing modifiers".
  Plan: "Reuse the existing supported selection transfer and native frame insertion history for mouse and modifier insertion. Derive the post-transfer anchor from the original cursor location as in NewFlyFrame while preserving the draw offsets. Keep unsupported selection validation atomic. Translate the pinned Sdr create gesture modifiers in the browser drawing device and share normalized geometry between preview and commit."
  Verify Steps: |-
    1. Verify that a supported selected text fragment moves into the frame in one action with formatting, source selection restoration on Undo, and the same frame on Redo. Exercise the original cursor and drawn anchor in separate paragraphs when checking the post-transfer anchor.
    2. In Chromium exercise actual Insert > Frame menu selection retention, Shift square and Alt centered motion, preview and committed geometry, cancellation and Undo.
    3. Run only the touched Writer and Chromium tests, a production build, and formatting, lint and repository static checks.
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

Complete Writer interactive frame text transfer and drawing modifiers

Connect interactive frame creation to the existing native supported text selection move and one undo action. Match the pinned post-transfer anchor contract, Shift orthogonal and Alt centered draw gestures, including preview and commit. Verify focused shell and Chromium behavior.

## Scope

- In scope: Connect interactive frame creation to the existing native supported text selection move and one undo action. Match the pinned post-transfer anchor contract, Shift orthogonal and Alt centered draw gestures, including preview and commit. Verify focused shell and Chromium behavior.
- Out of scope: unrelated refactors not required for "Complete Writer interactive frame text transfer and drawing modifiers".

## Plan

Reuse the existing supported selection transfer and native frame insertion history for mouse and modifier insertion. Derive the post-transfer anchor from the original cursor location as in NewFlyFrame while preserving the draw offsets. Keep unsupported selection validation atomic. Translate the pinned Sdr create gesture modifiers in the browser drawing device and share normalized geometry between preview and commit.

## Verify Steps

1. Verify that a supported selected text fragment moves into the frame in one action with formatting, source selection restoration on Undo, and the same frame on Redo. Exercise the original cursor and drawn anchor in separate paragraphs when checking the post-transfer anchor.
2. In Chromium exercise actual Insert > Frame menu selection retention, Shift square and Alt centered motion, preview and committed geometry, cancellation and Undo.
3. Run only the touched Writer and Chromium tests, a production build, and formatting, lint and repository static checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
