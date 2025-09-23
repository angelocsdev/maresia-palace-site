import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    alert('Mensagem enviada!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} id="contact">
      <h2>Entre em contato conosco</h2>  
      <input
        type="text" name="name" placeholder="Seu nome" required
        value={formData.name} onChange={handleChange}
      />
      <input
        type="email" name="email" placeholder="Seu e-mail" required
        value={formData.email} onChange={handleChange}
      />
      <textarea
        name="message" placeholder="Sua mensagem" required
        value={formData.message} onChange={handleChange}
      />
      <button type="submit">Enviar</button>
    </form>
  );
};

export default Contact;
