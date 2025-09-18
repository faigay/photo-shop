using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAL;
namespace BLL
{
    public class PackageRespository : IRespository<Package>
    {
        public Photos photos;
        public PackageRespository(Photos photos)
        {
            this.photos = photos;
        }

        public Package Add(Package entity)
        {
            photos.Packages.Add(entity);
            photos.SaveChanges();
            return entity;

        }

        public void Delete(Package entity)
        {
            photos.Packages.Remove(entity);
            photos.SaveChanges();
        }

        public Package Get(int id)
        {
            return photos.Packages.Find(id);
        }

        public List<Package> GetAll()
        {
           return photos.Packages.ToList();
        }

        public Package Update(Package entity)
        {
            photos.Packages.Update(entity);
            photos.SaveChanges();
            return entity;
        }
    }
}
