using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using perfume.Server.Data;
using perfume.Server.Models;


namespace perfume.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {

        private readonly AppDbContext _context;

        public ProductsController(AppDbContext context)
        {
            _context = context;
        }




        [HttpGet]
        public IActionResult GetProducts(int page = 1, int pageSize = 6)
        {
            var query = _context.Products
                .OrderByDescending(p => p.Id);

            var totalCount = query.Count();

            var products = query
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            return Ok(new
            {
                totalCount = totalCount,
                data = products
            });
        }





        // ✅ GET PRODUCT BY ID
        // api/Products/5
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetProduct(int id)
        {
            var product = await _context.Products.FindAsync(id);
            if (product == null)
                return NotFound();

            return Ok(product);
        }





        [HttpGet("Public")]
        public IActionResult GetProductsForSite(
      [FromQuery] string gender = "All",
      [FromQuery] int page = 1,
      [FromQuery] int pageSize = 4
  )
        {
            if (page < 1) page = 1;

            var query = _context.Products.AsNoTracking();

            // ✅ Gender filter
            if (!string.IsNullOrEmpty(gender) && gender != "All")
            {
                query = query.Where(p => p.Gender.ToLower() == gender.ToLower());
            }

            var totalCount = query.Count();

            var products = query
                .OrderByDescending(p => p.Id)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            return Ok(new
            {
                totalCount,
                data = products
            });
        }






        [HttpPost]
        public IActionResult AddProduct([FromBody] Product product)
        {
            try
            {
                product.AverageRating = 0;
                product.ReviewCount = 0;

                _context.Products.Add(product);
                _context.SaveChanges();

                return Ok(product);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    Message = ex.Message,
                    InnerException = ex.InnerException?.Message
                });
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateProduct(int id, Product dto)
        {
            var product = await _context.Products.FindAsync(id);
            if (product == null)
                return NotFound();

            product.Title = dto.Title;
            product.Description = dto.Description;
            product.Price = dto.Price;
            product.Gender = dto.Gender;

            if (!string.IsNullOrEmpty(dto.Media1) && dto.Media1 != product.Media1)
            {
                DeleteFileIfExists(product.Media1); // 🔥 delete old
                product.Media1 = dto.Media1;
            }

            if (!string.IsNullOrEmpty(dto.Media2) && dto.Media2 != product.Media2)
            {
                DeleteFileIfExists(product.Media2);
                product.Media2 = dto.Media2;
            }

            if (!string.IsNullOrEmpty(dto.Media3) && dto.Media3 != product.Media3)
            {
                DeleteFileIfExists(product.Media3);
                product.Media3 = dto.Media3;
            }

            if (!string.IsNullOrEmpty(dto.Media4) && dto.Media4 != product.Media4)
            {
                DeleteFileIfExists(product.Media4);
                product.Media4 = dto.Media4;
            }

            await _context.SaveChangesAsync();
            return Ok(product);
        }






        private void DeleteFileIfExists(string? fileUrl)
        {
            if (string.IsNullOrEmpty(fileUrl)) return;

            // extract filename from URL
            var fileName = Path.GetFileName(fileUrl);

            var filePath = Path.Combine(
                Directory.GetCurrentDirectory(),
                "wwwroot",
                "uploads",
                "product",
                fileName
            );

            if (System.IO.File.Exists(filePath))
                System.IO.File.Delete(filePath);
        }






        [HttpPost("upload-media")]
        public IActionResult UploadMedia([FromBody] ImageUploadRequest request)
        {
            try
            {
                if (string.IsNullOrEmpty(request.Media))
                    return BadRequest("Media is required");

                // Allowed folder names
                var allowedFolders = new[] { "product", "team", "about", "blog" };
                var folderName = request.Folder.ToLower();

                if (!allowedFolders.Contains(folderName))
                    return BadRequest("Invalid folder name");

                // Remove prefix like data:image/png;base64, or data:video/mp4;base64,
                var parts = request.Media.Split(",");
                var base64Data = parts[1];
                var header = parts[0];

                // Determine file extension
                string ext = "png";
                if (header.Contains("video")) ext = "mp4";
                else if (header.Contains("jpeg")) ext = "jpg";
                else if (header.Contains("png")) ext = "png";

                var bytes = Convert.FromBase64String(base64Data);
                var fileName = $"media_{Guid.NewGuid()}.{ext}";

                var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", folderName);

                if (!Directory.Exists(folderPath))
                    Directory.CreateDirectory(folderPath);

                var filePath = Path.Combine(folderPath, fileName);
                System.IO.File.WriteAllBytes(filePath, bytes);

                var url = $"{Request.Scheme}://{Request.Host}/uploads/{folderName}/{fileName}";

                // Return JSON response
                return Ok(new { url = url });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { Message = ex.Message });
            }
        }






        // DELETE api/Products/5
       /* [HttpDelete("{id}")]
        public IActionResult DeleteProduct(int id)
        {
            var product = _context.Products.Find(id);
            if (product == null)
                return NotFound();

            _context.Products.Remove(product);
            _context.SaveChanges();
            return NoContent();
        }*/


        [HttpDelete("{id}")]
        public IActionResult DeleteProduct(int id)
        {
            var product = _context.Products.Find(id);
            if (product == null)
                return NotFound();

            // 🔥 delete all media files
            DeleteFileIfExists(product.Media1);
            DeleteFileIfExists(product.Media2);
            DeleteFileIfExists(product.Media3);
            DeleteFileIfExists(product.Media4);

            _context.Products.Remove(product);
            _context.SaveChanges();

            return NoContent();
        }



        /*      private static readonly List<Product> AllProducts = new()
      {
          new Product { Id = 1, Title = "Ocean Breeze", Description = "Fresh fragrance", Price = 2500, gender = "Male", Images = new string[]{ "perfume1.png" } },
          new Product { Id = 2, Title = "Rose Petal", Description = "Sweet floral scent", Price = 3000, gender = "Female", Images = new string[]{ "perfume2.png" } },
          new Product { Id = 3, Title = "Night Elegance", Description = "Unisex luxury perfume", Price = 4000, gender = "Unisex", Images = new string[]{ "perfume3.png" } },

          // Repeat data if you want multiple entries
          new Product { Id = 4, Title = "Ocean Breeze", Description = "Fresh fragrance", Price = 2500, gender = "Male", Images = new string[]{ "perfume1.png" } },
          new Product { Id = 5, Title = "Rose Petal", Description = "Sweet floral scent", Price = 3000, gender = "Female", Images = new string[]{ "perfume2.png" } },
          new Product { Id = 6, Title = "Night Elegance", Description = "Unisex luxury perfume", Price = 4000, gender = "Unisex", Images = new string[]{ "perfume3.png" } }
      };


              [HttpGet]
              public IActionResult GetAll([FromQuery] string? gender)
              {
                  var products = string.IsNullOrWhiteSpace(gender) || gender == "All"
                      ? AllProducts
                      : AllProducts.Where(p => p.gender.Equals(gender, StringComparison.OrdinalIgnoreCase)).ToList();

                  return Ok(new ProductsResponse
                  {
                      Products = products.ToArray(),
                      Total = products.Count
                  });
              }*/
    }
}
