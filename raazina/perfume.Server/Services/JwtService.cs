using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace perfume.Server.Services
{
    public class JwtService
    {
        private readonly string _secretKey;
        private readonly int _expiryHours;

        public JwtService(IConfiguration config)
        {
            // Get secret key from appsettings.json (recommended)
            _secretKey = config["Jwt:Key"] ?? "THIS_IS_SUPER_SECRET_KEY_1234567890_ABCDEF";

            // Optional: token expiry in hours from config
            if (!int.TryParse(config["Jwt:ExpiryHours"], out _expiryHours))
            {
                _expiryHours = 24; // default 24 hours
            }
        }

        /// <summary>
        /// Generate a JWT token for a given userId
        /// </summary>
        public string Generate(int userId)
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.UTF8.GetBytes(_secretKey);

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(new[]
                {
                    new Claim(ClaimTypes.NameIdentifier, userId.ToString())
                }),
                Expires = DateTime.UtcNow.AddHours(_expiryHours),
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };

            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }

        /// <summary>
        /// Validate JWT token and return ClaimsPrincipal if valid
        /// </summary>
        public ClaimsPrincipal? ValidateToken(string token)
        {
            if (string.IsNullOrWhiteSpace(token))
                return null;

            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.UTF8.GetBytes(_secretKey);

            try
            {
                var principal = tokenHandler.ValidateToken(token,
                    new TokenValidationParameters
                    {
                        ValidateIssuerSigningKey = true,
                        IssuerSigningKey = new SymmetricSecurityKey(key),
                        ValidateIssuer = false,
                        ValidateAudience = false,
                        ClockSkew = TimeSpan.Zero
                    }, out _);

                return principal;
            }
            catch
            {
                return null;
            }
        }

        /// <summary>
        /// Optional helper: check if token is valid (returns bool)
        /// </summary>
        public bool IsValid(string token) => ValidateToken(token) != null;

        /// <summary>
        /// Extract UserId from token
        /// </summary>
        public int? GetUserIdFromToken(string token)
        {
            var principal = ValidateToken(token);
            if (principal == null) return null;

            var userIdClaim = principal.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (int.TryParse(userIdClaim, out int userId))
                return userId;

            return null;
        }
    }
}
