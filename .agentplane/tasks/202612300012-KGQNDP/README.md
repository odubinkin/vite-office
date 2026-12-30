---
id: "202612300012-KGQNDP"
title: "Align Writer forward word commands in table cells"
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
  updated_at: "2026-12-30T00:13:15.287Z"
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
    body: "Start: Correct the existing Writer table word commands and verify it against pinned resources."
events:
  -
    type: "status"
    at: "2026-12-30T00:13:15.669Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Writer table word commands and verify it against pinned resources."
doc_version: 3
doc_updated_at: "2026-12-30T00:13:15.669Z"
doc_updated_by: "CODER"
description: "Compare existing forward word navigation, selection and deletion with pinned Writer. Correct confirmed boundary mismatches, verify real edits and undo in Writer tables."
sections:
  Summary: |-
    Align Writer forward word commands in table cells

    Compare existing forward word navigation, selection and deletion with pinned Writer. Correct confirmed boundary mismatches, verify real edits and undo in Writer tables.
  Scope: |-
    - In scope: Compare existing forward word navigation, selection and deletion with pinned Writer. Correct confirmed boundary mismatches, verify real edits and undo in Writer tables.
    - Out of scope: unrelated refactors not required for "Align Writer forward word commands in table cells".
  Plan: "Trace word travel and forward deletion through Writer table edges and whitespace. Preserve completed motion when a cell boundary blocks deletion and clear stale selections at internal boundaries. Test editing, adjacent text and undo."
  Verify Steps: "Compare pinned delete.cxx, wrtsh4.cxx, crsrsh.cxx and eddel.cxx. Run targeted Writer word and native table editing unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer forward word commands in table cells

Compare existing forward word navigation, selection and deletion with pinned Writer. Correct confirmed boundary mismatches, verify real edits and undo in Writer tables.

## Scope

- In scope: Compare existing forward word navigation, selection and deletion with pinned Writer. Correct confirmed boundary mismatches, verify real edits and undo in Writer tables.
- Out of scope: unrelated refactors not required for "Align Writer forward word commands in table cells".

## Plan

Trace word travel and forward deletion through Writer table edges and whitespace. Preserve completed motion when a cell boundary blocks deletion and clear stale selections at internal boundaries. Test editing, adjacent text and undo.

## Verify Steps

Compare pinned delete.cxx, wrtsh4.cxx, crsrsh.cxx and eddel.cxx. Run targeted Writer word and native table editing unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
