import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { useLocation, useNavigate } from 'react-router-dom';
import logo from "../images/logo.png";
import {
  Button,
  Box
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { getPurchases, upDatePoints } from '../redux/MyPurchasesSlice';
import { useEffect } from 'react';
import ActionAreaCard3 from './ProductList ';

export default function ActionAreaCard2() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const pro = location.state?.product;

  const realization = (p) => {
    alert('אנא בחרי מאיזו חבילה לבצע את הרכישה');
    navigate('/MyPurchases', { state: { product: pro } });
  }

  return (
    <>
      <h1 style={{ color: '#D98022', fontFamily: 'revert' }}>The Product</h1>
      <Card sx={{ maxWidth: 500, color: 'green' }}>
        <CardActionArea>
          <CardMedia
            component="img"
            height="200"
            image={`data:image/jpeg;base64,${pro.image}`}
            alt={pro.name}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {pro.name}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              id:  {pro.id}<br />
              name: {pro.name}<br />
              pointsBalance: {pro.points}<br />
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>

      <Button
        type="submit"
        onClick={() => realization(pro)}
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
        לרכישה המוצר מהחבילה
      </Button>
    </>
  );
}