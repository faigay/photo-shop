using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DTO;
using DAL;
namespace BLL
{
    public interface IClientResponsitory:IRespository<ClientDTO>
    {
        Client Post(Client entity);
        ClientDTO Put(Client entity);
        int checkPassword(ClientDTO entity, int password);
    }
}
