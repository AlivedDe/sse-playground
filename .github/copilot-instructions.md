# GitHub Copilot Instructions

Read and follow `/AGENTS.md` from the repository root.
This file defines the repository-wide engineering standards.

Read the relevant architecture documentation and ADRs before
changing application behavior or system boundaries.

Use the applicable path-specific instructions under
`.github/instructions/`.

## General requirements

- Respect existing architecture, contracts and conventions.
- Prefer simple, production-quality implementations.
- Use the SDK and dependency versions defined by the repository.
- Keep changes focused on the requested task.
- Include appropriate tests for changed behavior.
- Do not introduce unnecessary dependencies or abstractions.
- Do not suppress compiler, analyzer, security or test failures.
- Do not invent test results or performance measurements.

## Review requirements

When reviewing code, prioritize actionable findings affecting
correctness, security, reliability, performance and maintainability.

Avoid purely stylistic comments when the implementation follows
repository conventions.

Explain the failure scenario and impact of each material finding.

