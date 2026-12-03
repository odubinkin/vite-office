---
id: "202612030928-R504PR"
title: "Connect the Calc Function Wizard to the formula editor"
result_summary: "Connected the native Calc Function Wizard, application function preferences and modeless worksheet reference editing."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 8
origin:
  system: "manual"
depends_on:
  - "202612030855-4KTZAJ"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Exercise actual keyboard and pointer dialog workflows in Chromium, including cancel, function selection and accepted formula."
  - "Run focused Function Wizard, input presenter, named-range, formula AutoInput, calculation, and reference selection tests."
  - "Run office typecheck, scoped lint, formatting, JSDoc, source provenance, module boundaries, file sizes and git diff checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T09:28:46.331Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T09:57:52.999Z"
  updated_by: "CODER"
  note: "149 focused tests passed across 21 files. Chromium passed toolbar and keyboard entry, SUM and IF structure, live result, worksheet pointer reference, accepted formula and cancellation. Typecheck, scoped ESLint, formatting, JSDoc, source boundaries, file sizes, provenance and git checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T09:58:09.496Z"
  updated_by: "EVALUATOR"
  note: "Native Function Wizard, Structure and document integration passed focused Calc, shared and Chromium checks."
  evaluated_sha: "74d726a2e6dca1c18baa2212eab5f301493a36fc"
  blueprint_digest: "31696d95928338a4e78dcf7d0f479254b314c5d8bf498e5e7f1ef6559bd5bad9"
  evidence_refs:
    - ".agentplane/tasks/202612030928-R504PR/README.md"
    - ".agentplane/tasks/202612030928-R504PR/quality/20261203-095809496-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612030928-R504PR/quality/20261203-095809496-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612030928-R504PR/quality/20261203-095809496-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612030928-R504PR/blueprint/resolved-snapshot.json"
    - "output/calc-next/R504PR-confirmed-calc.log"
    - "output/calc-next/R504PR-shared.log"
    - "output/calc-next/R504PR-chromium.log"
  findings:
    - "Template-matched modeless controls preserve category state, native function metadata, formula argument spans, the token structure contract, transient results and accepted worksheet state. CALC-995 records the pinned FAP jump arity behavior."
commit:
  hash: "74d726a2e6dca1c18baa2212eab5f301493a36fc"
  message: "✨ R504PR calc: connect the native Function Wizard"
comments:
  -
    author: "CODER"
    body: "Start: connect the native Function Wizard and browser formula editor contract."
  -
    author: "CODER"
    body: "Verified: 149 targeted tests, Chromium keyboard and pointer scenarios, and repository checks passed."
events:
  -
    type: "status"
    at: "2026-12-03T09:29:01.701Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native Function Wizard and browser formula editor contract."
  -
    type: "verify"
    at: "2026-12-03T09:57:52.999Z"
    author: "CODER"
    state: "ok"
    note: "149 focused tests passed across 21 files. Chromium passed toolbar and keyboard entry, SUM and IF structure, live result, worksheet pointer reference, accepted formula and cancellation. Typecheck, scoped ESLint, formatting, JSDoc, source boundaries, file sizes, provenance and git checks passed."
  -
    type: "status"
    at: "2026-12-03T09:59:21.215Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 149 targeted tests, Chromium keyboard and pointer scenarios, and repository checks passed."
doc_version: 3
doc_updated_at: "2026-12-03T09:59:21.215Z"
doc_updated_by: "CODER"
description: "Use the represented native function catalog and formula evaluator in the pinned LibreOffice Function Wizard workflow, connect the Function Wizard command and button, and restore the optional browser input-change classification contract in the shared editors."
sections:
  Summary: |-
    Connect the Calc Function Wizard to the formula editor

    Use the represented native function catalog and formula evaluator in the pinned LibreOffice Function Wizard workflow, connect the Function Wizard command and button, and restore the optional browser input-change classification contract in the shared editors.
  Scope: |-
    - In scope: Use the represented native function catalog and formula evaluator in the pinned LibreOffice Function Wizard workflow, connect the Function Wizard command and button, and restore the optional browser input-change classification contract in the shared editors.
    - Out of scope: unrelated refactors not required for "Connect the Calc Function Wizard to the formula editor".
  Plan: "Follow the pinned Calc Function Wizard and shared formula dialog resources. Wire .uno:FunctionDialog and the formula bar button to a document-bound modeless session, reuse represented function metadata and the actual evaluator for category and search selection, editable formulas and arguments, results, and native acceptance or cancellation. Retain grid reference selection where supported and honor the actual application category and recent function configuration. Restore the optional input classification argument for neutral DOM changes. Port applicable upstream tests within the represented compiler scope, exercise both entry points and dialog lifecycle in Chromium, and run focused repository checks."
  Verify Steps: |-
    PLANNER fallback scaffold for "Connect the Calc Function Wizard to the formula editor". Replace with task-specific acceptance checks when PLANNER context is available.

    1. Review the requested outcome for "Connect the Calc Function Wizard to the formula editor". Expected: the visible result matches ## Summary and stays inside approved scope.
    2. Run the most relevant validation step for this task. Expected: it succeeds without unexpected regressions in touched behavior.
    3. Compare the final result against ## Scope and record any residual follow-up in ## Findings. Expected: open edges are explicit rather than implicit.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T09:57:52.999Z — VERIFY — ok

    By: CODER

    Note: 149 focused tests passed across 21 files. Chromium passed toolbar and keyboard entry, SUM and IF structure, live result, worksheet pointer reference, accepted formula and cancellation. Typecheck, scoped ESLint, formatting, JSDoc, source boundaries, file sizes, provenance and git checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T09:57:52.390Z, excerpt_hash=sha256:c066e49bc3f8803fb6f7ff04325f9846e957f1d2ce5ab21e720149cc333b5487

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030928-R504PR/blueprint/resolved-snapshot.json
    - old_digest: 31696d95928338a4e78dcf7d0f479254b314c5d8bf498e5e7f1ef6559bd5bad9
    - current_digest: 31696d95928338a4e78dcf7d0f479254b314c5d8bf498e5e7f1ef6559bd5bad9
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612030928-R504PR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612030928-R504PR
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
    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts` for the selected Calc wizard, presenter, AutoInput, reference, input mode, name, recalculation, validation and compiler files. Result pass. Evidence 75 tests passed across 16 files. Includes the native wizard opening, category retention, direct array FIND and paste cases.
    - Command `vitest run --config vitest.shared.config.ts src/formula/source/core/api/{compiler-arithmetic,compiler-output}.test.ts src/formula/inc/{grammar,token}.test.ts src/unotools/source/i18n/textsearch-helpers.test.ts --testTimeout=90000 --maxWorkers=1`. Result pass. Evidence 74 tests in five shared formula and native search files.
    - Command `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort` with Chromium keyboard and pointer automation. Result pass. Evidence toolbar and Ctrl+F2 opened the same wizard, SUM accepted and evaluated to 8, Structure contained operands, the IF Structure behavior matched CALC-995, range picking inserted A1, and Cancel left the second target cell empty.
    - Command `npm run typecheck --workspace @vite-office/office -- --incremental` and scoped ESLint, Prettier and JSDoc plus module boundaries, authored file size, provenance and git whitespace checks. Result pass. Evidence 22 source files and 21 runtime provenance records. Capability verification resolved 56 evidence markers.
    - CALC-995 preserves the pinned IF Structure traversal. The original tdf123479 fixture requires OFFSET and CHAR, which are outside the represented formula catalog. Separate focused tests exercise actual matrix entry and nested formula structure through the existing interpreter and compiler.
id_source: "generated"
---
## Summary

Connect the Calc Function Wizard to the formula editor

Use the represented native function catalog and formula evaluator in the pinned LibreOffice Function Wizard workflow, connect the Function Wizard command and button, and restore the optional browser input-change classification contract in the shared editors.

## Scope

- In scope: Use the represented native function catalog and formula evaluator in the pinned LibreOffice Function Wizard workflow, connect the Function Wizard command and button, and restore the optional browser input-change classification contract in the shared editors.
- Out of scope: unrelated refactors not required for "Connect the Calc Function Wizard to the formula editor".

## Plan

Follow the pinned Calc Function Wizard and shared formula dialog resources. Wire .uno:FunctionDialog and the formula bar button to a document-bound modeless session, reuse represented function metadata and the actual evaluator for category and search selection, editable formulas and arguments, results, and native acceptance or cancellation. Retain grid reference selection where supported and honor the actual application category and recent function configuration. Restore the optional input classification argument for neutral DOM changes. Port applicable upstream tests within the represented compiler scope, exercise both entry points and dialog lifecycle in Chromium, and run focused repository checks.

## Verify Steps

PLANNER fallback scaffold for "Connect the Calc Function Wizard to the formula editor". Replace with task-specific acceptance checks when PLANNER context is available.

1. Review the requested outcome for "Connect the Calc Function Wizard to the formula editor". Expected: the visible result matches ## Summary and stays inside approved scope.
2. Run the most relevant validation step for this task. Expected: it succeeds without unexpected regressions in touched behavior.
3. Compare the final result against ## Scope and record any residual follow-up in ## Findings. Expected: open edges are explicit rather than implicit.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T09:57:52.999Z — VERIFY — ok

By: CODER

Note: 149 focused tests passed across 21 files. Chromium passed toolbar and keyboard entry, SUM and IF structure, live result, worksheet pointer reference, accepted formula and cancellation. Typecheck, scoped ESLint, formatting, JSDoc, source boundaries, file sizes, provenance and git checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T09:57:52.390Z, excerpt_hash=sha256:c066e49bc3f8803fb6f7ff04325f9846e957f1d2ce5ab21e720149cc333b5487

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030928-R504PR/blueprint/resolved-snapshot.json
- old_digest: 31696d95928338a4e78dcf7d0f479254b314c5d8bf498e5e7f1ef6559bd5bad9
- current_digest: 31696d95928338a4e78dcf7d0f479254b314c5d8bf498e5e7f1ef6559bd5bad9
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612030928-R504PR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612030928-R504PR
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

- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts` for the selected Calc wizard, presenter, AutoInput, reference, input mode, name, recalculation, validation and compiler files. Result pass. Evidence 75 tests passed across 16 files. Includes the native wizard opening, category retention, direct array FIND and paste cases.
- Command `vitest run --config vitest.shared.config.ts src/formula/source/core/api/{compiler-arithmetic,compiler-output}.test.ts src/formula/inc/{grammar,token}.test.ts src/unotools/source/i18n/textsearch-helpers.test.ts --testTimeout=90000 --maxWorkers=1`. Result pass. Evidence 74 tests in five shared formula and native search files.
- Command `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort` with Chromium keyboard and pointer automation. Result pass. Evidence toolbar and Ctrl+F2 opened the same wizard, SUM accepted and evaluated to 8, Structure contained operands, the IF Structure behavior matched CALC-995, range picking inserted A1, and Cancel left the second target cell empty.
- Command `npm run typecheck --workspace @vite-office/office -- --incremental` and scoped ESLint, Prettier and JSDoc plus module boundaries, authored file size, provenance and git whitespace checks. Result pass. Evidence 22 source files and 21 runtime provenance records. Capability verification resolved 56 evidence markers.
- CALC-995 preserves the pinned IF Structure traversal. The original tdf123479 fixture requires OFFSET and CHAR, which are outside the represented formula catalog. Separate focused tests exercise actual matrix entry and nested formula structure through the existing interpreter and compiler.
