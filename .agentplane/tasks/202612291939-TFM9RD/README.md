---
id: "202612291939-TFM9RD"
title: "Audit Calc deletion dialogs and keyboard interaction"
result_summary: "Keep Calc deletion options paired and focused labels fully visible"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T19:40:33.221Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T19:42:46.952Z"
  updated_by: "CODER"
  note: "Passed 12 targeted tests, 9 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T19:42:47.465Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc deletion options paired and focused labels fully visible"
  evaluated_sha: "43c244b51be5ecf8d0490b3615eb6cf749f6ce5b"
  blueprint_digest: "6b16752964284e69a5d31f5ff5c5bc7ab76126054f569573f8bf5ac964031694"
  evidence_refs:
    - ".agentplane/tasks/202612291939-TFM9RD/README.md"
    - ".agentplane/tasks/202612291939-TFM9RD/quality/20261229-194247465-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291939-TFM9RD/quality/20261229-194247465-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291939-TFM9RD/quality/20261229-194247465-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291939-TFM9RD/blueprint/resolved-snapshot.json"
    - "43c244b51be5ecf8d0490b3615eb6cf749f6ce5b"
  findings:
    - "Passed 12 targeted tests, 9 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "43c244b51be5ecf8d0490b3615eb6cf749f6ce5b"
  message: "🐛 TFM9RD code: Keep Calc deletion options paired and focused labels fully visible"
comments:
  -
    author: "CODER"
    body: "Start: Keep Delete Contents options in the upstream two-column order where space permits, with a single column on narrow panels. Ensure keyboard navigation reveals the complete focused option. Check Delete Sheet alongside the shared surface."
  -
    author: "CODER"
    body: "Verified: Passed 12 targeted tests, 9 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T19:40:33.577Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Keep Delete Contents options in the upstream two-column order where space permits, with a single column on narrow panels. Ensure keyboard navigation reveals the complete focused option. Check Delete Sheet alongside the shared surface."
  -
    type: "verify"
    at: "2026-12-29T19:42:46.952Z"
    author: "CODER"
    state: "ok"
    note: "Passed 12 targeted tests, 9 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T19:43:38.951Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 12 targeted tests, 9 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T19:43:38.952Z"
doc_updated_by: "CODER"
description: "Check existing Calc Delete Contents and Delete Sheet dialogs against pinned resources, including compact layout, keyboard focus and state. Correct verified gaps without adding UI."
sections:
  Summary: |-
    Audit Calc deletion dialogs and keyboard interaction

    Check existing Calc Delete Contents and Delete Sheet dialogs against pinned resources, including compact layout, keyboard focus and state. Correct verified gaps without adding UI.
  Scope: |-
    - In scope: Check existing Calc Delete Contents and Delete Sheet dialogs against pinned resources, including compact layout, keyboard focus and state. Correct verified gaps without adding UI.
    - Out of scope: unrelated refactors not required for "Audit Calc deletion dialogs and keyboard interaction".
  Plan: "Keep Delete Contents options in the upstream two-column order where space permits, with a single column on narrow panels. Ensure keyboard navigation reveals the complete focused option. Check Delete Sheet alongside the shared surface."
  Verify Steps: "Compare pinned deletecontents.ui and delcodlg.cxx with the existing controls. Verify column placement, opaque surfaces, compact and enlarged layouts, keyboard focus and accepted choices in Chrome. Run targeted Calc deletion tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T19:42:46.952Z — VERIFY — ok

    By: CODER

    Note: Passed 12 targeted tests, 9 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:42:46.309Z, excerpt_hash=sha256:fa0c785502f5b401e2fbcafc857a9d38904ff049e64e5886495e9c6de475c597

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291939-TFM9RD/blueprint/resolved-snapshot.json
    - old_digest: 6b16752964284e69a5d31f5ff5c5bc7ab76126054f569573f8bf5ac964031694
    - current_digest: 6b16752964284e69a5d31f5ff5c5bc7ab76126054f569573f8bf5ac964031694
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291939-TFM9RD

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291939-TFM9RD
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.TFM9RD.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc delete option"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.TFM9RD.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc delete options preserve"
    Result: failed before implementation. Formulas row only 70 percent visible during Tab travel and three columns at 480px with overlay scrollbars. Corrected the narrow layout test to check a single column at 280px and pairs where space permits at 320px.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-clear-contents.test.tsx calc-sheet-delete.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.TFM9RD.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc delet|Calc sheet question"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx
    Result: pass
    Evidence: Compared pinned deletecontents.ui grid attachments and delcodlg.cxx flags with the Calc controls. Verified option pairs, visibility during keyboard navigation, opaque backgrounds and confirmation behavior.
    Scope: Existing Calc deletion dialogs. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Calc deletion dialogs and keyboard interaction

Check existing Calc Delete Contents and Delete Sheet dialogs against pinned resources, including compact layout, keyboard focus and state. Correct verified gaps without adding UI.

## Scope

- In scope: Check existing Calc Delete Contents and Delete Sheet dialogs against pinned resources, including compact layout, keyboard focus and state. Correct verified gaps without adding UI.
- Out of scope: unrelated refactors not required for "Audit Calc deletion dialogs and keyboard interaction".

## Plan

Keep Delete Contents options in the upstream two-column order where space permits, with a single column on narrow panels. Ensure keyboard navigation reveals the complete focused option. Check Delete Sheet alongside the shared surface.

## Verify Steps

Compare pinned deletecontents.ui and delcodlg.cxx with the existing controls. Verify column placement, opaque surfaces, compact and enlarged layouts, keyboard focus and accepted choices in Chrome. Run targeted Calc deletion tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T19:42:46.952Z — VERIFY — ok

By: CODER

Note: Passed 12 targeted tests, 9 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:42:46.309Z, excerpt_hash=sha256:fa0c785502f5b401e2fbcafc857a9d38904ff049e64e5886495e9c6de475c597

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291939-TFM9RD/blueprint/resolved-snapshot.json
- old_digest: 6b16752964284e69a5d31f5ff5c5bc7ab76126054f569573f8bf5ac964031694
- current_digest: 6b16752964284e69a5d31f5ff5c5bc7ab76126054f569573f8bf5ac964031694
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291939-TFM9RD

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291939-TFM9RD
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.TFM9RD.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc delete option"
Command: node_modules/.bin/playwright test --config apps/office/playwright.TFM9RD.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc delete options preserve"
Result: failed before implementation. Formulas row only 70 percent visible during Tab travel and three columns at 480px with overlay scrollbars. Corrected the narrow layout test to check a single column at 280px and pairs where space permits at 320px.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-clear-contents.test.tsx calc-sheet-delete.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.TFM9RD.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc delet|Calc sheet question"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx
Result: pass
Evidence: Compared pinned deletecontents.ui grid attachments and delcodlg.cxx flags with the Calc controls. Verified option pairs, visibility during keyboard navigation, opaque backgrounds and confirmation behavior.
Scope: Existing Calc deletion dialogs. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
