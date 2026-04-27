import React from 'react';

const CarModal = ({ car, onClose }) => {
  if (!car) return null;

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }} tabIndex="-1">
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content border-0">
          <div className="modal-header bg-dark text-white">
            <h5 className="modal-title">{car.brand} {car.model} - Specifications</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body p-0">
            <div className="row g-0">
              <div className="col-md-6">
                <img src={`/images/${car.image}`} className="img-fluid h-100 object-fit-cover" alt={car.model} />
              </div>
              <div className="col-md-6 p-4">
                <ul className="list-group list-group-flush mb-3">
                  <li className="list-group-item"><strong>Engine:</strong> {car.power}</li>
                  <li className="list-group-item"><strong>Mileage:</strong> {car.mileage}</li>
                  <li className="list-group-item"><strong>Fuel Type:</strong> {car.fuelType || 'Petrol/Hybrid'}</li>
                  <li className="list-group-item"><strong>Price:</strong> <span className="text-danger fw-bold">{car.price}</span></li>
                </ul>
                <div className="d-grid gap-2">
                  <button className="btn btn-danger">Book Test Drive</button>
                  <button className="btn btn-outline-dark">Contact Dealer</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarModal;