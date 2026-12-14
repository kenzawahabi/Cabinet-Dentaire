import { useState, useEffect } from 'react';
import api from '../api/api';
import Menu from '../components/Menu';
import { useNavigate, Link } from 'react-router-dom';

function Patients() {
  const [patients, setPatients] = useState([]);
  const [erreur, setErreur] = useState('');

  // Mémoire du formulaire d'ajout
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [telephone, setTelephone] = useState('');

  const navigate = useNavigate();

  // Charger les patients depuis l'API
  const chargerPatients = async () => {
    try {
      const { data } = await api.get('/patients');
      setPatients(data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      } else {
        setErreur('Impossible de charger les patients');
      }
    }
  };

  useEffect(() => {
    chargerPatients();
  }, []);

  // Ajouter un patient
  const ajouterPatient = async (e) => {
    e.preventDefault();
    setErreur('');
    try {
      await api.post('/patients', { nom, prenom, telephone });
      setNom('');
      setPrenom('');
      setTelephone('');
      chargerPatients();
    } catch (err) {
      setErreur(err.response?.data?.message || "Erreur lors de l'ajout");
    }
  };

  // Supprimer un patient
  const supprimerPatient = async (id) => {
    if (!window.confirm('Supprimer ce patient ?')) return;
    try {
      await api.delete(`/patients/${id}`);
      chargerPatients();
    } catch (err) {
      setErreur('Erreur lors de la suppression');
    }
  };

  return (
    <div>
      <Menu />
      <div className="page">
        <h1>Patients</h1>

        {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

        <h3>Ajouter un patient</h3>
        <form onSubmit={ajouterPatient} style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          <input
            placeholder="Nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
          />
          <input
            placeholder="Prénom"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            required
          />
          <input
            placeholder="Téléphone"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            required
          />
          <button type="submit">Ajouter</button>
        </form>

        <h3>Liste ({patients.length})</h3>
        {patients.length === 0 ? (
          <p>Aucun patient pour le moment.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Téléphone</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p) => (
                <tr key={p._id}>
                  <td>{p.nom}</td>
                  <td>{p.prenom}</td>
                  <td>{p.telephone}</td>
                                   <td>
                    <Link to={`/patients/${p._id}`}>Voir la fiche</Link>{' '}
                    <button onClick={() => supprimerPatient(p._id)}>Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Patients;