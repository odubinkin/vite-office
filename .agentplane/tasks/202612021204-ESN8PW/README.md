---
id: "202612021204-ESN8PW"
title: "Connect Calc General input settings to navigation and worksheet behavior"
result_summary: "Connected Calc General input preferences to keyboard selection and document reference behavior"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202612021149-B2ZR4R"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T12:04:16.526Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T12:13:57.412Z"
  updated_by: "CODER"
  note: "80 targeted scenarios across 10 affected Calc files passed. Native input items, browser profile, all Enter directions, worksheet rendering and reference consumers, source provenance and Calc parity gates verified."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T12:14:10.596Z"
  updated_by: "EVALUATOR"
  note: "The represented General settings use native typed profile items and are connected to Calc keyboard, selection and reference behavior."
  evaluated_sha: "f81919af3ed70e796a02fcac43eabe3cf3a0bb1a"
  blueprint_digest: "f5767061fda5209b53b0d508837cbb1e773164b503816b792317db09bea0b3f1"
  evidence_refs:
    - ".agentplane/tasks/202612021204-ESN8PW/README.md"
    - ".agentplane/tasks/202612021204-ESN8PW/quality/20261202-121410596-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021204-ESN8PW/quality/20261202-121410596-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021204-ESN8PW/quality/20261202-121410596-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021204-ESN8PW/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-general-options.test.tsx"
    - "80 focused scenarios and zero Calc semantic violations"
  findings:
    - "Mounted General page tests exercise controlled transactions, persisted profile and active worksheet consumers. Focused option, cursor and reference regressions passed."
commit:
  hash: "f81919af3ed70e796a02fcac43eabe3cf3a0bb1a"
  message: "🧩 ESN8PW code: connect Calc General input options"
comments:
  -
    author: "CODER"
    body: "Start: connect the represented Calc General input settings to the live module and worksheet."
  -
    author: "CODER"
    body: "Verified: connected Calc General input options to native typed items, the browser profile and worksheet consumers. Passed 80 targeted Calc scenarios."
events:
  -
    type: "status"
    at: "2026-12-02T12:04:16.881Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the represented Calc General input settings to the live module and worksheet."
  -
    type: "verify"
    at: "2026-12-02T12:13:57.412Z"
    author: "CODER"
    state: "ok"
    note: "80 targeted scenarios across 10 affected Calc files passed. Native input items, browser profile, all Enter directions, worksheet rendering and reference consumers, source provenance and Calc parity gates verified."
  -
    type: "status"
    at: "2026-12-02T12:15:08.664Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: connected Calc General input options to native typed items, the browser profile and worksheet consumers. Passed 80 targeted Calc scenarios."
doc_version: 3
doc_updated_at: "2026-12-02T12:15:08.665Z"
doc_updated_by: "CODER"
description: "Port the represented ScInputCfg and ScTpLayoutOptions input group into the native-shaped General page, preserving typed item IDs and profile defaults. Apply Enter movement/direction and edit mode, legacy area reference origin, header highlighting, and expansion of references in the existing core. Verify dialog transactions, profile persistence and consumer behavior."
sections:
  Summary: |-
    Connect Calc General input settings to navigation and worksheet behavior

    Port the represented ScInputCfg and ScTpLayoutOptions input group into the native-shaped General page, preserving typed item IDs and profile defaults. Apply Enter movement/direction and edit mode, legacy area reference origin, header highlighting, and expansion of references in the existing core. Verify dialog transactions, profile persistence and consumer behavior.
  Scope: |-
    - In scope: Port the represented ScInputCfg and ScTpLayoutOptions input group into the native-shaped General page, preserving typed item IDs and profile defaults. Apply Enter movement/direction and edit mode, legacy area reference origin, header highlighting, and expansion of references in the existing core. Verify dialog transactions, profile persistence and consumer behavior.
    - Out of scope: unrelated refactors not required for "Connect Calc General input settings to navigation and worksheet behavior".
  Plan: "Bind represented ScInputOptions via the source Office.Calc/Input config and typed ScTpLayoutOptions items. Add the General page in the existing Options tree and connect accepted values to the native-style module and real worksheet consumers. Preserve general source ordering and page draft semantics. Validate profile, cursor and document behavior with affected tests."
  Verify Steps: "Run targeted Calc General/View/Calculate and input/page/cursor/traversal, headers and formula range regression suites with one worker. Check native item direction and boolean typing, default and persisted profile values, Reset versus Cancel/OK, all Enter directions and edit behavior, header range changes, legacy selection origin, and active/reopened document reference policy. Run office typecheck, scoped lint/format/JSDoc/provenance, Calc resources and parity, routing, dependency and file-size validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T12:13:57.412Z — VERIFY — ok

    By: CODER

    Note: 80 targeted scenarios across 10 affected Calc files passed. Native input items, browser profile, all Enter directions, worksheet rendering and reference consumers, source provenance and Calc parity gates verified.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T12:13:56.313Z, excerpt_hash=sha256:4a7a9bc51492824d2786c29a1f212a9765c9d8a98ea9f43c84e45a6307aeeead

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021204-ESN8PW/blueprint/resolved-snapshot.json
    - old_digest: f5767061fda5209b53b0d508837cbb1e773164b503816b792317db09bea0b3f1
    - current_digest: f5767061fda5209b53b0d508837cbb1e773164b503816b792317db09bea0b3f1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021204-ESN8PW

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021204-ESN8PW
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{general-options,options,view-options,input-traversal,input-mode,cursor-commands,page-cursor,workbench}.test.tsx src/sc/source/core/tool/{refupdate,range-formula}.test.ts`
    - Result: pass, 80 scenarios in ten Calc files. Includes original typed items, modal acceptance and restoration, profile reopen, four Enter directions and API motion, idle edit mode, simple header highlights, position of the selection on directional jumps and the existing reference update owner.
    - Command: office typecheck, scoped ESLint, Prettier, JSDoc and provenance, runtime semantics, Calc parity inventory, file size, dependency and routing checks, pinned Calc resource validation and `git diff --check`.
    - Result: pass. Scoped evidence covers 16 production owners, including six mapped to pinned LibreOffice paths. Calc inventory reports zero semantic violations.
    - Scope: represented General Input Settings, current browser profile and active worksheet. The upstream General screenshot resource and configuration/schema were inspected. Native named-range structural insertion in tdf118983 uses an unavailable InsertColumnsBefore command. The mounted regression instead verifies the active document's existing scalar reference update operation.
    - CALC-946 documents the pinned policy asymmetry. Administrative read-only settings, the other General groups and host Scroll Lock are outside the represented browser configuration.
    - Skipped: Full workspace test run under the active goal instruction.
id_source: "generated"
---
## Summary

Connect Calc General input settings to navigation and worksheet behavior

Port the represented ScInputCfg and ScTpLayoutOptions input group into the native-shaped General page, preserving typed item IDs and profile defaults. Apply Enter movement/direction and edit mode, legacy area reference origin, header highlighting, and expansion of references in the existing core. Verify dialog transactions, profile persistence and consumer behavior.

## Scope

- In scope: Port the represented ScInputCfg and ScTpLayoutOptions input group into the native-shaped General page, preserving typed item IDs and profile defaults. Apply Enter movement/direction and edit mode, legacy area reference origin, header highlighting, and expansion of references in the existing core. Verify dialog transactions, profile persistence and consumer behavior.
- Out of scope: unrelated refactors not required for "Connect Calc General input settings to navigation and worksheet behavior".

## Plan

Bind represented ScInputOptions via the source Office.Calc/Input config and typed ScTpLayoutOptions items. Add the General page in the existing Options tree and connect accepted values to the native-style module and real worksheet consumers. Preserve general source ordering and page draft semantics. Validate profile, cursor and document behavior with affected tests.

## Verify Steps

Run targeted Calc General/View/Calculate and input/page/cursor/traversal, headers and formula range regression suites with one worker. Check native item direction and boolean typing, default and persisted profile values, Reset versus Cancel/OK, all Enter directions and edit behavior, header range changes, legacy selection origin, and active/reopened document reference policy. Run office typecheck, scoped lint/format/JSDoc/provenance, Calc resources and parity, routing, dependency and file-size validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T12:13:57.412Z — VERIFY — ok

By: CODER

Note: 80 targeted scenarios across 10 affected Calc files passed. Native input items, browser profile, all Enter directions, worksheet rendering and reference consumers, source provenance and Calc parity gates verified.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T12:13:56.313Z, excerpt_hash=sha256:4a7a9bc51492824d2786c29a1f212a9765c9d8a98ea9f43c84e45a6307aeeead

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021204-ESN8PW/blueprint/resolved-snapshot.json
- old_digest: f5767061fda5209b53b0d508837cbb1e773164b503816b792317db09bea0b3f1
- current_digest: f5767061fda5209b53b0d508837cbb1e773164b503816b792317db09bea0b3f1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021204-ESN8PW

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021204-ESN8PW
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{general-options,options,view-options,input-traversal,input-mode,cursor-commands,page-cursor,workbench}.test.tsx src/sc/source/core/tool/{refupdate,range-formula}.test.ts`
- Result: pass, 80 scenarios in ten Calc files. Includes original typed items, modal acceptance and restoration, profile reopen, four Enter directions and API motion, idle edit mode, simple header highlights, position of the selection on directional jumps and the existing reference update owner.
- Command: office typecheck, scoped ESLint, Prettier, JSDoc and provenance, runtime semantics, Calc parity inventory, file size, dependency and routing checks, pinned Calc resource validation and `git diff --check`.
- Result: pass. Scoped evidence covers 16 production owners, including six mapped to pinned LibreOffice paths. Calc inventory reports zero semantic violations.
- Scope: represented General Input Settings, current browser profile and active worksheet. The upstream General screenshot resource and configuration/schema were inspected. Native named-range structural insertion in tdf118983 uses an unavailable InsertColumnsBefore command. The mounted regression instead verifies the active document's existing scalar reference update operation.
- CALC-946 documents the pinned policy asymmetry. Administrative read-only settings, the other General groups and host Scroll Lock are outside the represented browser configuration.
- Skipped: Full workspace test run under the active goal instruction.
