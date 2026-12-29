---
id: "202612291745-2EZE4T"
title: "Align Calc Show Changes range picker with upstream"
result_summary: "Keep Calc Show Changes range picking active and use native icons"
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
  updated_at: "2026-12-29T17:45:33.553Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T17:48:43.199Z"
  updated_by: "CODER"
  note: "Passed 9 targeted Calc tests, Chrome Show Changes scenario at three viewport sizes, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T17:48:43.717Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc Show Changes range picking active and use native icons"
  evaluated_sha: "f9b26cf233ef5d8c1ef2362b94455d3840f2701f"
  blueprint_digest: "f204a3134fb7cee6a45c418bfd0554de058b00dc9d8d31d045cf4d19fe487dbe"
  evidence_refs:
    - ".agentplane/tasks/202612291745-2EZE4T/README.md"
    - ".agentplane/tasks/202612291745-2EZE4T/quality/20261229-174843717-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291745-2EZE4T/quality/20261229-174843717-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291745-2EZE4T/quality/20261229-174843717-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291745-2EZE4T/blueprint/resolved-snapshot.json"
    - "f9b26cf233ef5d8c1ef2362b94455d3840f2701f"
  findings:
    - "Passed 9 targeted Calc tests, Chrome Show Changes scenario at three viewport sizes, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "f9b26cf233ef5d8c1ef2362b94455d3840f2701f"
  message: "🐛 2EZE4T code: Keep Calc Show Changes range picking active and use native icons"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Show Changes range dialog behavior."
  -
    author: "CODER"
    body: "Verified: Passed 9 targeted Calc tests, Chrome Show Changes scenario at three viewport sizes, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T17:45:33.913Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Show Changes range dialog behavior."
  -
    type: "verify"
    at: "2026-12-29T17:48:43.199Z"
    author: "CODER"
    state: "ok"
    note: "Passed 9 targeted Calc tests, Chrome Show Changes scenario at three viewport sizes, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T17:49:49.145Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 9 targeted Calc tests, Chrome Show Changes scenario at three viewport sizes, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T17:49:49.146Z"
doc_updated_by: "CODER"
description: "Correct the existing Show Changes dialog reference control, appearance, focus and completion behavior using the pinned Calc implementation and targeted tests."
sections:
  Summary: |-
    Align Calc Show Changes range picker with upstream

    Correct the existing Show Changes dialog reference control, appearance, focus and completion behavior using the pinned Calc implementation and targeted tests.
  Scope: |-
    - In scope: Correct the existing Show Changes dialog reference control, appearance, focus and completion behavior using the pinned Calc implementation and targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc Show Changes range picker with upstream".
  Plan: "Compare Show Changes range picker to pinned Calc, reproduce discrepancies in targeted tests, fix existing picker presentation and completion, run targeted checks and close."
  Verify Steps: |-
    1. Compare Show Changes picker with pinned highred.cxx.
    2. Run targeted Calc Show Changes tests covering the icon and reference completion.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T17:48:43.199Z — VERIFY — ok

    By: CODER

    Note: Passed 9 targeted Calc tests, Chrome Show Changes scenario at three viewport sizes, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:48:42.556Z, excerpt_hash=sha256:9cdb6ebc698b3a50269966ec2f9563f18759804965ecb4b70b2c5ec262776788

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291745-2EZE4T/blueprint/resolved-snapshot.json
    - old_digest: f204a3134fb7cee6a45c418bfd0554de058b00dc9d8d31d045cf4d19fe487dbe
    - current_digest: f204a3134fb7cee6a45c418bfd0554de058b00dc9d8d31d045cf4d19fe487dbe
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291745-2EZE4T

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291745-2EZE4T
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
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-show-changes calc-advanced-filter --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.2EZE4T.config.ts --workers=1 --project=calc dialog-surfaces.spec.ts --timeout=45000 -g "Show Changes"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-show-changes.test.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScHighlightChgDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-show-changes.test.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScHighlightChgDlg.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-show-changes.test.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScHighlightChgDlg.tsx
    Result: pass
    Evidence: Compared highred.cxx RefHandle, IsRefInputMode and RefInputDone and the clock images in redlinefilterpage.ui. Initial browser test found no picker image. Right-aligned the collapsed picker after observing that it intercepted D4. Verified both time icons, repeated picks, Enter and Escape completion, focused field visibility, opaque panel and layout at 640x360, 320x600 and 1280x800. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Calc Show Changes controls and associated regression tests.
id_source: "generated"
---
## Summary

Align Calc Show Changes range picker with upstream

Correct the existing Show Changes dialog reference control, appearance, focus and completion behavior using the pinned Calc implementation and targeted tests.

## Scope

- In scope: Correct the existing Show Changes dialog reference control, appearance, focus and completion behavior using the pinned Calc implementation and targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc Show Changes range picker with upstream".

## Plan

Compare Show Changes range picker to pinned Calc, reproduce discrepancies in targeted tests, fix existing picker presentation and completion, run targeted checks and close.

## Verify Steps

1. Compare Show Changes picker with pinned highred.cxx.
2. Run targeted Calc Show Changes tests covering the icon and reference completion.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T17:48:43.199Z — VERIFY — ok

By: CODER

Note: Passed 9 targeted Calc tests, Chrome Show Changes scenario at three viewport sizes, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:48:42.556Z, excerpt_hash=sha256:9cdb6ebc698b3a50269966ec2f9563f18759804965ecb4b70b2c5ec262776788

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291745-2EZE4T/blueprint/resolved-snapshot.json
- old_digest: f204a3134fb7cee6a45c418bfd0554de058b00dc9d8d31d045cf4d19fe487dbe
- current_digest: f204a3134fb7cee6a45c418bfd0554de058b00dc9d8d31d045cf4d19fe487dbe
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291745-2EZE4T

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291745-2EZE4T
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

Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-show-changes calc-advanced-filter --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.2EZE4T.config.ts --workers=1 --project=calc dialog-surfaces.spec.ts --timeout=45000 -g "Show Changes"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-show-changes.test.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScHighlightChgDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-show-changes.test.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScHighlightChgDlg.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-show-changes.test.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScHighlightChgDlg.tsx
Result: pass
Evidence: Compared highred.cxx RefHandle, IsRefInputMode and RefInputDone and the clock images in redlinefilterpage.ui. Initial browser test found no picker image. Right-aligned the collapsed picker after observing that it intercepted D4. Verified both time icons, repeated picks, Enter and Escape completion, focused field visibility, opaque panel and layout at 640x360, 320x600 and 1280x800. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Calc Show Changes controls and associated regression tests.
