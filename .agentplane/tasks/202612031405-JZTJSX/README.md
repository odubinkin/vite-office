---
id: "202612031405-JZTJSX"
title: "Integrate December 3 Writer and Calc branch updates"
status: "DOING"
priority: "high"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify:
  - "ap doctor"
  - "node .agentplane/policy/check-routing.mjs"
  - "npm run verify"
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T14:05:28.226Z"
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
    at: "2026-12-03T14:05:37.075Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-03T14:05:37.075Z"
doc_updated_by: "CODER"
description: "Execute the user's ten-step synchronization across the main, writer and calc checkouts, including authorized fetches and pushes, merge conflict resolution, focused checks, the full verifier and necessary repairs, and notes on any suspected LibreOffice upstream defects."
sections:
  Summary: "Integrate the current Writer and Calc branch changes into main and synchronize all three published branches."
  Scope: "The three user-named checkouts, authorized GitHub fetches and non-force pushes, merge conflict resolution, repairs identified by verification, and documentation of any suspected upstream Calc or Writer defects. Preserve existing unrelated local changes and output."
  Plan: "Execute the user's ten-step integration and synchronization plan for the current three branch heads, including focused and full verification, repairs and upstream findings documentation as warranted."
  Verify Steps: |-
    1. Run focused source, browser or registry checks for the resolved conflicts, as appropriate.
    2. Run npm run verify on integrated main. If the chain stops early, exercise the later suites independently to surface all failures. Preserve existing coverage requirements.
    3. Run ap doctor, node .agentplane/policy/check-routing.mjs and git diff --check.
    4. Confirm the checkout names, origin tip equality, ancestry of published main in writer and calc, and preservation of pre-existing local files.
  Verification: "Pending."
  Rollback Plan: "Record the original tips. Preserve both branch histories with non-force pushes. Use revert commits for any approved correction to an already published branch."
  Findings: "Pending integration."
id_source: "generated"
---
## Summary

Integrate the current Writer and Calc branch changes into main and synchronize all three published branches.

## Scope

The three user-named checkouts, authorized GitHub fetches and non-force pushes, merge conflict resolution, repairs identified by verification, and documentation of any suspected upstream Calc or Writer defects. Preserve existing unrelated local changes and output.

## Plan

Execute the user's ten-step integration and synchronization plan for the current three branch heads, including focused and full verification, repairs and upstream findings documentation as warranted.

## Verify Steps

1. Run focused source, browser or registry checks for the resolved conflicts, as appropriate.
2. Run npm run verify on integrated main. If the chain stops early, exercise the later suites independently to surface all failures. Preserve existing coverage requirements.
3. Run ap doctor, node .agentplane/policy/check-routing.mjs and git diff --check.
4. Confirm the checkout names, origin tip equality, ancestry of published main in writer and calc, and preservation of pre-existing local files.

## Verification

Pending.

## Rollback Plan

Record the original tips. Preserve both branch histories with non-force pushes. Use revert commits for any approved correction to an already published branch.

## Findings

Pending integration.
