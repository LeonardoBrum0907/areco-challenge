using FluentValidation;
using ProductsApi.Application.DTOs;

namespace ProductsApi.Api.Validators;

public class UpdateProductValidator : AbstractValidator<UpdateProductRequest> {
   public UpdateProductValidator() {
      RuleFor(x => x.Name).MaximumLength(150).When(x => x.Name is not null);
      RuleFor(x => x.Sku).MaximumLength(80).When(x => x.Sku is not null);
      RuleFor(x => x.Category).MaximumLength(80).When(x => x.Category is not null);
      RuleFor(x => x.Description).MaximumLength(1000).When(x => x.Description is not null);
      RuleFor(x => x.Price).GreaterThan(0).When(x => x.Price.HasValue);
      RuleFor(x => x.Stock).GreaterThanOrEqualTo(0).When(x => x.Stock.HasValue);
   }
}
