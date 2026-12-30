---
id: "202612300911-ZXHQXS"
title: "Audit Writer dialog focus and scroll during document changes"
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
  updated_at: "2026-12-30T09:12:05.846Z"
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
    body: "Start: Check Writer dialog focus and viewport handling."
events:
  -
    type: "status"
    at: "2026-12-30T09:12:06.211Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer dialog focus and viewport handling."
doc_version: 3
doc_updated_at: "2026-12-30T09:12:06.211Z"
doc_updated_by: "CODER"
description: "Trace existing Writer dialogs and document focus in long documents. Correct confirmed upstream mismatches when returning to the editor or applying edits and verify with targeted tests."
sections:
  Summary: |-
    Audit Writer dialog focus and scroll during document changes

    Trace existing Writer dialogs and document focus in long documents. Correct confirmed upstream mismatches when returning to the editor or applying edits and verify with targeted tests.
  Scope: |-
    - In scope: Trace existing Writer dialogs and document focus in long documents. Correct confirmed upstream mismatches when returning to the editor or applying edits and verify with targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Writer dialog focus and scroll during document changes".
  Plan: "Compare Writer document focus and viewport handling around dialogs with upstream. Reproduce and correct return and caret travel on long documents."
  Verify Steps: "Compare pinned Writer sources. Run targeted Chrome dialog and viewport scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Writer dialog focus and scroll during document changes

Trace existing Writer dialogs and document focus in long documents. Correct confirmed upstream mismatches when returning to the editor or applying edits and verify with targeted tests.

## Scope

- In scope: Trace existing Writer dialogs and document focus in long documents. Correct confirmed upstream mismatches when returning to the editor or applying edits and verify with targeted tests.
- Out of scope: unrelated refactors not required for "Audit Writer dialog focus and scroll during document changes".

## Plan

Compare Writer document focus and viewport handling around dialogs with upstream. Reproduce and correct return and caret travel on long documents.

## Verify Steps

Compare pinned Writer sources. Run targeted Chrome dialog and viewport scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
