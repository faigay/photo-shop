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
import { useEffect } from 'react';
import { getPurchases, upDatePoints } from '../redux/MyPurchasesSlice';
import Sidebar from './NavSide';
import NavBar from './NavBar';

export default function ActionAreaCard1() {

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const u = useSelector((state) => state.user.user)
  const pro = location.state?.product

  // כאן להוסיף את ה-useEffect:
  useEffect(() => {
    if (u?.id) {
      dispatch(getPurchases(u.id));
    }
  }, [dispatch, u?.id]);

  const handelChange = async () => {
    navigate("/PackageList")
  }

 const realization = async (p) => {
  if (!pro) {
    alert("אי אפשר לבצע רכישה ללא בחירת פריט לרכישה");
    return;
  }
  if (p.balancedPoints < pro.points) {
    alert("אין מספיק נקודות בחבילה זו בשביל לבצע רכישה זו");
    return;
  }
  try {
    // Send realization to backend with only productId and packageId (purchase id)
    const realizationData = {
      pointsRedeemed: pro.points,
      productId: pro.id,
      purchaseId: p.id,
      dateOfRealization: new Date().toISOString(),
      // id: 0, // not needed, backend will set
    };
    const response = await fetch('https://localhost:7030/api/Realization/post',   
   {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(realizationData),
    });
    console.log('Realization response status:', response.status);
    if (response.status === 201 ) {

      // Update points in the purchase
      await dispatch(upDatePoints({ purchaseId: p.id, points: pro.points-p.pointsRedeemed }));
      alert("הרכישה בוצעה בהצלחה!");
      await dispatch(getPurchases(u.id)); // רענון הרכישות והנקודות
    } else {
      alert("לא הצליחה הרכישה");
    }
  } catch (error) {
    alert("לא הצליחה הרכישה");
  }
}
  const purchase = u.purchases
  return (<>
<Sidebar/>
  <NavBar/>
   
    <h1 style={{ color: '#D98022', fontFamily: 'revert' }}>My Purchases</h1>
    {purchase && purchase.map((p, index) => (

  <Card sx={{
    maxWidth: 345,
    color: '#D98022',
    marginTop: 4,      // מוסיף רווח מעל כל כרטיס
    marginBottom: 4,   // מוסיף רווח מתחת לכל כרטיס
    marginX: 'auto',   // מרכז את הכרטיס
  }} key={index}>
    <CardActionArea>
      <CardMedia
        height="140"
        alt="Purchases"
      />
      <CardContent >
        <Typography gutterBottom variant="h5" component="div">

        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Purchase code :        {p.id}<br />
          Purchase date:  {p.purchaseDate}<br />
          pointsBalance :         {p.balancedPoints}<br />
          <Box component="form">
            <Button
              type="button"
              onClick={event => { event.preventDefault(); realization(p); }}
              variant="contained"
              fullWidth
              sx={{
                marginTop: 2,
                padding: 1,
                backgroundColor: '#D98022',
                '&:hover': {
                  backgroundColor: '#c0a236',
                },
                color: '#1a1a1a',
              }}
            >
              למימוש החבילה
            </Button>
          </Box>
        </Typography>

      </CardContent>
    </CardActionArea>
  </Card>
))}
    <Button
      type="submit"
      onClick={handelChange}
      variant="contained"
      fullWidth
      sx={{
        marginTop: 2,
        padding: 1,
        backgroundColor: 'primary.main',
        '&:hover': {
          backgroundColor: '#c0a236',
        },
        color: '#1a1a1a',
      }}
    >
      for a new package
    </Button>
  </>

  );
}