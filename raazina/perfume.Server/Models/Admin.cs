using System.ComponentModel.DataAnnotations.Schema;

namespace perfume.Server.Models
{
    [Table("Admins")]
    public class Admin
    {
        public int Id { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
    }
}
