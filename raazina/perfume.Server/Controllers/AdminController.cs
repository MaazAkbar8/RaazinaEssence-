using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using perfume.Server.Data;
using perfume.Server.Models;

namespace perfume.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AdminController : ControllerBase
    {
        private readonly AppDbContext _context;
        public AdminController(AppDbContext context)
        {
            _context = context;
        }


        [HttpPost("login")]
        public IActionResult Login([FromBody] Admin admin)
        {
            if (admin == null || string.IsNullOrEmpty(admin.Email) || string.IsNullOrEmpty(admin.Password))
                return BadRequest(new { Message = "Invalid login data" });

            // Check in database
            var existingAdmin = _context.Admins
                .FirstOrDefault(a => a.Email == admin.Email && a.Password == admin.Password);

            if (existingAdmin == null)
                return Unauthorized(new { Message = "Email or password is incorrect" });

            // Optionally generate JWT token here
            return Ok(new { Message = "Login successful" });
        }

    }
}
