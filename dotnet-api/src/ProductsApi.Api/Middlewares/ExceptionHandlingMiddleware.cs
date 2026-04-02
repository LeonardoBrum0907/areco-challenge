using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Npgsql;
using ProductsApi.Domain.Errors;

namespace ProductsApi.Api.Middlewares;

public class ExceptionHandlingMiddleware {
   private readonly RequestDelegate _next;
   private readonly ILogger<ExceptionHandlingMiddleware> _logger;

   public ExceptionHandlingMiddleware(RequestDelegate next, ILogger<ExceptionHandlingMiddleware> logger) {
      _next = next;
      _logger = logger;
   }

   public async Task InvokeAsync(HttpContext context) {
      try {
         await _next(context);
      } catch (Exception ex) {
         await HandleExceptionAsync(context, ex);
      }
   }

   private async Task HandleExceptionAsync(HttpContext context, Exception exception) {
      var requestId = context.TraceIdentifier;

      if (exception is AppException appEx) {
         _logger.LogWarning(appEx, "Business error: {Message}", appEx.Message);
         context.Response.StatusCode = appEx.StatusCode;
         await WriteJsonResponse(context, new {
            requestId,
            message = appEx.Message,
            details = appEx.Details
         });
         return;
      }

      if (exception is DbUpdateException { InnerException: PostgresException pgEx } && pgEx.SqlState == "23505") {
         _logger.LogWarning(pgEx, "Unique constraint violation: {Detail}", pgEx.MessageText);
         context.Response.StatusCode = 409;
         await WriteJsonResponse(context, new {
            requestId,
            message = "Unique constraint violation",
            details = pgEx.MessageText
         });
         return;
      }

      _logger.LogError(exception, "Unexpected error: {Message}", exception.Message);
      context.Response.StatusCode = 500;
      await WriteJsonResponse(context, new {
         requestId,
         message = "Internal server error"
      });
   }

   private async Task WriteJsonResponse(HttpContext context, object body) {
      context.Response.ContentType = "application/json";
      await context.Response.WriteAsync(JsonSerializer.Serialize(body, new JsonSerializerOptions {
         PropertyNamingPolicy = JsonNamingPolicy.CamelCase
      }));
   }
}
