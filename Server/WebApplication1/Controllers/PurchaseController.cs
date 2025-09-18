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
    public class PurchaseController : ControllerBase
    {
        private IPurchaseRespository purchaseRespository;

        public PurchaseController(IPurchaseRespository purchaseRespository)
        {
            this.purchaseRespository = purchaseRespository;
        }

        [HttpGet("get/{id}")]
        public IActionResult GetPurchaseById(int id)
        {
            Purchase c = purchaseRespository.Get(id);
            if (c == null)
                return NotFound("The Purchase is not found");//מחזיר404 הלקוח לא קיים
            return Ok(c);   //202עם הלקוח


        }
        [HttpGet("get")]
        public IActionResult GetAll()
        {
            List<Purchase> c = purchaseRespository.GetAll();
            if (c == null)
                return NotFound("Dont have any Purchase");//מחזיר404  אין לקוחות
            return Ok(c);   //202עם רשימת הלקוחות


        }
      
        [HttpPost("getMyPurchases")]
        public IActionResult GetMyPurchases(Client c)
        {
           return Ok(purchaseRespository.getByUser(c));
           
        }

        [HttpPost("post")]
        public IActionResult AddNewPurchase(Purchase c)
        {
            if (c == null || !ModelState.IsValid)
                return BadRequest();//בקשה אינה תקינה
            //Purchase have = purchaseRespository.Get(c.Id);//בודק אם קיים כזה לקוח כבר
            //if (have != null)  //קיים
            //    return BadRequest("Try to put exite Purchase");
           purchaseRespository.Add(c);
            return CreatedAtAction(nameof(AddNewPurchase), new { id = c.Id }, c);


        }
        [HttpPut("update/{id}")]
        public IActionResult UpdatePurchase(int id,Purchase c)
        {
            if (c == null || !ModelState.IsValid)
                return BadRequest();

            if (id != c.Id)
                return Conflict();

            var existing = purchaseRespository.Get(id);
            if (existing == null)
                return NotFound();
            existing.BalancedPoints = c.BalancedPoints;
            purchaseRespository.Update(existing);
            return Ok(existing);
        }
        [HttpDelete("delete")]
        public IActionResult Delete(int id)
        {
            Purchase have = purchaseRespository.Get(id);
            if (have == null)
            {
                return NotFound();
            }
            purchaseRespository.Delete(have);
            return NoContent();
        }
       

    }
}
