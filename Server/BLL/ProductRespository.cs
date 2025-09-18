using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAL;
namespace BLL
{
    public class ProductRespository : IRespository<Product>
    {
        public Photos photos;
        public ProductRespository(Photos photos)
        {
            this.photos = photos;
        }

           public Product Add(Product entity)
        {
            photos.Products.Add(entity);
            photos.SaveChanges();
            return entity;

        }

        public void Delete(Product entity)
        {
            photos.Products.Remove(entity);
            photos.SaveChanges();
        }

        public Product Get(int id)
        {
            return photos.Products.Find(id);
        }

        public Product Update(Product entity)
        {
            photos.Products.Update(entity);
            photos.SaveChanges();
            return entity;
        }
        public List<Product> GetAll()
        {
            return photos.Products.ToList();
        }
    }
}
