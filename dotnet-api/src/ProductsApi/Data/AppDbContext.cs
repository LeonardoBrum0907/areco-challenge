using Microsoft.EntityFrameworkCore;

public class AppDbContext : DbContext {
   public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

   public DbSet<Product> Products => Set<Product>();

   protected override void OnModelCreating(ModelBuilder modelBuilder) {
      modelBuilder.Entity<Product>(entity => {
         entity.HasKey(p => p.Id);
         entity.HasIndex(p => p.Sku).IsUnique();
      });
   }
}