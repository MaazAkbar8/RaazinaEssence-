using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace perfume.Server.Models
{

    [Table("Team")]
    public class Team
    {

        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Title { get; set; } = "";

        [Required]
        public string Description { get; set; } = "";

        public string Image { get; set; } = ""; // Can store Base64 string or URL
    
}
}
