using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using DAL;
using BLL;
using Microsoft.AspNetCore.Cors;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [EnableCors]
    public class RealizationController : ControllerBase
    {
        private IRealizationRespository RealizationRespository;

        public RealizationController(IRealizationRespository RealizationRespository)
        {
            this.RealizationRespository = RealizationRespository;
        }

        [HttpGet("get/{id}")]
        public IActionResult GetClintById(int id)
        {
            Realization c = RealizationRespository.GetRealization(id);











          
            if (c == null)
                return NotFound("The Realization is not found");//מחזיר404 הלקוח לא קיים
            return Ok(c);   //202עם הלקוח


        }
        [HttpGet("get")]
        public IActionResult GetAll()
        {
            List<Realization> c = RealizationRespository.GetAll();
            if (c == null)
                return NotFound("Dont have any Realization");//מחזיר404  אין לקוחות
            return Ok(c);   //202עם רשימת הלקוחות


        }
        [HttpPost("post")]
        public IActionResult AddNewRealization(Realization c)
        {
            if (c == null && !ModelState.IsValid)
                return BadRequest();//בקשה אינה תקינה
            Realization have = RealizationRespository.Get(c.Id);
            if (have != null)  //קיים
                return BadRequest("Try to put exite Realization");
            RealizationRespository.Add(c);
            return CreatedAtAction(nameof(AddNewRealization), new { id = c.Id }, c);


        }
        [HttpPut("update/{id}")]
        public IActionResult UpdateRealization(int id, Realization c)
        {
            if (c == null || !ModelState.IsValid)
                return BadRequest();//בקשה שאינה תקינה

            if (id != c.Id)
                return Conflict();

            return CreatedAtAction(nameof(AddNewRealization), new { id = c.Id }, RealizationRespository.Update(c));
        }
        [HttpDelete("delete")]
        public IActionResult Delete(int id)
        {
            Realization have = RealizationRespository.Get(id);
            if (have == null)
            {
                return NotFound();
            }
            RealizationRespository.Delete(have);
            return NoContent();
        }
        [HttpPost("getRealizationByUser")]
       
            

        
        public IActionResult getRealizationByUser(Client c)
        {

            return Ok(RealizationRespository.getByUser(c));

        }
    }
}
