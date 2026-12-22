---
id: "202612220728-WG77EN"
title: "Match Writer character formatting inside words"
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
  updated_at: "2026-12-22T07:28:12.228Z"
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
    body: "Start: compare Writer character commands at word boundaries with pinned implementation."
events:
  -
    type: "status"
    at: "2026-12-22T07:28:12.590Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer character commands at word boundaries with pinned implementation."
doc_version: 3
doc_updated_at: "2026-12-22T07:28:12.590Z"
doc_updated_by: "CODER"
description: "Audit the existing Writer character commands at collapsed word positions in text and tables against upstream, including undo and pending input."
sections:
  Summary: |-
    Match Writer character formatting inside words

    Audit the existing Writer character commands at collapsed word positions in text and tables against upstream, including undo and pending input.
  Scope: |-
    - In scope: Audit the existing Writer character commands at collapsed word positions in text and tables against upstream, including undo and pending input.
    - Out of scope: unrelated refactors not required for "Match Writer character formatting inside words".
  Plan: "Compare character formatting on collapsed words with pinned Writer. Correct confirmed differences in existing commands, preserve cursor, history, edge typing and explicit ranges. Exclude dialog and file changes."
  Verify Steps: "Trace native word boundary handling and command routing. Run targeted character, word and history tests, Chrome body and table checks, scoped lint, types and whitespace."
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

Match Writer character formatting inside words

Audit the existing Writer character commands at collapsed word positions in text and tables against upstream, including undo and pending input.

## Scope

- In scope: Audit the existing Writer character commands at collapsed word positions in text and tables against upstream, including undo and pending input.
- Out of scope: unrelated refactors not required for "Match Writer character formatting inside words".

## Plan

Compare character formatting on collapsed words with pinned Writer. Correct confirmed differences in existing commands, preserve cursor, history, edge typing and explicit ranges. Exclude dialog and file changes.

## Verify Steps

Trace native word boundary handling and command routing. Run targeted character, word and history tests, Chrome body and table checks, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
