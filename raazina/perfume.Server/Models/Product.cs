using System.ComponentModel.DataAnnotations.Schema;

namespace perfume.Server.Models
{
    [Table("AddProduct", Schema = "dbo")]
    public class Product
    {
        public int Id { get; set; }
        public string Title { get; set; } = "";
        public string Description { get; set; } = "";
        public int Price { get; set; }
        public string Gender { get; set; } = "";
        

        // Media URLs (image or video)
        public string Media1 { get; set; } = "";
        public string Media2 { get; set; } = "";
        public string Media3 { get; set; } = "";
        public string Media4 { get; set; } = "";

        // AUTO MANAGED
        public double AverageRating { get; set; } = 0;
        public int ReviewCount { get; set; } = 0;
    }
}
