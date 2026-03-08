using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using perfume.Server.Data;
using perfume.Server.Models;

namespace perfume.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TeamController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TeamController(AppDbContext context)
        {
            _context = context;
        }



        


        [HttpGet]
        public IActionResult GetTeamMembers(int page = 1, int pageSize = 6)
        {
            var query = _context.Teams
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


        // GET: api/Team/5
        /*  [HttpGet("{id}")]
          public async Task<IActionResult> GetTeamMemberById(int id)
          {
              var team = await _context.Teams
                  .AsNoTracking()
                  .FirstOrDefaultAsync(t => t.Id == id);

              if (team == null)
                  return NotFound();

              return Ok(team);
          }*/

        // GET: api/Team/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Team>> GetTeamMemberById(int id)
        {
            var team = _context.Teams.FirstOrDefault(o => o.Id == id);
            if (team == null)
                return NotFound();

            return Ok(team);
        }



        // POST add team
        [HttpPost]
        public async Task<ActionResult<Team>> AddTeamMember([FromBody] Team member)
        {
            _context.Teams.Add(member);
            await _context.SaveChangesAsync();
            return Ok(member);
        }

        // PUT update team
        /*[HttpPut("{id}")]
        public async Task<ActionResult<Team>> UpdateTeamMember(int id, [FromBody] Team team)
        {
            var existingTeam = await _context.Teams.FindAsync(id);
            if (existingTeam == null)
                return NotFound();

            existingTeam.Title = team.Title;
            existingTeam.Description = team.Description;
            existingTeam.Image = team.Image;

            await _context.SaveChangesAsync();
            return Ok(existingTeam);
        }*/


        [HttpPut("{id}")]
        public async Task<ActionResult<Team>> UpdateTeamMember(int id, [FromBody] Team team)
        {
            var existingTeam = await _context.Teams.FindAsync(id);
            if (existingTeam == null)
                return NotFound();

            existingTeam.Title = team.Title;
            existingTeam.Description = team.Description;

            // 🔥 IMAGE REPLACEMENT LOGIC
            if (!string.IsNullOrEmpty(team.Image) && team.Image != existingTeam.Image)
            {
                DeleteFileIfExists(existingTeam.Image, "team"); // delete old
                existingTeam.Image = team.Image;                 // save new
            }

            await _context.SaveChangesAsync();
            return Ok(existingTeam);
        }


        private void DeleteFileIfExists(string? fileUrl, string folder)
        {
            if (string.IsNullOrEmpty(fileUrl)) return;

            var fileName = Path.GetFileName(fileUrl);

            var filePath = Path.Combine(
                Directory.GetCurrentDirectory(),
                "wwwroot",
                "uploads",
                 "team",
                fileName
            );

            if (System.IO.File.Exists(filePath))
                System.IO.File.Delete(filePath);
        }


        // Upload Media
        [HttpPost("upload-media")]
        public IActionResult UploadMedia([FromBody] ImageUploadRequest request)
        {
            try
            {
                if (string.IsNullOrEmpty(request.Media))
                    return BadRequest("Media is required");

                var allowedFolders = new[] { "product", "team", "about", "blog" };
                var folderName = request.Folder.ToLower();

                if (!allowedFolders.Contains(folderName))
                    return BadRequest("Invalid folder name");

                var parts = request.Media.Split(",");
                var base64Data = parts[1];
                var header = parts[0];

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
             var team = _context.Teams.Find(id);
             if (team == null)
                 return NotFound();

             _context.Teams.Remove(team);
             _context.SaveChanges();
             return NoContent();
         }*/

        [HttpDelete("{id}")]
        public IActionResult DeleteTeamMember(int id)
        {
            var team = _context.Teams.Find(id);
            if (team == null)
                return NotFound();

            // 🔥 delete image from disk first
            DeleteFileIfExists(team.Image, "team");

            // then delete DB row
            _context.Teams.Remove(team);
            _context.SaveChanges();

            return NoContent();
        }

    }
}
