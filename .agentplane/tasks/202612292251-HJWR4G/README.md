---
id: "202612292251-HJWR4G"
title: "Match Writer mouse word selection to pinned cursor boundaries"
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
  updated_at: "2026-12-29T22:52:03.173Z"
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
    body: "Start: Trace Writer word mouse selection and test punctuation, whitespace and drag endpoints."
events:
  -
    type: "status"
    at: "2026-12-29T22:52:03.529Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace Writer word mouse selection and test punctuation, whitespace and drag endpoints."
doc_version: 3
doc_updated_at: "2026-12-29T22:52:03.529Z"
doc_updated_by: "CODER"
description: "Audit double click and whole-word dragging in connected Writer body and table cells against pinned selection logic. Correct confirmed mismatches and cover browser and geometry cases."
sections:
  Summary: |-
    Match Writer mouse word selection to pinned cursor boundaries

    Audit double click and whole-word dragging in connected Writer body and table cells against pinned selection logic. Correct confirmed mismatches and cover browser and geometry cases.
  Scope: |-
    - In scope: Audit double click and whole-word dragging in connected Writer body and table cells against pinned selection logic. Correct confirmed mismatches and cover browser and geometry cases.
    - Out of scope: unrelated refactors not required for "Match Writer mouse word selection to pinned cursor boundaries".
  Plan: "Compare Writer double-click and whole-word drag selection with SwCursor::SelectWordWT. Reproduce selection differences in body and table cells, use the existing locale-aware iterator and verify text replacement and click cycles."
  Verify Steps: "Compare pinned selection and word rules. Run targeted Writer geometry and language tests, Chrome repeated-click and table word scenarios, scoped ESLint, Prettier and git diff --check."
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

Match Writer mouse word selection to pinned cursor boundaries

Audit double click and whole-word dragging in connected Writer body and table cells against pinned selection logic. Correct confirmed mismatches and cover browser and geometry cases.

## Scope

- In scope: Audit double click and whole-word dragging in connected Writer body and table cells against pinned selection logic. Correct confirmed mismatches and cover browser and geometry cases.
- Out of scope: unrelated refactors not required for "Match Writer mouse word selection to pinned cursor boundaries".

## Plan

Compare Writer double-click and whole-word drag selection with SwCursor::SelectWordWT. Reproduce selection differences in body and table cells, use the existing locale-aware iterator and verify text replacement and click cycles.

## Verify Steps

Compare pinned selection and word rules. Run targeted Writer geometry and language tests, Chrome repeated-click and table word scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
