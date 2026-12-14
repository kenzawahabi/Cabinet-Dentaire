import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Patients from './pages/Patients';
import RouteProtegee from './components/RouteProtegee';
import RendezVous from './pages/RendezVous';
import Soins from './pages/Soins';
import FichePatient from './pages/FichePatient';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/patients"
        element={
          <RouteProtegee>
            <Patients />
          </RouteProtegee>
        }
      />
            <Route
        path="/rendezvous"
        element={
          <RouteProtegee>
            <RendezVous />
          </RouteProtegee>
        }
      />
            <Route
        path="/soins"
        element={
          <RouteProtegee>
            <Soins />
          </RouteProtegee>
        }
      />
            <Route
        path="/patients/:id"
        element={
          <RouteProtegee>
            <FichePatient />
          </RouteProtegee>
        }
      />
      {/* Toute autre adresse renvoie vers /patients */}
      <Route path="*" element={<Navigate to="/patients" replace />} />
    </Routes>
  );
}

export default App;

