//  import "../styles/SignIn.css"
import { useNavigate, Link } from "react-router-dom";
import React, { useState } from 'react';

import {
  TextField,
  Button,
  Box,
  Typography,
  Container,
  createTheme,
  ThemeProvider,
} from '@mui/material';
import { useDispatch } from "react-redux";
import logo from "../images/logo.png"
import { fetchLogin } from "../redux/userSlice";

const theme = createTheme({
  palette: {
    primary: {
      main: '#D98022', // זהב
    },
    background: {
      default: '#1g2gta',
      paper: '#d5s2f4',
    },
    text: {
      primary: '#f0f0f0',
      secondary: '#bbbbbb',
    },
  },
  typography: {
    fontFamily: 'Georgia, serif',
  },
});

const Login = () => {
  const [formData, setFormData] = useState({
    Name: "",
    Password: "",
    Tz:"",
    Id:"0"
  })

  const [errors, setErrors] = useState({
    Name: "",
    Password: "",
    Tz:"",
    
  });
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const validateFields = () => {
    const newErrors = { ...errors };

    if (!formData.Name || !/^[a-zA-Z\s]{2,}$/.test(formData.Name)) {
      newErrors.Name = 'Name must contain at least 2 characters and only letters and spaces.'
    }

    if (!formData.Password || !/^([0-9]){4,8}$/.test(formData.Password) && formData.Password.length < 6) {//אותיות מספרים סימונים ומינימום אורך 6
      newErrors.Password = 'Password must contain 4-8 numbers.';
    }
    if (!formData.Tz || !/^([0-9]){9,9}$/.test(formData.Tz) && formData.Tz.length < 9) {
      newErrors.Tz = 'Tz must contain 9 characters and only numbers.';
    }
    setErrors(newErrors);

    //מחזיר אם כל הערכים נכונים
    const isValid = (Object.keys(newErrors) )
      .every((key) => !newErrors[key]);
    return isValid;

  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateFields()) {

      try {
       
        const response = await dispatch(fetchLogin(formData)).unwrap(); // קריאה לפונקציית login
  // const u = useSelector((state) => state.user?.user?.name)
        switch (response.status) {

         
          case 200:
            // alert(`Hello ${u}`)
            navigate("/ProductList");
            break;
          case 400:
            alert("The code is incorrect.")
            console.error("הקוד לא נכון")
            break;
          case 404:
           
            navigate("/SignUp")
        }

      } catch (error) {
    
        
        // console.error("Error during login:", error);
        navigate("/SignUp")
      }
    };
  }

  const handleChange = (e) => {
    
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }
  return (
    
    <ThemeProvider theme={theme}>
      
      <Container
        maxWidth="xs"
        sx={{
          backgroundColor: 'background.paper',
          padding: 3,
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        {/* <Typography
          variant="image"
          align="center"
          sx={{height:10}}
          
        >
           {url=('../../images/pp.jpg')}
        </Typography> */}
        <Typography
          variant="h4"
          align="center"
          sx={{ color: 'primary.main', marginBottom: 1}}
        >
          
          
          <img width={250} src={logo}></img>
          <br></br>
          Log In
        </Typography>
        <Typography
          variant="body1"
          align="center"
          sx={{ color: 'text.secondary', marginBottom: 3 }}
        >
          Welcome back! Please enter your details.
        </Typography>
        <Box component="form"  onSubmit={handleSubmit}>
        
          <TextField 
            label="Name"
            name="Name"
            placeholder="Enter your name"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.Name}
            onChange={handleChange}
            
            InputProps={{
              style: { color: '#f0f022', backgroundColor: '#333' },
            }}
            InputLabelProps={{
              style: { color: '#bbbbbb' },
            }}
            error={!!errors.Name}
            helperText={errors.Name}
          />
          <TextField
            label="Tz"
            name="Tz"
            type="Tz"
            placeholder="Enter your Tz"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.Tz}
            onChange={handleChange}
            InputProps={{
              style: { color: '#f0f0f0', backgroundColor: '#333' },
            }}
            InputLabelProps={{
              style: { color: '#bbbbbb' },
            }}
            error={!!errors.Tz}
            
            helperText={errors.Tz}
            
            
          />
          <TextField
            label="Password"
            name="Password"
            type="Password"
            placeholder="Enter your Password"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.Password}
            onChange={handleChange}
            InputProps={{
              style: { color: '#f0f0f0', backgroundColor: '#333' },
            }}
            InputLabelProps={{
              style: { color: '#bbbbbb' },
            }}
            error={!!errors.Password}
            
            helperText={
              !formData.Password || !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(formData.Password) && formData.Password.length < 6?
              'Password must be at least 6 characters, include uppercase,lowercase,number and special character.':''
            }
            
          />
          <Button
            type="submit"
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
            Log In
          </Button>
        </Box>
        <Typography
          variant="body2"
          align="center"
          sx={{ marginTop: 2, color: 'text.secondary' }}
        >
          <Link to="/SignUp" style={{ color:'#D98022',fontFamily:"sans-serif" }} >
            Don't have account?
          </Link>
        </Typography>
      </Container>
    </ThemeProvider>
  );
};

export default Login;
