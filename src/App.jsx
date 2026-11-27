import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import NavBar from "./Components/NavBar";
import Header from './Components/Header';
import Footer from './Components/Footer';
import Information from './Components/Information';
import MyBookComponent from './Components/MyBookComponent';
import Testimonials from './Components/Testimonials/Testimonials';

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        {/* Navigation stays fixed at the top */}
        <NavBar />
        
        {/* Main Content Area */}
        <main className="main-content">
          <Routes>
            {/* Home Page - Single Scroll Layout */}
            <Route path="/" element={
              <>
                <Header />
                <Information />
                <Testimonials />
                <MyBookComponent />
              </>
            } />
            
            {/* Future Backend Routes (We will build these later!) */}
            {/* <Route path="/client-portal" element={<ClientPortal />} /> */}
            {/* <Route path="/login" element={<Login />} /> */}
            {/* <Route path="/booking-success" element={<BookingSuccess />} /> */}
          </Routes>
        </main>

        {/* Footer at the bottom */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;