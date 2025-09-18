import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import logo from "../images/logo.png"
// import { Button} from 'react-bootstrap';
import {
  Button,
  Box
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { getPurchases, upDatePoints } from '../redux/MyPurchasesSlice';
import { useEffect } from 'react';
import Sidebar from './NavSide';
import NavBar from './NavBar';
import { getRealizations } from '../redux/RelizationHistorysSlice';


export default function ActionAreaCardf() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  
  const u = useSelector((state) => state.user.user)
 
  useEffect(() => {

    dispatch(getRealizations(u));

  }, [dispatch]);
  const r = useSelector((state) => state.relizations.relizations)
 

  // Render realization history as cards
  return (
    <div style={{ padding: '2rem', background: '#f5f5f5', minHeight: '100vh' }}>
      <NavBar />
      <Sidebar />
      <Typography variant="h4" align="center" gutterBottom style={{ marginTop: '2rem' }}>
        היסטוריית השכרות
      </Typography>
      <Box display="flex" flexWrap="wrap" justifyContent="center" gap={3}>
        {Array.isArray(r) && r.length > 0 ? (
          r.map((realization, idx) => (
            <Card key={idx} sx={{ maxWidth: 345, minWidth: 300, margin: 2, background: '#fff' }}>
              <CardActionArea>
                <CardContent>
                  <Typography gutterBottom variant="h6" component="div">
                    השכרה #{realization.id || idx + 1}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    <b>תאריך מימוש:</b> {realization.dateOfRealization ? new Date(realization.dateOfRealization).toLocaleDateString() : '---'}<br />
                    <b>נקודות שנוצלו:</b> {realization.pointsRedeemed}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ mt: 2 }}>
                    <b>מוצר:</b>
                  </Typography>
                  {realization.product ? (
                    <Box>
                      <Typography variant="body2">
                        <b>שם:</b> {realization.product.name}<br />
                        <b>נקודות:</b> {realization.product.points}<br />
                      </Typography>
                      {realization.product.image && (
                        <img src={`data:image/jpeg;base64,${realization.product.image}`} alt="Product" style={{ height: 120, marginTop: 8 }} />
                      )}
                    </Box>
                  ) : (
                    <Typography variant="body2">אין מוצר</Typography>
                  )}
                </CardContent>
              </CardActionArea>
            </Card>
          ))
        ) : (
          <Typography variant="body1" color="text.secondary" align="center">
            לא נמצאו השכרות קודמות.
          </Typography>
        )}
      </Box>
    </div>
  );
    
//     {/* Assuming p.items is the nested list */}
//     
//       <div key={itemIndex}>
//         <p>{item.name}</p> {/* Example property */}
//       </div>
//    
//   </div>
// ))}
 return (<>
<Sidebar/>
  <NavBar/>
   
    <h1 style={{ color: '#D98022', fontFamily: 'revert' }}>RealizatonsHistory</h1>
    {r &&r.map((p, index) => (

      <Card sx={{
        maxWidth: 345,
        color: '#D98022'
      }} key={index}>
        <CardActionArea>
          <CardMedia
//
            height="140"

            alt="Purchases"
          />
          <CardContent >
            <Typography gutterBottom variant="h5" component="div">

            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                 
             Reaslization date:  {p.dateOfRealization}<br />
             product name :         {p.product.name}<br />
              points:  {p.product.points}<br />
                <img src={`data:image/jpeg;base64,${p.product.image}`} alt="Uploaded" style={{height:250}}/>
             
              
            </Typography>

          </CardContent>
        </CardActionArea>
      </Card>))}

    
  </>

  );
//   return (<>
//     <h1 style={{ color: '#D98022', fontFamily: 'revert' }}>My Purchases</h1>
//     {purchase && purchase.map((p, index) => (
// <div key={index}>
//      {p.realizations && p.realizations.map((item, itemIndex) => (
//       <Card sx={{
//         maxWidth: 345,
//         color: '#D98022'
//       }} key={itemIndex}>
//         <CardActionArea>
//           <CardMedia

//             height="140"

//             alt="Purchases"
//           />
//           <CardContent >
//             <Typography gutterBottom variant="h5" component="div">

//             </Typography>
//             <Typography variant="body2" sx={{ color: 'text.secondary' }}>
//                {/* public int Id { get; set; }
//         public string Name { get; set; }
//         [Required]
//         public int Points { get; set; }
        
//         public string? Img { get; set; }

//         [IgnoreDataMember]
//         [JsonIgnore]
//         public virtual List<Realization>? Realizations */}
            
             
              
//         Retalization code :        {item.id}<br />
//               Realization date:  {item.dateOfRealizaition}<br />
//               pointsBalance :         {item.PointRedeemed}<br />
//               {/* {item.Products && item.Products.map((i, iIndex) => (
//               <div key={iIndex}>
//         <p>Product code :        {i.id}</p>
//               <p>Product name:  {i.name}</p>
//               <p>ProductBalance :         {i.Points}</p>
//               <p>Product img:{i.img}</p>
//        </div>
//         ))} */}
       
       
//               {/* <Box component="form" ><Button
//                 type="submit"
//                 onClick={() => realization(p)}
//                 variant="contained"
//                 fullWidth
//                 sx={{
//                   marginTop: 2,
//                   padding: 1,
//                   backgroundColor: '#D98022',
//                   '&:hover': {
//                     backgroundColor: '#c0a236',
//                   },
//                   color: '#1a1a1a',
//                 }}
//               >
//                 למימוש החבילה
//               </Button></Box> */}
//             </Typography>

//           </CardContent>
//         </CardActionArea>
//       </Card>))}
//      </div>

//     <Button
//       type="submit"
//       onClick={handelChange}
//       variant="contained"
//       fullWidth
//       sx={{
//         marginTop: 2,
//         padding: 1,
//         backgroundColor: 'primary.main',
//         '&:hover': {
//           backgroundColor: '#c0a236',
//         },
//         color: '#1a1a1a',
//       }}
//     >
//       for a new package
//     </Button>
     
//   </>

//   );
// }
}