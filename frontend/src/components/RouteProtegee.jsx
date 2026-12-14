import { Navigate } from 'react-router-dom';

function RouteProtegee({ children }) {
  const token = localStorage.getItem('token');

  // Pas de token : retour à la page de connexion
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default RouteProtegee;