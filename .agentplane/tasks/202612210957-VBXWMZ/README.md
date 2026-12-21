---
id: "202612210957-VBXWMZ"
title: "Reveal the active Writer Find match on distant pages"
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
  updated_at: "2026-12-21T09:57:55.328Z"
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
    body: "Start: trace native search scrolling and verify visibility across Writer pages."
events:
  -
    type: "status"
    at: "2026-12-21T09:57:55.695Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace native search scrolling and verify visibility across Writer pages."
doc_version: 3
doc_updated_at: "2026-12-21T09:57:55.695Z"
doc_updated_by: "CODER"
description: "Test existing Find toolbar keyboard and button navigation across page boundaries, correct result visibility while preserving focus, and verify scrolling and cleanup."
sections:
  Summary: |-
    Reveal the active Writer Find match on distant pages

    Test existing Find toolbar keyboard and button navigation across page boundaries, correct result visibility while preserving focus, and verify scrolling and cleanup.
  Scope: |-
    - In scope: Test existing Find toolbar keyboard and button navigation across page boundaries, correct result visibility while preserving focus, and verify scrolling and cleanup.
    - Out of scope: unrelated refactors not required for "Reveal the active Writer Find match on distant pages".
  Plan: "Trace native search cursor reveal, drive real multipage worksheet-free Writer searches, correct viewport targeting and validate the existing controls."
  Verify Steps: "Inspect native search cursor scrolling. Run targeted Chrome Writer Find and viewport tests, scoped ESLint, office types and diff checks."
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

Reveal the active Writer Find match on distant pages

Test existing Find toolbar keyboard and button navigation across page boundaries, correct result visibility while preserving focus, and verify scrolling and cleanup.

## Scope

- In scope: Test existing Find toolbar keyboard and button navigation across page boundaries, correct result visibility while preserving focus, and verify scrolling and cleanup.
- Out of scope: unrelated refactors not required for "Reveal the active Writer Find match on distant pages".

## Plan

Trace native search cursor reveal, drive real multipage worksheet-free Writer searches, correct viewport targeting and validate the existing controls.

## Verify Steps

Inspect native search cursor scrolling. Run targeted Chrome Writer Find and viewport tests, scoped ESLint, office types and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
