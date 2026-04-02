using Microsoft.EntityFrameworkCore;

public class ProductsRepository : IProductsRepository {
   private readonly AppDbContext _context;

   public ProductsRepository(AppDbContext context) {
      _context = context;
   }

   public async Task<(List<Product> Items, int Total)> FindManyAsync(int page, int limit) {
      var offset = (page - 1) * limit;

      var items = await _context.Products
         .OrderByDescending(p => p.CreatedAt)
         .Skip(offset)
         .Take(limit)
         .ToListAsync();

      var total = await _context.Products.CountAsync();

      return (items, total);
   }

   public async Task<Product?> FindByIdAsync(int id) {
      return await _context.Products
         .FirstOrDefaultAsync(p => p.Id == id);
   }

   public async Task<Product?> FindBySkuAsync(string sku) {
      return await _context.Products
         .FirstOrDefaultAsync(p => p.Sku == sku);
   }

   public async Task<Product> CreateAsync(Product product) {
      _context.Products.Add(product);
      await _context.SaveChangesAsync();
      return product;
   }

   public async Task<Product?> UpdateAsync(Product product) {
      _context.Products.Update(product);
      await _context.SaveChangesAsync();
      return product;
   }

   public async Task<bool> RemoveAsync(int id) {
      var product = await _context.Products.FindAsync(id);
      if (product is null) return false;

      _context.Products.Remove(product);
      await _context.SaveChangesAsync();
      return true;
   }
}