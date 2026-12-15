---
applyTo: "backend/**/*.cs,backend/**/*.csproj,backend/**/*.props"
---

# Backend Engineering Instructions

## C# and .NET

- Follow the language version defined in Directory.Build.props.
- Use `var` for local variable declarations.
- Use file-scoped namespaces.
- Use nullable reference types correctly.
- Prefer modern, idiomatic C# features where they improve clarity.
- Prefer BCL and ASP.NET Core capabilities over custom implementations.
- Keep warnings as errors enabled.
- Do not use the null-forgiving operator to hide design problems.
- Do not suppress analyzer findings without justification.

## ASP.NET Core

- Preserve the Minimal API architecture.
- Keep endpoint handlers focused on HTTP concerns.
- Separate application logic when complexity justifies it.
- Use dependency injection with appropriate service lifetimes.
- Avoid service locator patterns.
- Use structured logging.
- Return appropriate HTTP status codes.
- Preserve existing API contracts.

## Asynchronous programming

- Use async/await for asynchronous I/O.
- Propagate CancellationToken through cancellable operations.
- Avoid sync-over-async and unnecessary Task.Run.
- Avoid async void except where required by event-handler contracts.
- Dispose resources according to their ownership and lifecycle.
- Use thread-safe data structures only where required.

## SSE

- Follow the Server-Sent Events protocol.
- Use text/event-stream for SSE responses.
- Preserve event identifiers and event types.
- Handle client disconnection and cancellation.
- Prevent concurrent writes to the same response stream.
- Define explicit ordering and delivery guarantees.
- Support replay according to the approved architecture.
- Use bounded buffering and explicit backpressure policies.
- Consider slow consumers and resource exhaustion.
- Do not assume exactly-once delivery.

## Authentication and authorization

- Enforce authorization on the server.
- Validate token signatures, issuer, audience and lifetime.
- Never expose access or refresh tokens through logs.
- Do not place authentication tokens in URLs.
- Preserve approved token rotation and revocation semantics.

## Dependencies

Manage NuGet versions centrally in Directory.Packages.props.
Do not add Version attributes to individual PackageReference
elements when central package management is enabled.

Update package lockfiles through NuGet restore.

