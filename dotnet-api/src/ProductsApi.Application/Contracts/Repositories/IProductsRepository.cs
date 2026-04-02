using ProductsApi.Domain.Entities;

namespace ProductsApi.Application.Contracts.Repositories;

public interface IProductsRepository {
   Task<(List<Product> Items, int Total)> FindManyAsync(int page, int limit, CancellationToken cancellationToken = default);
   Task<Product?> FindByIdAsync(int id, CancellationToken cancellationToken = default);
   Task<Product?> FindBySkuAsync(string sku, CancellationToken cancellationToken = default);
   Task<Product> CreateAsync(Product product, CancellationToken cancellationToken = default);
   Task<Product?> UpdateAsync(Product product, CancellationToken cancellationToken = default);
   Task<bool> RemoveAsync(int id, CancellationToken cancellationToken = default);
}
