---
id: "202612300004-H9BNQ8"
title: "Audit Writer table cursor travel with selections"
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
  updated_at: "2026-12-30T00:06:48.095Z"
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
    body: "Start: Correct the existing Writer table word travel and verify it against pinned resources."
events:
  -
    type: "status"
    at: "2026-12-30T00:06:48.455Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Writer table word travel and verify it against pinned resources."
doc_version: 3
doc_updated_at: "2026-12-30T00:06:48.455Z"
doc_updated_by: "CODER"
description: "Check connected arrow and selection handling for Writer table text against pinned Writer sources. Correct confirmed mismatches, including direction changes and cell boundaries, and cover with targeted tests."
sections:
  Summary: |-
    Audit Writer table cursor travel with selections

    Check connected arrow and selection handling for Writer table text against pinned Writer sources. Correct confirmed mismatches, including direction changes and cell boundaries, and cover with targeted tests.
  Scope: |-
    - In scope: Check connected arrow and selection handling for Writer table text against pinned Writer sources. Correct confirmed mismatches, including direction changes and cell boundaries, and cover with targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Writer table cursor travel with selections".
  Plan: "Trace backward word travel in Writer table selections against PrvWrd_ and GoPrevWordWT. Preserve the no-word result for navigation across cell and paragraph boundaries, keeping deletion independent. Test both Shift selection and plain travel."
  Verify Steps: "Compare pinned wrtsh4.cxx, swcrsr.cxx and break iterator previousWord. Run targeted Writer geometry unit and table navigation Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Writer table cursor travel with selections

Check connected arrow and selection handling for Writer table text against pinned Writer sources. Correct confirmed mismatches, including direction changes and cell boundaries, and cover with targeted tests.

## Scope

- In scope: Check connected arrow and selection handling for Writer table text against pinned Writer sources. Correct confirmed mismatches, including direction changes and cell boundaries, and cover with targeted tests.
- Out of scope: unrelated refactors not required for "Audit Writer table cursor travel with selections".

## Plan

Trace backward word travel in Writer table selections against PrvWrd_ and GoPrevWordWT. Preserve the no-word result for navigation across cell and paragraph boundaries, keeping deletion independent. Test both Shift selection and plain travel.

## Verify Steps

Compare pinned wrtsh4.cxx, swcrsr.cxx and break iterator previousWord. Run targeted Writer geometry unit and table navigation Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
