---
applyTo: "backend/tests/**,frontend/**/*.test.*,frontend/**/*.spec.*,frontend/src/setup.ts,e2e/**"
---

# Testing Instructions

## General principles

- Test observable behavior and public contracts.
- Prefer deterministic tests.
- Keep tests independent and repeatable.
- Use meaningful test names.
- Cover relevant success, failure and boundary conditions.
- Do not use arbitrary sleeps.
- Do not weaken assertions to make failing tests pass.
- Do not introduce retries to conceal flaky tests.

## Backend tests

- Use xUnit and existing test infrastructure.
- Use WebApplicationFactory for HTTP integration tests.
- Test real request pipelines where applicable.
- Test cancellation, concurrency and resource cleanup.
- Verify HTTP status codes and response contracts.
- Avoid mocking implementation details unnecessarily.

## Frontend tests

- Use Vitest and React Testing Library.
- Prefer accessible queries such as getByRole.
- Use userEvent for user interactions.
- Test behavior rather than component internals.
- Verify asynchronous state transitions and cleanup.

## Playwright

- Use the existing cross-browser configuration.
- Preserve Chromium, Firefox and WebKit coverage.
- Use Playwright assertions and automatic waiting.
- Avoid waitForTimeout for synchronization.
- Preserve test isolation.
- Collect useful diagnostics on failure.
- Support both development-server and Docker execution modes.

## Coverage

Coverage is a quality indicator, not a substitute for meaningful
behavioral assertions.

Do not exclude production code merely to increase coverage.
Preserve existing SonarQube coverage configuration.

