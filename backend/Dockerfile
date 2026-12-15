FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build

WORKDIR /src

COPY global.json ./
COPY backend/Directory.Build.props backend/
COPY backend/Directory.Packages.props backend/

COPY backend/src/SsePlayground.Api/SsePlayground.Api.csproj \
     backend/src/SsePlayground.Api/

COPY backend/src/SsePlayground.Api/packages.lock.json \
     backend/src/SsePlayground.Api/

RUN dotnet restore \
    backend/src/SsePlayground.Api/SsePlayground.Api.csproj \
    --locked-mode

COPY backend/src/ backend/src/

RUN dotnet publish \
    backend/src/SsePlayground.Api/SsePlayground.Api.csproj \
    --configuration Release \
    --no-restore \
    --output /app/publish \
    /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime

WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/*

COPY --from=build /app/publish .

ENV ASPNETCORE_HTTP_PORTS=8080
ENV ASPNETCORE_ENVIRONMENT=Production

EXPOSE 8080

USER $APP_UID

ENTRYPOINT ["dotnet", "SsePlayground.Api.dll"]
