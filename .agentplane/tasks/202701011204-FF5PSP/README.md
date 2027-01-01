---
id: "202701011204-FF5PSP"
title: "Check Calc grid and input line keyboard ownership at IME boundaries"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T12:05:00.708Z"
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
    body: "Start: Compare Calc keyboard dispatch across IME boundaries with existing native input routing."
events:
  -
    type: "status"
    at: "2027-01-01T12:05:01.085Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Calc keyboard dispatch across IME boundaries with existing native input routing."
doc_version: 3
doc_updated_at: "2027-01-01T12:05:01.085Z"
doc_updated_by: "CODER"
description: "Verify existing Calc cursor, selection and input commands against native input method routing. Fix reproducible key handling discrepancies and cover with targeted checks."
sections:
  Summary: |-
    Check Calc grid and input line keyboard ownership at IME boundaries

    Verify existing Calc cursor, selection and input commands against native input method routing. Fix reproducible key handling discrepancies and cover with targeted checks.
  Scope: "Existing Calc workbench keyboard paths, focused Calc tests, shared VCL browser keyboard predicate extracted from Writer and its import. No command expansion."
  Plan: "Reproduce premature Calc keyboard dispatch at IME boundaries, share the Writer process key predicate in VCL, apply it to affected Calc routing and verify ordinary keyboard behavior resumes."
  Verify Steps: "Compare pinned gridwin.cxx and inputwin.cxx. Run focused Calc workbench tests, Vite build, Chrome checks for Calc and Writer IME routing, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Check Calc grid and input line keyboard ownership at IME boundaries

Verify existing Calc cursor, selection and input commands against native input method routing. Fix reproducible key handling discrepancies and cover with targeted checks.

## Scope

Existing Calc workbench keyboard paths, focused Calc tests, shared VCL browser keyboard predicate extracted from Writer and its import. No command expansion.

## Plan

Reproduce premature Calc keyboard dispatch at IME boundaries, share the Writer process key predicate in VCL, apply it to affected Calc routing and verify ordinary keyboard behavior resumes.

## Verify Steps

Compare pinned gridwin.cxx and inputwin.cxx. Run focused Calc workbench tests, Vite build, Chrome checks for Calc and Writer IME routing, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
