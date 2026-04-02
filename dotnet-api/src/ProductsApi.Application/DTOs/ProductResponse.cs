namespace ProductsApi.Application.DTOs;

public record ProductResponse(
   int Id,
   string Name,
   string Sku,
   string Category,
   string Description,
   decimal Price,
   int Stock,
   DateTime CreatedAt,
   DateTime UpdatedAt
);
