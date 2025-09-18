using BLL;
using DAL;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [EnableCors]
    public class PackageController : ControllerBase
    {
        private IRespository<Package> packageRespository;

        public PackageController(IRespository<Package> packageRespository)
        {
            this.packageRespository = packageRespository;
        }

        [HttpGet("get/{id}")]
        public IActionResult GetPackageById(int id)
        {
            Package c = packageRespository.Get(id);
            if (c == null)
                return NotFound("The package is not found");//מחזיר404 לא קיים
            return Ok(c);   //202עם Package


        }
        [HttpGet("get")]
        public IActionResult GetAll()
        {
            List<Package> c = packageRespository.GetAll();
            if (c == null)
                return NotFound("Dont have any package");//מחזיר404  אין 
            return Ok(c);   //202עם רשימת 


        }
        [HttpPost("post")]
        public IActionResult AddNewPackage(Package c)
        {
            if (c == null && !ModelState.IsValid)
                return BadRequest();//בקשה אינה תקינה
            Package have = packageRespository.Get(c.Id);//בודק אם קיים כזה לקוח כבר
            if (have != null)  //קיים
                return BadRequest("Try to put exite client");
            packageRespository.Add(c);
            return CreatedAtAction(nameof(AddNewPackage), new { id = c.Id }, c);


        }
        [HttpPut("update/{id}")]
        public IActionResult UpdateClient(int id, Package c)
        {
            if (c == null || !ModelState.IsValid)
                return BadRequest();//בקשה שאינה תקינה

            if (id != c.Id)
                return Conflict();

            return CreatedAtAction(nameof(AddNewPackage), new { id = c.Id }, packageRespository.Update(c));
        }
        [HttpDelete("delete")]
        public IActionResult Delete(int id)
        {
            Package have = packageRespository.Get(id);
            if (have == null)
            {
                return NotFound();
            }
            packageRespository.Delete(have);
            return NoContent();
        }

    }
}
