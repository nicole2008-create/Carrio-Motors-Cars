// src/components/BrandTable.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const BrandTable = ({ brands, cars }) => {
  const navigate = useNavigate();

  return (
    <section id="brands" className="py-5">
      <div className="table-responsive rounded-4 shadow border border-secondary">
        <table className="table table-dark table-hover align-middle mb-0">
          <thead className="table-light text-dark">
            <tr>
              <th className="ps-4">Logo</th>
              <th>Manufacturer</th>
              <th className="text-center">Stock</th>
            </tr>
          </thead>
          <tbody>
            {/* The variable 'brand' starts here */}
            {brands.map((brand) => (
              <tr 
                key={brand.id} 
                onClick={() => navigate(`/brand/${brand.id}`)} 
                style={{ cursor: 'pointer' }}
              >
                <td className="ps-4">
                  <img src={brand.logo} alt={brand.name} style={{ width: '60px', height: '40px', objectFit: 'contain' }} />
                </td>
                <td className="fw-bold text-uppercase">{brand.name}</td>
                <td className="text-center">
                  <span className="badge bg-danger">
                    {/* FIXED: This must stay inside the .map loop to see 'brand' */}
                    {cars.filter(car => car.brand === brand.name).length} Units
                  </span>
                </td>
              </tr>
            ))} 
            {/* The variable 'brand' ends here */}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default BrandTable;