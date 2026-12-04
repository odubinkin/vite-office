---
id: "202612040947-MAR1MW"
title: "Integrate December 4 Writer and Calc branch updates"
status: "DOING"
priority: "high"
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
doc_updated_at: "2026-12-04T10:14:39.226Z"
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
  Findings: |-
    Published Writer 5c6c36111 and Calc 423789d42 sequentially through HTTPS after GitHub denied SSH public-key authentication. Fetched both published tips into main and merged each without conflicts. Main integration commits are 37ac91648 and b1c7dcad6. Both branches changed Writer module composition; the merged file retains the Writer DOCX session changes and Calc's shared warning preferences. The targeted Writer and Calc suites passed 39 tests in five files.

    The first provenance and registry checks found a missing browser settings module and a stale Calc link-dialog evidence marker. Commit 634a423a6 registers the settings transport and anchors the moved marker to its actual owner. Provenance and both registry checks pass for 3864 runtime modules, with zero registry semantic violations.

    The integrated branches add CALC-1000 through CALC-1064 and WRITER-858 through WRITER-879 to their existing suspected upstream issue journals.

    Formatting, lint, type checking, dependency boundaries, Writer and Calc generated resources, tooling (197), inventory (131 and full coverage), static build smoke, source-tree validation, JSDoc, size reporting, Writer hint IDs, doctor, and policy routing passed. Application Istanbul and the 693-scenario Chromium run are in progress. Logs are under .agentplane/tmp/MAR1MW. Existing task 202612031353-17CMKX changes, browser logs, and Calc output are local user artifacts.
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

Published Writer 5c6c36111 and Calc 423789d42 sequentially through HTTPS after GitHub denied SSH public-key authentication. Fetched both published tips into main and merged each without conflicts. Main integration commits are 37ac91648 and b1c7dcad6. Both branches changed Writer module composition; the merged file retains the Writer DOCX session changes and Calc's shared warning preferences. The targeted Writer and Calc suites passed 39 tests in five files.

The first provenance and registry checks found a missing browser settings module and a stale Calc link-dialog evidence marker. Commit 634a423a6 registers the settings transport and anchors the moved marker to its actual owner. Provenance and both registry checks pass for 3864 runtime modules, with zero registry semantic violations.

The integrated branches add CALC-1000 through CALC-1064 and WRITER-858 through WRITER-879 to their existing suspected upstream issue journals.

Formatting, lint, type checking, dependency boundaries, Writer and Calc generated resources, tooling (197), inventory (131 and full coverage), static build smoke, source-tree validation, JSDoc, size reporting, Writer hint IDs, doctor, and policy routing passed. Application Istanbul and the 693-scenario Chromium run are in progress. Logs are under .agentplane/tmp/MAR1MW. Existing task 202612031353-17CMKX changes, browser logs, and Calc output are local user artifacts.
