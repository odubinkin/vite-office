---
id: "202701010852-PKEEN5"
title: "Keep Writer toolbar popups accessible above modeless panels"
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
  updated_at: "2027-01-01T08:52:25.375Z"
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
    body: "Start: compare Writer modeless child windows and floating controls, reproduce pointer interception, verify targeted fixes."
events:
  -
    type: "status"
    at: "2027-01-01T08:52:25.738Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer modeless child windows and floating controls, reproduce pointer interception, verify targeted fixes."
doc_version: 3
doc_updated_at: "2027-01-01T08:52:25.738Z"
doc_updated_by: "CODER"
description: "Check active palettes and line spacing over existing Word Count, Fields and Manage Changes panels, align layer ordering with search and preserve compact dialog and modal access. Targeted tests only."
sections:
  Summary: |-
    Keep Writer toolbar popups accessible above modeless panels

    Check active palettes and line spacing over existing Word Count, Fields and Manage Changes panels, align layer ordering with search and preserve compact dialog and modal access. Targeted tests only.
  Scope: |-
    - In scope: Check active palettes and line spacing over existing Word Count, Fields and Manage Changes panels, align layer ordering with search and preserve compact dialog and modal access. Targeted tests only.
    - Out of scope: unrelated refactors not required for "Keep Writer toolbar popups accessible above modeless panels".
  Plan: "Measure open toolbar popup hit targets above Writer modeless document panels. Apply a shared stacking rule limited to these panels and active toolbar menus, preserve modal controls, verify with targeted checks and commit."
  Verify Steps: "Reproduce real pointer interception in Chrome. Run focused Writer modeless layouts, search and popup checks, scoped types, formatting, lint, build and diff checks. Verify each panel stays usable after closing the popup."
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

Keep Writer toolbar popups accessible above modeless panels

Check active palettes and line spacing over existing Word Count, Fields and Manage Changes panels, align layer ordering with search and preserve compact dialog and modal access. Targeted tests only.

## Scope

- In scope: Check active palettes and line spacing over existing Word Count, Fields and Manage Changes panels, align layer ordering with search and preserve compact dialog and modal access. Targeted tests only.
- Out of scope: unrelated refactors not required for "Keep Writer toolbar popups accessible above modeless panels".

## Plan

Measure open toolbar popup hit targets above Writer modeless document panels. Apply a shared stacking rule limited to these panels and active toolbar menus, preserve modal controls, verify with targeted checks and commit.

## Verify Steps

Reproduce real pointer interception in Chrome. Run focused Writer modeless layouts, search and popup checks, scoped types, formatting, lint, build and diff checks. Verify each panel stays usable after closing the popup.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
