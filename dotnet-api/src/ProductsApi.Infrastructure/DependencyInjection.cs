using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using ProductsApi.Application.Contracts.Repositories;
using ProductsApi.Infrastructure.Data;
using ProductsApi.Infrastructure.Repositories;

namespace ProductsApi.Infrastructure;

public static class DependencyInjection {
   public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration) {
      services.AddDbContext<AppDbContext>(options =>
         options.UseNpgsql(configuration.GetConnectionString("DefaultConnection"))
      );

      services.AddScoped<IProductsRepository, ProductsRepository>();

      return services;
   }
}
