---
id: "202611281822-2SCQHR"
title: "Connect native Calc comment visibility commands to selection and cell menus"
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
  updated_at: "2026-11-28T18:22:29.636Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-11-28T18:22:30.421Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-28T18:22:30.421Z"
doc_updated_by: "CODER"
description: "Connect NoteVisible, ShowNote, HideNote, ShowAllNotes and HideAllNotes using the pinned native request, eligibility, multi-area and undo contracts. Reuse note storage, caption state and existing context/Sheet menu placements. Document source quirks and verify isolated Calc UI and persistence."
sections:
  Summary: |-
    Connect native Calc comment visibility commands to selection and cell menus

    Connect NoteVisible, ShowNote, HideNote, ShowAllNotes and HideAllNotes using the pinned native request, eligibility, multi-area and undo contracts. Reuse note storage, caption state and existing context/Sheet menu placements. Document source quirks and verify isolated Calc UI and persistence.
  Scope: |-
    - In scope: Connect NoteVisible, ShowNote, HideNote, ShowAllNotes and HideAllNotes using the pinned native request, eligibility, multi-area and undo contracts. Reuse note storage, caption state and existing context/Sheet menu placements. Document source quirks and verify isolated Calc UI and persistence.
    - Out of scope: unrelated refactors not required for "Connect native Calc comment visibility commands to selection and cell menus".
  Plan: "Port the five native Sfx visibility commands at cell shell, reuse ScDocFunc show history and existing menu placement, and prove selection eligibility and native completion branches with focused tests."
  Verify Steps: |-
    Trace pinned reference implementations and exact native slot identities.
    Run focused Calc note, selection and mounted UI tests with one worker. Cover bare cursor calls, typed boolean requests, mixed caption state, grouped sheets, protected cells, menu state, one grouped Undo, and ODS note reopen.
    Run Office type checks and changed-source lint, format, JSDoc, provenance, inventory and routing checks.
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

Connect native Calc comment visibility commands to selection and cell menus

Connect NoteVisible, ShowNote, HideNote, ShowAllNotes and HideAllNotes using the pinned native request, eligibility, multi-area and undo contracts. Reuse note storage, caption state and existing context/Sheet menu placements. Document source quirks and verify isolated Calc UI and persistence.

## Scope

- In scope: Connect NoteVisible, ShowNote, HideNote, ShowAllNotes and HideAllNotes using the pinned native request, eligibility, multi-area and undo contracts. Reuse note storage, caption state and existing context/Sheet menu placements. Document source quirks and verify isolated Calc UI and persistence.
- Out of scope: unrelated refactors not required for "Connect native Calc comment visibility commands to selection and cell menus".

## Plan

Port the five native Sfx visibility commands at cell shell, reuse ScDocFunc show history and existing menu placement, and prove selection eligibility and native completion branches with focused tests.

## Verify Steps

Trace pinned reference implementations and exact native slot identities.
Run focused Calc note, selection and mounted UI tests with one worker. Cover bare cursor calls, typed boolean requests, mixed caption state, grouped sheets, protected cells, menu state, one grouped Undo, and ODS note reopen.
Run Office type checks and changed-source lint, format, JSDoc, provenance, inventory and routing checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
