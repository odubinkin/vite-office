---
id: "202701011309-YZE9AS"
title: "Audit Writer viewport during edits and history"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T13:09:56.515Z"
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
    body: "Start: Inspect the saved cursor during formula input and history. Verify the visible target after passive scrolling and reference selection, correct proven divergence, and test later-page interaction."
events:
  -
    type: "status"
    at: "2027-01-01T13:09:56.876Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect the saved cursor during formula input and history. Verify the visible target after passive scrolling and reference selection, correct proven divergence, and test later-page interaction."
doc_version: 3
doc_updated_at: "2027-01-01T13:09:56.876Z"
doc_updated_by: "CODER"
description: "Check scroll position and cursor visibility across connected editing and history actions in long Writer documents. Fix reproducible divergence from pinned upstream."
sections:
  Summary: |-
    Audit Writer viewport during edits and history

    Check scroll position and cursor visibility across connected editing and history actions in long Writer documents. Fix reproducible divergence from pinned upstream.
  Scope: "Existing Writer formula editing in tables on later pages including preview, reference selection, application and history. Keep other workflows unchanged."
  Plan: "Inspect the saved cursor during formula input and history. Verify the visible target after passive scrolling and reference selection, correct proven divergence, and test later-page interaction."
  Verify Steps: "Compare pinned SwInputWindow and cursor handling, reproduce late-page edits in Chrome and check focused Writer formula unit tests. Run scoped TypeScript, ESLint, Prettier, diff and Office build."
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

Audit Writer viewport during edits and history

Check scroll position and cursor visibility across connected editing and history actions in long Writer documents. Fix reproducible divergence from pinned upstream.

## Scope

Existing Writer formula editing in tables on later pages including preview, reference selection, application and history. Keep other workflows unchanged.

## Plan

Inspect the saved cursor during formula input and history. Verify the visible target after passive scrolling and reference selection, correct proven divergence, and test later-page interaction.

## Verify Steps

Compare pinned SwInputWindow and cursor handling, reproduce late-page edits in Chrome and check focused Writer formula unit tests. Run scoped TypeScript, ESLint, Prettier, diff and Office build.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
