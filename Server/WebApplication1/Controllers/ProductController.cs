using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using BLL;
using DAL;
using DTO;
using Microsoft.AspNetCore.Cors;
using AutoMapper;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [EnableCors]
    public class ProductController : ControllerBase
    {
        private IRespository<Product> productRespository;
        private IMapper mapper;

        public ProductController(IRespository<Product> productRespository,IMapper mapper)
        {
            this.productRespository = productRespository;
            this.mapper = mapper;
        }

        [HttpGet("get/{id}")]
        public IActionResult GetProductById(int id)
        {
            Product c = productRespository.Get(id);
            if (c == null)
                return NotFound("The Product is not found");//מחזיר404 לא קיים
            return Ok(mapper.Map<ProductDTO>(c));   //202עם product


        }
        [HttpGet("get")]
        public IActionResult GetAll()
        {
            List<Product> c = productRespository.GetAll();
            if (c == null)
                return NotFound("Dont have any Product");//מחזיר404  אין 
            return Ok(mapper.Map<List<ProductDTO>>(c));   //202עם רשימת 


        }
        [HttpPost("post")]
            public ActionResult<Product> AddNewProduct([FromForm] ProductDTO c)
        {
            if (c == null && !ModelState.IsValid)
                return BadRequest();//בקשה אינה תקינה

            //יצירת הנתיב הרצוי
            var path = Path.Combine(Environment.CurrentDirectory, "Images\\", c.ImageFile.FileName);
            //לשמור את הקובץ בשרת
            using (FileStream fs = new FileStream(path, FileMode.Create))
            {
                c.ImageFile.CopyTo(fs);
                fs.Close();
            }
            //לשמור את הנתיב של הקובץ בתוך האובייקט
            c.Image = path.ToString();

            Product have = productRespository.Get(c.Id);//בודק אם קיים כזה  כבר
            if (have != null)  //קיים
                return BadRequest("Try to put exite Product");
            productRespository.Add(mapper.Map<Product>(c));
            return CreatedAtAction(nameof(AddNewProduct), new { id = c.Id }, c);


        }
        [HttpPut("update/{id}")]
        public IActionResult UpdateClient(int id, Product c)
        {
            if (c == null || !ModelState.IsValid)
                return BadRequest();//בקשה שאינה תקינה

            if (id != c.Id)
                return Conflict();

            return CreatedAtAction(nameof(AddNewProduct), new { id = c.Id }, productRespository.Update(c));
        }
        [HttpDelete("delete")]
        public IActionResult Delete(int id)
        {
            Product have = productRespository.Get(id);
            if (have == null)
            {
                return NotFound();
            }
            productRespository.Delete(have);
            return NoContent();
        }

    }
}
