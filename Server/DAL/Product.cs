using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using System.Runtime.Serialization;

namespace DAL
{
    public class Product
    {
        public int Id { get; set; }
        public string Name { get; set; }
        [Required]
        public int Points { get; set; }       
        public string? Image { get; set; }

        [IgnoreDataMember]
        [JsonIgnore]
        public virtual List<Realization>? Realizations { get; set; }
    }
}
