using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using ProductsApi.Domain.Entities;

namespace ProductsApi.Infrastructure.Data;

public static class DbInitializer {
   public static async Task InitializeAsync(IServiceProvider serviceProvider, ILogger logger, CancellationToken cancellationToken = default) {
      await using var scope = serviceProvider.CreateAsyncScope();
      var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();

      await context.Database.MigrateAsync(cancellationToken);

      if (await context.Products.AnyAsync(cancellationToken)) {
         logger.LogInformation("Database already has products. Skipping seed.");
         return;
      }

      var now = DateTime.UtcNow;
      var initialProducts = new List<Product> {
         new() {
            Name = "Notebook Pro 14",
            Sku = "ARECO-NB-14",
            Category = "electronics",
            Description = "Notebook para produtividade e desenvolvimento.",
            Price = 5499.90m,
            Stock = 12,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Headset Studio ANC",
            Sku = "ARECO-HS-ANC",
            Category = "electronics",
            Description = "Headset com cancelamento de ruido para foco.",
            Price = 899.90m,
            Stock = 28,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Camiseta Tech DryFit",
            Sku = "ARECO-TS-DF",
            Category = "clothing",
            Description = "Camiseta leve para uso casual e trabalho remoto.",
            Price = 89.90m,
            Stock = 60,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Livro Arquitetura Limpa",
            Sku = "ARECO-BK-CLEAN",
            Category = "books",
            Description = "Guia de boas praticas de design de software.",
            Price = 79.90m,
            Stock = 35,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Kit Blocos Criativos",
            Sku = "ARECO-TY-BLOCKS",
            Category = "toys",
            Description = "Kit educativo para criatividade e logica.",
            Price = 49.90m,
            Stock = 22,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Suporte Ergonomico para Laptop",
            Sku = "ARECO-OT-STAND",
            Category = "other",
            Description = "Suporte ajustavel em aluminio para melhor postura.",
            Price = 129.90m,
            Stock = 18,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Mouse Sem Fio Precision",
            Sku = "ARECO-MS-WL01",
            Category = "electronics",
            Description = "Mouse sem fio com alta precisão e bateria recarregável.",
            Price = 159.90m,
            Stock = 38,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Teclado Mecânico RGB",
            Sku = "ARECO-KB-RGB",
            Category = "electronics",
            Description = "Teclado mecânico com retroiluminação RGB personalizável.",
            Price = 349.90m,
            Stock = 24,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Monitor UltraWide 29”",
            Sku = "ARECO-MN-UW29",
            Category = "electronics",
            Description = "Monitor UltraWide para produtividade máxima.",
            Price = 1399.90m,
            Stock = 10,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Copo Térmico 500ml",
            Sku = "ARECO-CP-TERM",
            Category = "other",
            Description = "Copo térmico para café ou água gelada durante o trabalho.",
            Price = 64.90m,
            Stock = 50,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Caderno Pontilhado Pro",
            Sku = "ARECO-NB-BULLET",
            Category = "other",
            Description = "Caderno para bullet journal e organização de tarefas.",
            Price = 32.90m,
            Stock = 40,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Cadeira Ergonômica",
            Sku = "ARECO-CH-AIR",
            Category = "other",
            Description = "Cadeira confortável com ajustes completos para home office.",
            Price = 869.90m,
            Stock = 9,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Livro Clean Code",
            Sku = "ARECO-BK-CCODE",
            Category = "books",
            Description = "Referência em boas práticas de programação.",
            Price = 99.90m,
            Stock = 22,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Jogo de Lápis de Cor Premium",
            Sku = "ARECO-ART-CORES",
            Category = "toys",
            Description = "Conjunto com 36 cores para estimular a criatividade.",
            Price = 37.90m,
            Stock = 55,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Jaqueta Corta-Vento",
            Sku = "ARECO-JQ-WIND",
            Category = "clothing",
            Description = "Jaqueta leve, perfeita para sair em dias frios ou chuvosos.",
            Price = 219.90m,
            Stock = 30,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Livro Domain-Driven Design",
            Sku = "ARECO-BK-DDD",
            Category = "books",
            Description = "Estratégias para implementar DDD no desenvolvimento de software.",
            Price = 119.00m,
            Stock = 17,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Boneco Colecionável Robô",
            Sku = "ARECO-TY-ROBO",
            Category = "toys",
            Description = "Boneco articulável inspirado em robô, ideal para colecionadores.",
            Price = 74.90m,
            Stock = 12,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Tênis Esportivo Confort",
            Sku = "ARECO-SH-CONFORT",
            Category = "clothing",
            Description = "Tênis leve e confortável para uso diário.",
            Price = 259.90m,
            Stock = 23,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Suporte Articulado para Monitor",
            Sku = "ARECO-OT-ARM",
            Category = "other",
            Description = "Facilita o ajuste de posição do monitor para melhor ergonomia.",
            Price = 199.90m,
            Stock = 15,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Cubo Mágico Profissional",
            Sku = "ARECO-TY-CUBO",
            Category = "toys",
            Description = "Cubo mágico de alta rotação para competições e diversão.",
            Price = 59.90m,
            Stock = 31,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Calça Jogger Minimal",
            Sku = "ARECO-CL-JOGGER",
            Category = "clothing",
            Description = "Calça confortável para trabalhar em casa ou no escritório.",
            Price = 119.90m,
            Stock = 47,
            CreatedAt = now,
            UpdatedAt = now
         },
         new() {
            Name = "Agenda Planner 2024",
            Sku = "ARECO-OT-PLANNER",
            Category = "other",
            Description = "Agenda prática para organizar compromissos e metas do ano.",
            Price = 41.90m,
            Stock = 53,
            CreatedAt = now,
            UpdatedAt = now
         }
      };

      await context.Products.AddRangeAsync(initialProducts, cancellationToken);
      await context.SaveChangesAsync(cancellationToken);

      logger.LogInformation("Database seeded with {ProductCount} products.", initialProducts.Count);
   }
}
