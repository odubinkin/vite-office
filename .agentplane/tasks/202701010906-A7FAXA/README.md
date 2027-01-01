---
id: "202701010906-A7FAXA"
title: "Align Writer paragraph travel into a trailing merged table cell"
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
  updated_at: "2027-01-01T09:06:26.931Z"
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
    body: "Start: Reproduce backward travel from body text, compare native cursor rules, align covered box traversal and verify focused cases."
events:
  -
    type: "status"
    at: "2027-01-01T09:06:27.308Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce backward travel from body text, compare native cursor rules, align covered box traversal and verify focused cases."
doc_version: 3
doc_updated_at: "2027-01-01T09:06:27.308Z"
doc_updated_by: "CODER"
description: "Check backward paragraph movement from body text through a covered final box against SwCursor and correct the caret destination."
sections:
  Summary: |-
    Align Writer paragraph travel into a trailing merged table cell

    Check backward paragraph movement from body text through a covered final box against SwCursor and correct the caret destination.
  Scope: |-
    - In scope: Check backward paragraph movement from body text through a covered final box against SwCursor and correct the caret destination.
    - Out of scope: unrelated refactors not required for "Align Writer paragraph travel into a trailing merged table cell".
  Plan: "Reproduce backward travel from body text, compare native cursor rules, align covered box traversal and verify focused cases."
  Verify Steps: "Run focused Writer cursor tests and Chrome table travel cases, build and check changed files with TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer paragraph travel into a trailing merged table cell

Check backward paragraph movement from body text through a covered final box against SwCursor and correct the caret destination.

## Scope

- In scope: Check backward paragraph movement from body text through a covered final box against SwCursor and correct the caret destination.
- Out of scope: unrelated refactors not required for "Align Writer paragraph travel into a trailing merged table cell".

## Plan

Reproduce backward travel from body text, compare native cursor rules, align covered box traversal and verify focused cases.

## Verify Steps

Run focused Writer cursor tests and Chrome table travel cases, build and check changed files with TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
