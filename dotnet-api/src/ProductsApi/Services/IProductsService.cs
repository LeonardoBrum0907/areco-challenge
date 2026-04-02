public interface IProductsService {
   Task<PaginatedResponse<ProductResponse>> ListAsync(int page, int limit);
   Task<ProductResponse> GetByIdAsync(int id);
   Task<ProductResponse> GetBySkuAsync(string sku);
   Task<ProductResponse> CreateAsync(CreateProductRequest request);
   Task<ProductResponse> UpdateAsync(int id, UpdateProductRequest request);
   Task<bool> DeleteAsync(int id);
}