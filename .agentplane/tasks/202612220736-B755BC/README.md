---
id: "202612220736-B755BC"
title: "Align Writer mixed selection character toggles"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-22T07:36:50.479Z"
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
    body: "Start: compare mixed selection character formatting and history with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T07:36:50.836Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare mixed selection character formatting and history with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T07:36:50.836Z"
doc_updated_by: "CODER"
description: "Compare existing Writer formatting toolbar and shortcuts across mixed paragraphs and table cells with upstream. Correct action and state mismatches and check history."
sections:
  Summary: |-
    Align Writer mixed selection character toggles

    Compare existing Writer formatting toolbar and shortcuts across mixed paragraphs and table cells with upstream. Correct action and state mismatches and check history.
  Scope: |-
    - In scope: Compare existing Writer formatting toolbar and shortcuts across mixed paragraphs and table cells with upstream. Correct action and state mismatches and check history.
    - Out of scope: unrelated refactors not required for "Align Writer mixed selection character toggles".
  Plan: "Compare mixed-state toggle resolution with native commands. Reproduce mismatches with marked text and table selections and fix existing commands including undo and redo. Preserve caret behavior, dialogs and file actions."
  Verify Steps: "Trace native character requests for mixed states, verify paragraphs and table selections through focused Writer tests, Chrome, scoped lint, typecheck and whitespace."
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

Align Writer mixed selection character toggles

Compare existing Writer formatting toolbar and shortcuts across mixed paragraphs and table cells with upstream. Correct action and state mismatches and check history.

## Scope

- In scope: Compare existing Writer formatting toolbar and shortcuts across mixed paragraphs and table cells with upstream. Correct action and state mismatches and check history.
- Out of scope: unrelated refactors not required for "Align Writer mixed selection character toggles".

## Plan

Compare mixed-state toggle resolution with native commands. Reproduce mismatches with marked text and table selections and fix existing commands including undo and redo. Preserve caret behavior, dialogs and file actions.

## Verify Steps

Trace native character requests for mixed states, verify paragraphs and table selections through focused Writer tests, Chrome, scoped lint, typecheck and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
