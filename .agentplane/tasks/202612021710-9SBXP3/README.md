---
id: "202612021710-9SBXP3"
title: "Wire Calc native text transliteration and cycle case"
result_summary: "Connected the ten source text commands for Calc, including native edit and worksheet selection, width and kana, and worksheet history."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run scoped Calc, EditEngine, transliteration and menu tests plus static boundary and provenance validation."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T17:11:13.551Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T03:18:21.155Z"
  updated_by: "CODER"
  note: "142 targeted tests across 12 files passed. Chromium confirmed the selection, case cycle and width commands. Typecheck, formatting, lint, JSDoc, module boundaries, file sizes, provenance and semantic inventory passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T03:18:21.801Z"
  updated_by: "EVALUATOR"
  note: "All original Calc text modes are connected with native selection, cell storage and history."
  evaluated_sha: "4b1cbbcb668bb41b6cae312c546425c04cbfaff2"
  blueprint_digest: "101e14ee1f72d0a2e9a3cad1f2ea0d978b90eaf8655144ea7e22a343e6ded74d"
  evidence_refs:
    - ".agentplane/tasks/202612021710-9SBXP3/README.md"
    - ".agentplane/tasks/202612021710-9SBXP3/quality/20261203-031821801-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021710-9SBXP3/quality/20261203-031821801-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021710-9SBXP3/quality/20261203-031821801-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021710-9SBXP3/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-transliteration.test.tsx"
    - "apps/office/src/sc/source/core/tool/editeng-transliteration.test.ts"
  findings:
    - "Pinned EditEngine and Calc case fixtures, scoped common services and Chromium validate the behavior. Upstream quirks are recorded in CALC-962 through CALC-964 and WRITER-815."
commit:
  hash: "4b1cbbcb668bb41b6cae312c546425c04cbfaff2"
  message: "✨ 9SBXP3 calc: connect source text transliteration"
comments:
  -
    author: "CODER"
    body: "Start: Implement the original worksheet and edit-shell transliteration family and transfer its pinned regressions."
  -
    author: "CODER"
    body: "Verified: 142 targeted tests, Chromium selection and case cycling, and repository checks."
events:
  -
    type: "status"
    at: "2026-12-02T17:11:13.937Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Implement the original worksheet and edit-shell transliteration family and transfer its pinned regressions."
  -
    type: "verify"
    at: "2026-12-03T03:18:21.155Z"
    author: "CODER"
    state: "ok"
    note: "142 targeted tests across 12 files passed. Chromium confirmed the selection, case cycle and width commands. Typecheck, formatting, lint, JSDoc, module boundaries, file sizes, provenance and semantic inventory passed."
  -
    type: "status"
    at: "2026-12-03T03:20:11.883Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 142 targeted tests, Chromium selection and case cycling, and repository checks."
doc_version: 3
doc_updated_at: "2026-12-03T03:20:11.885Z"
doc_updated_by: "CODER"
description: "Implement the pinned Format > Text case and width/kana family across worksheet selection and active edit views. Reuse native transliteration bodies, implement title/sentence boundary and offset owners, preserve rich runs, fields, sheet marks, CJK state, native undo/redo and cycle ordering. Transfer pinned Calc and EditEngine regressions and record suspected upstream behavior."
sections:
  Summary: |-
    Wire Calc native text transliteration and cycle case

    Implement the pinned Format > Text case and width/kana family across worksheet selection and active edit views. Reuse native transliteration bodies, implement title/sentence boundary and offset owners, preserve rich runs, fields, sheet marks, CJK state, native undo/redo and cycle ordering. Transfer pinned Calc and EditEngine regressions and record suspected upstream behavior.
  Scope: |-
    - In scope: Implement the pinned Format > Text case and width/kana family across worksheet selection and active edit views. Reuse native transliteration bodies, implement title/sentence boundary and offset owners, preserve rich runs, fields, sheet marks, CJK state, native undo/redo and cycle ordering. Transfer pinned Calc and EditEngine regressions and record suspected upstream behavior.
    - Out of scope: unrelated refactors not required for "Wire Calc native text transliteration and cycle case".
  Plan: "Extend the native transliteration and EditEngine owners for case, width and kana, including locale, source segmentation and offset-aware mutation. Add the original Calc document operation and undo, worksheet/edit dispatch and feature visibility, and pinned source fixtures. Keep scope to text transliteration and its shared dependencies."
  Verify Steps: |-
    1. Run targeted Calc UI and document tests, transferred EditEngine and Calc regressions, and existing affected transliteration/clipboard tests. Verify whole/multi-range edits, protected selection, untouched formulas, rich fields, undo/redo, cycle order, active-editor behavior and CJK visibility.
    2. Check mounted UI and actual menu and accelerator flows in Chromium.
    3. Run office typecheck, scoped lint/format, module boundaries, size, JSDoc, registry provenance and git diff checks. Record upstream quirks and bounded platform gaps.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T03:18:21.155Z — VERIFY — ok

    By: CODER

    Note: 142 targeted tests across 12 files passed. Chromium confirmed the selection, case cycle and width commands. Typecheck, formatting, lint, JSDoc, module boundaries, file sizes, provenance and semantic inventory passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T03:18:20.046Z, excerpt_hash=sha256:58d1a9fe54a1b3813fdc0ff5593357f81526f6b388ae792a6b9d69fb421c8906

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021710-9SBXP3/blueprint/resolved-snapshot.json
    - old_digest: 101e14ee1f72d0a2e9a3cad1f2ea0d978b90eaf8655144ea7e22a343e6ded74d
    - current_digest: 101e14ee1f72d0a2e9a3cad1f2ea0d978b90eaf8655144ea7e22a343e6ded74d
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021710-9SBXP3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021710-9SBXP3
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
    - Command: The two scoped Vitest invocations retained in the verification log. Calc coverage includes the source worksheet and EditEngine transliteration cases, text-size handling, clipboard, Unicode notation and escapement. Shared coverage includes wrapper, width/kana, case-ignore, Unicode word boundaries, rich content transfer and native edit objects.
      Result: pass. The original split selection, multiline and whitespace regressions are ported. Additional tests cover protected selection, native formulas, worksheet undo/redo/repeat, selected sheets, field preservation and shared length-changing undo.
    - Command: npm run typecheck --workspace @vite-office/office, scoped Prettier and ESLint, node scripts/check-module-boundaries.mjs, node scripts/check-file-size.mjs, scoped JSDoc and registry checks, and git diff --check.
      Result: pass. The registry check validates 29 affected production records at the pinned LibreOffice baseline and the existing ICU sentence-rule resources.
    - Command: Local Vite /calc using Playwright Chromium. Expanded Format > Text and invoked UPPERCASE on a keyboard-selected word in A1. Committed A1, used Shift+F3 twice, then invoked Full-width.
      Result: pass. Browser results were left NATIVE right with NATIVE selected, Left Native Right, Left native right, and Ｌｅｆｔ　ｎａｔｉｖｅ　ｒｉｇｈｔ.
    - Source behavior is documented in CALC-962 through CALC-964, with the shared title-case issue cross-referenced in WRITER-815. The browser retains its established edit-history boundary while shared EditEngine undo and worksheet history are covered.
id_source: "generated"
---
## Summary

Wire Calc native text transliteration and cycle case

Implement the pinned Format > Text case and width/kana family across worksheet selection and active edit views. Reuse native transliteration bodies, implement title/sentence boundary and offset owners, preserve rich runs, fields, sheet marks, CJK state, native undo/redo and cycle ordering. Transfer pinned Calc and EditEngine regressions and record suspected upstream behavior.

## Scope

- In scope: Implement the pinned Format > Text case and width/kana family across worksheet selection and active edit views. Reuse native transliteration bodies, implement title/sentence boundary and offset owners, preserve rich runs, fields, sheet marks, CJK state, native undo/redo and cycle ordering. Transfer pinned Calc and EditEngine regressions and record suspected upstream behavior.
- Out of scope: unrelated refactors not required for "Wire Calc native text transliteration and cycle case".

## Plan

Extend the native transliteration and EditEngine owners for case, width and kana, including locale, source segmentation and offset-aware mutation. Add the original Calc document operation and undo, worksheet/edit dispatch and feature visibility, and pinned source fixtures. Keep scope to text transliteration and its shared dependencies.

## Verify Steps

1. Run targeted Calc UI and document tests, transferred EditEngine and Calc regressions, and existing affected transliteration/clipboard tests. Verify whole/multi-range edits, protected selection, untouched formulas, rich fields, undo/redo, cycle order, active-editor behavior and CJK visibility.
2. Check mounted UI and actual menu and accelerator flows in Chromium.
3. Run office typecheck, scoped lint/format, module boundaries, size, JSDoc, registry provenance and git diff checks. Record upstream quirks and bounded platform gaps.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T03:18:21.155Z — VERIFY — ok

By: CODER

Note: 142 targeted tests across 12 files passed. Chromium confirmed the selection, case cycle and width commands. Typecheck, formatting, lint, JSDoc, module boundaries, file sizes, provenance and semantic inventory passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T03:18:20.046Z, excerpt_hash=sha256:58d1a9fe54a1b3813fdc0ff5593357f81526f6b388ae792a6b9d69fb421c8906

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021710-9SBXP3/blueprint/resolved-snapshot.json
- old_digest: 101e14ee1f72d0a2e9a3cad1f2ea0d978b90eaf8655144ea7e22a343e6ded74d
- current_digest: 101e14ee1f72d0a2e9a3cad1f2ea0d978b90eaf8655144ea7e22a343e6ded74d
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021710-9SBXP3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021710-9SBXP3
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

- Command: The two scoped Vitest invocations retained in the verification log. Calc coverage includes the source worksheet and EditEngine transliteration cases, text-size handling, clipboard, Unicode notation and escapement. Shared coverage includes wrapper, width/kana, case-ignore, Unicode word boundaries, rich content transfer and native edit objects.
  Result: pass. The original split selection, multiline and whitespace regressions are ported. Additional tests cover protected selection, native formulas, worksheet undo/redo/repeat, selected sheets, field preservation and shared length-changing undo.
- Command: npm run typecheck --workspace @vite-office/office, scoped Prettier and ESLint, node scripts/check-module-boundaries.mjs, node scripts/check-file-size.mjs, scoped JSDoc and registry checks, and git diff --check.
  Result: pass. The registry check validates 29 affected production records at the pinned LibreOffice baseline and the existing ICU sentence-rule resources.
- Command: Local Vite /calc using Playwright Chromium. Expanded Format > Text and invoked UPPERCASE on a keyboard-selected word in A1. Committed A1, used Shift+F3 twice, then invoked Full-width.
  Result: pass. Browser results were left NATIVE right with NATIVE selected, Left Native Right, Left native right, and Ｌｅｆｔ　ｎａｔｉｖｅ　ｒｉｇｈｔ.
- Source behavior is documented in CALC-962 through CALC-964, with the shared title-case issue cross-referenced in WRITER-815. The browser retains its established edit-history boundary while shared EditEngine undo and worksheet history are covered.
