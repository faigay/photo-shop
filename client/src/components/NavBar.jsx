import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { useSelector } from 'react-redux';
import logo from "../images/logo.png"

function stringToColor(string) {
  let hash = 0;
  let i;

  /* eslint-disable no-bitwise */
  for (i = 0; i < string.length; i += 1) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = 'red';

  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.slice(-2);
  }
  /* eslint-enable no-bitwise */

  return color;
}

function stringAvatar(name) {
    // console.log(u);

  return {
    sx: {
      bgcolor: stringToColor(name),
    },
    children: `${name.split(' ')[0][0]}`,
  };
}

export default function NavBar() {
    const u = useSelector((state) => state.user?.user?.name)
const navbarStyle={
        position: 'fixed',
        top: 10,
        left: 225,
        display:'flex',       
};

  return (
    <><div style={navbarStyle}>
    
    <Stack direction="row" spacing={2}>
        
        <Avatar {...stringAvatar(u)} />                      
    </Stack>
    <img width={100} src={logo}></img>
   
</div>
    
    </>
  );
}