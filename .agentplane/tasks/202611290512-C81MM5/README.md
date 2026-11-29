---
id: "202611290512-C81MM5"
title: "Connect Writer native content anchor commands"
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
verify:
  - "Check native anchor mutation, generated menus, selected frame state, Undo and Redo, focused browser and static checks."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T05:12:24.428Z"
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
    at: "2026-11-29T05:12:32.015Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T05:12:32.015Z"
doc_updated_by: "CODER"
description: "Generate the selected-object Anchor popup from pinned resources; resolve paragraph and character attachment through represented browser geometry, migrate inline graphic markers without replacing their formats, and preserve the source fly-anchor format undo contract."
sections:
  Summary: |-
    Connect Writer native content anchor commands

    Generate the selected-object Anchor popup from pinned resources; resolve paragraph and character attachment through represented browser geometry, migrate inline graphic markers without replacing their formats, and preserve the source fly-anchor format undo contract.
  Scope: |-
    - In scope: Generate the selected-object Anchor popup from pinned resources; resolve paragraph and character attachment through represented browser geometry, migrate inline graphic markers without replacing their formats, and preserve the source fly-anchor format undo contract.
    - Out of scope: unrelated refactors not required for "Connect Writer native content anchor commands".
  Plan: |-
    1. Bind the pinned Anchor popup and native checked and protection states.
    2. Resolve the anchor from the original fly position and apply native anchor items including marker migration and orientation defaults. Restore original native attributes and the marker from format history.
    3. Verify real selected-frame and image flows, layout and item ownership with targeted tests and required checks.
  Verify Steps: "Run focused fly anchor, hint ownership, format history, resource, selection and layout tests. Verify actual painted floating and inline graphic transitions, frame paragraph/character state, Undo and Redo in Chromium. Run TypeScript, build, scoped lint, format, dependencies and provenance checks."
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

Connect Writer native content anchor commands

Generate the selected-object Anchor popup from pinned resources; resolve paragraph and character attachment through represented browser geometry, migrate inline graphic markers without replacing their formats, and preserve the source fly-anchor format undo contract.

## Scope

- In scope: Generate the selected-object Anchor popup from pinned resources; resolve paragraph and character attachment through represented browser geometry, migrate inline graphic markers without replacing their formats, and preserve the source fly-anchor format undo contract.
- Out of scope: unrelated refactors not required for "Connect Writer native content anchor commands".

## Plan

1. Bind the pinned Anchor popup and native checked and protection states.
2. Resolve the anchor from the original fly position and apply native anchor items including marker migration and orientation defaults. Restore original native attributes and the marker from format history.
3. Verify real selected-frame and image flows, layout and item ownership with targeted tests and required checks.

## Verify Steps

Run focused fly anchor, hint ownership, format history, resource, selection and layout tests. Verify actual painted floating and inline graphic transitions, frame paragraph/character state, Undo and Redo in Chromium. Run TypeScript, build, scoped lint, format, dependencies and provenance checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
