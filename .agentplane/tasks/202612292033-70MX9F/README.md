---
id: "202612292033-70MX9F"
title: "Align Writer toolbar table picker with native travel and insertion"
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
  updated_at: "2026-12-29T20:33:49.727Z"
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
    body: "Start: Reproduce missing size preview or editor input on picker navigation. Correct placement and focus for existing quick insertion controls. Cover keyboard and pointer behavior without adding commands."
events:
  -
    type: "status"
    at: "2026-12-29T20:33:50.087Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce missing size preview or editor input on picker navigation. Correct placement and focus for existing quick insertion controls. Cover keyboard and pointer behavior without adding commands."
doc_version: 3
doc_updated_at: "2026-12-29T20:33:50.087Z"
doc_updated_by: "CODER"
description: "Compare existing Writer table picker with pinned LibreOffice. Correct keyboard and pointer selection, focus and placement gaps with targeted regression coverage."
sections:
  Summary: |-
    Align Writer toolbar table picker with native travel and insertion

    Compare existing Writer table picker with pinned LibreOffice. Correct keyboard and pointer selection, focus and placement gaps with targeted regression coverage.
  Scope: |-
    - In scope: Compare existing Writer table picker with pinned LibreOffice. Correct keyboard and pointer selection, focus and placement gaps with targeted regression coverage.
    - Out of scope: unrelated refactors not required for "Align Writer toolbar table picker with native travel and insertion".
  Plan: "Reproduce missing size preview or editor input on picker navigation. Correct placement and focus for existing quick insertion controls. Cover keyboard and pointer behavior without adding commands."
  Verify Steps: "Compare pinned layctrl.cxx. Run targeted Writer quick controls and Chrome table picker checks with short viewport and keyboard or mouse insertion, build, scoped TS diagnostics, ESLint, Prettier and git diff --check."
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

Align Writer toolbar table picker with native travel and insertion

Compare existing Writer table picker with pinned LibreOffice. Correct keyboard and pointer selection, focus and placement gaps with targeted regression coverage.

## Scope

- In scope: Compare existing Writer table picker with pinned LibreOffice. Correct keyboard and pointer selection, focus and placement gaps with targeted regression coverage.
- Out of scope: unrelated refactors not required for "Align Writer toolbar table picker with native travel and insertion".

## Plan

Reproduce missing size preview or editor input on picker navigation. Correct placement and focus for existing quick insertion controls. Cover keyboard and pointer behavior without adding commands.

## Verify Steps

Compare pinned layctrl.cxx. Run targeted Writer quick controls and Chrome table picker checks with short viewport and keyboard or mouse insertion, build, scoped TS diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
