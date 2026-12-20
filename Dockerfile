FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY ["ApiLivros.csproj", "./"]
RUN dotnet restore "ApiLivros.csproj"
COPY . .
RUN dotnet publish "ApiLivros.csproj" -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "ApiLivros.dll"]
