using Microsoft.EntityFrameworkCore;
using ProductsApi.Application.Contracts.Repositories;
using ProductsApi.Domain.Entities;
using ProductsApi.Infrastructure.Data;

namespace ProductsApi.Infrastructure.Repositories;

public class ProductsRepository : IProductsRepository {
   private readonly AppDbContext _context;

   public ProductsRepository(AppDbContext context) {
      _context = context;
   }

   public async Task<(List<Product> Items, int Total)> FindManyAsync(int page, int limit, CancellationToken cancellationToken = default) {
      var offset = (page - 1) * limit;

      var items = await _context.Products
         .AsNoTracking()
         .OrderByDescending(p => p.CreatedAt)
         .Skip(offset)
         .Take(limit)
         .ToListAsync(cancellationToken);

      var total = await _context.Products.CountAsync(cancellationToken);

      return (items, total);
   }

   public async Task<Product?> FindByIdAsync(int id, CancellationToken cancellationToken = default) {
      return await _context.Products
         .AsNoTracking()
         .FirstOrDefaultAsync(p => p.Id == id, cancellationToken);
   }

   public async Task<Product?> FindBySkuAsync(string sku, CancellationToken cancellationToken = default) {
      return await _context.Products
         .AsNoTracking()
         .FirstOrDefaultAsync(p => p.Sku == sku, cancellationToken);
   }

   public async Task<Product> CreateAsync(Product product, CancellationToken cancellationToken = default) {
      _context.Products.Add(product);
      await _context.SaveChangesAsync(cancellationToken);
      return product;
   }

   public async Task<Product?> UpdateAsync(Product product, CancellationToken cancellationToken = default) {
      _context.Products.Update(product);
      await _context.SaveChangesAsync(cancellationToken);
      return product;
   }

   public async Task<bool> RemoveAsync(int id, CancellationToken cancellationToken = default) {
      var product = await _context.Products.FindAsync([id], cancellationToken);
      if (product is null) return false;

      _context.Products.Remove(product);
      await _context.SaveChangesAsync(cancellationToken);
      return true;
   }
}
