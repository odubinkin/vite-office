---
id: "202701011059-D40ZNC"
title: "Reveal Writer caret after word deletion stops at table boundaries"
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
  updated_at: "2027-01-01T10:59:31.277Z"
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
    body: "Start: Reproduce blocked word deletion after passive scrolling, match SwActContext and EndAction cursor behavior, preserve boundary early returns and undo state, verify and commit."
events:
  -
    type: "status"
    at: "2027-01-01T10:59:31.639Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce blocked word deletion after passive scrolling, match SwActContext and EndAction cursor behavior, preserve boundary early returns and undo state, verify and commit."
doc_version: 3
doc_updated_at: "2027-01-01T10:59:31.639Z"
doc_updated_by: "CODER"
description: "Match the non-idle Writer cursor update for word deletion blocked between cells while preserving text, history and true document-boundary early returns."
sections:
  Summary: |-
    Reveal Writer caret after word deletion stops at table boundaries

    Match the non-idle Writer cursor update for word deletion blocked between cells while preserving text, history and true document-boundary early returns.
  Scope: |-
    - In scope: Match the non-idle Writer cursor update for word deletion blocked between cells while preserving text, history and true document-boundary early returns.
    - Out of scope: unrelated refactors not required for "Reveal Writer caret after word deletion stops at table boundaries".
  Plan: "Reproduce blocked word deletion after passive scrolling, match SwActContext and EndAction cursor behavior, preserve boundary early returns and undo state, verify and commit."
  Verify Steps: "Run targeted Chrome Writer word deletion and viewport tests, Writer table editing and cursor unit tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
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

Reveal Writer caret after word deletion stops at table boundaries

Match the non-idle Writer cursor update for word deletion blocked between cells while preserving text, history and true document-boundary early returns.

## Scope

- In scope: Match the non-idle Writer cursor update for word deletion blocked between cells while preserving text, history and true document-boundary early returns.
- Out of scope: unrelated refactors not required for "Reveal Writer caret after word deletion stops at table boundaries".

## Plan

Reproduce blocked word deletion after passive scrolling, match SwActContext and EndAction cursor behavior, preserve boundary early returns and undo state, verify and commit.

## Verify Steps

Run targeted Chrome Writer word deletion and viewport tests, Writer table editing and cursor unit tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
