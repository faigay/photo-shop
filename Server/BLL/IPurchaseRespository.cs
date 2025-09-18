using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAL;

namespace BLL
{
   public interface IPurchaseRespository:IRespository<Purchase>
    {
     List<Purchase> getByUser(Client entity);
    }
}
