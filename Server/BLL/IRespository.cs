using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAL;
using DTO;
namespace BLL
{
    public interface IRespository<T>
    {
      
        T Add(T entity);
        void Delete(T entity);
        T Get(int id);
        List<T> GetAll();
        T Update(T entity);

    }
}
