using FluentValidation;
using ProductsApi.Application.DTOs;

namespace ProductsApi.Api.Validators;

public class CreateProductValidator : AbstractValidator<CreateProductRequest> {
   public CreateProductValidator() {
      RuleFor(x => x.Name).NotEmpty().MaximumLength(150);
      RuleFor(x => x.Sku).NotEmpty().MaximumLength(80);
      RuleFor(x => x.Category).NotEmpty().MaximumLength(80);
      RuleFor(x => x.Description).MaximumLength(1000);
      RuleFor(x => x.Price).GreaterThan(0);
      RuleFor(x => x.Stock).GreaterThanOrEqualTo(0);
   }
}
