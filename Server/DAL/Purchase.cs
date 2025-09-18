using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Serialization;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace DAL
{
    public class Purchase
    {
        public int Id { get; set; }
        public int BalancedPoints { get; set; }
        public DateTime PurchaseDate { get; set; }
        public int ClientId { get; set; }
        [IgnoreDataMember]
        [JsonIgnore]
        public virtual Client? Client { get; set; }

        public int PackageId { get; set; }
        [IgnoreDataMember]
        [JsonIgnore]
        public virtual Package? Package { get; set; }
        [IgnoreDataMember]
       [JsonIgnore]
        public virtual List<Realization>? Realizations { get; set; }
    }
}
