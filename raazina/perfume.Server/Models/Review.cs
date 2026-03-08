using System.ComponentModel.DataAnnotations.Schema;

namespace perfume.Server.Models
{
    [Table("Reviews")]
    public class Review
    {

        public int Id { get; set; }
        public int ProductId { get; set; }

        public string UserName { get; set; }
        public int Rating { get; set; } // 1–5
        public string Comment { get; set; }
    }
}
