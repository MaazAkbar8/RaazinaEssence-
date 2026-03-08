namespace perfume.Server.Models
{
    public class ProductsResponse
    {
        public Product[] Products { get; set; } = null!;
        public int Total { get; set; }
    }
}
