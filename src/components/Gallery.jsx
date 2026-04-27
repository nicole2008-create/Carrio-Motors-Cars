import React from 'react';
import { motion } from 'framer-motion';

const Gallery = ({ cars }) => {
  return (
    <section id="gallery" className="container py-5">
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold">ELITE <span className="text-danger">GALLERY</span></h2>
        <p className="text-muted">A glimpse into the Carrio Exotics collection.</p>
      </div>

      <div className="row g-3">
        {cars.map((car, index) => (
          <motion.div 
            key={car.id}
            className={index % 3 === 0 ? "col-md-8" : "col-md-4"} // Creates an uneven, stylish grid
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="gallery-item position-relative overflow-hidden rounded shadow-sm" style={{ height: '300px' }}>
              <img 
                src={car.image} 
                alt={car.model} 
                className="w-100 h-100 object-fit-cover transition-transform" 
              />
              <div className="gallery-overlay d-flex align-items-end p-3">
                <h5 className="text-white m-0">{car.brand} {car.model}</h5>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;