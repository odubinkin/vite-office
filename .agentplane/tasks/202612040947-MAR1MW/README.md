---
id: "202612040947-MAR1MW"
title: "Integrate December 4 Writer and Calc branch updates"
status: "DOING"
priority: "high"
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
  updated_at: "2026-12-04T09:47:38.568Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-12-04T09:47:44.034Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T09:47:44.034Z"
doc_updated_by: "CODER"
description: "Publish current Writer and Calc developments, merge and verify both on main, then publish and synchronize the development branches."
sections:
  Summary: "Integrate the current Writer and Calc changes into main, validate the result, and synchronize the three published branch heads."
  Scope: "The three user-named checkouts, authorized GitHub fetches and non-force pushes, branch merges, focused and full test runs, needed repairs, and suspected upstream issue documentation. Preserve unrelated working files and output."
  Plan: "Publish current Writer and Calc heads, fetch and merge both into main, resolve and verify conflicts, run the complete verification suite with failure repair, document suspected upstream defects, publish main, and merge and publish the result on both development branches."
  Verify Steps: |-
    1. Run affected module suites and relevant generated-resource and provenance checks after any conflicting merge.
    2. Run npm run verify, and run full functional, browser and remaining repository checks independently if the chained command stops.
    3. Run ap doctor, node .agentplane/policy/check-routing.mjs and git diff --check.
    4. Confirm each named checkout remains on its branch, all three branch tips match origin, and main is an ancestor of both development branches.
  Verification: "Pending integration and test execution."
  Rollback Plan: "Keep original branch tips and preserve history. Use revert commits for any published correction."
  Findings: "Pending integration and test execution."
id_source: "generated"
---
## Summary

Integrate the current Writer and Calc changes into main, validate the result, and synchronize the three published branch heads.

## Scope

The three user-named checkouts, authorized GitHub fetches and non-force pushes, branch merges, focused and full test runs, needed repairs, and suspected upstream issue documentation. Preserve unrelated working files and output.

## Plan

Publish current Writer and Calc heads, fetch and merge both into main, resolve and verify conflicts, run the complete verification suite with failure repair, document suspected upstream defects, publish main, and merge and publish the result on both development branches.

## Verify Steps

1. Run affected module suites and relevant generated-resource and provenance checks after any conflicting merge.
2. Run npm run verify, and run full functional, browser and remaining repository checks independently if the chained command stops.
3. Run ap doctor, node .agentplane/policy/check-routing.mjs and git diff --check.
4. Confirm each named checkout remains on its branch, all three branch tips match origin, and main is an ancestor of both development branches.

## Verification

Pending integration and test execution.

## Rollback Plan

Keep original branch tips and preserve history. Use revert commits for any published correction.

## Findings

Pending integration and test execution.
