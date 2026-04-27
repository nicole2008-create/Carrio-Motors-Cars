import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Routes, Route } from 'react-router-dom';

// Component Imports
import Header from './components/Header';
import BrandTable from './components/BrandTable';
import CarList from './components/CarList';
import CarModal from './components/CarModal';
import Gallery from './components/Gallery';
import FinanceWarranty from './components/FinanceWarranty';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BrandDetail from './components/BrandDetail'; 

// Data Imports
import carData from './data/cars.json';
import brandData from './data/brands.json';

// Styles
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './index.css';

const App = () => {
  const [theme, setTheme] = useState('dark');
  const [cars, setCars] = useState(carData);
  const [selectedCar, setSelectedCar] = useState(null);
  const [visitorCount, setVisitorCount] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const savedCount = localStorage.getItem('carrio_visitor_count');
    const newCount = savedCount ? parseInt(savedCount) + 1 : 5200;
    localStorage.setItem('carrio_visitor_count', newCount);
    setVisitorCount(newCount);
  }, [theme]);

  const filterByBrand = (brandName) => {
    if (brandName === 'All') {
      setCars(carData);
    } else {
      setCars(carData.filter(car => car.brand === brandName));
    }
    const galleryEl = document.getElementById('inventory');
    if (galleryEl) galleryEl.scrollIntoView({ behavior: 'smooth' });
  };

  const filterByPerformance = () => {
    const highPerf = carData.filter(car => parseInt(car.power) > 600);
    setCars(highPerf);
    const galleryEl = document.getElementById('inventory');
    if (galleryEl) galleryEl.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App">
      <Header 
        count={visitorCount} 
        theme={theme} 
        toggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
      />

      {/* HERO CAROUSEL - Global (Visible on all pages) */}
      <div id="heroCarousel" className="carousel slide carousel-fade mb-5 shadow-lg" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="3"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="4"></button>
        </div>
        <div className="carousel-inner" style={{ height: '600px' }}>
          <div className="carousel-item active"><img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=80" className="d-block w-100 h-100 object-fit-cover" alt="Porsche" /></div>
          <div className="carousel-item"><img src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1920&q=80" className="d-block w-100 h-100 object-fit-cover" alt="Ferrari" /></div>
          <div className="carousel-item"><img src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1920&q=80" className="d-block w-100 h-100 object-fit-cover" alt="Audi" /></div>
          <div className="carousel-item"><img src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1920&q=80" className="d-block w-100 h-100 object-fit-cover" alt="Mercedes" /></div>
          <div className="carousel-item"><img src="https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1920&q=80" className="d-block w-100 h-100 object-fit-cover" alt="Lamborghini" /></div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev"><span className="carousel-control-prev-icon"></span></button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next"><span className="carousel-control-next-icon"></span></button>
      </div>

      <main className="container">
        <Routes>
          {/* PATH: HOME */}
          <Route path="/" element={
            <>
              <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-5">
                <h1 className="display-2 fw-bold">CARRIO <span className="text-danger">EXOTICS</span></h1>
                <p className="lead text-secondary">A Curated Collection of 2026 Automotive Masterpieces</p>
              </motion.section>

              <BrandTable brands={brandData} cars={carData} onFilter={filterByBrand} />

              <section id="inventory" className="py-5 border-top border-secondary">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h2 className="fw-bold m-0">AVAILABLE <span className="text-danger">UNITS</span></h2>
                  <button className="btn btn-dark btn-sm" onClick={filterByPerformance}>Show 600hp+ Only</button>
                </div>
                <CarList cars={cars} onSelectCar={setSelectedCar} />
              </section>

              <section id="gallery" className="py-5 border-top border-secondary">
                <h2 className="fw-bold mb-4">ELITE <span className="text-danger">LOOKBOOK</span></h2>
                <Gallery cars={carData} />
              </section>

              <FinanceWarranty cars={carData} />
            </>
          } />

          {/* PATH: BRAND DETAILS */}
          <Route path="/brand/:brandId" element={<BrandDetail />} />
        </Routes>

        <AnimatePresence>
          {selectedCar && <CarModal car={selectedCar} onClose={() => setSelectedCar(null)} />}
        </AnimatePresence>

        {/* ABOUT SECTION - Global (Optional: move inside Route if only for Home) */}
        <section id="about" className="py-5 text-center my-5 border-top border-secondary">
          <h2 className="fw-bold display-5 mb-4">ABOUT <span className="text-danger">US</span></h2>
          <p className="lead mx-auto text-secondary" style={{ maxWidth: '800px' }}>
            Established in 2026, Carrio Motors provides the world's most exclusive automotive masterpieces.
            Carrio Motors is one of the fastest growing Dealerships. We focus on delivering high
Customer Satisfaction Standards. All employees are committed to provide service with
Discipline, Focus and Speed, by following all Standard Operating Processes defined by our
company.
          </p>
          <div className="row mt-5">
            <div className="col-md-4"><h5>📧 Email</h5><p className="text-danger">carriomotors2026.com</p></div>
            <div className="col-md-4"><h5>📞 Contact</h5><p className="text-danger">08148659720</p></div>
            <div className="col-md-4"><h5>📍 Address</h5><p className="text-danger">Aptech Learning, Ajao Estate</p></div>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;