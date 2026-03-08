using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using perfume.Server.Data;
using perfume.Server.DOTs;
using perfume.Server.Models;
using perfume.Server.Services;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

using Microsoft.IdentityModel.Tokens;
 
using System.Linq;

namespace perfume.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
       private readonly IEmailService _emailService;
        private readonly AppDbContext _context;
        private readonly JwtService _jwtService;


        public AuthController(AppDbContext context, JwtService jwtService, IEmailService emailService)
        {
            _context = context;
            _jwtService = jwtService;
            _emailService = emailService;
        }


        [HttpPost("register")]
        public IActionResult Register(RegisterDto dto)
        {
            if (_context.Users.Any(u => u.Email == dto.Email))
            {
                return BadRequest(new { message = "Email already exists" });
            }

            var user = new User
            {
                FullName = dto.FullName,
                Email = dto.Email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password)
            };

            _context.Users.Add(user);
            _context.SaveChanges();

            return Ok(new { message = "Registration successful" });
        }



        











         [HttpPost("login")]
          public IActionResult Login([FromBody] LoginDto dto)
          {
              if (string.IsNullOrWhiteSpace(dto.Email) || string.IsNullOrWhiteSpace(dto.Password))
                  return Unauthorized(new { message = "Invalid credentials" });

              var email = dto.Email.Trim().ToLower();
              var password = dto.Password.Trim();

              var user = _context.Users.FirstOrDefault(u => u.Email == email);
              if (user == null)
                  return Unauthorized(new { message = "Invalid credentials" });

              if (!BCrypt.Net.BCrypt.Verify(password, user.PasswordHash))
                  return Unauthorized(new { message = "Invalid credentials" });

              // Remove previous sessions
              var oldSessions = _context.UserSessions
                  .Where(s => s.UserId == user.Id);
              _context.UserSessions.RemoveRange(oldSessions);

              // Create new session
              var token = _jwtService.Generate(user.Id);

              _context.UserSessions.Add(new UserSession
              {
                  UserId = user.Id,
                  JwtToken = token
              });
              _context.SaveChanges();

            /* Response.Cookies.Append("AuthToken", token, new CookieOptions
             {
                 HttpOnly = true,
                 Secure = true,
                 SameSite = SameSiteMode.None,
                 Expires = DateTimeOffset.UtcNow.AddHours(24)
             });*/

            Response.Cookies.Append("AuthToken", token, new CookieOptions
            {
                HttpOnly = true,
                Secure = false,              // ✅ REQUIRED for HTTP VPS
                SameSite = SameSiteMode.Lax, // ✅ REQUIRED for IP address
                Path = "/",                  // ✅ IMPORTANT
                Expires = DateTimeOffset.UtcNow.AddHours(24)
            });

            return Ok(new { message = "Logged in successfully" });
          }






        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordDto model)
        {
            var user = await _context.Users.FirstOrDefaultAsync(x => x.ResetToken == model.Token);
            if (user == null)
                return BadRequest("Invalid token");

            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(model.NewPassword);
            user.ResetToken = null;
            await _context.SaveChangesAsync();

            return Ok(new { message = "Password reset successful" });
        }





        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordDto model)
        {
            try
            {
                var user = await _context.Users.FirstOrDefaultAsync(x => x.Email == model.Email);

                if (user != null)
                {
                    var token = Guid.NewGuid().ToString();
                    user.ResetToken = token;
                    await _context.SaveChangesAsync();

                    var resetLink = $"https://localhost:56838/reset-password?token={token}";
                    await _emailService.SendForgotPasswordEmail(user.Email, resetLink);
                }

                // Always return success message regardless of user existence
                return Ok(new { message = "If the email exists, a reset link has been sent." });
            }
            catch (Exception ex)
            {
                Console.WriteLine("ForgotPassword failed: " + ex.ToString());
                return StatusCode(500, new { message = "Something went wrong, please try again later." });
            }
        }



        [HttpPost("logout")]
        public IActionResult Logout()
        {
            var authToken = Request.Cookies["AuthToken"];
            if (!string.IsNullOrEmpty(authToken))
            {
                var session = _context.UserSessions.FirstOrDefault(s => s.JwtToken == authToken);
                if (session != null)
                {
                    _context.UserSessions.Remove(session);
                    _context.SaveChanges();
                }

                Response.Cookies.Delete("AuthToken");
            }

            return Ok(new { message = "Logged out successfully" });
        }





        [HttpGet("status")]
        public IActionResult Status()
        {
            var token = Request.Cookies["AuthToken"];
            if (string.IsNullOrEmpty(token))
                return Ok(new { isLoggedIn = false });

            var session = _context.UserSessions.FirstOrDefault(s => s.JwtToken == token);
            return Ok(new { isLoggedIn = session != null });
        }






        /* [HttpPost("logout")]
         public IActionResult Logout()
         {
             var authToken = Request.Cookies["AuthToken"];
             if (!string.IsNullOrEmpty(authToken))
             {
                 var session = _context.UserSessions.FirstOrDefault(s => s.JwtToken == authToken);
                 if (session != null)
                 {
                     _context.UserSessions.Remove(session);
                     _context.SaveChanges();
                 }

                 Response.Cookies.Delete("AuthToken");
             }

             return Ok(new { message = "Logged out successfully" });
         }*/





        /* [HttpGet("status")]
         public IActionResult Status()
         {
             var token = Request.Cookies["AuthToken"];
             if (string.IsNullOrEmpty(token))
                 return Ok(new { isLoggedIn = false });

             var session = _context.UserSessions.FirstOrDefault(s => s.JwtToken == token);
             return Ok(new { isLoggedIn = session != null });
         }*/







        /* [Authorize]
         [HttpGet("check-session")]
         public IActionResult CheckSession()
         {
             var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
             if (userIdClaim == null) return Unauthorized();

             int userId = int.Parse(userIdClaim);

             var session = _context.UserSessions.FirstOrDefault(s => s.UserId == userId);
             return Ok(new { loggedIn = session != null });
         }*/

        /*[HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordDto model)
        {
            try
            {
                var user = await _context.Users.FirstOrDefaultAsync(x => x.Email == model.Email);

                if (user != null)
                {
                    var token = Guid.NewGuid().ToString();
                    user.ResetToken = token;
                    await _context.SaveChangesAsync();

                    var resetLink = $"https://localhost:56838/reset-password?token={token}";
                    await _emailService.SendForgotPasswordEmail(user.Email, resetLink);
                }

                // Always return success message regardless of user existence
                return Ok(new { message = "If the email exists, a reset link has been sent." });
            }
            catch (Exception ex)
            {
                Console.WriteLine("ForgotPassword failed: " + ex.ToString());
                return StatusCode(500, new { message = "Something went wrong, please try again later." });
            }
        }*/






        /* [HttpPost("reset-password")]
         public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordDto model)
         {
             var user = await _context.Users.FirstOrDefaultAsync(x => x.ResetToken == model.Token);
             if (user == null)
                 return BadRequest("Invalid token");

             user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(model.NewPassword);
             user.ResetToken = null;
             await _context.SaveChangesAsync();

             return Ok(new { message = "Password reset successful" });
         }*/




    }
}
