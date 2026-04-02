using ProductsApi.Application.DTOs;

namespace ProductsApi.Application.Contracts.Services;

public interface IProductsService {
   Task<PaginatedResponse<ProductResponse>> ListAsync(int page, int limit, CancellationToken cancellationToken = default);
   Task<ProductResponse> GetByIdAsync(int id, CancellationToken cancellationToken = default);
   Task<ProductResponse> GetBySkuAsync(string sku, CancellationToken cancellationToken = default);
   Task<ProductResponse> CreateAsync(CreateProductRequest request, CancellationToken cancellationToken = default);
   Task<ProductResponse> UpdateAsync(int id, UpdateProductRequest request, CancellationToken cancellationToken = default);
   Task DeleteAsync(int id, CancellationToken cancellationToken = default);
}
