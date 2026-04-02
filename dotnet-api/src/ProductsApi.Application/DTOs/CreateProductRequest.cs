namespace ProductsApi.Application.DTOs;

public record CreateProductRequest(
   string Name,
   string Sku,
   string Category,
   string Description,
   decimal Price,
   int Stock
);
