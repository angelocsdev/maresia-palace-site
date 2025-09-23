import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ReservationForm from './components/Reservation';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login'; // Adiciona a página de login
import Contact from './components/Contact';
import Footer from './components/Footer';
import { auth } from './firebase'; // Importa a autenticação
import { onAuthStateChanged } from 'firebase/auth';
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  // Verifica o estado do usuário (se ele está logado ou não)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser); // Define o estado do usuário
    });

    return () => unsubscribe();
  }, []);

  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={
            <>
              <section id="home" style={{ padding: '2rem' }}>
                <img id='logo-png' src="./public/logo.png" alt="logo-maresia-palace" />
                <h1>Bem-vindo ao Maresia Palace</h1>
                <p>Seu refúgio de conforto e tranquilidade.</p>
              </section>

              <section id="about" style={{ padding: '2rem', backgroundColor: '#fff' }}>
                <h2>Sobre Nós</h2>
                <p>Maresia Palace é um hotel que oferece acomodações luxuosas com vista para o mar.</p>
              </section>

              <section id="rooms" style={{ padding: '2rem' }}>
                <h2>Quartos</h2>
                <p>Temos quartos confortáveis e modernos para você relaxar.</p>
              </section>

              <ReservationForm />
            </>
          } />

          {/* Rota de Login */}
          <Route path="/login" element={<Login />} />

          {/* Rota para o painel administrativo */}
          <Route
            path="/admin"
            element={user ? <AdminPanel /> : <Login />} // Se o usuário estiver logado, exibe o painel
          />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
