---
id: "202612300148-QRZRDM"
title: "Audit Writer viewport stability after edits on later pages"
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
  updated_at: "2026-12-30T01:48:34.743Z"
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
    body: "Start: Audit Writer edit and focus restoration on later pages."
events:
  -
    type: "status"
    at: "2026-12-30T01:48:35.105Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit Writer edit and focus restoration on later pages."
doc_version: 3
doc_updated_at: "2026-12-30T01:48:35.105Z"
doc_updated_by: "CODER"
description: "Compare connected Writer editor focus, scrolling and caret restoration on multi-page edits with pinned Writer, fix confirmed jumps and add regression coverage."
sections:
  Summary: |-
    Audit Writer viewport stability after edits on later pages

    Compare connected Writer editor focus, scrolling and caret restoration on multi-page edits with pinned Writer, fix confirmed jumps and add regression coverage.
  Scope: |-
    - In scope: Compare connected Writer editor focus, scrolling and caret restoration on multi-page edits with pinned Writer, fix confirmed jumps and add regression coverage.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport stability after edits on later pages".
  Plan: "Inspect Writer focus restoration paths and upstream cursor visibility. Exercise edits and dialog returns on later pages, fix verified scroll jumps and preserve intentional cursor moves."
  Verify Steps: "Compare pinned Writer sources. Run targeted Writer unit tests and multi-page Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Writer viewport stability after edits on later pages

Compare connected Writer editor focus, scrolling and caret restoration on multi-page edits with pinned Writer, fix confirmed jumps and add regression coverage.

## Scope

- In scope: Compare connected Writer editor focus, scrolling and caret restoration on multi-page edits with pinned Writer, fix confirmed jumps and add regression coverage.
- Out of scope: unrelated refactors not required for "Audit Writer viewport stability after edits on later pages".

## Plan

Inspect Writer focus restoration paths and upstream cursor visibility. Exercise edits and dialog returns on later pages, fix verified scroll jumps and preserve intentional cursor moves.

## Verify Steps

Compare pinned Writer sources. Run targeted Writer unit tests and multi-page Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
