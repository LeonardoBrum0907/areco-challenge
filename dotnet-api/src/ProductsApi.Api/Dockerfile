FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
WORKDIR /app
EXPOSE 8080

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY ["src/ProductsApi.Api/ProductsApi.Api.csproj", "src/ProductsApi.Api/"]
COPY ["src/ProductsApi.Application/ProductsApi.Application.csproj", "src/ProductsApi.Application/"]
COPY ["src/ProductsApi.Domain/ProductsApi.Domain.csproj", "src/ProductsApi.Domain/"]
COPY ["src/ProductsApi.Infrastructure/ProductsApi.Infrastructure.csproj", "src/ProductsApi.Infrastructure/"]
RUN dotnet restore "src/ProductsApi.Api/ProductsApi.Api.csproj"

COPY . .
RUN dotnet publish "src/ProductsApi.Api/ProductsApi.Api.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "ProductsApi.Api.dll"]
