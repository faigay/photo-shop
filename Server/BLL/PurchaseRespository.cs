using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAL;

namespace BLL
{

    public class PurchaseRespository : IPurchaseRespository
    {
        public Photos photos;
        public PurchaseRespository(Photos photos)
        {
            this.photos = photos;
        }

        public Purchase Add(Purchase entity)
        {
            photos.Purchases.Add(entity);
            photos.SaveChanges();
            return entity;

        }

        public void Delete(Purchase entity)
        {
            photos.Purchases.Remove(entity);
            photos.SaveChanges();
        }

        public Purchase Get(int id)
        {
            return photos.Purchases.Find(id);
        }


        public Purchase Update(Purchase entity)
        {

            photos.Purchases.Update(entity);
            photos.SaveChanges();
            return entity;
        }
        public List<Purchase> GetAll()
        {
            return photos.Purchases.ToList();
        }

        public List<Purchase> getByUser(Client c)
        {
            return (from u in photos.Purchases where u.ClientId == c.Id select u).ToList();
        }
    }
}
