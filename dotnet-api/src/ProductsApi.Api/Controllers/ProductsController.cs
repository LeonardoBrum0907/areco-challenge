using Microsoft.AspNetCore.Mvc;
using ProductsApi.Application.Contracts.Services;
using ProductsApi.Application.DTOs;

namespace ProductsApi.Api.Controllers;

[ApiController]
[Route("products")]
public class ProductsController : ControllerBase {
   private readonly IProductsService _service;

   public ProductsController(IProductsService service) {
      _service = service;
   }

   [HttpGet]
   public async Task<IActionResult> List([FromQuery] int page = 1, [FromQuery] int limit = 10, CancellationToken cancellationToken = default) {
      var result = await _service.ListAsync(page, limit, cancellationToken);
      return Ok(result);
   }

   [HttpGet("{id:int}")]
   public async Task<IActionResult> GetById(int id, CancellationToken cancellationToken = default) {
      var result = await _service.GetByIdAsync(id, cancellationToken);
      return Ok(result);
   }

   [HttpPost]
   public async Task<IActionResult> Create(CreateProductRequest request, CancellationToken cancellationToken = default) {
      var result = await _service.CreateAsync(request, cancellationToken);
      return Created($"/products/{result.Id}", result);
   }

   [HttpPut("{id:int}")]
   [HttpPatch("{id:int}")]
   public async Task<IActionResult> Update(int id, UpdateProductRequest request, CancellationToken cancellationToken = default) {
      var result = await _service.UpdateAsync(id, request, cancellationToken);
      return Ok(result);
   }

   [HttpDelete("{id:int}")]
   public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken = default) {
      await _service.DeleteAsync(id, cancellationToken);
      return NoContent();
   }
}
