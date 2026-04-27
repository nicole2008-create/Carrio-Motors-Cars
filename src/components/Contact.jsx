import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      // Simulate API call
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <section id="contact" className="container py-5 my-5">
      <div className="row justify-content-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="col-md-6 p-4 rounded shadow-lg card"
        >
          <h2 className="text-center mb-4 fw-bold">Inquire <span className="text-danger">Now</span></h2>
          
          {submitted ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="alert alert-success">
              Thank you! Our concierge will contact you shortly.
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input 
                  type="text" className="form-control bg-transparent text-reset border-secondary" 
                  placeholder="Full Name" required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="mb-3">
                <input 
                  type="email" className="form-control bg-transparent text-reset border-secondary" 
                  placeholder="Email Address" required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="mb-3">
                <textarea 
                  className="form-control bg-transparent text-reset border-secondary" 
                  placeholder="Which model are you interested in?" rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-danger w-100 fw-bold py-2">SEND INQUIRY</button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;