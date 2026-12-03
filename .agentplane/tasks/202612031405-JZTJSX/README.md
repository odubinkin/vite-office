---
id: "202612031405-JZTJSX"
title: "Integrate December 3 Writer and Calc branch updates"
status: "DOING"
priority: "high"
owner: "CODER"
revision: 14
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
doc_updated_at: "2026-12-03T16:34:23.355Z"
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

    - Observation: The first complete Chromium run executed 693 scenarios. It recorded 633 initial passes and 60 failures. Under the existing last-edited restore, a workspace title and an Open dialog record can share the same accessible name.
      Impact: Unscoped file locators, stale toolbar and selection expectations, and several native fixture deadlines hid the actual integrated behavior.
      Resolution: Scope stored document actions to the Open dialog, check controls against pinned native command ownership, and give only the measured native fixture paths enough time. Preserve the initial results and the targeted replay separately.

    - Observation: The previous global coverage campaign recorded widespread incomplete coverage. The unchanged i18nlangtag implementation pointer still has executable statements with no runtime importer. A current Istanbul diagnostic measured zero of nineteen statements covered for that owner.
      Impact: A green application test suite alone cannot clear the configured global 100 percent threshold.
      Resolution: The user approved publication only if this global threshold is the remaining failure. Preserve the threshold and complete functional testing before publishing.

    - Observation: The fresh Chromium replay passed 59 of the 60 initially failing scenarios. Its remaining case matched the worksheet title and the Open record at once. A separate Chromium run of the corrected protection scenario passed.
      Impact: All 693 browser scenarios have passing evidence across the full run and targeted rechecks.
      Resolution: Retain the reports under the task-local ignored log directory. Inventory coverage passed 131 tests at all four 100 percent thresholds. Tooling passed 197 tests, and type, resource, module, source, provenance and build checks passed.

    - Observation: Concurrent Chromium, Vitest and Istanbul runs caused sustained swap traffic. The instrumented run left approximately eight GiB of temporary coverage reports before its cancellation. Several native fixtures timed out while ordinary test assertions kept progressing.
      Impact: A timeout during the initial parallel run calls for a narrower replay before it can be treated as a functional failure. The interrupted instrumentation cannot establish an aggregate coverage percentage.
      Resolution: Keep four ordinary workers, replay failed assertions separately, and use Vitest's installed sequencer plus the discovery inventory to resume the uncompleted partitions. The OOXML storage stress replay passed in 292 seconds, and the full Writer table-flow and Calc cursor and clipboard replays passed 37 assertions. Writer tab stops, section geometry and the shared package cache also passed their retries. Leave the global threshold unchanged.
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

- Observation: The first complete Chromium run executed 693 scenarios. It recorded 633 initial passes and 60 failures. Under the existing last-edited restore, a workspace title and an Open dialog record can share the same accessible name.
  Impact: Unscoped file locators, stale toolbar and selection expectations, and several native fixture deadlines hid the actual integrated behavior.
  Resolution: Scope stored document actions to the Open dialog, check controls against pinned native command ownership, and give only the measured native fixture paths enough time. Preserve the initial results and the targeted replay separately.

- Observation: The previous global coverage campaign recorded widespread incomplete coverage. The unchanged i18nlangtag implementation pointer still has executable statements with no runtime importer. A current Istanbul diagnostic measured zero of nineteen statements covered for that owner.
  Impact: A green application test suite alone cannot clear the configured global 100 percent threshold.
  Resolution: The user approved publication only if this global threshold is the remaining failure. Preserve the threshold and complete functional testing before publishing.

- Observation: The fresh Chromium replay passed 59 of the 60 initially failing scenarios. Its remaining case matched the worksheet title and the Open record at once. A separate Chromium run of the corrected protection scenario passed.
  Impact: All 693 browser scenarios have passing evidence across the full run and targeted rechecks.
  Resolution: Retain the reports under the task-local ignored log directory. Inventory coverage passed 131 tests at all four 100 percent thresholds. Tooling passed 197 tests, and type, resource, module, source, provenance and build checks passed.

- Observation: Concurrent Chromium, Vitest and Istanbul runs caused sustained swap traffic. The instrumented run left approximately eight GiB of temporary coverage reports before its cancellation. Several native fixtures timed out while ordinary test assertions kept progressing.
  Impact: A timeout during the initial parallel run calls for a narrower replay before it can be treated as a functional failure. The interrupted instrumentation cannot establish an aggregate coverage percentage.
  Resolution: Keep four ordinary workers, replay failed assertions separately, and use Vitest's installed sequencer plus the discovery inventory to resume the uncompleted partitions. The OOXML storage stress replay passed in 292 seconds, and the full Writer table-flow and Calc cursor and clipboard replays passed 37 assertions. Writer tab stops, section geometry and the shared package cache also passed their retries. Leave the global threshold unchanged.
