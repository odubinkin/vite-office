---
id: "202612220707-PWNR4F"
title: "Follow Writer tracked table changes and cell formatting on later pages"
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
  updated_at: "2026-12-22T07:08:01.690Z"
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
    body: "Start: compare tracked table and cell format cursor updates with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T07:08:02.049Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare tracked table and cell format cursor updates with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T07:08:02.049Z"
doc_updated_by: "CODER"
description: "Audit Writer viewport for connected table changes retaining cell count, including recorded deletes and cell toolbar formatting with history."
sections:
  Summary: |-
    Follow Writer tracked table changes and cell formatting on later pages

    Audit Writer viewport for connected table changes retaining cell count, including recorded deletes and cell toolbar formatting with history.
  Scope: |-
    - In scope: Audit Writer viewport for connected table changes retaining cell count, including recorded deletes and cell toolbar formatting with history.
    - Out of scope: unrelated refactors not required for "Follow Writer tracked table changes and cell formatting on later pages".
  Plan: "Compare Writer caret reveal after tracked table deletion and formatting with native EndAction. Reproduce differences in connected controls, correct verified mismatches and cover history and passive scrolling. Preserve file and dialog behavior."
  Verify Steps: "Trace upstream table deletion, formatting and cursor updates. Exercise later-page tracked deletes and table formatting with history in Chrome, targeted Writer tests, scoped lint, types and whitespace."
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

Follow Writer tracked table changes and cell formatting on later pages

Audit Writer viewport for connected table changes retaining cell count, including recorded deletes and cell toolbar formatting with history.

## Scope

- In scope: Audit Writer viewport for connected table changes retaining cell count, including recorded deletes and cell toolbar formatting with history.
- Out of scope: unrelated refactors not required for "Follow Writer tracked table changes and cell formatting on later pages".

## Plan

Compare Writer caret reveal after tracked table deletion and formatting with native EndAction. Reproduce differences in connected controls, correct verified mismatches and cover history and passive scrolling. Preserve file and dialog behavior.

## Verify Steps

Trace upstream table deletion, formatting and cursor updates. Exercise later-page tracked deletes and table formatting with history in Chrome, targeted Writer tests, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
