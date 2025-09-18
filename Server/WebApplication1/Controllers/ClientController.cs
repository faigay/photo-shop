using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using BLL;
using DAL;
using DTO;
using Microsoft.AspNetCore.Cors;


namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [EnableCors]
    public class ClientController : ControllerBase
    {
        private IClientResponsitory clientRespository;

        public ClientController(IClientResponsitory clientRespository)
        {
            this.clientRespository = clientRespository;
        }

        
        [HttpPost("login")]
        public IActionResult Login(Client c)
        {
            ClientDTO cc = clientRespository.Get(c.Tz);
            if (cc == null)
                return NotFound("The ClientDTO is not found");
            //מחזיר404 הלקוח לא קיים
            int f = clientRespository.checkPassword(cc, c.Password);
            if (f == 1) 
               return Ok(cc);
            //202עם הלקוח
            return BadRequest();
        }
        [HttpGet("get")]
        public IActionResult GetAll()
        {
            List<ClientDTO> c = clientRespository.GetAll();
            if (c == null)
                return NotFound("Dont have any ClientDTO");//מחזיר404  אין לקוחות
            return Ok(c);   //202עם רשימת הלקוחות


        }
        [HttpPost("post")]
        public IActionResult AddNewClient(Client c)
        {
            if (c == null && !ModelState.IsValid)

                return BadRequest("a wrong request");//בקשה אינה תקינה
            ClientDTO have = clientRespository.Get(c.Tz);//בודק אם קיים כזה לקוח כבר
           // Console.WriteLine(have);
            if (have != null)  //קיים
                return BadRequest("Try to put exite ClientDTO");
            clientRespository.Post(c);
            return CreatedAtAction(nameof(AddNewClient), new { id = c.Tz }, c);


            }
        [HttpPut("update/{id}")]
        public IActionResult UpdateClient(int id, Client c)
        {
            if (c == null && !ModelState.IsValid)
                return BadRequest();//בקשה שאינה תקינה

            if (id != c.Id)
                return Conflict();

            return CreatedAtAction(nameof(UpdateClient), new { id = c.Tz}, clientRespository.Put(c));
        }
        [HttpDelete("delete")]
        public IActionResult Delete(int id)
        {
            ClientDTO have = clientRespository.Get(id);
            if( have == null)
            {
                return NotFound();
            }
            clientRespository.Delete(have);
            return NoContent();
        }

    }
}
