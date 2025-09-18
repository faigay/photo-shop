using DAL;
using DTO;
using BLL.Cast;
using AutoMapper;
using System.Collections.Generic;
//using (var con = new YourDbContext()) ;
namespace BLL
{
    public class ClientRespository : IClientResponsitory
    {
        public IMapper mapper; 
            
        public Photos photos;
        public ClientRespository(Photos photos, IMapper mapper)
        {
            this.photos = photos;
            this.mapper = mapper;
        }

        public ClientDTO Add(ClientDTO entity)
        {
            photos.Clients.Add(mapper.Map < Client > (entity));
            photos.SaveChanges();
            return entity;
        }

        public void Delete(ClientDTO entity)
        {
            photos.Clients.Remove(mapper.Map<Client>(entity));
            photos.SaveChanges();
            
        }

        

        public ClientDTO Get(int id)
        {
            Client? user = (from u in photos.Clients where u.Tz == id select u).FirstOrDefault();           
            if (user != null) {               
                    return mapper.Map<ClientDTO>(user);                
            }//checking if works
            else
                return null; 
        }
        

        public ClientDTO Update(ClientDTO entity)
        {

            photos.Clients.Update(mapper.Map<Client>(entity));
            photos.SaveChanges();
            return entity;
        }
        public List<ClientDTO> GetAll()
        {
            return mapper.Map <List<ClientDTO>>(photos.Clients).ToList();
        }

        public Client Post(Client entity)
        {
            photos.Clients.Add(entity);
            photos.SaveChanges();
            return entity;

        }

        public ClientDTO Put( Client entity)
        {
            photos.Clients.Update(entity);
            photos.SaveChanges();
            return mapper.Map<ClientDTO>(entity);
        }

        public int checkPassword(ClientDTO entity, int password)
        {
            if (entity.Password == password)
            {
                return 1;
            }
            return 0;

        }
    }
}