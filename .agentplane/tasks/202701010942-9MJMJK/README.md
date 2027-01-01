---
id: "202701010942-9MJMJK"
title: "Align modified Escape and navigation keys on docked office toolbars"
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
  updated_at: "2027-01-01T09:42:36.968Z"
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
    body: "Start: Reproduce modified toolbar key differences against pinned VCL ToolBox, handle Escape and single-line navigation consistently, and verify Writer and Calc keyboard focus."
events:
  -
    type: "status"
    at: "2027-01-01T09:42:37.333Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce modified toolbar key differences against pinned VCL ToolBox, handle Escape and single-line navigation consistently, and verify Writer and Calc keyboard focus."
doc_version: 3
doc_updated_at: "2027-01-01T09:42:37.333Z"
doc_updated_by: "CODER"
description: "Keep focus restoration and suppressed browser scrolling consistent with ToolBox::KeyInput for Writer and Calc buttons, preserving popup and editable controls."
sections:
  Summary: |-
    Align modified Escape and navigation keys on docked office toolbars

    Keep focus restoration and suppressed browser scrolling consistent with ToolBox::KeyInput for Writer and Calc buttons, preserving popup and editable controls.
  Scope: |-
    - In scope: Keep focus restoration and suppressed browser scrolling consistent with ToolBox::KeyInput for Writer and Calc buttons, preserving popup and editable controls.
    - Out of scope: unrelated refactors not required for "Align modified Escape and navigation keys on docked office toolbars".
  Plan: "Reproduce modified toolbar key differences against pinned VCL ToolBox, handle Escape and single-line navigation consistently, and verify Writer and Calc keyboard focus."
  Verify Steps: "Check modified Escape restores both document clients, modified arrows and page keys cannot scroll the dock, and normal navigation and popup ownership remain intact. Run focused shared unit and Chrome checks, build and scoped static checks."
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

Align modified Escape and navigation keys on docked office toolbars

Keep focus restoration and suppressed browser scrolling consistent with ToolBox::KeyInput for Writer and Calc buttons, preserving popup and editable controls.

## Scope

- In scope: Keep focus restoration and suppressed browser scrolling consistent with ToolBox::KeyInput for Writer and Calc buttons, preserving popup and editable controls.
- Out of scope: unrelated refactors not required for "Align modified Escape and navigation keys on docked office toolbars".

## Plan

Reproduce modified toolbar key differences against pinned VCL ToolBox, handle Escape and single-line navigation consistently, and verify Writer and Calc keyboard focus.

## Verify Steps

Check modified Escape restores both document clients, modified arrows and page keys cannot scroll the dock, and normal navigation and popup ownership remain intact. Run focused shared unit and Chrome checks, build and scoped static checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
