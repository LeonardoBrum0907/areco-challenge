using Microsoft.EntityFrameworkCore;
using ProductsApi.Domain.Entities;

namespace ProductsApi.Infrastructure.Data;

public class AppDbContext : DbContext {
   public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

   public DbSet<Product> Products => Set<Product>();

   protected override void OnModelCreating(ModelBuilder modelBuilder) {
      modelBuilder.Entity<Product>(entity => {
         entity.HasKey(p => p.Id);
         entity.HasIndex(p => p.Sku).IsUnique();
         entity.Property(p => p.Price).HasPrecision(10, 2);
      });
   }
}
