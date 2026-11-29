---
id: "202611290558-QHDFA7"
title: "Connect Writer Find and Replace to native inline and nested frame text"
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
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T05:58:23.740Z"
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
    body: "Start: admit original frame owners during native search and verify mounted Find and Replace."
events:
  -
    type: "status"
    at: "2026-11-29T05:58:34.483Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: admit original frame owners during native search and verify mounted Find and Replace."
doc_version: 3
doc_updated_at: "2026-11-29T05:58:34.483Z"
doc_updated_by: "CODER"
description: "Resolve represented Writer fly text through original anchor ownership, preserving body and active page-story traversal, and verify Find and Replace, protected ancestors, browser selection and undo through pinned native search and nested-frame fixtures."
sections:
  Summary: |-
    Connect Writer Find and Replace to native inline and nested frame text

    Resolve represented Writer fly text through original anchor ownership, preserving body and active page-story traversal, and verify Find and Replace, protected ancestors, browser selection and undo through pinned native search and nested-frame fixtures.
  Scope: |-
    - In scope: Resolve represented Writer fly text through original anchor ownership, preserving body and active page-story traversal, and verify Find and Replace, protected ancestors, browser selection and undo through pinned native search and nested-frame fixtures.
    - Out of scope: unrelated refactors not required for "Connect Writer Find and Replace to native inline and nested frame text".
  Plan: "1. Resolve visible Writer text-owner ancestry for paragraph, at-character, inline marker and to-frame anchors against the core document, including active page stories and protected descendants. 2. Adapt existing view search, cursor selection and browser highlight only where needed for forward and reverse wrap, Find All, selection-scoped and protected atomic replacements. 3. Port pinned text-frame search regressions and exercise original ODT inline and nested frames in mounted browser commands with targeted verification."
  Verify Steps: "Run affected Writer view, core cursor/find, browser selection and inline/nested layout unit tests. Run focused Chromium search cases for pinned search and nested fly documents, including repeat, highlight and replace with undo. Run TypeScript production build, changed-file ESLint/Prettier, JSDoc, module boundaries, file-size, source tree and provenance. No full suite."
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

Connect Writer Find and Replace to native inline and nested frame text

Resolve represented Writer fly text through original anchor ownership, preserving body and active page-story traversal, and verify Find and Replace, protected ancestors, browser selection and undo through pinned native search and nested-frame fixtures.

## Scope

- In scope: Resolve represented Writer fly text through original anchor ownership, preserving body and active page-story traversal, and verify Find and Replace, protected ancestors, browser selection and undo through pinned native search and nested-frame fixtures.
- Out of scope: unrelated refactors not required for "Connect Writer Find and Replace to native inline and nested frame text".

## Plan

1. Resolve visible Writer text-owner ancestry for paragraph, at-character, inline marker and to-frame anchors against the core document, including active page stories and protected descendants. 2. Adapt existing view search, cursor selection and browser highlight only where needed for forward and reverse wrap, Find All, selection-scoped and protected atomic replacements. 3. Port pinned text-frame search regressions and exercise original ODT inline and nested frames in mounted browser commands with targeted verification.

## Verify Steps

Run affected Writer view, core cursor/find, browser selection and inline/nested layout unit tests. Run focused Chromium search cases for pinned search and nested fly documents, including repeat, highlight and replace with undo. Run TypeScript production build, changed-file ESLint/Prettier, JSDoc, module boundaries, file-size, source tree and provenance. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
