# EVALUATOR opinion: pass

Calc follows the native cursor after hiding an active row or column.

## Findings
- Both axes restore the incoming line through C3:D4, and offscreen displacement updates scroll and selection anchor.

## Evidence
- .agentplane/tasks/202612211615-AZBSD5/README.md
- apps/office/e2e/calc/cell-selection.spec.ts
- apps/office/src/sc/source/ui/view/column-width.test.ts

## Missing Tests
- none recorded

## Hidden Assumptions
- none recorded

## Residual Risks
- Targeted Chrome and Calc checks only.
