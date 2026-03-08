namespace perfume.Server.DOTs
{
    public class ProductUpdateDto
    {

        public string Title { get; set; } = "";
        public string Description { get; set; } = "";
        public int Price { get; set; }
        public string Gender { get; set; } = "";

        public string? Media1 { get; set; }
        public string? Media2 { get; set; }
        public string? Media3 { get; set; }
        public string? Media4 { get; set; }
    }
}
