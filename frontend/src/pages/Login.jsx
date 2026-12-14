import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

function Login() {
  // La "mémoire" du formulaire
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // empêche la page de se recharger
    setErreur('');

    try {
      // On envoie email + mot de passe à ton API
      const { data } = await api.post('/auth/connexion', { email, password });

      // On range le token et le nom dans le navigateur
      localStorage.setItem('token', data.token);
      localStorage.setItem('nom', data.nom);

      // On va vers la page des patients
      navigate('/patients');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur de connexion');
    }
  };

  return (
    <div className="carte" style={{ maxWidth: 400, margin: '60px auto' }}>
      <h1>Cabinet dentaire</h1>
      <h2>Connexion</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>Email</label>
          <br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label>Mot de passe</label>
          <br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>

        {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

        <button type="submit" style={{ padding: '8px 16px' }}>
          Se connecter
        </button>
      </form>
    </div>
  );
}

export default Login;