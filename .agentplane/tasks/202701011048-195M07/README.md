---
id: "202701011048-195M07"
title: "Match Calc internal hyperlink address parsing and selection"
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
  updated_at: "2027-01-01T10:48:28.933Z"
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
    body: "Start: Reproduce internal document link mismatches, follow native SID_JUMPTOMARK dispatch with decoding and relative address resolution, preserve marks on cell jumps, verify related navigation and commit."
events:
  -
    type: "status"
    at: "2027-01-01T10:48:29.291Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce internal document link mismatches, follow native SID_JUMPTOMARK dispatch with decoding and relative address resolution, preserve marks on cell jumps, verify related navigation and commit."
doc_version: 3
doc_updated_at: "2027-01-01T10:48:29.291Z"
doc_updated_by: "CODER"
description: "Align existing document hyperlink jumps with SID_JUMPTOMARK URL decoding, address convention fallbacks, relative origin and mark behavior without widening Name Box input or changing external links."
sections:
  Summary: |-
    Match Calc internal hyperlink address parsing and selection

    Align existing document hyperlink jumps with SID_JUMPTOMARK URL decoding, address convention fallbacks, relative origin and mark behavior without widening Name Box input or changing external links.
  Scope: |-
    - In scope: Align existing document hyperlink jumps with SID_JUMPTOMARK URL decoding, address convention fallbacks, relative origin and mark behavior without widening Name Box input or changing external links.
    - Out of scope: unrelated refactors not required for "Match Calc internal hyperlink address parsing and selection".
  Plan: "Reproduce internal document link mismatches, follow native SID_JUMPTOMARK dispatch with decoding and relative address resolution, preserve marks on cell jumps, verify related navigation and commit."
  Verify Steps: "Run targeted Calc hyperlink, Name Box and controller checks in Vitest and Chrome, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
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

Match Calc internal hyperlink address parsing and selection

Align existing document hyperlink jumps with SID_JUMPTOMARK URL decoding, address convention fallbacks, relative origin and mark behavior without widening Name Box input or changing external links.

## Scope

- In scope: Align existing document hyperlink jumps with SID_JUMPTOMARK URL decoding, address convention fallbacks, relative origin and mark behavior without widening Name Box input or changing external links.
- Out of scope: unrelated refactors not required for "Match Calc internal hyperlink address parsing and selection".

## Plan

Reproduce internal document link mismatches, follow native SID_JUMPTOMARK dispatch with decoding and relative address resolution, preserve marks on cell jumps, verify related navigation and commit.

## Verify Steps

Run targeted Calc hyperlink, Name Box and controller checks in Vitest and Chrome, Vite build, scoped TypeScript, ESLint, Prettier and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
