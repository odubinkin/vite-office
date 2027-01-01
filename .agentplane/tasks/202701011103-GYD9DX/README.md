---
id: "202701011103-GYD9DX"
title: "Follow stationary Writer caret on blocked character deletion"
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
  updated_at: "2027-01-01T11:03:20.739Z"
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
    body: "Start: Reproduce blocked character deletion after manual scrolling, follow native DelLeft and DelRight action completion, test tracking, selection and history, verify and commit."
events:
  -
    type: "status"
    at: "2027-01-01T11:03:21.100Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce blocked character deletion after manual scrolling, follow native DelLeft and DelRight action completion, test tracking, selection and history, verify and commit."
doc_version: 3
doc_updated_at: "2027-01-01T11:03:21.100Z"
doc_updated_by: "CODER"
description: "Match SwWrtShell DelLeft and DelRight non-idle paragraph boundary actions in editable text and tables, including tracking, while preserving document and undo state."
sections:
  Summary: |-
    Follow stationary Writer caret on blocked character deletion

    Match SwWrtShell DelLeft and DelRight non-idle paragraph boundary actions in editable text and tables, including tracking, while preserving document and undo state.
  Scope: |-
    - In scope: Match SwWrtShell DelLeft and DelRight non-idle paragraph boundary actions in editable text and tables, including tracking, while preserving document and undo state.
    - Out of scope: unrelated refactors not required for "Follow stationary Writer caret on blocked character deletion".
  Plan: "Reproduce blocked character deletion after manual scrolling, follow native DelLeft and DelRight action completion, test tracking, selection and history, verify and commit."
  Verify Steps: "Run targeted Writer Chrome deletion and viewport tests plus table editing and cursor tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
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

Follow stationary Writer caret on blocked character deletion

Match SwWrtShell DelLeft and DelRight non-idle paragraph boundary actions in editable text and tables, including tracking, while preserving document and undo state.

## Scope

- In scope: Match SwWrtShell DelLeft and DelRight non-idle paragraph boundary actions in editable text and tables, including tracking, while preserving document and undo state.
- Out of scope: unrelated refactors not required for "Follow stationary Writer caret on blocked character deletion".

## Plan

Reproduce blocked character deletion after manual scrolling, follow native DelLeft and DelRight action completion, test tracking, selection and history, verify and commit.

## Verify Steps

Run targeted Writer Chrome deletion and viewport tests plus table editing and cursor tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
