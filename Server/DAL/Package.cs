using System.ComponentModel.DataAnnotations;
using System.Runtime.Serialization;
using System.Text.Json.Serialization;

namespace DAL
{
    public class Package
    {
        public int Id { get; set; }
        [Required]
        public int Size { get; set; }
        [Required]
        public double Price { get; set; }
        public string Description { get; set; }
        [IgnoreDataMember]
        [JsonIgnore]
        public virtual List<Purchase>? Purchases { get; set; }
        


    }
}