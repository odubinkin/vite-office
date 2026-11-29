---
id: "202611291100-1GFV95"
title: "Connect named Writer character style editing to the Styles sidebar"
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
  updated_at: "2026-11-29T11:00:56.313Z"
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
    at: "2026-11-29T11:01:06.774Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T11:01:06.774Z"
doc_updated_by: "CODER"
description: "Bind the native EditStyle character-family request to the original style owner and existing character tab pages. Expose General name and inheritance, cumulative Apply, ordinary Reset and Reset to Parent with independent drafts, and verify propagation, cancellation and native history behavior."
sections:
  Summary: |-
    Connect named Writer character style editing to the Styles sidebar

    Bind the native EditStyle character-family request to the original style owner and existing character tab pages. Expose General name and inheritance, cumulative Apply, ordinary Reset and Reset to Parent with independent drafts, and verify propagation, cancellation and native history behavior.
  Scope: |-
    - In scope: Bind the native EditStyle character-family request to the original style owner and existing character tab pages. Expose General name and inheritance, cumulative Apply, ordinary Reset and Reset to Parent with independent drafts, and verify propagation, cancellation and native history behavior.
    - Out of scope: unrelated refactors not required for "Connect named Writer character style editing to the Styles sidebar".
  Plan: "Trace native Char-family EditStyle and Sfx Manage Styles page, style owner parent/name changes and tab output/reset. Extend the existing native character dialog with the template mode, independent draft and Apply/reset exchanges. Route changes through actual character style ownership and original format undo, preserve the direct-format Character dialog, and verify source-backed UI and identity behavior."
  Verify Steps: "Run focused Writer native character owner, undo and dialog tests. Build the office workspace and verify named character style tab exchange, reparenting, Apply, Reset to Parent, cancellation and use by existing text in Chromium. Verify touched source and registry checks."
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

Connect named Writer character style editing to the Styles sidebar

Bind the native EditStyle character-family request to the original style owner and existing character tab pages. Expose General name and inheritance, cumulative Apply, ordinary Reset and Reset to Parent with independent drafts, and verify propagation, cancellation and native history behavior.

## Scope

- In scope: Bind the native EditStyle character-family request to the original style owner and existing character tab pages. Expose General name and inheritance, cumulative Apply, ordinary Reset and Reset to Parent with independent drafts, and verify propagation, cancellation and native history behavior.
- Out of scope: unrelated refactors not required for "Connect named Writer character style editing to the Styles sidebar".

## Plan

Trace native Char-family EditStyle and Sfx Manage Styles page, style owner parent/name changes and tab output/reset. Extend the existing native character dialog with the template mode, independent draft and Apply/reset exchanges. Route changes through actual character style ownership and original format undo, preserve the direct-format Character dialog, and verify source-backed UI and identity behavior.

## Verify Steps

Run focused Writer native character owner, undo and dialog tests. Build the office workspace and verify named character style tab exchange, reparenting, Apply, Reset to Parent, cancellation and use by existing text in Chromium. Verify touched source and registry checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
