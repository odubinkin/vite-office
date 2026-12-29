---
id: "202612292352-RD0H44"
title: "Align Writer Navigator branch navigation and expansion"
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
  updated_at: "2026-12-29T23:53:03.936Z"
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
    body: "Start: Correct the existing Writer Navigator tree branch handling and verify it against pinned resources."
events:
  -
    type: "status"
    at: "2026-12-29T23:53:04.295Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Writer Navigator tree branch handling and verify it against pinned resources."
doc_version: 3
doc_updated_at: "2026-12-29T23:53:04.295Z"
doc_updated_by: "CODER"
description: "Review existing heading and category expansion, tree selection and left/right traversal against Writer and VCL. Correct confirmed mismatches and verify document focus."
sections:
  Summary: |-
    Align Writer Navigator branch navigation and expansion

    Review existing heading and category expansion, tree selection and left/right traversal against Writer and VCL. Correct confirmed mismatches and verify document focus.
  Scope: |-
    - In scope: Review existing heading and category expansion, tree selection and left/right traversal against Writer and VCL. Correct confirmed mismatches and verify document focus.
    - Out of scope: unrelated refactors not required for "Align Writer Navigator branch navigation and expansion".
  Plan: "Compare existing Navigator expansion with SwContentTree and VCL. Fix arrow travel, keypad branch toggles, selection and focus on collapse. Verify heading root, multiselection and ordinary category behavior."
  Verify Steps: "Compare SwContentTree and SvImpLBox keyboard and collapse handlers. Run targeted Writer Navigator unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer Navigator branch navigation and expansion

Review existing heading and category expansion, tree selection and left/right traversal against Writer and VCL. Correct confirmed mismatches and verify document focus.

## Scope

- In scope: Review existing heading and category expansion, tree selection and left/right traversal against Writer and VCL. Correct confirmed mismatches and verify document focus.
- Out of scope: unrelated refactors not required for "Align Writer Navigator branch navigation and expansion".

## Plan

Compare existing Navigator expansion with SwContentTree and VCL. Fix arrow travel, keypad branch toggles, selection and focus on collapse. Verify heading root, multiselection and ordinary category behavior.

## Verify Steps

Compare SwContentTree and SvImpLBox keyboard and collapse handlers. Run targeted Writer Navigator unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
