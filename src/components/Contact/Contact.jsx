import React, { useRef, useState } from 'react';
import './Contact.css';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_PUBLIC_KEY')
      .then((result) => {
          console.log(result.text);
          setStatus('sent');
          form.current.reset();
      }, (error) => {
          console.log(error.text);
          setStatus('error');
      });
  };

  return (
    <div className="container section contact-section">
      <h2 className="section-title">Contact</h2>
      <div className="contact-grid">
        <form ref={form} onSubmit={sendEmail} className="contact-form">
          <label>Name</label>
          <input name="user_name" type="text" required />

          <label>Email</label>
          <input name="user_email" type="email" required />

          <label>Query</label>
          <textarea name="message" rows="6" required></textarea>

          <button type="submit" className="submit-btn">
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>

          {status === 'sent' && <p className="success">Message sent! I will respond to your email shortly.</p>}
          {status === 'error' && <p className="error">Error sending. Try again later.</p>}
        </form>

        <div className="contact-info">
          <h3>Get in touch</h3>
          <p>Email: <a href="mailto:ali.saif.me.kiddo@gmail.com">ali.saif.me.kiddo@gmail.com</a></p>
          <p>Phone: <a href="tel:9025988560">9025988560</a></p>
          <p>LinkedIn: <a href="https://www.linkedin.com/in/saifullah-j" target="_blank" rel="noreferrer">saifullah-j</a></p>
        </div>
      </div>
    </div>
  );
};

export default Contact;


//service_je1194a