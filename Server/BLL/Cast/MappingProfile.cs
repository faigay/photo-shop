using AutoMapper;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DTO;
using DAL;


namespace BLL.Cast
{
   public class MappingProfile:Profile
    {
        public MappingProfile()
        {
            CreateMap<Client, ClientDTO>()
    
                .ReverseMap();
            CreateMap<Product, ProductDTO>().ForMember(dest => dest.Image
                 , src => src.MapFrom(s => Convert.ToBase64String(ConvertToByte(s.Image))));
            CreateMap<ProductDTO, Product>();
        }
        public byte[] ConvertToByte(string path)
        {
            return File.ReadAllBytes(path);
        }

    }
}
