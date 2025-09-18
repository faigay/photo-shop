import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Grid from '@mui/material/Grid';
import { useSelector } from 'react-redux';
import reducer, { buyPackage, getPackages } from '../redux/packageListSlice';
import {
  Box,
  Button,
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { useState } from 'react';
import { date } from 'yup';
//import reducer from '../redux/userSlice'
import logo from "../images/logo.png"

import { getProducts } from '../redux/ProductListSlice ';
import Sidebar from './NavSide';
import NavBar from './NavBar';


export default function ActionAreaCard3(x = 5) {
  const loction = useLocation()
  const navigate = useNavigate()
  // const [selecctesPackage]



  const dispatch = useDispatch()
  useEffect(() => {
    //   console.log(u);


    try {

      const response = dispatch(getProducts()).unwrap(); // קריאה לפונקציית login



    } catch (error) {
      console.error("Error during packeges:", error);

    }

  }, [dispatch])
  // const u = useSelector((state) => state.user.user) 



  const purchase = (p) => {
    console.log(p);

    navigate('/NewRelization', { state: { product: p } });
  }


  const toServer = async (e) => {
    e.preventDefault();
    try {
      const response = await dispatch(getProducts()).unwrap();
      return response
    } catch (error) {
      console.error("Error during products:", error);

    }

  }

  const products = useSelector((state) => state.product.products)
  //console.log(products);
  //  console.log(products[0].img);
return (
  <>
    <Sidebar />
    <NavBar />
    <h1 style={{ fontFamily: 'cursive' }}>Product List</h1>

    <Grid container spacing={2} sx={{ marginTop: 2 }}>
      {products && products.map((p, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Card sx={{ maxWidth: 345, margin: 'auto', marginTop: 2 }}>
            <CardActionArea sx={{ color: '#D98022' }}>
              <CardMedia />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div" color='#D98022'>
                  {p.name}<br />
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  points: {p.points}<br />
                  <img src={`data:image/jpeg;base64,${p.image}`} alt="Uploaded" style={{ height: 250 }} />
                  <Button
                    type="submit"
                    onClick={() => purchase(p)}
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
                    לבחירת החבילה
                  </Button>
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
      ))}
    </Grid>
  </>
);

}