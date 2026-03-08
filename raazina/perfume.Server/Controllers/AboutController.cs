using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using perfume.Server.Data;
using perfume.Server.Models;
using System.Linq;
 
namespace YourNamespace.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AboutController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AboutController(AppDbContext context)
        {
            _context = context;
        }





        [HttpGet("db-test")]
        public IActionResult DbTest()
        {
            var dbName = _context.Database.GetDbConnection().Database;
            var server = _context.Database.GetDbConnection().DataSource;

            return Ok(new { server, dbName });
        }

        // GET: api/About
        [HttpGet]
        public IActionResult GetAll()
        {
            var items = _context.Abouts
                .AsNoTracking()
                .ToList();

            return Ok(items);
        }


        // GET: api/About/5
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var item = _context.Abouts
                .AsNoTracking()
                .FirstOrDefault(x => x.Id == id);

            if (item == null)
                return NotFound();

            return Ok(item);
        }

        // POST: api/About
        [HttpPost]
        public IActionResult Add([FromBody] About model)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            _context.Abouts.Add(model);
            _context.SaveChanges();

            return Ok(model);
        }

        [HttpPut("{id}")]
        public IActionResult Update(int id, [FromBody] About model)
        {
            if (id != model.Id)
                return BadRequest();

            var existing = _context.Abouts.Find(id);
            if (existing == null)
                return NotFound();

            existing.ShopName = model.ShopName;
            existing.Title = model.Title;
            existing.Description = model.Description;

            if (!string.IsNullOrEmpty(model.Image) && model.Image != existing.Image)
            {
                DeleteFileIfExists(existing.Image); // ✅ only one parameter
                existing.Image = model.Image;
            }

            _context.SaveChanges();
            return Ok(existing);
        }



        private void DeleteFileIfExists(string? fileUrl)
        {
            if (string.IsNullOrEmpty(fileUrl)) return;

            var fileName = Path.GetFileName(fileUrl);

            var filePath1 = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", fileName);          // without folder
            var filePath2 = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", "about", fileName); // with folder

            if (System.IO.File.Exists(filePath1))
                System.IO.File.Delete(filePath1);

            if (System.IO.File.Exists(filePath2))
                System.IO.File.Delete(filePath2);
        }



        [HttpPost("upload")]
        public async Task<IActionResult> Upload(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file");

            var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads");
            if (!Directory.Exists(folderPath))
                Directory.CreateDirectory(folderPath);

            var fileName = Guid.NewGuid() + Path.GetExtension(file.FileName);
            var filePath = Path.Combine(folderPath, fileName);

            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            var url = $"{Request.Scheme}://{Request.Host}/uploads/{fileName}";
            return Ok(new { url });
        }



        // DELETE: api/About/5
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var item = _context.Abouts.Find(id);
            if (item == null)
                return NotFound();

            DeleteFileIfExists(item.Image); // delete file
            _context.Abouts.Remove(item);
            _context.SaveChanges();
            return NoContent();
        }




    }
}
