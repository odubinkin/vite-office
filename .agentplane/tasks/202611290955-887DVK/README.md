---
id: "202611290955-887DVK"
title: "Connect named Writer style editors to the Styles sidebar"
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
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T09:55:49.366Z"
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
    at: "2026-11-29T09:55:55.630Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T09:55:55.630Z"
doc_updated_by: "CODER"
description: "Expose native EditStyle requests from the sidebar for represented list and page templates, reuse their existing dialog and undo paths, and support the named page style follow selector in General."
sections:
  Summary: |-
    Connect named Writer style editors to the Styles sidebar

    Expose native EditStyle requests from the sidebar for represented list and page templates, reuse their existing dialog and undo paths, and support the named page style follow selector in General.
  Scope: |-
    - In scope: Expose native EditStyle requests from the sidebar for represented list and page templates, reuse their existing dialog and undo paths, and support the named page style follow selector in General.
    - Out of scope: unrelated refactors not required for "Connect named Writer style editors to the Styles sidebar".
  Plan: |-
    1. Bind the original EditStyle parameter and family slots, with native read-only admission and asynchronous page/list selection.
    2. Reuse the existing native item exchanges in the sidebar and modal presenter, generalize the page editor target, and exchange the next page style with geometry in one undo.
    3. Wire the original context action, focus/keyboard behavior and cancellation; verify focused native and browser tests.
  Verify Steps: |-
    1. Run targeted Writer tests for EditStyle request arguments, owned style and cancellation behavior, existing Page and List dialogs, and native undo for changes to the following page style.
    2. Build the office workspace and run Chromium scenarios opening the original sidebar context menu by pointer and keyboard, editing a named page template without applying it, and applying changes to a list template used in the document.
    3. Check regenerated Writer resources, source provenance, boundaries, file size, touched lint and formatting, and clean final status.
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

Connect named Writer style editors to the Styles sidebar

Expose native EditStyle requests from the sidebar for represented list and page templates, reuse their existing dialog and undo paths, and support the named page style follow selector in General.

## Scope

- In scope: Expose native EditStyle requests from the sidebar for represented list and page templates, reuse their existing dialog and undo paths, and support the named page style follow selector in General.
- Out of scope: unrelated refactors not required for "Connect named Writer style editors to the Styles sidebar".

## Plan

1. Bind the original EditStyle parameter and family slots, with native read-only admission and asynchronous page/list selection.
2. Reuse the existing native item exchanges in the sidebar and modal presenter, generalize the page editor target, and exchange the next page style with geometry in one undo.
3. Wire the original context action, focus/keyboard behavior and cancellation; verify focused native and browser tests.

## Verify Steps

1. Run targeted Writer tests for EditStyle request arguments, owned style and cancellation behavior, existing Page and List dialogs, and native undo for changes to the following page style.
2. Build the office workspace and run Chromium scenarios opening the original sidebar context menu by pointer and keyboard, editing a named page template without applying it, and applying changes to a list template used in the document.
3. Check regenerated Writer resources, source provenance, boundaries, file size, touched lint and formatting, and clean final status.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
