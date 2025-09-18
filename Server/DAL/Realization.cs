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
    public class Realization
    {
        public int Id { get; set; }
        public DateTime DateOfRealization { get; set; }
        [Required]
        public int PointsRedeemed { get; set; }
       
        public int ProductId { get; set; }
        [IgnoreDataMember]
        [JsonIgnore]
        public virtual Product? Product { get; set; }
        public int PurchaseId { get; set; }
        [IgnoreDataMember]
        [JsonIgnore]
        public virtual Purchase? Purchase { get; set; }

    }
}


