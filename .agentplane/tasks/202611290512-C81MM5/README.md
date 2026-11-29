---
id: "202611290512-C81MM5"
title: "Connect Writer native content anchor commands"
result_summary: "Connected native content Anchor menus, fly origin geometry, inline image markers and format history."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
  - "writer"
verify:
  - "Check native anchor mutation, generated menus, selected frame state, Undo and Redo, focused browser and static checks."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T05:12:24.428Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T05:22:41.540Z"
  updated_by: "CODER"
  note: "77 focused Writer and native history tests, two production Chromium anchor flows, two resource tests, both type checks, the build, static checks and complete provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T05:22:42.105Z"
  updated_by: "EVALUATOR"
  note: "Selected Writer fly context and Format Anchor menus route native content-anchor changes with original inline marker exchange and format history."
  evaluated_sha: "08fb9478e4ce1e2ecc2661790a671a9e05f1a50c"
  blueprint_digest: "d2b1c3914e09d6f7d5b93a4e9ebacd335ea67c590e464d4231c5283af1fc83c2"
  evidence_refs:
    - ".agentplane/tasks/202611290512-C81MM5/README.md"
    - ".agentplane/tasks/202611290512-C81MM5/quality/20261129-052242105-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290512-C81MM5/quality/20261129-052242105-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290512-C81MM5/quality/20261129-052242105-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290512-C81MM5/blueprint/resolved-snapshot.json"
    - "apps/office/src/sw/source/uibase/shells/native-fly-anchor.test.ts"
    - "apps/office/e2e/writer-fly-anchor.spec.ts"
  findings:
    - "Tests cover selected image and text frame admission, the original radio order, undo and redo, and source restoration ordering in WRITER-799."
commit:
  hash: "08fb9478e4ce1e2ecc2661790a671a9e05f1a50c"
  message: "🧩 C81MM5 code: Connect Writer content anchor commands and history"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: targeted Writer native state, format history, source resource, and Chromium Anchor flows passed for the original selected fly."
events:
  -
    type: "status"
    at: "2026-11-29T05:12:32.015Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-29T05:22:41.540Z"
    author: "CODER"
    state: "ok"
    note: "77 focused Writer and native history tests, two production Chromium anchor flows, two resource tests, both type checks, the build, static checks and complete provenance passed."
  -
    type: "status"
    at: "2026-11-29T05:23:52.277Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: targeted Writer native state, format history, source resource, and Chromium Anchor flows passed for the original selected fly."
doc_version: 3
doc_updated_at: "2026-11-29T05:23:52.278Z"
doc_updated_by: "CODER"
description: "Generate the selected-object Anchor popup from pinned resources; resolve paragraph and character attachment through represented browser geometry, migrate inline graphic markers without replacing their formats, and preserve the source fly-anchor format undo contract."
sections:
  Summary: |-
    Connect Writer native content anchor commands

    Generate the selected-object Anchor popup from pinned resources; resolve paragraph and character attachment through represented browser geometry, migrate inline graphic markers without replacing their formats, and preserve the source fly-anchor format undo contract.
  Scope: |-
    - In scope: Generate the selected-object Anchor popup from pinned resources; resolve paragraph and character attachment through represented browser geometry, migrate inline graphic markers without replacing their formats, and preserve the source fly-anchor format undo contract.
    - Out of scope: unrelated refactors not required for "Connect Writer native content anchor commands".
  Plan: |-
    1. Bind the pinned Anchor popup and native checked and protection states.
    2. Resolve the anchor from the original fly position and apply native anchor items including marker migration and orientation defaults. Restore original native attributes and the marker from format history.
    3. Verify real selected-frame and image flows, layout and item ownership with targeted tests and required checks.
  Verify Steps: "Run focused fly anchor, hint ownership, format history, resource, selection and layout tests. Verify actual painted floating and inline graphic transitions, frame paragraph/character state, Undo and Redo in Chromium. Run TypeScript, build, scoped lint, format, dependencies and provenance checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T05:22:41.540Z — VERIFY — ok

    By: CODER

    Note: 77 focused Writer and native history tests, two production Chromium anchor flows, two resource tests, both type checks, the build, static checks and complete provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:22:40.877Z, excerpt_hash=sha256:1a4aaa075911bd67342bd36bd446201794b0adfdb60da07582ad12fcb829a327

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290512-C81MM5/blueprint/resolved-snapshot.json
    - old_digest: d2b1c3914e09d6f7d5b93a4e9ebacd335ea67c590e464d4231c5283af1fc83c2
    - current_digest: d2b1c3914e09d6f7d5b93a4e9ebacd335ea67c590e464d4231c5283af1fc83c2
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290512-C81MM5

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290512-C81MM5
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
    - Command: from apps/office, `../../node_modules/.bin/vitest run --config vitest.writer.config.ts --maxWorkers 1 --testTimeout 120000 src/sw/source/uibase/shells/native-fly-anchor.test.ts src/sw/source/uibase/shells/native-frame-{wrap-dialog,wrap,alignment}.test.ts src/sw/source/core/txtnode/atrflyin.test.ts src/sw/browser/editor/native-context-menu.test.tsx src/sw/browser/presentation/{native-command-popup,WriterMenuBar}.test.tsx src/sw/source/core/objectpositioning/anchoredobjectposition.test.ts`. Result: pass. Evidence: 62 tests in nine files. Scope: selected-fly anchor slots, retained native marker and format identity, source orientation defaults and undo offset, protection, existing alignment, Wrap and menus.
    - Command: from apps/office, `../../node_modules/.bin/vitest run --config vitest.writer.config.ts --maxWorkers 1 --testTimeout 120000 src/sw/source/core/undo/{native-format-attr-capture,native-format-attribute-notify-history,SwUndoFmt.native}.test.ts`. Result: pass. Evidence: 15 tests in three files. Scope: existing native format change capture, notifications and history.
    - Command: `./node_modules/.bin/playwright test --config output/playwright/writer-anchor.config.ts --project writer --workers 1 --timeout 45000 --output output/playwright/writer-anchor-final-results writer-fly-anchor.spec.ts`. Result: pass. Evidence: two production Chromium scenarios. Scope: native Anchor context popup, Format menu availability, source labels and radio order, real image movement between floating paint and inline marker, and Undo/Redo.
    - Commands: from apps/office, `../../node_modules/.bin/tsc --noEmit --singleThreaded --incremental --tsBuildInfoFile ../../output/playwright/writer-fly-navigation.tsbuildinfo` and `../../node_modules/.bin/vite build`. Repository root: `npm run typecheck:tools`, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-provenance`, `npm run check:writer-resources`, scoped ESLint and Prettier, `git diff --check`, `ap doctor` and `node .agentplane/policy/check-routing.mjs`. Result: pass. Evidence: 3304 source provenance records, two resource tests and no static errors; Doctor has the known hook-shim readiness warning.
    - The browser geometry resolves mounted text and uses the actual fly origin. Full native physical layout, attachment to page/frame and the inline text-frame renderer remain outside this slice. The tdf141557 TransformDialog scenario uses a DrawPage shape; its equivalent selected-image marker migration is exercised by the production Anchor menu test. The full application suite was excluded by the user.
id_source: "generated"
---
## Summary

Connect Writer native content anchor commands

Generate the selected-object Anchor popup from pinned resources; resolve paragraph and character attachment through represented browser geometry, migrate inline graphic markers without replacing their formats, and preserve the source fly-anchor format undo contract.

## Scope

- In scope: Generate the selected-object Anchor popup from pinned resources; resolve paragraph and character attachment through represented browser geometry, migrate inline graphic markers without replacing their formats, and preserve the source fly-anchor format undo contract.
- Out of scope: unrelated refactors not required for "Connect Writer native content anchor commands".

## Plan

1. Bind the pinned Anchor popup and native checked and protection states.
2. Resolve the anchor from the original fly position and apply native anchor items including marker migration and orientation defaults. Restore original native attributes and the marker from format history.
3. Verify real selected-frame and image flows, layout and item ownership with targeted tests and required checks.

## Verify Steps

Run focused fly anchor, hint ownership, format history, resource, selection and layout tests. Verify actual painted floating and inline graphic transitions, frame paragraph/character state, Undo and Redo in Chromium. Run TypeScript, build, scoped lint, format, dependencies and provenance checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T05:22:41.540Z — VERIFY — ok

By: CODER

Note: 77 focused Writer and native history tests, two production Chromium anchor flows, two resource tests, both type checks, the build, static checks and complete provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:22:40.877Z, excerpt_hash=sha256:1a4aaa075911bd67342bd36bd446201794b0adfdb60da07582ad12fcb829a327

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290512-C81MM5/blueprint/resolved-snapshot.json
- old_digest: d2b1c3914e09d6f7d5b93a4e9ebacd335ea67c590e464d4231c5283af1fc83c2
- current_digest: d2b1c3914e09d6f7d5b93a4e9ebacd335ea67c590e464d4231c5283af1fc83c2
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290512-C81MM5

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290512-C81MM5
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

- Command: from apps/office, `../../node_modules/.bin/vitest run --config vitest.writer.config.ts --maxWorkers 1 --testTimeout 120000 src/sw/source/uibase/shells/native-fly-anchor.test.ts src/sw/source/uibase/shells/native-frame-{wrap-dialog,wrap,alignment}.test.ts src/sw/source/core/txtnode/atrflyin.test.ts src/sw/browser/editor/native-context-menu.test.tsx src/sw/browser/presentation/{native-command-popup,WriterMenuBar}.test.tsx src/sw/source/core/objectpositioning/anchoredobjectposition.test.ts`. Result: pass. Evidence: 62 tests in nine files. Scope: selected-fly anchor slots, retained native marker and format identity, source orientation defaults and undo offset, protection, existing alignment, Wrap and menus.
- Command: from apps/office, `../../node_modules/.bin/vitest run --config vitest.writer.config.ts --maxWorkers 1 --testTimeout 120000 src/sw/source/core/undo/{native-format-attr-capture,native-format-attribute-notify-history,SwUndoFmt.native}.test.ts`. Result: pass. Evidence: 15 tests in three files. Scope: existing native format change capture, notifications and history.
- Command: `./node_modules/.bin/playwright test --config output/playwright/writer-anchor.config.ts --project writer --workers 1 --timeout 45000 --output output/playwright/writer-anchor-final-results writer-fly-anchor.spec.ts`. Result: pass. Evidence: two production Chromium scenarios. Scope: native Anchor context popup, Format menu availability, source labels and radio order, real image movement between floating paint and inline marker, and Undo/Redo.
- Commands: from apps/office, `../../node_modules/.bin/tsc --noEmit --singleThreaded --incremental --tsBuildInfoFile ../../output/playwright/writer-fly-navigation.tsbuildinfo` and `../../node_modules/.bin/vite build`. Repository root: `npm run typecheck:tools`, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-provenance`, `npm run check:writer-resources`, scoped ESLint and Prettier, `git diff --check`, `ap doctor` and `node .agentplane/policy/check-routing.mjs`. Result: pass. Evidence: 3304 source provenance records, two resource tests and no static errors; Doctor has the known hook-shim readiness warning.
- The browser geometry resolves mounted text and uses the actual fly origin. Full native physical layout, attachment to page/frame and the inline text-frame renderer remain outside this slice. The tdf141557 TransformDialog scenario uses a DrawPage shape; its equivalent selected-image marker migration is exercised by the production Anchor menu test. The full application suite was excluded by the user.
