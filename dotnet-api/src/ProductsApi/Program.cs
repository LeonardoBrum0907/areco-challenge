using Microsoft.Extensions.Options;
using ProductsApi.Configuration;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOptions<DatabaseSettings>()
   .BindConfiguration(DatabaseSettings.SectionName)
   .ValidateDataAnnotations()
   .ValidateOnStart();

var app = builder.Build();

_ = app.Services.GetRequiredService<IOptions<DatabaseSettings>>().Value;

app.MapGet("/health", () => Results.Ok(new { message = "OK" }));

app.Run();

