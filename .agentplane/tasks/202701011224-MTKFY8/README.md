---
id: "202701011224-MTKFY8"
title: "Audit Writer table formatting focus and viewport through clipped controls"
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
  updated_at: "2027-01-01T12:25:36.981Z"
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
    body: "Start: Verify later-page Writer selection and viewport across toolbar actions."
events:
  -
    type: "status"
    at: "2027-01-01T12:25:37.338Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify later-page Writer selection and viewport across toolbar actions."
doc_version: 3
doc_updated_at: "2027-01-01T12:25:37.338Z"
doc_updated_by: "CODER"
description: "Verify selection and viewport during existing Writer table text formatting on later pages from toolbar and More Commands. Correct observed browser discrepancies with native editing."
sections:
  Summary: |-
    Audit Writer table formatting focus and viewport through clipped controls

    Verify selection and viewport during existing Writer table text formatting on later pages from toolbar and More Commands. Correct observed browser discrepancies with native editing.
  Scope: "Existing Writer table text formatting, formatting toolbar focus, Writer viewport and focused browser coverage. No new commands."
  Plan: "Exercise later-page table text through toolbar formatting, clipped controls, cancellation, undo and redo. Check scroll and actual selected text, address verified discrepancies and record targeted results."
  Verify Steps: "Compare native Writer focus and visibility in pinned sources. Run targeted Writer Chrome formatting and viewport tests against Vite build, scoped TypeScript, ESLint, Prettier and git diff --check. Run related unit tests if runtime changes."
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

Audit Writer table formatting focus and viewport through clipped controls

Verify selection and viewport during existing Writer table text formatting on later pages from toolbar and More Commands. Correct observed browser discrepancies with native editing.

## Scope

Existing Writer table text formatting, formatting toolbar focus, Writer viewport and focused browser coverage. No new commands.

## Plan

Exercise later-page table text through toolbar formatting, clipped controls, cancellation, undo and redo. Check scroll and actual selected text, address verified discrepancies and record targeted results.

## Verify Steps

Compare native Writer focus and visibility in pinned sources. Run targeted Writer Chrome formatting and viewport tests against Vite build, scoped TypeScript, ESLint, Prettier and git diff --check. Run related unit tests if runtime changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
