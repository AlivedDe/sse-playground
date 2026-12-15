---
applyTo: "frontend/src/**/*.{ts,tsx,css}"
---

# Frontend Engineering Instructions

## React and TypeScript

- Use functional React components and hooks.
- Preserve TypeScript strict mode.
- Avoid explicit any and unsafe type assertions.
- Keep components focused and composable.
- Prefer derived state over duplicated state.
- Follow the Rules of Hooks.
- Use stable keys for rendered collections.
- Avoid unnecessary effects and premature memoization.

## State management

- Use Redux Toolkit for shared application state.
- Keep component-local state local.
- Use typed Redux hooks and selectors.
- Keep Redux state and actions serializable.
- Do not store active connections, promises, timers or controllers
  directly in Redux state.

## API communication

- Use relative `/api` URLs.
- Preserve same-origin communication through the configured proxy.
- Do not hardcode backend hosts or ports.
- Handle loading, success, failure and cancellation explicitly.
- Keep transport concerns separate from presentation.

## SSE connections

- Manage connection ownership explicitly.
- Prevent unintended duplicate connections.
- Clean up connections when their owner is disposed.
- Handle React Strict Mode lifecycle behavior.
- Distinguish connecting, connected, reconnecting and disconnected.
- Use bounded reconnect policies with cancellation.
- Handle duplicate events and replay according to API contracts.
- Avoid unbounded event history in browser memory.

## User interface

- Use Material UI and the existing theme.
- Preserve accessibility and keyboard navigation.
- Provide meaningful loading, empty and error states.
- Prefer responsive layouts.
- Avoid unnecessary visual complexity.

## Dependencies

- Preserve npm lockfiles.
- Do not introduce additional UI or state-management frameworks
  without approval.
- Follow existing ESLint and Prettier configuration.

