using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace netApiReact.models
{
    public class DCandidate
    {
        //[Key]
        public int Id { get; set; }
        //[Length(3, 50)]
        public string FullName { get; set; }
        //[Length(1, 9)]
        public string Mobile { get; set; }
        //[EmailAddress]
        public string Email { get; set; }
        public int Age { get; set; }
        //[Length(3, 50)]
        public string Address { get; set; }
    }
}
