---
applyTo: ".github/workflows/**,.github/dependabot.yml,.devcontainer/**,**/Dockerfile*,**/.dockerignore,compose.yaml,frontend/nginx.conf,global.json,.nvmrc"
---

# Infrastructure and CI Instructions

## Docker

- Use multi-stage builds.
- Run application containers as non-root users.
- Keep runtime images minimal.
- Preserve reproducible dependency installation.
- Do not copy secrets into container images.
- Preserve health checks and graceful shutdown.
- Expose only necessary ports.

## Reverse proxy

- Preserve same-origin frontend and backend communication.
- Disable proxy buffering for SSE traffic.
- Preserve streaming behavior and connection lifecycle.
- Do not expose internal services unnecessarily.

## GitHub Actions

- Use least-privilege permissions.
- Preserve reusable workflow architecture.
- Preserve path-based CI optimization.
- Keep CI Quality Gate available for every applicable pull request.
- Fail the quality gate when a required job fails or is unexpectedly skipped.
- Keep change detection and workflow path filters consistent.
- Include shared configuration files in affected-component detection.
- Preserve coverage reports, caching and failure diagnostics.
- Do not disable SonarQube or security checks.
- Do not expose secrets to untrusted pull request code.
- Do not execute untrusted pull request code through privileged triggers.

## Development environment

- Keep local development and Codespaces consistent.
- Resolve SDK versions from global.json.
- Resolve Node.js versions from .nvmrc.
- Preserve automated dependency installation.
- Do not require machine-specific absolute paths.
- Do not introduce unnecessary paid services.

## Dependency management

- Preserve Dependabot configuration.
- Keep package lockfiles committed.
- Use locked dependency restoration in CI.
- Review major dependency upgrades separately.
- Verify compatibility before updating SDKs or container images.

