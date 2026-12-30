---
id: "202612300030-4EZ1Z7"
title: "Audit Calc single-line cell edit navigation and reveal"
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
  updated_at: "2026-12-30T00:30:22.021Z"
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
    body: "Start: Correct the existing Calc single-line editor and verify it against pinned resources."
events:
  -
    type: "status"
    at: "2026-12-30T00:30:22.382Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Calc single-line editor and verify it against pinned resources."
doc_version: 3
doc_updated_at: "2026-12-30T00:30:22.382Z"
doc_updated_by: "CODER"
description: "Check active plain cell edit travel and selection visibility against EditEngine ShowCursor. Fix observed discrepancies without changing worksheet scroll or adding commands. Test actual keyboard editing in Chrome."
sections:
  Summary: |-
    Audit Calc single-line cell edit navigation and reveal

    Check active plain cell edit travel and selection visibility against EditEngine ShowCursor. Fix observed discrepancies without changing worksheet scroll or adding commands. Test actual keyboard editing in Chrome.
  Scope: |-
    - In scope: Check active plain cell edit travel and selection visibility against EditEngine ShowCursor. Fix observed discrepancies without changing worksheet scroll or adding commands. Test actual keyboard editing in Chrome.
    - Out of scope: unrelated refactors not required for "Audit Calc single-line cell edit navigation and reveal".
  Plan: "Test single-line Calc F2, Home, End and word movement across overflowing LTR and RTL input. Compare visibility with EditEngine and fix confirmed differences. Verify selection direction, edits and sheet stability."
  Verify Steps: "Compare pinned ImpEditView ShowCursor and ImplGetCursorRectAndMaybeScroll. Run targeted Calc input unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Calc single-line cell edit navigation and reveal

Check active plain cell edit travel and selection visibility against EditEngine ShowCursor. Fix observed discrepancies without changing worksheet scroll or adding commands. Test actual keyboard editing in Chrome.

## Scope

- In scope: Check active plain cell edit travel and selection visibility against EditEngine ShowCursor. Fix observed discrepancies without changing worksheet scroll or adding commands. Test actual keyboard editing in Chrome.
- Out of scope: unrelated refactors not required for "Audit Calc single-line cell edit navigation and reveal".

## Plan

Test single-line Calc F2, Home, End and word movement across overflowing LTR and RTL input. Compare visibility with EditEngine and fix confirmed differences. Verify selection direction, edits and sheet stability.

## Verify Steps

Compare pinned ImpEditView ShowCursor and ImplGetCursorRectAndMaybeScroll. Run targeted Calc input unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
