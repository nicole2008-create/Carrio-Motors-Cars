import React from 'react';
import { motion } from 'framer-motion';

const CarList = ({ cars, onSelectCar }) => {
  return (
    <div className="row g-4">
      {cars.map((car) => (
        <motion.div 
          className="col-12 col-md-6 col-lg-4 col-xl-3" 
          key={car.id}
          layout // Smoothly animates when the list is filtered
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="card h-100 shadow-lg border-0 luxury-card">
            {/* Image Container with Hover Zoom */}
            <div className="overflow-hidden position-relative" style={{ height: '220px' }}>
              <motion.img 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
                src={car.image} 
                className="card-img-top h-100 w-100" 
                alt={`${car.brand} ${car.model}`}
                style={{ objectFit: 'cover' }}
                loading="lazy" 
              />
              <div className="position-absolute top-0 end-0 m-2">
                <span className="badge bg-danger">{car.type}</span>
              </div>
            </div>

            <div className="card-body d-flex flex-column justify-content-between">
              <div>
                <h5 className="card-title fw-bold mb-1">{car.brand} {car.model}</h5>
                <p className="card-text text-secondary small mb-3">
                  <i className="bi bi-speedometer2 me-1"></i> {car.power} | 
                  <i className="bi bi-fuel-pump me-1"></i> {car.mileage || 'Premium'}
                </p>
              </div>

              <div className="d-flex justify-content-between align-items-center mt-auto">
                <span className="fs-5 fw-bold text-danger">{car.price}</span>
                <button 
                  className="btn btn-sm btn-outline-dark fw-bold px-3"
                  onClick={() => onSelectCar(car)}
                >
                  DETAILS
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default CarList;