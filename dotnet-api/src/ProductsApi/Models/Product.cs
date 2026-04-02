using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

[Table("products")]
public class Product {
   [Column("id")]
   public int Id { get; set; }

   [Column("name")]
   [MaxLength(150)]
   public string Name { get; set; } = string.Empty;

   [Column("sku")]
   [MaxLength(80)]
   public string Sku { get; set; } = string.Empty;

   [Column("category")]
   [MaxLength(80)]
   public string Category { get; set; } = "Geral";

   [Column("description")]
   public string Description { get; set; } = string.Empty;

   [Column("price")]
   [Precision(10, 2)]
   public decimal Price { get; set; }

   [Column("stock")]
   public int Stock { get; set; }

   [Column("created_at")]
   public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

   [Column("updated_at")]
   public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;   
}