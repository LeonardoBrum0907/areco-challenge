using FluentValidation;
using FluentValidation.AspNetCore;
using Microsoft.Extensions.Options;
using ProductsApi.Api.Middlewares;
using ProductsApi.Api.Validators;
using ProductsApi.Application.Contracts.Services;
using ProductsApi.Application.Services;
using ProductsApi.Infrastructure;
using ProductsApi.Infrastructure.Configuration;
using ProductsApi.Infrastructure.Data;
using Serilog;

Log.Logger = new LoggerConfiguration()
   .MinimumLevel.Information()
   .MinimumLevel.Override("Microsoft.AspNetCore", Serilog.Events.LogEventLevel.Warning)
   .MinimumLevel.Override("Microsoft.EntityFrameworkCore", Serilog.Events.LogEventLevel.Warning)
   .MinimumLevel.Override("Microsoft.EntityFrameworkCore.Database.Command", Serilog.Events.LogEventLevel.Warning)
   .MinimumLevel.Override("Microsoft.EntityFrameworkCore.Database.Connection", Serilog.Events.LogEventLevel.Warning)
   .Enrich.FromLogContext()
   .Enrich.WithProperty("service", "products-api")
   .WriteTo.Console(outputTemplate: "[{Timestamp:HH:mm:ss} {Level:u3}] {Message:lj} {Properties:j}{NewLine}{Exception}")
   .Filter.ByExcluding(e =>
      e.Properties.ContainsKey("RequestPath") &&
      e.Properties["RequestPath"].ToString().Contains("/health"))
   .CreateLogger();

var builder = WebApplication.CreateBuilder(args);
builder.Host.UseSerilog();

builder.Services.AddOptions<DatabaseSettings>()
   .BindConfiguration(DatabaseSettings.SectionName)
   .ValidateDataAnnotations()
   .ValidateOnStart();

builder.Services.AddInfrastructure(builder.Configuration);

builder.Services.AddFluentValidationAutoValidation();
builder.Services.AddValidatorsFromAssemblyContaining<CreateProductValidator>();
builder.Services.AddScoped<IProductsService, ProductsService>();

builder.Services.AddCors(options => {
   options.AddDefaultPolicy(policy => {
      policy.AllowAnyOrigin()
         .AllowAnyHeader()
         .AllowAnyMethod();
   });
});

builder.Services.AddControllers();

var app = builder.Build();

var startupLogger = app.Services.GetRequiredService<ILoggerFactory>().CreateLogger("Startup");
await DbInitializer.InitializeAsync(app.Services, startupLogger);

app.UseCors();
app.UseMiddleware<ExceptionHandlingMiddleware>();

app.Use(async (context, next) => {
   var incomingRequestId = context.Request.Headers["x-request-id"].FirstOrDefault();
   var requestId = incomingRequestId ?? Guid.NewGuid().ToString();
   context.TraceIdentifier = requestId;
   context.Response.Headers["x-request-id"] = requestId;
   await next();
});

app.UseSerilogRequestLogging(options => {
   options.EnrichDiagnosticContext = (diagnosticContext, httpContext) => {
      diagnosticContext.Set("RequestId", httpContext.TraceIdentifier);
   };
});

_ = app.Services.GetRequiredService<IOptions<DatabaseSettings>>().Value;

app.MapControllers();
app.MapGet("/health", () => Results.Ok(new { message = "OK" }));
app.MapFallback((HttpContext context) => {
   context.Response.StatusCode = 404;
   return Results.Json(new { message = "Route not found", requestId = context.TraceIdentifier, path = context.Request.Path.ToString() });
});

app.Run();
