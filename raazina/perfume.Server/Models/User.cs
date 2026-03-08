using System.ComponentModel.DataAnnotations.Schema;

namespace perfume.Server.Models
{
    [Table("Users")]
    public class User
    {
        public int Id { get; set; }
        public string FullName { get; set; }
        public string Email { get; set; }
        public string PasswordHash { get; set; }

        // Forgot Password fields
        public string? ResetToken { get; set; }
    }
}
