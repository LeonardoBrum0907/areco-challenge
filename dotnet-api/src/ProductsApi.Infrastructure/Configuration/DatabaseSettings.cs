using System.ComponentModel.DataAnnotations;

namespace ProductsApi.Infrastructure.Configuration;

public sealed class DatabaseSettings {
   public const string SectionName = "ConnectionStrings";

   [Required(ErrorMessage = "ConnectionStrings:DefaultConnection is required.")]
   [MinLength(1, ErrorMessage = "ConnectionStrings:DefaultConnection is not empty.")]
   public string DefaultConnection { get; set; } = string.Empty;
}
