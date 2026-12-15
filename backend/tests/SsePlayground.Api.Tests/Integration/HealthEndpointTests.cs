using System.Net;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;

namespace SsePlayground.Api.Tests.Integration;

public sealed class HealthEndpointTests(
    WebApplicationFactory<Program> factory)
    : IClassFixture<WebApplicationFactory<Program>>
{
    [Theory]
    [InlineData("Development")]
    [InlineData("Production")]
    public async Task GetHealth_ReturnsHealthyStatus(string environment)
    {
        using var application = factory.WithWebHostBuilder(
            builder => builder.UseEnvironment(environment));

        using var client = application.CreateClient();
        using var response = await client.GetAsync("/api/health");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        var content = await response.Content.ReadAsStringAsync();

        Assert.Equal("Healthy", content);
    }

    [Theory]
    [InlineData("Development", HttpStatusCode.OK)]
    [InlineData("Production", HttpStatusCode.NotFound)]
    public async Task GetOpenApi_RespectsEnvironment(
        string environment,
        HttpStatusCode expectedStatus)
    {
        using var application = factory.WithWebHostBuilder(
            builder => builder.UseEnvironment(environment));

        using var client = application.CreateClient();
        using var response = await client.GetAsync("/openapi/v1.json");

        Assert.Equal(expectedStatus, response.StatusCode);
    }
}
