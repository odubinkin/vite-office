---
id: "202612300429-Y26A35"
title: "Align Writer row pagination command viewport behavior"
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
  updated_at: "2026-12-30T04:30:00.052Z"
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
    body: "Start: Check Writer row pagination changes and history on later pages."
events:
  -
    type: "status"
    at: "2026-12-30T04:30:00.434Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer row pagination changes and history on later pages."
doc_version: 3
doc_updated_at: "2026-12-30T04:30:00.434Z"
doc_updated_by: "CODER"
description: "Compare connected row split and repeating heading commands with pinned Writer and correct confirmed cursor reveal differences including history."
sections:
  Summary: |-
    Align Writer row pagination command viewport behavior

    Compare connected row split and repeating heading commands with pinned Writer and correct confirmed cursor reveal differences including history.
  Scope: |-
    - In scope: Compare connected row split and repeating heading commands with pinned Writer and correct confirmed cursor reveal differences including history.
    - Out of scope: unrelated refactors not required for "Align Writer row pagination command viewport behavior".
  Plan: "Compare row split and repeating header command paths with upstream. Reproduce viewport mismatches and correct command and history behavior."
  Verify Steps: "Compare pinned Writer sources. Run targeted Writer table pagination tests and Chrome pagination scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer row pagination command viewport behavior

Compare connected row split and repeating heading commands with pinned Writer and correct confirmed cursor reveal differences including history.

## Scope

- In scope: Compare connected row split and repeating heading commands with pinned Writer and correct confirmed cursor reveal differences including history.
- Out of scope: unrelated refactors not required for "Align Writer row pagination command viewport behavior".

## Plan

Compare row split and repeating header command paths with upstream. Reproduce viewport mismatches and correct command and history behavior.

## Verify Steps

Compare pinned Writer sources. Run targeted Writer table pagination tests and Chrome pagination scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
