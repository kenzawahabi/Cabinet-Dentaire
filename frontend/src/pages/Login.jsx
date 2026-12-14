import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');

    try {
      const { data } = await api.post('/auth/connexion', { email, password });

      localStorage.setItem('token', data.token);
      localStorage.setItem('nom', data.nom);

      navigate('/patients');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur de connexion');
    }
  };

  return (
    <div className="login-fond">
      <div className="login-carte">
        <div className="logo-grand">🦷</div>
        <h1>Cabinet dentaire</h1>
        <p className="sous-titre">Connectez-vous pour accéder à votre espace</p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 14 }}>
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label>Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {erreur && <p style={{ color: 'var(--rouge)', margin: '0 0 12px' }}>{erreur}</p>}

          <button type="submit">Se connecter</button>
        </form>
      </div>
    </div>
  );
}

export default Login;