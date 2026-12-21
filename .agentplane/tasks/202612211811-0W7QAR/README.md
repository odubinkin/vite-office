---
id: "202612211811-0W7QAR"
title: "Review Writer table Select All progression"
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
  updated_at: "2026-12-21T18:11:28.746Z"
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
    body: "Start: inspect Writer table Select All progression and document selection."
events:
  -
    type: "status"
    at: "2026-12-21T18:11:29.106Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table Select All progression and document selection."
doc_version: 3
doc_updated_at: "2026-12-21T18:11:29.106Z"
doc_updated_by: "CODER"
description: "Trace repeated Select All in Writer cells, whole tables and surrounding document text. Correct differences in the already connected selection routes and cover with targeted checks."
sections:
  Summary: |-
    Review Writer table Select All progression

    Trace repeated Select All in Writer cells, whole tables and surrounding document text. Correct differences in the already connected selection routes and cover with targeted checks.
  Scope: |-
    - In scope: Trace repeated Select All in Writer cells, whole tables and surrounding document text. Correct differences in the already connected selection routes and cover with targeted checks.
    - Out of scope: unrelated refactors not required for "Review Writer table Select All progression".
  Plan: "Check Writer table Select All progression and document selection against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwWrtShell SelectAll, table cursor and browser selection handlers. Run targeted Writer table selection unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Review Writer table Select All progression

Trace repeated Select All in Writer cells, whole tables and surrounding document text. Correct differences in the already connected selection routes and cover with targeted checks.

## Scope

- In scope: Trace repeated Select All in Writer cells, whole tables and surrounding document text. Correct differences in the already connected selection routes and cover with targeted checks.
- Out of scope: unrelated refactors not required for "Review Writer table Select All progression".

## Plan

Check Writer table Select All progression and document selection against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwWrtShell SelectAll, table cursor and browser selection handlers. Run targeted Writer table selection unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
