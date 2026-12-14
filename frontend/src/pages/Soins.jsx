import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import Menu from '../components/Menu';

function Soins() {
  const [soins, setSoins] = useState([]);
  const [erreur, setErreur] = useState('');

  // Mémoire du formulaire d'ajout
  const [nom, setNom] = useState('');
  const [description, setDescription] = useState('');
  const [tarif, setTarif] = useState('');

  // Pour modifier un tarif : on retient quel soin est en cours de modification
  const [idEnModif, setIdEnModif] = useState(null);
  const [nouveauTarif, setNouveauTarif] = useState('');

  const navigate = useNavigate();

  const gererErreur = (err, message) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      navigate('/login');
    } else {
      setErreur(err.response?.data?.message || message);
    }
  };

  const chargerSoins = async () => {
    try {
      const { data } = await api.get('/soins');
      setSoins(data);
    } catch (err) {
      gererErreur(err, 'Impossible de charger les soins');
    }
  };

  useEffect(() => {
    chargerSoins();
  }, []);

  const ajouterSoin = async (e) => {
    e.preventDefault();
    setErreur('');
    try {
      await api.post('/soins', { nom, description, tarif: Number(tarif) });
      setNom('');
      setDescription('');
      setTarif('');
      chargerSoins();
    } catch (err) {
      gererErreur(err, "Erreur lors de l'ajout");
    }
  };

  const commencerModif = (soin) => {
    setIdEnModif(soin._id);
    setNouveauTarif(String(soin.tarif));
  };

  const enregistrerTarif = async (id) => {
    try {
      await api.put(`/soins/${id}`, { tarif: Number(nouveauTarif) });
      setIdEnModif(null);
      chargerSoins();
    } catch (err) {
      gererErreur(err, 'Erreur lors de la modification');
    }
  };

  const supprimerSoin = async (id) => {
    if (!window.confirm('Supprimer ce soin du catalogue ?')) return;
    try {
      await api.delete(`/soins/${id}`);
      chargerSoins();
    } catch (err) {
      gererErreur(err, 'Erreur lors de la suppression');
    }
  };

  return (
    <div>
      <Menu />
      <div className="page">
        <h1>Soins et tarifs</h1>

        {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

        <h3>Ajouter un soin</h3>
        <form onSubmit={ajouterSoin} style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          <input
            placeholder="Nom (ex : Détartrage)"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
          />
          <input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="number"
            min="0"
            step="0.001"
            placeholder="Tarif (DT)"
            value={tarif}
            onChange={(e) => setTarif(e.target.value)}
            required
          />
          <button type="submit">Ajouter</button>
        </form>

        <h3>Catalogue ({soins.length})</h3>
        {soins.length === 0 ? (
          <div className="vide">Aucun soin pour le moment. Ajoutez le premier ci-dessus.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Soin</th>
                <th>Description</th>
                <th>Tarif (DT)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {soins.map((s) => (
                <tr key={s._id}>
                  <td>{s.nom}</td>
                  <td>{s.description}</td>
                  <td>
                    {idEnModif === s._id ? (
                      <input
                        type="number"
                        min="0"
                        step="0.001"
                        value={nouveauTarif}
                        onChange={(e) => setNouveauTarif(e.target.value)}
                        style={{ width: 80 }}
                      />
                    ) : (
                      s.tarif
                    )}
                  </td>
                  <td>
                    {idEnModif === s._id ? (
                      <>
                        <button onClick={() => enregistrerTarif(s._id)}>Enregistrer</button>{' '}
                        <button className="secondary" onClick={() => setIdEnModif(null)}>Annuler</button>
                      </>
                    ) : (
                      <>
                        <button className="secondary" onClick={() => commencerModif(s)}>Modifier le tarif</button>{' '}
                        <button className="danger" onClick={() => supprimerSoin(s._id)}>Supprimer</button>
                      </>
                    )}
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

export default Soins;