using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using perfume.Server.Data;
using perfume.Server.Models;

namespace perfume.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReviewController : ControllerBase
    {


        private readonly AppDbContext _context;

        public ReviewController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("product/{productId}")]
        public async Task<IActionResult> GetReviewsByProduct(int productId)
        {
            var reviews = await _context.Reviews
                .AsNoTracking()
                .Where(r => r.ProductId == productId)
                .OrderByDescending(r => r.Id) // optional (latest first)
                .ToListAsync();

            return Ok(reviews); // return empty list if no reviews
        }



        /* [HttpPost]
         public async Task<IActionResult> AddReview(Review review)
         {
             _context.Reviews.Add(review);
             await _context.SaveChangesAsync();

             var product = await _context.Products.FindAsync(review.ProductId);

             var reviews = _context.Reviews
                 .Where(r => r.ProductId == review.ProductId);

             product.ReviewCount = reviews.Count();
             product.AverageRating = reviews.Average(r => r.Rating);

             await _context.SaveChangesAsync();

             return Ok();
         }*/

        [HttpPost]
        public async Task<IActionResult> AddReview([FromBody] Review review)
        {
            if (review.Rating < 1 || review.Rating > 6)
                return BadRequest("Invalid rating");

            _context.Reviews.Add(review);
            await _context.SaveChangesAsync();

            var product = await _context.Products.FindAsync(review.ProductId);
            if (product == null)
                return BadRequest("Product not found");

            var reviews = await _context.Reviews
                .Where(r => r.ProductId == review.ProductId)
                .Select(r => r.Rating)
                .ToListAsync();

            product.ReviewCount = reviews.Count;
            product.AverageRating = reviews.Count == 0
                ? 0
                : Math.Round(reviews.Average(), 2);

            await _context.SaveChangesAsync();

            return Ok();
        }









    }
}


