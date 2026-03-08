using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using perfume.Server.Data;
using perfume.Server.Models;

namespace perfume.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContactController : ControllerBase
    {

        private readonly AppDbContext _context;
        public ContactController(AppDbContext context)
        {
            _context = context;
        }




        [HttpGet("count")]
        public async Task<IActionResult> GetMessageCount()
        {
            var count = await _context.Contacts.CountAsync();
            return Ok(count);
        }



        [HttpGet]
        public IActionResult GetAllMessages(int page = 1, int pageSize = 6)
        {
            var query = _context.Contacts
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




        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMessage(int id)
        {
            var message = await _context.Contacts.FindAsync(id);
            if (message == null)
                return NotFound(new { message = "Message not found" });

            _context.Contacts.Remove(message);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Message deleted successfully" });
        }






        [HttpPost]
        public async Task<IActionResult> SendMessage([FromBody] Contact model)
        {
            if (model == null)
                return BadRequest("Model is null");

            try
            {
                _context.Contacts.Add(model);
                await _context.SaveChangesAsync();
                return Ok(new { message = "Message sent successfully" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { error = ex.Message });
            }
        }
    }
    }
