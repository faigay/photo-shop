using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAL;

namespace DTO
{
    public class RealizationDTO
    {
        public int Id { get; set; }
        public DateTime DateOfRealization { get; set; }
        [Required]
        public int PointsRedeemed { get; set; }

        public int ProductId { get; set; }
        
        public virtual Product? Product { get; set; }
        public int PurchaseId { get; set; }
       
        public virtual Purchase? Purchase { get; set; }
    }
}
