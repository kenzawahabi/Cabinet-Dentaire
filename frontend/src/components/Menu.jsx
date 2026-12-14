import { NavLink, useNavigate } from 'react-router-dom';

function Menu() {
  const navigate = useNavigate();

  const deconnexion = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('nom');
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="logo">
        🦷
        <span>
          Cabinet
          <br />
          dentaire
        </span>
      </div>

      <nav>
        <NavLink to="/patients">👥 Patients</NavLink>
        <NavLink to="/rendezvous">📅 Rendez-vous</NavLink>
        <NavLink to="/soins">🩺 Soins et tarifs</NavLink>
      </nav>

      <div className="sidebar-bas">
        <div className="utilisateur">👤 {localStorage.getItem('nom')}</div>
        <button className="secondary" onClick={deconnexion}>
          Se déconnecter
        </button>
      </div>
    </aside>
  );
}

export default Menu;