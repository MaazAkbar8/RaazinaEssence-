using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using perfume.Server.Data;
using perfume.Server.Models;

namespace perfume.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductDetailController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IEmailService _emailService;

        public ProductDetailController(AppDbContext context, IEmailService emailService)
        {
            _context = context;
            _emailService = emailService;
        }



        


        [HttpGet]
        public IActionResult GetOrders(int page = 1, int pageSize = 6)
        {
            var query = _context.ProductDetails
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

        // GET: api/Order/count
        [HttpGet("count")]
        public async Task<IActionResult> GetOrderCount()
        {
            var count = await _context.ProductDetails.CountAsync();
            return Ok(count);
        }

        [HttpGet("{id}")]
        public IActionResult GetOrderById(int id)
        {
            var order = _context.ProductDetails.FirstOrDefault(o => o.Id == id);
            if (order == null)
                return NotFound();

            return Ok(order);
        }
        [HttpPost]
        public IActionResult SaveOrder([FromBody] productDetail order)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            try
            {
                _context.ProductDetails.Add(order);
                _context.SaveChanges();
                return Ok(order);
            }
            catch (Exception ex)
            {
                // Return full exception details including InnerException
                return StatusCode(500, new
                {
                    Message = ex.Message,
                    InnerException = ex.InnerException?.Message,
                    StackTrace = ex.StackTrace
                });
            }
        }


        /*  [HttpDelete("{id}")]
          public IActionResult DeleteOrder(int id)
          {
              var order = _context.ProductDetails.Find(id);
              if (order == null)
                  return NotFound(new { message = "Order not found" });

              _context.ProductDetails.Remove(order);
              _context.SaveChanges();

              _emailService.SendOrderDeletedEmail(
         order.Email,
         order.Name,
         order.ProductName
     );

              return Ok(new { message = "Order deleted and email sent successfully" });
             // return NoContent(); // 204
          }*/

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteOrder(int id)
        {
            try
            {
                var order = await _context.ProductDetails.FindAsync(id);
                if (order == null)
                    return NotFound(new { message = "Order not found" });

                _context.ProductDetails.Remove(order);
                await _context.SaveChangesAsync();

                // Send email
                await _emailService.SendOrderDeletedEmail(
                    order.Email,       // Customer's email
                    order.Name,        // Customer name
                    order.ProductName,  // Product deleted
                    order.ProductId

                );

                return Ok(new { message = "Order deleted and email sent successfully" });
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error in DeleteOrder: " + ex.Message);
                return StatusCode(500, new { message = "Internal Server Error", error = ex.Message });
            }
        }



         


    }
}
