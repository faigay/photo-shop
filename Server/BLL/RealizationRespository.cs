using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DAL;
using DTO;
using AutoMapper;
namespace BLL
{
    
    public class RealizationRespository : IRealizationRespository
    {
        public IMapper mapper;
        public Photos photos;
        public RealizationRespository(Photos photos)
        {
            this.photos = photos;
            
            this.mapper = mapper;
        }

        public Realization Add(Realization entity)
        {
            photos.Realizations.Add(entity);
            photos.SaveChanges();
            return entity;

        }

        public void Delete(Realization entity)
        {
            photos.Realizations.Remove(entity);
            photos.SaveChanges();
        }

        public Realization GetRealization(int id)
        {
            return photos.Realizations.Find(id);
        }

        public Realization Update(Realization entity)
        {

            photos.Realizations.Update(entity);
            photos.SaveChanges();
            return entity;
        }
      
        public List<RealizationDTO> GetAll()
        {
            return mapper.Map<List< RealizationDTO>>(photos.Realizations).ToList();
        }

        public List<Realization> getByUser(Client entity)
        {
          return (from u in photos.Realizations where u.Purchase.ClientId == entity.Id select u).ToList();
        }

        public RealizationDTO Add(RealizationDTO entity)
        {
            throw new NotImplementedException();
        }

        public void Delete(RealizationDTO entity)
        {
            throw new NotImplementedException();
        }

       
        public RealizationDTO Update(RealizationDTO entity)
        {
            throw new NotImplementedException();
        }

        public RealizationDTO Get(int id)
        {
            throw new NotImplementedException();
        }
    }
}
