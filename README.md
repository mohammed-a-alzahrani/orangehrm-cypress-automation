# OrangeHRM – Cypress E2E Tests

[![Cypress Tests](https://github.com/mohammed-a-alzahrani/orangehrm-cypress-automation/actions/workflows/cypress.yml/badge.svg)](https://github.com/mohammed-a-alzahrani/orangehrm-cypress-automation/actions/workflows/cypress.yml)

Automated end-to-end tests for the OrangeHRM demo app (https://opensource-demo.orangehrmlive.com), written with Cypress (JavaScript).

## Structure
- `cypress/e2e/1-waterfall/` – waterfall-style end-to-end script (`waterfall.cy.js`)
- `cypress/e2e/2-agile-sprints/` – one spec per sprint (`sprint1` to `sprint5`) and `integration.cy.js` that runs them together
- `cypress/e2e/3-custom-commands/` – examples using the custom commands
- `cypress/e2e/4-experiments/` – practice files (before/after hooks, single-file agile version)
- `cypress/support/commands.js` – custom commands (`Visitlogin`, `Logout`, `openMenu`, `deleteTableRow`, `uploadFixtureFile`, `clearAllInputs`)
- `cypress/fixtures/` – test files used by uploads
- `cypress.config.js` – Cypress config and Mochawesome reporter

## Setup
```bash
npm install
npm run cy:open     # interactive runner
npm run cy:run      # headless run (about 90 seconds), generates Mochawesome HTML report
```

## Notes
- `testIsolation: false` is set on purpose: the specs run in one browser session so the flows can build on each other (integration/regression style). Tests are therefore order-dependent.
- Reports are written to `cypress/reports/` and videos to `cypress/videos/` (both ignored by git).
- CI: GitHub Actions runs `2-agile-sprints/integration.cy.js` on every push to `main` and saves the Mochawesome report as a build artifact.
