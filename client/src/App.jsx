import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import MediaCard from './components/PackageList'
import Login from './components/SignIn'
import SignUp from './components/SignUp'

// import ActionAreaCard1 from './components/MyPurchases'
import ActionAreaCard from './components/PackageList'
import ActionAreaCard3 from './components/ProductList '
import ActionAreaCard2 from './components/NewRelization'
import ActionAreaCardf from './components/RelizationHistorys'
import ActionAreaCard1 from './components/MyPurchases'
import BackgroundLetterAvatars from './components/NavBar'
import ProtectedRoute from './ProtectedRoute'; // Adjust the import path as necessary

function App() {
  //const user = useSelector((state) => state.user.user);


return (
    <>
        <Routes>
            <Route path='SignUp' element={<SignUp />} />
            <Route path='/' element={<Login />} />
            <Route 
                path='PackageList' 
                element={
                        <ActionAreaCard />
                } 
            />
            <Route 
                path='ProductList' 
                element={
                    <ProtectedRoute>
                        <ActionAreaCard3 />
                    </ProtectedRoute>
                } 
            />
            <Route 
                path='MyPurchases' 
                element={
                    <ProtectedRoute>
                        <ActionAreaCard1 />
                    </ProtectedRoute>
                } 
            />
            <Route 
                path='NewRelization' 
                element={
                    <ProtectedRoute>
                        <ActionAreaCard2 />
                    </ProtectedRoute>
                } 
            />
            <Route 
                path='RelizationHistorys' 
                element={
                    <ProtectedRoute>
                        <ActionAreaCardf />
                    </ProtectedRoute>
                } 
            />
        </Routes>
    </>
);
}

export default App;
