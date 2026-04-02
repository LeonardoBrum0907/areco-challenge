namespace ProductsApi.Application.DTOs;

public record UpdateProductRequest(
   string? Name,
   string? Sku,
   string? Category,
   string? Description,
   decimal? Price,
   int? Stock
);
