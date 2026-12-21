---
id: "202612210847-XQDA9F"
title: "Keep Writer viewport and caret aligned while editing long documents"
status: "DOING"
priority: "high"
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
  updated_at: "2026-12-21T08:47:30.362Z"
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
    body: "Start: Compare cursor visibility after connected edits and history commands on later Writer pages with native source behavior."
events:
  -
    type: "status"
    at: "2026-12-21T08:47:30.756Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare cursor visibility after connected edits and history commands on later Writer pages with native source behavior."
doc_version: 3
doc_updated_at: "2026-12-21T08:47:30.756Z"
doc_updated_by: "CODER"
description: "Audit already connected Writer edit, formatting and history operations on later pages against Writer cursor behavior, correcting reproduced scrolling and selection defects. Exclude dialog and file workflows."
sections:
  Summary: |-
    Keep Writer viewport and caret aligned while editing long documents

    Audit already connected Writer edit, formatting and history operations on later pages against Writer cursor behavior, correcting reproduced scrolling and selection defects. Exclude dialog and file workflows.
  Scope: |-
    - In scope: Audit already connected Writer edit, formatting and history operations on later pages against Writer cursor behavior, correcting reproduced scrolling and selection defects. Exclude dialog and file workflows.
    - Out of scope: unrelated refactors not required for "Keep Writer viewport and caret aligned while editing long documents".
  Plan: "Trace the original cursor visibility rules and production scroll lifecycle. Reproduce later-page editing failures, repair existing paths and verify in focused Writer checks. Leave dialogs and document file operations alone."
  Verify Steps: |-
    1. Inspect Writer source cursor visibility and editing behavior.
    2. Exercise long-document editing, formatting and history with focused Chromium checks observing the actual caret, edits and viewport.
    3. Run related unit tests where applicable, office typecheck, scoped ESLint and git diff --check.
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

Keep Writer viewport and caret aligned while editing long documents

Audit already connected Writer edit, formatting and history operations on later pages against Writer cursor behavior, correcting reproduced scrolling and selection defects. Exclude dialog and file workflows.

## Scope

- In scope: Audit already connected Writer edit, formatting and history operations on later pages against Writer cursor behavior, correcting reproduced scrolling and selection defects. Exclude dialog and file workflows.
- Out of scope: unrelated refactors not required for "Keep Writer viewport and caret aligned while editing long documents".

## Plan

Trace the original cursor visibility rules and production scroll lifecycle. Reproduce later-page editing failures, repair existing paths and verify in focused Writer checks. Leave dialogs and document file operations alone.

## Verify Steps

1. Inspect Writer source cursor visibility and editing behavior.
2. Exercise long-document editing, formatting and history with focused Chromium checks observing the actual caret, edits and viewport.
3. Run related unit tests where applicable, office typecheck, scoped ESLint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
