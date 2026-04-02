namespace ProductsApi.Application.DTOs;

public record PaginationMetadata(
   int Total,
   int Page,
   int Limit,
   int TotalPages
);

public record PaginatedResponse<T>(
   List<T> Items,
   PaginationMetadata Metadata
);
