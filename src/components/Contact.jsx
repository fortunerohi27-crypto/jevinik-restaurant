import { useState } from 'react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <section className="contact" id="contact">
      <div>
        <div className="section-label">Reservations & Contact</div>
        <h2 className="section-title">Come Dine <em>With Us.</em></h2>
        <div className="divider"></div>
        <p className="section-body">We'd love to host you. Book a table for a special occasion, a business lunch, or simply a craving for authentic Nigerian food.</p>
        
        <div className="contact-info">
          <div className="cinfo-item">
            <div className="cinfo-icon">📍</div>
            <div>
              <div className="cinfo-label">Location</div>
              <div className="cinfo-value">Plot 2, Gbadeyanka Close, Wuse Zone 4<br/>Abuja, FCT · Multiple locations across Nigeria</div>
            </div>
          </div>
          <div className="cinfo-item">
            <div className="cinfo-icon">🕐</div>
            <div>
              <div className="cinfo-label">Opening Hours</div>
              <div className="cinfo-value">Monday – Friday: 11:00am – 10:00pm<br/>Saturday – Sunday: 10:00am – 11:00pm</div>
            </div>
          </div>
          <div className="cinfo-item">
            <div className="cinfo-icon">📞</div>
            <div>
              <div className="cinfo-label">Phone</div>
              <div className="cinfo-value">+234 (0) 800 JEVINIK<br/>+234 901 234 5678</div>
            </div>
          </div>
          <div className="cinfo-item">
            <div className="cinfo-icon">✉️</div>
            <div>
              <div className="cinfo-label">Email</div>
              <div className="cinfo-value">reservations@jevinik.com</div>
            </div>
          </div>
        </div>
      </div>

      <div className="reservation-form">
        <div className="form-title">Reserve a Table</div>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">First Name</label>
              <input className="form-input" type="text" placeholder="Ada" required />
            </div>
            <div className="form-group">
              <label className="form-label">Last Name</label>
              <input className="form-input" type="text" placeholder="Okafor" required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input className="form-input" type="email" placeholder="ada@example.com" required />
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input className="form-input" type="tel" placeholder="+234 000 000 0000" required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Date</label>
              <input className="form-input" type="date" required />
            </div>
            <div className="form-group">
              <label className="form-label">Time</label>
              <input className="form-input" type="time" required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Guests</label>
              <select className="form-input" defaultValue="2">
                <option>1 Guest</option>
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
                <option>5+ Guests</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Branch</label>
              <select className="form-input">
                <option>Abuja – Wuse</option>
                <option>Lagos – VI</option>
                <option>Lagos – Ikeja</option>
                <option>Port Harcourt</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Special Requests</label>
            <textarea className="form-input" rows="3" placeholder="Any dietary needs or occasion details..."></textarea>
          </div>
          <button type="submit" className="form-submit">
            {submitted ? '✅ Reservation Confirmed!' : 'Confirm Reservation'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;