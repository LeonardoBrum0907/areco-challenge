using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("products")]
public class ProductsController : ControllerBase {
   private readonly IProductsService _service;

   public ProductsController(IProductsService service) {
      _service = service;
   }

   [HttpGet]
   public async Task<IActionResult> List(
      [FromQuery] int page = 1,
      [FromQuery] int limit = 10
   ) {
      var result = await _service.ListAsync(page, limit);
      return Ok(result);
   }

   [HttpGet("{id:int}")]
   public async Task<IActionResult> GetById(int id) {
      var result = await _service.GetByIdAsync(id);
      return Ok(result);
   }

   [HttpPost]
   public async Task<IActionResult> Create(CreateProductRequest request) {
      var result = await _service.CreateAsync(request);
      return Created($"/products/{result.Id}", result);
   }

   [HttpPut("{id:int}")]
   [HttpPatch("{id:int}")]
   public async Task<IActionResult> Update(int id, UpdateProductRequest request) {
      var result = await _service.UpdateAsync(id, request);
      return Ok(result);
   }

   [HttpDelete("{id:int}")]
   public async Task<IActionResult> Delete(int id) {
      await _service.DeleteAsync(id);
      return NoContent();
   }
}