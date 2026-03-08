using Microsoft.EntityFrameworkCore;
using perfume.Server.Models;

namespace perfume.Server.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Product> Products { get; set; } // DbSet name can be anything
        public DbSet<Team> Teams { get; set; } // DbSet name can be anything
        public DbSet<productDetail> ProductDetails { get; set; } // DbSet name can be anything
        public DbSet<Review> Reviews { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<Contact> Contacts { get; set; }
        public DbSet<UserSession> UserSessions { get; set; }
        public DbSet<Admin> Admins { get; set; }
        public DbSet<About> Abouts { get; set; }








       


    }
}
