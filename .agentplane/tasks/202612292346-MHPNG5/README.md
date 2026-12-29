---
id: "202612292346-MHPNG5"
title: "Align Writer Navigator keyboard travel and local scrolling"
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
  updated_at: "2026-12-29T23:46:53.372Z"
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
    body: "Start: Correct the existing Writer Navigator tree navigation and verify it against pinned resources."
events:
  -
    type: "status"
    at: "2026-12-29T23:46:53.731Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Writer Navigator tree navigation and verify it against pinned resources."
doc_version: 3
doc_updated_at: "2026-12-29T23:46:53.731Z"
doc_updated_by: "CODER"
description: "Audit existing Writer Navigator document tree keyboard selection, focus and scrolling against pinned SwContentTree and VCL. Correct verified discrepancies without adding actions."
sections:
  Summary: |-
    Align Writer Navigator keyboard travel and local scrolling

    Audit existing Writer Navigator document tree keyboard selection, focus and scrolling against pinned SwContentTree and VCL. Correct verified discrepancies without adding actions.
  Scope: |-
    - In scope: Audit existing Writer Navigator document tree keyboard selection, focus and scrolling against pinned SwContentTree and VCL. Correct verified discrepancies without adding actions.
    - Out of scope: unrelated refactors not required for "Align Writer Navigator keyboard travel and local scrolling".
  Plan: "Compare SwContentTree and VCL page navigation, row selection and reveal with the existing Writer Navigator tree. Restore keyboard travel and constrain scrolling to the tree. Test tree selection, viewport bounds and document scroll."
  Verify Steps: "Compare SwContentTree and pinned SvImpLBox keyboard handling. Run targeted Writer Navigator unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer Navigator keyboard travel and local scrolling

Audit existing Writer Navigator document tree keyboard selection, focus and scrolling against pinned SwContentTree and VCL. Correct verified discrepancies without adding actions.

## Scope

- In scope: Audit existing Writer Navigator document tree keyboard selection, focus and scrolling against pinned SwContentTree and VCL. Correct verified discrepancies without adding actions.
- Out of scope: unrelated refactors not required for "Align Writer Navigator keyboard travel and local scrolling".

## Plan

Compare SwContentTree and VCL page navigation, row selection and reveal with the existing Writer Navigator tree. Restore keyboard travel and constrain scrolling to the tree. Test tree selection, viewport bounds and document scroll.

## Verify Steps

Compare SwContentTree and pinned SvImpLBox keyboard handling. Run targeted Writer Navigator unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
