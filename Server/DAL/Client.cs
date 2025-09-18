using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Runtime.Serialization;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace DAL
{
    public class Client
    {
       
        public int Id { get; set; }
        
       // [MaxLength(9)
        
        public  int  Tz { get; set; }
        [Required]
        public int Password { get; set; }
        public string Name { get; set; }
        public string? Email { get; set; }
      
        [MaxLength(10)]
        public string? Phone { get; set; }
        [IgnoreDataMember]
        [JsonIgnore]
        public virtual List<Purchase>? Purchases { get; set; }
    }
}
