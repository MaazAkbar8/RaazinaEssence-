using System.ComponentModel.DataAnnotations.Schema;
using System.Security.Principal;

namespace perfume.Server.Models
{
    [Table("UserSessions")]
    public class UserSession
    {
        public int Id { get; set; }           // Primary Key
        public int UserId { get; set; }       // Foreign Key to Users table
        public string JwtToken { get; set; }

        public User User { get; set; }
    }
}

