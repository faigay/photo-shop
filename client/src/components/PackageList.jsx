import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import reducer, { buyPackage, getPackages } from '../redux/packageListSlice';
import {
  Box,
  Button,
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import logo from "../images/logo.png"
import Sidebar from './NavSide';
import NavBar from './NavBar';

export default function ActionAreaCard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const u = useSelector((state) => state.user.user);

  useEffect(() => {
    try {
      dispatch(getPackages()).unwrap();
    } catch (error) {
      console.error("Error during packeges:", error);
    }
  }, [dispatch]);

  const handleChange = async (p) => {
  const pu = {
    Id: '0',
    BalancedPoints: `${p.p.size}`,
    PurchaseDate: new Date(),
    ClientId: `${u.id}`,
    PackageId: `${p.p.id}`,
  }
  try {
    await dispatch(buyPackage(pu)).unwrap();
    await dispatch(getPackages()).unwrap();
    // ביטול האלרט, מעבר ישיר לעמוד הרכישות
    navigate('/MyPurchases', { state: { product: pu } });
  } catch (error) {
    alert("לא הצליחה הרכישה");
    console.error(error);
  }
}

  const packages = useSelector((state) => state.package.package);

  return (
    <>
      <Sidebar />
      <NavBar />
      <h1 style={{ fontFamily: 'cursive' }}>Package List</h1>
      {packages && packages.map((p, index) => (
        <Card
          sx={{
            maxWidth: 345,
            marginTop: 5,
            marginBottom: 4,
            marginX: 'auto',
          }}
          key={index}
        >
          <CardActionArea sx={{ color: '#D98022' }}>
            <CardMedia
              height="140"
              alt="Purchases"
            />
            <CardContent >
              <Typography gutterBottom variant="h5" component="div" color='#D98022' >
                code: {p.id}<br />
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                size: {p.size}<br />
                price:  {p.price}<br />
                <Box component="form" >
                  <Button
                    type="submit"
                    onClick={() => handleChange({ p })}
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
                    To purchas
                  </Button>
                </Box>
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      ))}
    </>
  );
}