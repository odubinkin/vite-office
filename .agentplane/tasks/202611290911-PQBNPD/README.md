---
id: "202611290911-PQBNPD"
title: "Restore Writer Styles sidebar focus and native style activation"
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
  updated_at: "2026-11-29T09:11:38.772Z"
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
    body: "Start: restore the original Styles sidebar focus loop and mouse activation requests from the existing Writer slots."
events:
  -
    type: "status"
    at: "2026-11-29T09:11:43.910Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: restore the original Styles sidebar focus loop and mouse activation requests from the existing Writer slots."
doc_version: 3
doc_updated_at: "2026-11-29T09:11:43.910Z"
doc_updated_by: "CODER"
description: "Connect DesignerDialog focus requests to the titleless sidebar panel, implement native panel/rail/document traversal and style activation focus, and carry mouse modifiers through the existing Sfx StyleApply request."
sections:
  Summary: |-
    Restore Writer Styles sidebar focus and native style activation

    Connect DesignerDialog focus requests to the titleless sidebar panel, implement native panel/rail/document traversal and style activation focus, and carry mouse modifiers through the existing Sfx StyleApply request.
  Scope: |-
    - In scope: Connect DesignerDialog focus requests to the titleless sidebar panel, implement native panel/rail/document traversal and style activation focus, and carry mouse modifiers through the existing Sfx StyleApply request.
    - Out of scope: unrelated refactors not required for "Restore Writer Styles sidebar focus and native style activation".
  Plan: "Use the original DesignerDialog and titleless FocusManager contracts. Carry one focus request through SwView to the mounted panel, register its content with the shared deck focus manager and preserve Styles activation when returning the keyboard to the document. Forward actual mouse modifiers using the existing request mechanism. Verify direct dispatch, native formatting history and the real browser focus paths without full-suite execution."
  Verify Steps: |-
    1. Check opening Styles from both menu placements, F11 and argumentless StyleApply, including repeated opening, a hidden sidebar, a collapsed deck, and view isolation.
    2. Verify titleless panel focus entry and Escape through the rail to document, with native list navigation, toolbar traversal and focus after applying by keyboard or mouse. Check Ctrl-click style application over actual direct character attributes and Undo.
    3. Run focused Writer and shared sidebar tests, affected Chromium scenarios, production build and static checks. Exclude the full suite.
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

Restore Writer Styles sidebar focus and native style activation

Connect DesignerDialog focus requests to the titleless sidebar panel, implement native panel/rail/document traversal and style activation focus, and carry mouse modifiers through the existing Sfx StyleApply request.

## Scope

- In scope: Connect DesignerDialog focus requests to the titleless sidebar panel, implement native panel/rail/document traversal and style activation focus, and carry mouse modifiers through the existing Sfx StyleApply request.
- Out of scope: unrelated refactors not required for "Restore Writer Styles sidebar focus and native style activation".

## Plan

Use the original DesignerDialog and titleless FocusManager contracts. Carry one focus request through SwView to the mounted panel, register its content with the shared deck focus manager and preserve Styles activation when returning the keyboard to the document. Forward actual mouse modifiers using the existing request mechanism. Verify direct dispatch, native formatting history and the real browser focus paths without full-suite execution.

## Verify Steps

1. Check opening Styles from both menu placements, F11 and argumentless StyleApply, including repeated opening, a hidden sidebar, a collapsed deck, and view isolation.
2. Verify titleless panel focus entry and Escape through the rail to document, with native list navigation, toolbar traversal and focus after applying by keyboard or mouse. Check Ctrl-click style application over actual direct character attributes and Undo.
3. Run focused Writer and shared sidebar tests, affected Chromium scenarios, production build and static checks. Exclude the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
