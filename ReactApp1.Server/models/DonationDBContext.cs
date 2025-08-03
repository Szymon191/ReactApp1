using Microsoft.EntityFrameworkCore;

namespace netApiReact.models
{
    public class donationDBContext : DbContext
    {
        public DbSet<DCandidate> DCandidates { get; set; }
        public donationDBContext(DbContextOptions<donationDBContext> options) : base(options)
        {
        }
    }
}
