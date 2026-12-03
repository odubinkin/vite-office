---
id: "202612031405-JZTJSX"
title: "Integrate December 3 Writer and Calc branch updates"
status: "DOING"
priority: "high"
owner: "CODER"
revision: 10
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
  updated_at: "2026-12-03T14:50:55.337Z"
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
doc_updated_at: "2026-12-03T14:50:53.549Z"
doc_updated_by: "CODER"
description: "Execute the user's ten-step synchronization across the main, writer and calc checkouts, including authorized fetches and pushes, merge conflict resolution, focused checks, the full verifier and necessary repairs, and notes on any suspected LibreOffice upstream defects."
sections:
  Summary: "Integrate the current Writer and Calc branch changes into main and synchronize all three published branches."
  Scope: "The three user-named checkouts, authorized GitHub fetches and non-force pushes, merge conflict resolution, repairs identified by verification, and documentation of any suspected upstream Calc or Writer defects. Preserve existing unrelated local changes and output."
  Plan: "Integrate the current three branch heads, repair conflicts and verification failures, and validate the full integrated result. Under the user's explicit December 3 decision, publish and reverse merge if verification passes or if the only remaining failure is the unchanged global application coverage threshold."
  Verify Steps: |-
    1. Run focused source, browser or registry checks for the resolved conflicts, as appropriate.
    2. Run npm run verify on integrated main and exercise later suites independently if the chain stops. Verify all test assertions and checks. Preserve every coverage requirement. On December 3 the user authorized publication and reverse synchronization if only the global application coverage threshold remains unmet.
    3. Run ap doctor, node .agentplane/policy/check-routing.mjs and git diff --check.
    4. Confirm the checkout names, origin tip equality, ancestry of published main in writer and calc, and preservation of pre-existing local files.
  Verification: "Pending."
  Rollback Plan: "Record the original tips. Preserve both branch histories with non-force pushes. Use revert commits for any approved correction to an already published branch."
  Findings: |-
    Pending integration.

    - Observation: Writer ac33964c6 and Calc 0a6b0a4ea were published using sequential HTTPS pushes after SSH authentication and simultaneous pack writes failed. Main fetched both tips from origin and merged both with the existing local startup restoration change.
      Impact: Writer merged automatically. The Calc merge conflicted in Calc composition, both shared ODF settings owners, and the Writer upstream issue log.
      Resolution: Keep both direct Writer view properties and named Calc property sets with indexed Views, preserve Calc composition and last-edited restoration, and continue the shared title-case finding as WRITER-857 next to CALC-963.

    - Observation: The unrestricted formatter exhausted its default Node heap and Playwright's default Chromium cache lacked the required binary. The registry also exposed missing startup provenance, missing or stale Calc capability evidence, and Vite asset imports in the Node registry command.
      Impact: These failures prevented the verification chain from reaching application coverage and the browser suites on the first attempt.
      Resolution: Exclude generated Graphify output from formatting, run with a larger Node heap, reuse the matching Chromium from the repository-local cache, and repair evidence and registry CLI loading with the existing asset loader.
id_source: "generated"
---
## Summary

Integrate the current Writer and Calc branch changes into main and synchronize all three published branches.

## Scope

The three user-named checkouts, authorized GitHub fetches and non-force pushes, merge conflict resolution, repairs identified by verification, and documentation of any suspected upstream Calc or Writer defects. Preserve existing unrelated local changes and output.

## Plan

Integrate the current three branch heads, repair conflicts and verification failures, and validate the full integrated result. Under the user's explicit December 3 decision, publish and reverse merge if verification passes or if the only remaining failure is the unchanged global application coverage threshold.

## Verify Steps

1. Run focused source, browser or registry checks for the resolved conflicts, as appropriate.
2. Run npm run verify on integrated main and exercise later suites independently if the chain stops. Verify all test assertions and checks. Preserve every coverage requirement. On December 3 the user authorized publication and reverse synchronization if only the global application coverage threshold remains unmet.
3. Run ap doctor, node .agentplane/policy/check-routing.mjs and git diff --check.
4. Confirm the checkout names, origin tip equality, ancestry of published main in writer and calc, and preservation of pre-existing local files.

## Verification

Pending.

## Rollback Plan

Record the original tips. Preserve both branch histories with non-force pushes. Use revert commits for any approved correction to an already published branch.

## Findings

Pending integration.

- Observation: Writer ac33964c6 and Calc 0a6b0a4ea were published using sequential HTTPS pushes after SSH authentication and simultaneous pack writes failed. Main fetched both tips from origin and merged both with the existing local startup restoration change.
  Impact: Writer merged automatically. The Calc merge conflicted in Calc composition, both shared ODF settings owners, and the Writer upstream issue log.
  Resolution: Keep both direct Writer view properties and named Calc property sets with indexed Views, preserve Calc composition and last-edited restoration, and continue the shared title-case finding as WRITER-857 next to CALC-963.

- Observation: The unrestricted formatter exhausted its default Node heap and Playwright's default Chromium cache lacked the required binary. The registry also exposed missing startup provenance, missing or stale Calc capability evidence, and Vite asset imports in the Node registry command.
  Impact: These failures prevented the verification chain from reaching application coverage and the browser suites on the first attempt.
  Resolution: Exclude generated Graphify output from formatting, run with a larger Node heap, reuse the matching Chromium from the repository-local cache, and repair evidence and registry CLI loading with the existing asset loader.
