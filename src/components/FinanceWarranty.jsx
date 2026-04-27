import React from 'react';

const FinanceWarranty = ({ cars }) => {
  // Extract unique brands from your data to show brand-specific schemes
  const uniqueBrands = [...new Set(cars.map(car => car.brand))];

  return (
    <section id="finance" className="container py-5 mt-5 border-top border-secondary">
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold">OWNERSHIP <span className="text-danger">PROGRAMS</span></h2>
        <p className="text-muted">Tailored solutions for the world's most elite vehicles.</p>
      </div>

      <div className="row g-5">
        {/* FINANCE SECTION (Requirement 7) */}
        <div className="col-lg-6">
          <div className="d-flex align-items-center mb-4">
            <div className="bg-danger text-white rounded-circle p-2 me-3">
              <i className="bi bi-currency-dollar fs-4"></i>
            </div>
            <h3 className="fw-bold m-0">FINANCE SCHEMES</h3>
          </div>
          
          <div className="table-responsive">
            <table className="table table-hover border-secondary text-reset">
              <thead>
                <tr className="text-danger">
                  <th>Brand</th>
                  <th>Model Range</th>
                  <th>APR %</th>
                  <th>Tenure</th>
                </tr>
              </thead>
              <tbody className="small">
                {uniqueBrands.map((brand, index) => (
                  <tr key={index}>
                    <td className="fw-bold">{brand}</td>
                    <td>All Series</td>
                    <td>{index % 2 === 0 ? '1.9%' : '2.4%'}*</td>
                    <td>Up to 60 Months</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="x-small text-muted mt-2">*Subject to credit approval. Terms apply for 2026 models.</p>
        </div>

        {/* WARRANTY SECTION (Requirement 6) */}
        <div className="col-lg-6">
          <div className="d-flex align-items-center mb-4">
            <div className="bg-danger text-white rounded-circle p-2 me-3">
              <i className="bi bi-shield-check fs-4"></i>
            </div>
            <h3 className="fw-bold m-0">WARRANTY PROTECTION</h3>
          </div>

          <div className="accordion border-0" id="warrantyAcc">
            {uniqueBrands.slice(0, 4).map((brand, index) => (
              <div className="accordion-item bg-transparent border-secondary text-reset mb-2" key={index}>
                <h2 className="accordion-header">
                  <button 
                    className={`accordion-button shadow-none ${index !== 0 ? 'collapsed' : ''} bg-dark text-white`} 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target={`#collapse${index}`}
                  >
                    {brand} Total Care™ Program
                  </button>
                </h2>
                <div 
                  id={`collapse${index}`} 
                  className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`} 
                  data-bs-parent="#warrantyAcc"
                >
                  <div className="accordion-body border-top border-secondary small">
                    <strong>Coverage:</strong> 5 Years / 60,000 Miles<br/>
                    <strong>Includes:</strong> 24/7 Roadside Assistance, Zero-deductible repairs, and genuine parts replacement specific to the {brand} engineering standards.
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinanceWarranty;