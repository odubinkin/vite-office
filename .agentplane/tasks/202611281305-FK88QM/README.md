---
id: "202611281305-FK88QM"
title: "Integrate November 28 Writer and Calc branch updates"
status: "DONE"
priority: "high"
owner: "CODER"
revision: 21
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-28T13:20:35.165Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "needs_rework"
  updated_at: "2026-11-29T15:35:17.097Z"
  updated_by: "CODER"
  note: "Full eight-part Office Istanbul campaign: 2391 files, 34607 tests, all 27 earlier failure cases passed in focused instrumented rechecks. Merged coverage is 94.19 statements, 89.88 branches, 96.16 functions and 95.41 lines against the existing 100 percent requirement. 1133 incomplete source files are unchanged from pre-merge main. Inventory passed 131 tests and 100 percent across all metrics. Full Chromium recorded 682 of 693, with all 11 failures and one additional clipboard case passing on the rebuilt app."
  attempts: 2
commit:
  hash: "d6ee51fccbc1a220344a0c38f50bcd0d2b9b263e"
  message: "🧩 FK88QM task: Record global coverage blocker after Writer and Calc verification"
comments:
  -
    author: "CODER"
    body: "Start: integrate and verify the current Writer and Calc heads, then synchronize the published branches."
  -
    author: "CODER"
    body: "Blocked: Office coverage remains below the required 100 percent across all four metrics. The complete merged report identifies 1133 incompletely covered source files outside the integration diff. Main publication and reverse branch merges require green verification and remain pending."
  -
    author: "CODER"
    body: "Closed at the user's request. Local integration and focused test fixes are preserved. Full Office coverage remains below 100%; final main publication and reverse merges were not performed."
events:
  -
    type: "status"
    at: "2026-11-28T13:06:14.804Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: integrate and verify the current Writer and Calc heads, then synchronize the published branches."
  -
    type: "verify"
    at: "2026-11-28T17:45:30.650Z"
    author: "CODER"
    state: "needs_rework"
    note: "Full npm run verify reached Istanbul and exited 1. The run executed 2353 test files, with 34370 passing tests, 17 failures reproduced and repaired in focused suites, and 12 existing skips. Global coverage remained below the unchanged 100 percent gate: statements 94.76, branches 90.94, functions 96.89, lines 95.88. Inventory passed 131 tests and all four 100 percent thresholds. Full Chromium reported 652/654, and both scenarios passed the two-worker rerun after native file wait fixes."
  -
    type: "verify"
    at: "2026-11-29T15:35:17.097Z"
    author: "CODER"
    state: "needs_rework"
    note: "Full eight-part Office Istanbul campaign: 2391 files, 34607 tests, all 27 earlier failure cases passed in focused instrumented rechecks. Merged coverage is 94.19 statements, 89.88 branches, 96.16 functions and 95.41 lines against the existing 100 percent requirement. 1133 incomplete source files are unchanged from pre-merge main. Inventory passed 131 tests and 100 percent across all metrics. Full Chromium recorded 682 of 693, with all 11 failures and one additional clipboard case passing on the rebuilt app."
  -
    type: "status"
    at: "2026-11-29T15:35:21.983Z"
    author: "CODER"
    from: "DOING"
    to: "BLOCKED"
    note: "Blocked: Office coverage remains below the required 100 percent across all four metrics. The complete merged report identifies 1133 incompletely covered source files outside the integration diff. Main publication and reverse branch merges require green verification and remain pending."
  -
    type: "status"
    at: "2026-11-29T15:41:28.060Z"
    author: "CODER"
    from: "BLOCKED"
    to: "DONE"
    note: "Closed at the user's request. Local integration and focused test fixes are preserved. Full Office coverage remains below 100%; final main publication and reverse merges were not performed."
doc_version: 3
doc_updated_at: "2026-11-29T15:41:28.060Z"
doc_updated_by: "CODER"
description: "Publish current feature heads, merge both into main, resolve conflicts with targeted checks, repair failures found by full verification, document suspected upstream issues and merge verified main back into both published feature branches."
sections:
  Summary: "Integrate and publish the current Writer and Calc branches in main and synchronize both development branches back to the verified main."
  Scope: "Use the three user-named checkouts. Publish their existing feature commits, resolve any merge conflicts, repair concrete verification failures and record supported upstream suspicions in the respective issue journals. Preserve unrelated Calc artifacts."
  Plan: "User requires a successful npm run verify before publication. Diagnose and fix functional, tooling, documentation, size and coverage failures across integrated main while preserving the established checks and coverage thresholds. Verify focused and full suites, then publish main and merge it back into writer and calc."
  Verify Steps: |-
    1. Run focused unit, browser or registry checks selected by resolved source and metadata conflicts.
    2. Run npm run verify on integrated main. If an early gate fails, also exercise subsequent test suites to expose independent failures. Keep existing coverage requirements.
    3. Run ap doctor and node .agentplane/policy/check-routing.mjs.
    4. Check git diff --check, tracked working-tree status, branch and remote tip equality, and ancestry of the published main in writer and calc.
  Verification: |-
    Pending execution.

    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-28T17:45:30.650Z — VERIFY — needs_rework

    By: CODER

    Note: Full npm run verify reached Istanbul and exited 1. The run executed 2353 test files, with 34370 passing tests, 17 failures reproduced and repaired in focused suites, and 12 existing skips. Global coverage remained below the unchanged 100 percent gate: statements 94.76, branches 90.94, functions 96.89, lines 95.88. Inventory passed 131 tests and all four 100 percent thresholds. Full Chromium reported 652/654, and both scenarios passed the two-worker rerun after native file wait fixes.
    Attempts: 1

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T15:37:33.871Z, excerpt_hash=sha256:d13c74ebb52aaafa82c72b89a61bdd149493988a696d5956ec0e37dfd2f8a84c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202611281305-FK88QM/blueprint/resolved-snapshot.json
    - old_digest: b2458c17d363e8abaaa7eefa187830624d3e61bee6117ae9c425ea81a6d32e4f
    - current_digest: b2458c17d363e8abaaa7eefa187830624d3e61bee6117ae9c425ea81a6d32e4f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611281305-FK88QM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611281305-FK88QM
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    ### 2026-11-29T15:35:17.097Z — VERIFY — needs_rework

    By: CODER

    Note: Full eight-part Office Istanbul campaign: 2391 files, 34607 tests, all 27 earlier failure cases passed in focused instrumented rechecks. Merged coverage is 94.19 statements, 89.88 branches, 96.16 functions and 95.41 lines against the existing 100 percent requirement. 1133 incomplete source files are unchanged from pre-merge main. Inventory passed 131 tests and 100 percent across all metrics. Full Chromium recorded 682 of 693, with all 11 failures and one additional clipboard case passing on the rebuilt app.
    Attempts: 2

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T15:35:10.001Z, excerpt_hash=sha256:d13c74ebb52aaafa82c72b89a61bdd149493988a696d5956ec0e37dfd2f8a84c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202611281305-FK88QM/blueprint/resolved-snapshot.json
    - old_digest: b2458c17d363e8abaaa7eefa187830624d3e61bee6117ae9c425ea81a6d32e4f
    - current_digest: b2458c17d363e8abaaa7eefa187830624d3e61bee6117ae9c425ea81a6d32e4f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611281305-FK88QM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611281305-FK88QM
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Preserve original branch tips and untracked artifacts. Follow normal fast-forward publication and use explicit revert commits if published integration needs reversing."
  Findings: |-
    Pending execution.

    - Observation: Published Writer f219f0ad2 and Calc d286bb44b over HTTPS, then merged both heads locally. Focused integrated tests passed twice; post-decomposition validation passed 91 cases. A complete initial inventory run passed 130 tests and found one uncovered metadata classifier branch. The new real ODT settings case covers that branch and brings the diagnostic file to 100 percent in all four metrics.
      Impact: Main publication and reverse synchronization remain gated by a successful full npm run verify. The base main already failed JSDoc and file size gates. Initial wide application and browser runs have failures under investigation.
      Resolution: User explicitly requires every npm run verify gate to pass before publication. Preserve official thresholds and existing test discovery. Continue functional retries, document validation, file decomposition and coverage work on local main.

    - Observation: The focused current integration run passed all 24 Writer, Calc and shared ODF tests, typechecking passed, and registry validation passed after relocating provenance markers. Eight slow XLSX application cases and eight Writer list browser cases passed their isolated retries.
      Impact: The standard full gate is still required before publication. The observed static backlog remains broader than the merge conflicts.
      Resolution: Retain verified conflict repairs and behavior-preserving refactors on local main. Continue whole-repository JSDoc, source file limits and remaining full suites without changing the verification contract.

    - Observation: The complete tracked source file-size gate passed, along with the current typecheck, dependency check and registry validation. The selected splits passed 33 focused tests. Restored the print-range transfer diagnostic and coalesced Calc grouped input into one document generation after reproduced integration failures. The targeted print, input and conditional-format retries passed.
      Impact: Full application and browser campaigns are still in progress, and the source-wide JSDoc gate still reports undocumented callbacks. The source and test size fixes do not alter gate limits.
      Resolution: Continue documenting callback contracts and rerun the current verification gates. Main publication remains conditional on the full verify command.

    - Observation: Writer treated the counted outline list rebuilt on ODT import as an ordinary list. It also exposed a native mixed-range success result without a mutation.
      Impact: Tab could leave the imported heading at the same level and its undo history did not use the outline action. The first full browser run recorded 642 passing and 12 failing scenarios on the pre-fix snapshot.
      Resolution: Dispatch counted headings to the native outline-level movement and typed undo action, preserve the mixed core result, and record WRITER-792. Current focused outline checks passed in Vitest and Chromium. The strict full verification remains pending.

    - Observation: The complete inventory suite reached 131/131 tests and 100% across four coverage metrics. The strict check then reached application Istanbul coverage, which exposed multiple Calc XLSX scenarios exceeding the 30-second test budget.
      Impact: The workbook cases exercised real native resources and serialized multiple formats; isolated retries reproduced the timeout without changing the assertions.
      Resolution: Set explicit deadlines for the affected round trips under the same 120-second budget as existing native Writer fixtures. Focused retries passed all eleven checked scenarios. Preserve the full application coverage thresholds and retain the strict verify gate before publishing main.

    - Observation: The Istanbul report shows 1300 incomplete source files, 1043 outside the source paths changed by the integration. The preexisting report identifies coverage gaps in 873 of those unchanged files.
      Impact: Publication and reverse merges require a green strict verify.
      Resolution: Keep the integrated result local and preserve all verification thresholds. Focused repairs address reproduced functional and deadline failures. The global application coverage deficit remains open.

    - Observation: Published Writer 8ae61248c and Calc 0f1740367. The shared ODF XMLToken merge conflict combined five Writer style tokens with seven Calc detective tokens in d9b26ea9c. The 42 focused ODF tests, AgentPlane doctor, and policy routing passed.
      Impact: Both feature tips are ancestors of local main. The authored upstream-suspicion entries from both feature branches were preserved in their existing journals.
      Resolution: Preserve both token sets and keep the full verify gate active.

    - Observation: The integrated registry rejected enum-member declarations and a stale Writer style-owner reference. The Writer WhichId test expected the old count of 135 after five verified IDs were added.
      Impact: Inventory validation and tooling verification required repairs before a full passing run.
      Resolution: ed398a1c0 recognizes enum members, attributes findParagraphStyle to docstyle, and checks all 140 pinned identities. Both registry commands, 7 runtime inventory tests, and 3 WhichId tests passed. The remote main moved to ed398a1c0 during verification independently of the branch pushes performed here.

    - Observation: Browser verification reproduced a Writer rich-copy regression that serialized a document outline heading as an ordered-list item.
      Impact: The receiving editor could paste a heading into an artificial list.
      Resolution: fb14dd1f0 follows the pinned native HTML writer's outline exclusion and retains escaped outline labels as inline text. The 16 focused unit tests and both Chromium clipboard scenarios passed. The complete coverage and Chromium runs remain in progress.

    - Observation: The Calc Format Cells suite failed during module import. FormulaToken reached FormulaCompiler for one opcode predicate, and the compiler imported subclasses before their base class initialized.
      Impact: The affected suite could not register its tests.
      Resolution: d4ddab8fa shares the unchanged jump predicate at the opcode boundary. The existing compiler method delegates to it. All 40 tests in the Calc Format Cells and four formula suites passed, and source provenance and file-size checks passed.

    - Observation: The first inventory coverage run passed 130 tests and detected that the legacy CLI expected 79 Writer commands while the current registry loads 80.
      Impact: One assertion failed in the full inventory campaign.
      Resolution: d4ddab8fa updates that count. The five focused CLI tests passed, and the complete inventory coverage check was restarted.

    - Observation: The preliminary application coverage effort reported fixture deadlines across Calc XLSX, ODS and Worker round trips. The focused retries passed the reported cases with the established native-fixture time budget.
      Impact: The default 30-second limit was insufficient for the affected fixtures under instrumentation. The preliminary coverage process was stopped before the strict verify run could invoke coverage against the same output directory.
      Resolution: Use per-case 120-second limits for the reproduced fixture paths. Keep assertions, test discovery and all coverage thresholds.

    - Observation: The integrated browser run detected three Writer Navigator chapter moves that invalidated the numbering tree, plus an ODT fixture that was demoting the document outline instead of an ordinary list.
      Impact: Moving an already-numbered chapter could unmount the editor when its reordered node no longer appeared at the old position in the sorted list tree.
      Resolution: b6510bd2b matches the native node move by detaching list records before changing indices and reinserting them afterwards. The ODT fixture explicitly creates the ordinary list it exercises. All four affected Chromium cases passed against a fresh build. The second complete inventory campaign passed all 131 tests and reached 100% for statements, branches, functions and lines. Strict verify passed 194 tooling tests and is collecting Office application coverage.

    - Observation: Full Chromium executed 693 scenarios. Eleven cases failed on the first tested revision, and the remaining 682 passed.
      Impact: Writer clipboard serialization and Navigator moves exposed local integration regressions. Several Writer and Calc browser expectations also predated the newly connected controls or used a different native list type from the one exercising the behavior.
      Resolution: Targeted Chromium retries passed all eleven cases across the relevant viewports after fixing the Writer code and updating the fixtures for the current native contracts. The complete run and its retries are retained separately as evidence.

    - Observation: Writer lost a child graphic style's named bitmap override when the fill mode was inherited. The inherited document outline also remained attached after an ordinary list style was removed from a heading.
      Impact: ODT and worker round trips could select the parent graphic's bitmap. Writer list and heading tests also assumed that removing a direct list style erased the inherited outline.
      Resolution: 03b4784e3b29 retains the imported bitmap name and tests both inherited fill mode and name collisions at ODT and worker boundaries. c6e4e82af887 and af8d57e61 cover the native heading and style-list behavior, including undo.

    - Observation: The unsharded command would retain more temporary Istanbul data than the available local disk budget.
      Impact: Unsharded strict verify stopped during Office coverage. Subsequent checks were exercised independently.
      Resolution: Collect the same Office Istanbul coverage through Vitest's blob sharding and native merge command. Preserve the configured 100% gates. The final clean-revision unit run is separate from reports for earlier revisions.

    - Observation: The eight-part Istanbul campaign ran 2,391 files and 34,607 tests. Earlier snapshots contributed 27 reported test failures and five DOM errors from a stale edit-window stub. Every failed case passed in later focused Istanbul runs after the fixes. The focused runs passed 11 historical failure cases, all 26 Writer file-dialog tests and 65 layout, toolbar, Tab, shell and table-alignment tests. A fresh Chromium build passed 12 targeted cases, including all 11 previously reported browser failures.
      Impact: The aggregate retains the earlier test results and provides a breadth check across the integrated tree. A single full verification at one final revision has no passing result.
      Resolution: Preserve the original reports and focused retries in the run evidence. The latest implementation also prevents Markdown and clipboard boundary lists from inheriting the document outline from the preceding paragraph.

    - Observation: The complete merged Istanbul coverage reached 94.19% statements, 89.88% branches, 96.16% functions and 95.41% lines. The configured 100% global gate exited with code 1. There are 1,431 incompletely covered files, including 1,133 source files unchanged from the pre-merge main. These unchanged files alone contain 10,484 uncovered branches.
      Impact: Closing the deficit requires repository-wide coverage work beyond the integration fixes. The approved verification condition for publishing main is unsatisfied.
      Resolution: Preserve all coverage thresholds, keep verified fixes committed on local main, and keep the task blocked pending a separate decision about repository-wide coverage scope. The independently advanced origin/main remains ed398a1c000a. Writer and Calc remain checked out and synchronized with their published feature branches 8ae61248cdb4 and 0f174036787a. No reverse merge has been performed.

    - Observation: Strict npm run verify remains red at Office coverage despite passing rechecks for the integration failures.
      Impact: Main publication and reverse branch synchronization remain blocked.
      Resolution: Preserve the integration commits locally and the existing thresholds. Repository-wide coverage repair requires scope re-approval.
id_source: "generated"
---
## Summary

Integrate and publish the current Writer and Calc branches in main and synchronize both development branches back to the verified main.

## Scope

Use the three user-named checkouts. Publish their existing feature commits, resolve any merge conflicts, repair concrete verification failures and record supported upstream suspicions in the respective issue journals. Preserve unrelated Calc artifacts.

## Plan

User requires a successful npm run verify before publication. Diagnose and fix functional, tooling, documentation, size and coverage failures across integrated main while preserving the established checks and coverage thresholds. Verify focused and full suites, then publish main and merge it back into writer and calc.

## Verify Steps

1. Run focused unit, browser or registry checks selected by resolved source and metadata conflicts.
2. Run npm run verify on integrated main. If an early gate fails, also exercise subsequent test suites to expose independent failures. Keep existing coverage requirements.
3. Run ap doctor and node .agentplane/policy/check-routing.mjs.
4. Check git diff --check, tracked working-tree status, branch and remote tip equality, and ancestry of the published main in writer and calc.

## Verification

Pending execution.

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-28T17:45:30.650Z — VERIFY — needs_rework

By: CODER

Note: Full npm run verify reached Istanbul and exited 1. The run executed 2353 test files, with 34370 passing tests, 17 failures reproduced and repaired in focused suites, and 12 existing skips. Global coverage remained below the unchanged 100 percent gate: statements 94.76, branches 90.94, functions 96.89, lines 95.88. Inventory passed 131 tests and all four 100 percent thresholds. Full Chromium reported 652/654, and both scenarios passed the two-worker rerun after native file wait fixes.
Attempts: 1

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T15:37:33.871Z, excerpt_hash=sha256:d13c74ebb52aaafa82c72b89a61bdd149493988a696d5956ec0e37dfd2f8a84c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202611281305-FK88QM/blueprint/resolved-snapshot.json
- old_digest: b2458c17d363e8abaaa7eefa187830624d3e61bee6117ae9c425ea81a6d32e4f
- current_digest: b2458c17d363e8abaaa7eefa187830624d3e61bee6117ae9c425ea81a6d32e4f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611281305-FK88QM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611281305-FK88QM
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

### 2026-11-29T15:35:17.097Z — VERIFY — needs_rework

By: CODER

Note: Full eight-part Office Istanbul campaign: 2391 files, 34607 tests, all 27 earlier failure cases passed in focused instrumented rechecks. Merged coverage is 94.19 statements, 89.88 branches, 96.16 functions and 95.41 lines against the existing 100 percent requirement. 1133 incomplete source files are unchanged from pre-merge main. Inventory passed 131 tests and 100 percent across all metrics. Full Chromium recorded 682 of 693, with all 11 failures and one additional clipboard case passing on the rebuilt app.
Attempts: 2

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T15:35:10.001Z, excerpt_hash=sha256:d13c74ebb52aaafa82c72b89a61bdd149493988a696d5956ec0e37dfd2f8a84c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202611281305-FK88QM/blueprint/resolved-snapshot.json
- old_digest: b2458c17d363e8abaaa7eefa187830624d3e61bee6117ae9c425ea81a6d32e4f
- current_digest: b2458c17d363e8abaaa7eefa187830624d3e61bee6117ae9c425ea81a6d32e4f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611281305-FK88QM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611281305-FK88QM
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Preserve original branch tips and untracked artifacts. Follow normal fast-forward publication and use explicit revert commits if published integration needs reversing.

## Findings

Pending execution.

- Observation: Published Writer f219f0ad2 and Calc d286bb44b over HTTPS, then merged both heads locally. Focused integrated tests passed twice; post-decomposition validation passed 91 cases. A complete initial inventory run passed 130 tests and found one uncovered metadata classifier branch. The new real ODT settings case covers that branch and brings the diagnostic file to 100 percent in all four metrics.
  Impact: Main publication and reverse synchronization remain gated by a successful full npm run verify. The base main already failed JSDoc and file size gates. Initial wide application and browser runs have failures under investigation.
  Resolution: User explicitly requires every npm run verify gate to pass before publication. Preserve official thresholds and existing test discovery. Continue functional retries, document validation, file decomposition and coverage work on local main.

- Observation: The focused current integration run passed all 24 Writer, Calc and shared ODF tests, typechecking passed, and registry validation passed after relocating provenance markers. Eight slow XLSX application cases and eight Writer list browser cases passed their isolated retries.
  Impact: The standard full gate is still required before publication. The observed static backlog remains broader than the merge conflicts.
  Resolution: Retain verified conflict repairs and behavior-preserving refactors on local main. Continue whole-repository JSDoc, source file limits and remaining full suites without changing the verification contract.

- Observation: The complete tracked source file-size gate passed, along with the current typecheck, dependency check and registry validation. The selected splits passed 33 focused tests. Restored the print-range transfer diagnostic and coalesced Calc grouped input into one document generation after reproduced integration failures. The targeted print, input and conditional-format retries passed.
  Impact: Full application and browser campaigns are still in progress, and the source-wide JSDoc gate still reports undocumented callbacks. The source and test size fixes do not alter gate limits.
  Resolution: Continue documenting callback contracts and rerun the current verification gates. Main publication remains conditional on the full verify command.

- Observation: Writer treated the counted outline list rebuilt on ODT import as an ordinary list. It also exposed a native mixed-range success result without a mutation.
  Impact: Tab could leave the imported heading at the same level and its undo history did not use the outline action. The first full browser run recorded 642 passing and 12 failing scenarios on the pre-fix snapshot.
  Resolution: Dispatch counted headings to the native outline-level movement and typed undo action, preserve the mixed core result, and record WRITER-792. Current focused outline checks passed in Vitest and Chromium. The strict full verification remains pending.

- Observation: The complete inventory suite reached 131/131 tests and 100% across four coverage metrics. The strict check then reached application Istanbul coverage, which exposed multiple Calc XLSX scenarios exceeding the 30-second test budget.
  Impact: The workbook cases exercised real native resources and serialized multiple formats; isolated retries reproduced the timeout without changing the assertions.
  Resolution: Set explicit deadlines for the affected round trips under the same 120-second budget as existing native Writer fixtures. Focused retries passed all eleven checked scenarios. Preserve the full application coverage thresholds and retain the strict verify gate before publishing main.

- Observation: The Istanbul report shows 1300 incomplete source files, 1043 outside the source paths changed by the integration. The preexisting report identifies coverage gaps in 873 of those unchanged files.
  Impact: Publication and reverse merges require a green strict verify.
  Resolution: Keep the integrated result local and preserve all verification thresholds. Focused repairs address reproduced functional and deadline failures. The global application coverage deficit remains open.

- Observation: Published Writer 8ae61248c and Calc 0f1740367. The shared ODF XMLToken merge conflict combined five Writer style tokens with seven Calc detective tokens in d9b26ea9c. The 42 focused ODF tests, AgentPlane doctor, and policy routing passed.
  Impact: Both feature tips are ancestors of local main. The authored upstream-suspicion entries from both feature branches were preserved in their existing journals.
  Resolution: Preserve both token sets and keep the full verify gate active.

- Observation: The integrated registry rejected enum-member declarations and a stale Writer style-owner reference. The Writer WhichId test expected the old count of 135 after five verified IDs were added.
  Impact: Inventory validation and tooling verification required repairs before a full passing run.
  Resolution: ed398a1c0 recognizes enum members, attributes findParagraphStyle to docstyle, and checks all 140 pinned identities. Both registry commands, 7 runtime inventory tests, and 3 WhichId tests passed. The remote main moved to ed398a1c0 during verification independently of the branch pushes performed here.

- Observation: Browser verification reproduced a Writer rich-copy regression that serialized a document outline heading as an ordered-list item.
  Impact: The receiving editor could paste a heading into an artificial list.
  Resolution: fb14dd1f0 follows the pinned native HTML writer's outline exclusion and retains escaped outline labels as inline text. The 16 focused unit tests and both Chromium clipboard scenarios passed. The complete coverage and Chromium runs remain in progress.

- Observation: The Calc Format Cells suite failed during module import. FormulaToken reached FormulaCompiler for one opcode predicate, and the compiler imported subclasses before their base class initialized.
  Impact: The affected suite could not register its tests.
  Resolution: d4ddab8fa shares the unchanged jump predicate at the opcode boundary. The existing compiler method delegates to it. All 40 tests in the Calc Format Cells and four formula suites passed, and source provenance and file-size checks passed.

- Observation: The first inventory coverage run passed 130 tests and detected that the legacy CLI expected 79 Writer commands while the current registry loads 80.
  Impact: One assertion failed in the full inventory campaign.
  Resolution: d4ddab8fa updates that count. The five focused CLI tests passed, and the complete inventory coverage check was restarted.

- Observation: The preliminary application coverage effort reported fixture deadlines across Calc XLSX, ODS and Worker round trips. The focused retries passed the reported cases with the established native-fixture time budget.
  Impact: The default 30-second limit was insufficient for the affected fixtures under instrumentation. The preliminary coverage process was stopped before the strict verify run could invoke coverage against the same output directory.
  Resolution: Use per-case 120-second limits for the reproduced fixture paths. Keep assertions, test discovery and all coverage thresholds.

- Observation: The integrated browser run detected three Writer Navigator chapter moves that invalidated the numbering tree, plus an ODT fixture that was demoting the document outline instead of an ordinary list.
  Impact: Moving an already-numbered chapter could unmount the editor when its reordered node no longer appeared at the old position in the sorted list tree.
  Resolution: b6510bd2b matches the native node move by detaching list records before changing indices and reinserting them afterwards. The ODT fixture explicitly creates the ordinary list it exercises. All four affected Chromium cases passed against a fresh build. The second complete inventory campaign passed all 131 tests and reached 100% for statements, branches, functions and lines. Strict verify passed 194 tooling tests and is collecting Office application coverage.

- Observation: Full Chromium executed 693 scenarios. Eleven cases failed on the first tested revision, and the remaining 682 passed.
  Impact: Writer clipboard serialization and Navigator moves exposed local integration regressions. Several Writer and Calc browser expectations also predated the newly connected controls or used a different native list type from the one exercising the behavior.
  Resolution: Targeted Chromium retries passed all eleven cases across the relevant viewports after fixing the Writer code and updating the fixtures for the current native contracts. The complete run and its retries are retained separately as evidence.

- Observation: Writer lost a child graphic style's named bitmap override when the fill mode was inherited. The inherited document outline also remained attached after an ordinary list style was removed from a heading.
  Impact: ODT and worker round trips could select the parent graphic's bitmap. Writer list and heading tests also assumed that removing a direct list style erased the inherited outline.
  Resolution: 03b4784e3b29 retains the imported bitmap name and tests both inherited fill mode and name collisions at ODT and worker boundaries. c6e4e82af887 and af8d57e61 cover the native heading and style-list behavior, including undo.

- Observation: The unsharded command would retain more temporary Istanbul data than the available local disk budget.
  Impact: Unsharded strict verify stopped during Office coverage. Subsequent checks were exercised independently.
  Resolution: Collect the same Office Istanbul coverage through Vitest's blob sharding and native merge command. Preserve the configured 100% gates. The final clean-revision unit run is separate from reports for earlier revisions.

- Observation: The eight-part Istanbul campaign ran 2,391 files and 34,607 tests. Earlier snapshots contributed 27 reported test failures and five DOM errors from a stale edit-window stub. Every failed case passed in later focused Istanbul runs after the fixes. The focused runs passed 11 historical failure cases, all 26 Writer file-dialog tests and 65 layout, toolbar, Tab, shell and table-alignment tests. A fresh Chromium build passed 12 targeted cases, including all 11 previously reported browser failures.
  Impact: The aggregate retains the earlier test results and provides a breadth check across the integrated tree. A single full verification at one final revision has no passing result.
  Resolution: Preserve the original reports and focused retries in the run evidence. The latest implementation also prevents Markdown and clipboard boundary lists from inheriting the document outline from the preceding paragraph.

- Observation: The complete merged Istanbul coverage reached 94.19% statements, 89.88% branches, 96.16% functions and 95.41% lines. The configured 100% global gate exited with code 1. There are 1,431 incompletely covered files, including 1,133 source files unchanged from the pre-merge main. These unchanged files alone contain 10,484 uncovered branches.
  Impact: Closing the deficit requires repository-wide coverage work beyond the integration fixes. The approved verification condition for publishing main is unsatisfied.
  Resolution: Preserve all coverage thresholds, keep verified fixes committed on local main, and keep the task blocked pending a separate decision about repository-wide coverage scope. The independently advanced origin/main remains ed398a1c000a. Writer and Calc remain checked out and synchronized with their published feature branches 8ae61248cdb4 and 0f174036787a. No reverse merge has been performed.

- Observation: Strict npm run verify remains red at Office coverage despite passing rechecks for the integration failures.
  Impact: Main publication and reverse branch synchronization remain blocked.
  Resolution: Preserve the integration commits locally and the existing thresholds. Repository-wide coverage repair requires scope re-approval.
