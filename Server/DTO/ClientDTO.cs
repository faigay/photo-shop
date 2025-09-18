using DAL;
using System.Runtime.Serialization;
using System.Text.Json.Serialization;

namespace DTO

{
    public class ClientDTO
    {
        //public int Tz { get; set; }         
       public int Id { get; set; }        
        public string Name { get; set; }
        public string Phone { get; set; }
        public int Password { get; set; }
        public string Email { get; set; }       
        public virtual List<Purchase>? Purchases { get; set; }

    }
}