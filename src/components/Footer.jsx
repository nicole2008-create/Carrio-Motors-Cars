import React, { useState, useEffect } from 'react';

const Footer = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dateString = currentTime.toLocaleDateString(undefined, { 
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
  });
  const timeString = currentTime.toLocaleTimeString();
  const locationText = "BEVERLY HILLS, CA SHOWROOM";

  return (
    <footer className="bg-black text-white pt-5 border-top border-secondary mt-5">
      <div className="container pb-5">
        <div className="row g-4">
          
          {/* Section 1: Brand & Contact */}
          <div className="col-md-4">
            <h4 className="fw-bold text-danger mb-3">CARRIO EXOTICS</h4>
            <p className="text-secondary small">Providing the world's most exclusive automotive masterpieces since 2026.</p>
            <ul className="list-unstyled text-secondary mt-4">
              <li className="mb-2 small"><i className="bi bi-geo-alt-fill text-danger me-2"></i> Aptech Learning, Ajao Estate</li>
              <li className="mb-2 small"><i className="bi bi-telephone-fill text-danger me-2"></i> 08148659720</li>
             <li className="small">
  <i className="bi bi-envelope-fill text-danger me-2"></i> 
  <a href="mailto:carriomotors@gmail.com" className="text-secondary text-decoration-none hover-danger">
    carriomotors@gmail.com
  </a>
</li>
            </ul>
          </div>

          {/* Section 2: Social Media Links */}
          <div className="col-md-3">
            <h5 className="mb-3 text-uppercase small tracking-widest">Connect With Us</h5>
            <div className="d-flex flex-column gap-2">
              <a href="https://instagram.com/carriomotors.2026" target="_blank" rel="noreferrer" className="text-secondary text-decoration-none small hover-danger">
                <i className="bi bi-instagram me-2"></i> Instagram
              </a>
              <a href="https://wa.me/23408148659720" target="_blank" rel="noreferrer" className="text-secondary text-decoration-none small hover-danger">
                <i className="bi bi-whatsapp me-2"></i> WhatsApp
              </a>
              <a href="https://twitter.com/carriomotors2026" target="_blank" rel="noreferrer" className="text-secondary text-decoration-none small hover-danger">
                <i className="bi bi-twitter-x me-2"></i> Twitter
              </a>
            </div>
          </div>

          {/* Section 3: Geolocation Map */}
          <div className="col-md-5">
            <h5 className="mb-3 text-uppercase small tracking-widest">Find Our Location</h5>
            <div className="rounded-3 overflow-hidden shadow-lg border border-secondary" style={{ height: '180px' }}>
              <iframe 
                title="Carrio Exotics Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3304.456012423374!2d-118.4028080234125!3d34.07062401676645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc0ec6f81e69%3A0x2d1796696d5a7d6e!2sRodeo%20Dr%2C%20Beverly%20Hills%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(100%) invert(90%)' }} 
                allowFullScreen="" 
                loading="lazy">
              </iframe>
            </div>
          </div>
        </div>
      </div>

      {/* CONTINUOUS SCROLLING TICKER */}
      <div className="ticker-wrap bg-danger py-2">
        <div className="ticker">
          <div className="ticker-item">
            <strong>SYSTEM STATUS:</strong> ONLINE — {dateString} — {timeString} — CURRENT LOCATION: {locationText} — ESTABLISHED 2026 — PREMIUM INVENTORY UPDATED DAILY — 
          </div>
          <div className="ticker-item">
            <strong>SYSTEM STATUS:</strong> ONLINE — {dateString} — {timeString} — CURRENT LOCATION: {locationText} — ESTABLISHED 2026 — PREMIUM INVENTORY UPDATED DAILY — 
          </div>
        </div>
      </div>

      <div className="bg-dark py-2">
         <p className="text-center text-secondary small mb-0" style={{ fontSize: '10px' }}>© 2026 CARRIO EXOTICS. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
};

export default Footer;