import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Box, List, ListItem, ListItemText, ListItemIcon } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ReceiptIcon from '@mui/icons-material/Receipt'; 
import InboxIcon from '@mui/icons-material/Inbox'; 
import HistoryIcon from '@mui/icons-material/History'; 

const Sidebar = () => {
    const location = useLocation();
    const [hoveredItem, setHoveredItem] = useState(null);

    const menuItems = [
         { path: '/ProductList', label: 'לרשימת המוצרים', icon: <ShoppingCartIcon /> },
        { path: '/MyPurchases', label: 'לחבילות שלך', icon: <ReceiptIcon /> },
        { path: '/PackageList', label: 'לרשימת החבילות', icon: <InboxIcon /> },
        { path: '/RelizationHistorys', label: 'הסטורית הרכישות שלך', icon: <HistoryIcon /> }
    ];
    const sidebarStyle={
        position: 'fixed',
        top: 150,
        left: 25,
        
};
    

    return (
        <div style={sidebarStyle}>
        <Box sx={{ width: 250 ,}}>
            <List>
                {menuItems.map(({ path, label, icon }) => (
                    <ListItem
                        button
                        key={path}
                        component={Link}
                        to={path}
                        onMouseEnter={() => setHoveredItem(path)}
                        onMouseLeave={() => setHoveredItem(null)}
                        selected={location.pathname === path}
                    >
                        <ListItemIcon>
                            {icon}
                        </ListItemIcon>
                        {hoveredItem === path || location.pathname === path ? (
                            <ListItemText style={{color:'#D98022'}}primary={label} />
                        ) : null}
                    </ListItem>
                ))}
            </List>
        </Box></div>
    );
};




export default Sidebar
