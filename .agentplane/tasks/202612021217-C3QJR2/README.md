---
id: "202612021217-C3QJR2"
title: "Connect Calc paste preferences and source range overlay"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612021204-ESN8PW"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T12:17:50.025Z"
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
    body: "Start: connect native paste preferences and copy source view state."
events:
  -
    type: "status"
    at: "2026-12-02T12:17:50.420Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native paste preferences and copy source view state."
doc_version: 3
doc_updated_at: "2026-12-02T12:17:50.420Z"
doc_updated_by: "CODER"
description: "Connect native ReplaceCellsWarning and EnterPasteMode in the represented General page. Share warning state across paste and text import, including the warning dialog checkbox. Port Calc paste flags, Enter/Escape lifecycle, and the clipped per-pane source border through the existing clipboard transfer and browser capabilities. Preserve current file and export workflows."
sections:
  Summary: |-
    Connect Calc paste preferences and source range overlay

    Connect native ReplaceCellsWarning and EnterPasteMode in the represented General page. Share warning state across paste and text import, including the warning dialog checkbox. Port Calc paste flags, Enter/Escape lifecycle, and the clipped per-pane source border through the existing clipboard transfer and browser capabilities. Preserve current file and export workflows.
  Scope: |-
    - In scope: Connect native ReplaceCellsWarning and EnterPasteMode in the represented General page. Share warning state across paste and text import, including the warning dialog checkbox. Port Calc paste flags, Enter/Escape lifecycle, and the clipped per-pane source border through the existing clipboard transfer and browser capabilities. Preserve current file and export workflows.
    - Out of scope: unrelated refactors not required for "Connect Calc paste preferences and source range overlay".
  Plan: "Use the original Input profile item IDs and view-level paste Mode/Border flags, and project active copy ranges reusing split pane geometry. Connect the overwrite warning to the shared profile and handle Enter and Escape in the worksheet grid. Reuse clipboard transfer and dialog owners and handle browser invalidation without clearing a newer clipboard. Verify source-backed behavior and record suspicious pinned cases where applicable."
  Verify Steps: "Run focused Calc General options, clipboard copy/cut/owned paste including formatting, text import and warning, split/freeze, and input tests with one worker. Check typed settings and persistence, scoped source border, Enter precedence and clipboard clearing after successful or declined paste, Escape and editor cleanup, stale async copy safety, and warning behavior on Yes/No. Run office typecheck, scoped lint, formatting, JSDoc, pinned provenance and Calc parity/resources, size, dependency and routing gates."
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

Connect Calc paste preferences and source range overlay

Connect native ReplaceCellsWarning and EnterPasteMode in the represented General page. Share warning state across paste and text import, including the warning dialog checkbox. Port Calc paste flags, Enter/Escape lifecycle, and the clipped per-pane source border through the existing clipboard transfer and browser capabilities. Preserve current file and export workflows.

## Scope

- In scope: Connect native ReplaceCellsWarning and EnterPasteMode in the represented General page. Share warning state across paste and text import, including the warning dialog checkbox. Port Calc paste flags, Enter/Escape lifecycle, and the clipped per-pane source border through the existing clipboard transfer and browser capabilities. Preserve current file and export workflows.
- Out of scope: unrelated refactors not required for "Connect Calc paste preferences and source range overlay".

## Plan

Use the original Input profile item IDs and view-level paste Mode/Border flags, and project active copy ranges reusing split pane geometry. Connect the overwrite warning to the shared profile and handle Enter and Escape in the worksheet grid. Reuse clipboard transfer and dialog owners and handle browser invalidation without clearing a newer clipboard. Verify source-backed behavior and record suspicious pinned cases where applicable.

## Verify Steps

Run focused Calc General options, clipboard copy/cut/owned paste including formatting, text import and warning, split/freeze, and input tests with one worker. Check typed settings and persistence, scoped source border, Enter precedence and clipboard clearing after successful or declined paste, Escape and editor cleanup, stale async copy safety, and warning behavior on Yes/No. Run office typecheck, scoped lint, formatting, JSDoc, pinned provenance and Calc parity/resources, size, dependency and routing gates.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
