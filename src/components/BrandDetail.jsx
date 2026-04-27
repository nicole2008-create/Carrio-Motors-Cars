// src/components/BrandDetail.jsx
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import brandData from '../data/brands.json';
import carData from '../data/cars.json';

const BrandDetail = () => {
  const { brandId } = useParams();

  // Find the brand info based on the URL ID
  const brand = brandData.find(b => b.id === brandId);
  
  // Filter cars where the brand name matches the car's brand field
  // We use .toLowerCase() on both sides to be 100% safe
  const brandCars = carData.filter(c => 
    c.brand.toLowerCase() === brand?.name.toLowerCase()
  );
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!brand) {
    return (
      <div className="container py-5 mt-5 text-center text-white">
        <h2>Brand not found</h2>
        <Link to="/" className="btn btn-danger mt-3">Return to Showroom</Link>
      </div>
    );
  }

  return (
    <div className="brand-detail-page bg-dark min-vh-100 text-white pb-5">
      {/* Brand Hero Section */}
      <div className="container py-5 mt-5">
        <Link to="/" className="btn btn-outline-light mb-4 btn-sm">
          <i className="bi bi-arrow-left"></i> BACK TO SHOWROOM
        </Link>
        
        <div className="row align-items-center g-5">
          <div className="col-md-4 text-center">
            <img 
              src={brand.logo} 
              alt={brand.name} 
              className="img-fluid p-4 bg-white rounded-4" 
              style={{ maxHeight: '250px' }} 
            />
          </div>
          <div className="col-md-8">
            <h1 className="display-2 fw-bold text-uppercase">{brand.name}</h1>
            <div className="d-flex gap-3 mb-4">
              <span className="badge bg-danger fs-6">{brand.origin}</span>
              <span className="badge bg-secondary fs-6">{brand.class}</span>
            </div>
            <p className="lead text-secondary" style={{ lineHeight: '1.8' }}>
              {brand.description || "Leading the automotive world with unmatched precision and engineering excellence."}
            </p>
          </div>
        </div>
      </div>

      {/* Brand Specific Inventory */}
      <div className="container mt-5">
        <h3 className="fw-bold mb-4 border-bottom border-danger pb-2">
          {brand.name.toUpperCase()} INVENTORY
        </h3>
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {brandCars.map(car => (
            <div key={car.id} className="col">
              <div className="card h-100 bg-black border-secondary text-white shadow">
                <img src={car.image} className="card-img-top object-fit-cover" height="200" alt={car.model} />
                <div className="card-body">
                  <h5 className="card-title fw-bold">{car.model}</h5>
                  <p className="card-text text-danger fw-semibold">{car.price}</p>
                  <ul className="list-unstyled small text-secondary">
                    <li><strong>Power:</strong> {car.power}</li>
                    <li><strong>Type:</strong> {car.type}</li>
                  </ul>
                </div>
              </div>
            </div>
          ))}
          {brandCars.length === 0 && (
            <div className="col-12 text-center py-5">
              <p className="text-muted">No units currently in stock for this manufacturer.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BrandDetail;