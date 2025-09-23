import React, { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import './ReservationForm.css';

const ReservationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    roomType: 'standard'
  });

  const [success, setSuccess] = useState(false); // ✅ novo estado

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.checkIn || !formData.checkOut) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    if (new Date(formData.checkOut) <= new Date(formData.checkIn)) {
      alert('A data de check-out deve ser depois do check-in.');
      return;
    }

    try {
      await addDoc(collection(db, 'reservations'), formData);
      setSuccess(true); // ✅ mostra mensagem de sucesso

      setFormData({
        name: '',
        email: '',
        checkIn: '',
        checkOut: '',
        guests: 1,
        roomType: 'standard'
      });
    } catch (error) {
      alert('Erro ao enviar reserva, tente novamente.');
      console.error('Erro Firestore:', error);
    }
  };

  return (
    <div className="reservation-container">
      <form className="reservation-form" onSubmit={handleSubmit} id="reservations">
        <h2>Faça sua Reserva</h2>

        <input
          type="text"
          name="name"
          placeholder="Seu nome"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Seu email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>
          Check-in:
          <input
            type="date"
            name="checkIn"
            value={formData.checkIn}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Check-out:
          <input
            type="date"
            name="checkOut"
            value={formData.checkOut}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Hóspedes:
          <input
            type="number"
            name="guests"
            min="1"
            max="10"
            value={formData.guests}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Tipo de quarto:
          <select
            name="roomType"
            value={formData.roomType}
            onChange={handleChange}
          >
            <option value="standard">Standard</option>
            <option value="deluxe">Deluxe</option>
            <option value="suite">Suíte</option>
          </select>
        </label>

        <button type="submit">Reservar</button>
      </form>

      {/* ✅ Mensagem de sucesso */}
      {success && (
        <div className="reservation-success">
          <p>✅ Sua reserva foi enviada com sucesso!</p>
        </div>
      )}
    </div>
  );
};

export default ReservationForm;
