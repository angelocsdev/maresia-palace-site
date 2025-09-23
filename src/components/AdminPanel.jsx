// src/components/AdminPanel.jsx
import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebase';
import { collection, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import './AdminPanel.css';

const AdminPanel = () => {
  const [reservations, setReservations] = useState([]);
  const [editingReservation, setEditingReservation] = useState(null);
  const [editForm, setEditForm] = useState({});
  const navigate = useNavigate();

  // Buscar reservas no Firestore
  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const reservationsSnapshot = await getDocs(collection(db, 'reservations'));
        const reservationsList = reservationsSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setReservations(reservationsList);
      } catch (error) {
        console.error("Erro ao buscar reservas:", error);
      }
    };

    fetchReservations();
  }, []);

  // Excluir reserva com confirmação
  const handleDelete = async (id) => {
    if (window.confirm("Tem certeza que deseja excluir esta reserva?")) {
      await deleteDoc(doc(db, 'reservations', id));
      setReservations(reservations.filter(reservation => reservation.id !== id));
    }
  };

  // Abrir modal de edição
  const startEdit = (reservation) => {
    setEditingReservation(reservation.id);
    setEditForm({ ...reservation });
  };

  // Cancelar edição
  const cancelEdit = () => {
    setEditingReservation(null);
    setEditForm({});
  };

  // Salvar edição no Firestore
  const saveEdit = async () => {
    try {
      const reservationRef = doc(db, 'reservations', editingReservation);
      await updateDoc(reservationRef, editForm);
      setReservations(reservations.map(res =>
        res.id === editingReservation ? { ...res, ...editForm } : res
      ));
      setEditingReservation(null);
      setEditForm({});
    } catch (error) {
      console.error("Erro ao salvar edição:", error);
    }
  };

  // Logout admin
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  };

  return (
    <div className="admin-panel">
      <h2>Painel Administrativo</h2>
      <button onClick={handleLogout} style={{ marginBottom: '20px' }}>Sair</button>

      {reservations.length === 0 ? (
        <p>Nenhuma reserva encontrada.</p>
      ) : (
        <table className="reservations-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Check-in</th>
              <th>Check-out</th>
              <th>Hóspedes</th>
              <th>Tipo de Quarto</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map(reservation => (
              <tr key={reservation.id}>
                <td>{reservation.name}</td>
                <td>{reservation.email}</td>
                <td>{reservation.checkIn}</td>
                <td>{reservation.checkOut}</td>
                <td>{reservation.guests}</td>
                <td>{reservation.roomType}</td>
                <td>
                  <button onClick={() => startEdit(reservation)}>Editar</button>
                  <button onClick={() => handleDelete(reservation.id)}>Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal de edição */}
      {editingReservation && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Editar Reserva</h3>
            <label>
              Nome:
              <input
                type="text"
                value={editForm.name}
                onChange={e => setEditForm({ ...editForm, name: e.target.value })}
              />
            </label>
            <label>
              Email:
              <input
                type="email"
                value={editForm.email}
                onChange={e => setEditForm({ ...editForm, email: e.target.value })}
              />
            </label>
            <label>
              Check-in:
              <input
                type="date"
                value={editForm.checkIn}
                onChange={e => setEditForm({ ...editForm, checkIn: e.target.value })}
              />
            </label>
            <label>
              Check-out:
              <input
                type="date"
                value={editForm.checkOut}
                onChange={e => setEditForm({ ...editForm, checkOut: e.target.value })}
              />
            </label>
            <label>
              Hóspedes:
              <input
                type="number"
                value={editForm.guests}
                onChange={e => setEditForm({ ...editForm, guests: e.target.value })}
              />
            </label>
            <label>
              Tipo de Quarto:
              <select
                value={editForm.roomType}
                onChange={e => setEditForm({ ...editForm, roomType: e.target.value })}
              >
                <option value="standard">Standard</option>
                <option value="deluxe">Deluxe</option>
                <option value="suite">Suíte</option>
              </select>
            </label>

            <div className="modal-buttons">
              <button onClick={saveEdit}>Salvar</button>
              <button onClick={cancelEdit}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
