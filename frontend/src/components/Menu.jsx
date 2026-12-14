import { Link, useNavigate } from 'react-router-dom';


function Menu() {
  const navigate = useNavigate();

  const deconnexion = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('nom');
    navigate('/login');
  };

  return (
    <nav
      style={{
        display: 'flex',
        gap: 16,
        alignItems: 'center',
        padding: '12px 24px',
        background: '#1e6fd9',
        fontFamily: 'sans-serif',
      }}
    >
      <strong style={{ color: 'white' }}>🦷 Cabinet dentaire</strong>
      <Link to="/patients" style={{ color: 'white' }}>Patients</Link>
      <Link to="/rendezvous" style={{ color: 'white' }}>Rendez-vous</Link>
      <Link to="/soins" style={{ color: 'white' }}>Soins</Link>
      <span style={{ marginLeft: 'auto', color: 'white' }}>
        {localStorage.getItem('nom')}
      </span>
      <button onClick={deconnexion}>Se déconnecter</button>
    </nav>
  );
}

export default Menu;