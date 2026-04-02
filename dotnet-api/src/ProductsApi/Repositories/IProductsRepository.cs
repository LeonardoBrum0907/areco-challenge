public interface IProductsRepository {
   Task<(List<Product> Items, int Total)> FindManyAsync(int page, int limit);
   Task<Product?> FindByIdAsync(int id);
   Task<Product?> FindBySkuAsync(string sku);
   Task<Product> CreateAsync(Product product);
   Task<Product?> UpdateAsync(Product product);
   Task<bool> RemoveAsync(int id);
}