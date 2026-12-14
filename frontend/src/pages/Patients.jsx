import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/api';
import Menu from '../components/Menu';

function Patients() {
  const [patients, setPatients] = useState([]);
  const [erreur, setErreur] = useState('');
  const [recherche, setRecherche] = useState('');

  // Mémoire du formulaire d'ajout
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [telephone, setTelephone] = useState('');

  const navigate = useNavigate();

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

  const supprimerPatient = async (id) => {
    if (!window.confirm('Supprimer ce patient ?')) return;
    try {
      await api.delete(`/patients/${id}`);
      chargerPatients();
    } catch (err) {
      setErreur('Erreur lors de la suppression');
    }
  };

  // Liste filtrée selon la recherche (nom, prénom ou téléphone)
  const texte = recherche.toLowerCase().trim();
  const patientsFiltres = patients.filter(
    (p) =>
      p.nom.toLowerCase().includes(texte) ||
      p.prenom.toLowerCase().includes(texte) ||
      p.telephone.includes(texte)
  );

  return (
    <div>
      <Menu />
      <div className="page">
        <h1>Patients</h1>
        <p className="sous-titre-page">Gérez les dossiers de vos patients.</p>

        {erreur && <p style={{ color: 'var(--rouge)' }}>{erreur}</p>}

        <h3>Ajouter un patient</h3>
        <form
          onSubmit={ajouterPatient}
          className="carte"
          style={{ display: 'flex', gap: 8, alignItems: 'center' }}
        >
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

        <div className="entete-liste">
          <h3>
            Liste ({patientsFiltres.length}
            {texte && ` sur ${patients.length}`})
          </h3>
          <input
            className="recherche"
            placeholder="🔍 Rechercher (nom, prénom, téléphone)"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>

        {patients.length === 0 ? (
          <div className="vide">Aucun patient pour le moment. Ajoutez le premier ci-dessus.</div>
        ) : patientsFiltres.length === 0 ? (
          <div className="vide">Aucun résultat pour « {recherche} ».</div>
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
              {patientsFiltres.map((p) => (
                <tr key={p._id}>
                  <td>{p.nom}</td>
                  <td>{p.prenom}</td>
                  <td>{p.telephone}</td>
                  <td>
                    <Link to={`/patients/${p._id}`}>Voir la fiche</Link>{' '}
                    <button className="danger" onClick={() => supprimerPatient(p._id)}>
                      Supprimer
                    </button>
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