using System.Globalization;
using System.Text;
using ProductsApi.Application.Contracts.Repositories;
using ProductsApi.Application.Contracts.Services;
using ProductsApi.Application.DTOs;
using ProductsApi.Domain.Entities;
using ProductsApi.Domain.Errors;

namespace ProductsApi.Application.Services;

public class ProductsService : IProductsService {
   private readonly IProductsRepository _repository;

   // Chaves devem coincidir com NormalizeCategory (sempre minúsculas).
   private static readonly Dictionary<string, decimal> CategoryMinimumPrice = new() {
      { "electronics", 100 },
      { "clothing", 50 },
      { "books", 20 },
      { "toys", 10 },
      { "other", 0 }
   };

   public ProductsService(IProductsRepository repository) {
      _repository = repository;
   }

   private static string NormalizeCategory(string category) {
      var normalized = category.Normalize(NormalizationForm.FormD);
      var sb = new StringBuilder();
      foreach (var c in normalized) {
         if (CharUnicodeInfo.GetUnicodeCategory(c) != UnicodeCategory.NonSpacingMark) {
            sb.Append(c);
         }
      }
      return sb.ToString().Normalize(NormalizationForm.FormC).ToLower().Trim();
   }

   private static string NormalizeSku(string sku) => sku.Trim().ToUpper();

   private static void ValidateMinimumPriceByCategory(string category, decimal price) {
      var normalizedCategory = NormalizeCategory(category);
      if (CategoryMinimumPrice.TryGetValue(normalizedCategory, out var minimumPrice) && price < minimumPrice) {
         throw new AppException(422, "Price is below minimum allowed for category", new {
            category,
            minimumPrice,
            currentPrice = price
         });
      }
   }

   public async Task<ProductResponse> CreateAsync(CreateProductRequest request, CancellationToken cancellationToken = default) {
      var normalizedSku = NormalizeSku(request.Sku);

      var existingBySku = await _repository.FindBySkuAsync(normalizedSku, cancellationToken);
      if (existingBySku is not null) {
         throw new AppException(409, "Product with this SKU already exists", new { sku = normalizedSku });
      }

      ValidateMinimumPriceByCategory(request.Category, request.Price);

      var product = new Product {
         Name = request.Name,
         Sku = normalizedSku,
         Category = request.Category,
         Description = request.Description,
         Price = request.Price,
         Stock = request.Stock,
         CreatedAt = DateTime.UtcNow,
         UpdatedAt = DateTime.UtcNow
      };

      var created = await _repository.CreateAsync(product, cancellationToken);
      return ToResponse(created);
   }

   public async Task<ProductResponse> UpdateAsync(int id, UpdateProductRequest request, CancellationToken cancellationToken = default) {
      var existing = await _repository.FindByIdAsync(id, cancellationToken) ?? throw new AppException(404, "Product not found");

      if (request.Sku is not null) {
         var normalizedSku = NormalizeSku(request.Sku);
         var productWithSameSku = await _repository.FindBySkuAsync(normalizedSku, cancellationToken);
         if (productWithSameSku is not null && productWithSameSku.Id != id) {
            throw new AppException(409, "Product with this SKU already exists", new { sku = normalizedSku });
         }

         existing.Sku = normalizedSku;
      }

      var category = request.Category ?? existing.Category;
      var price = request.Price ?? existing.Price;
      ValidateMinimumPriceByCategory(category, price);

      if (request.Name is not null) existing.Name = request.Name;
      if (request.Category is not null) existing.Category = request.Category;
      if (request.Description is not null) existing.Description = request.Description;
      if (request.Price.HasValue) existing.Price = request.Price.Value;
      if (request.Stock.HasValue) existing.Stock = request.Stock.Value;
      existing.UpdatedAt = DateTime.UtcNow;

      var updated = await _repository.UpdateAsync(existing, cancellationToken) ?? throw new AppException(404, "Product not found");
      return ToResponse(updated);
   }

   public async Task<PaginatedResponse<ProductResponse>> ListAsync(int page, int limit, CancellationToken cancellationToken = default) {
      var (items, total) = await _repository.FindManyAsync(page, limit, cancellationToken);
      var totalPages = Math.Max(1, (int)Math.Ceiling((double)total / limit));

      return new PaginatedResponse<ProductResponse>(
         items.Select(ToResponse).ToList(),
         new PaginationMetadata(total, page, limit, totalPages)
      );
   }

   public async Task<ProductResponse> GetByIdAsync(int id, CancellationToken cancellationToken = default) {
      var product = await _repository.FindByIdAsync(id, cancellationToken) ?? throw new AppException(404, "Product not found");
      return ToResponse(product);
   }

   public async Task<ProductResponse> GetBySkuAsync(string sku, CancellationToken cancellationToken = default) {
      var normalizedSku = NormalizeSku(sku);
      var product = await _repository.FindBySkuAsync(normalizedSku, cancellationToken) ?? throw new AppException(404, "Product not found");
      return ToResponse(product);
   }

   public async Task DeleteAsync(int id, CancellationToken cancellationToken = default) {
      var deleted = await _repository.RemoveAsync(id, cancellationToken);
      if (!deleted) {
         throw new AppException(404, "Product not found");
      }
   }

   private static ProductResponse ToResponse(Product p) => new(
      p.Id,
      p.Name,
      p.Sku,
      p.Category,
      p.Description,
      p.Price,
      p.Stock,
      p.CreatedAt,
      p.UpdatedAt
   );
}
