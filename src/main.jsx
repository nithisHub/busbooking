import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Navigation from './components/Navigation.jsx'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HeroSection_Busbooking from './components/HeroSection_Busbooking.jsx';
import Buses from './components/Buses.jsx';
import BusRoutes from './components/BusRoutes.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <Navigation/>
    <HeroSection_Busbooking/>
    <Buses/>
    <BusRoutes/>
  
    {/* <Router>
     
     
        <Routes>
          <Route path="" element={<div>haiii routers</div>} />
        </Routes>

      
    </Router> */}

  </StrictMode>,
)
