import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import Menu from '../components/Menu';

function RendezVous() {
  const [rdvs, setRdvs] = useState([]);
  const [patients, setPatients] = useState([]);
  const [erreur, setErreur] = useState('');

  // Mémoire du formulaire
  const [patient, setPatient] = useState('');
  const [date, setDate] = useState('');
  const [motif, setMotif] = useState('');

  const navigate = useNavigate();

  const gererErreur = (err, message) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      navigate('/login');
    } else {
      setErreur(err.response?.data?.message || message);
    }
  };

  const chargerRdvs = async () => {
    try {
      const { data } = await api.get('/rendezvous');
      setRdvs(data);
    } catch (err) {
      gererErreur(err, 'Impossible de charger les rendez-vous');
    }
  };

  const chargerPatients = async () => {
    try {
      const { data } = await api.get('/patients');
      setPatients(data);
    } catch (err) {
      gererErreur(err, 'Impossible de charger les patients');
    }
  };

  useEffect(() => {
    chargerRdvs();
    chargerPatients();
  }, []);

  const ajouterRdv = async (e) => {
    e.preventDefault();
    setErreur('');
    try {
      await api.post('/rendezvous', { patient, date, motif });
      setPatient('');
      setDate('');
      setMotif('');
      chargerRdvs();
    } catch (err) {
      gererErreur(err, "Erreur lors de l'ajout");
    }
  };

  const supprimerRdv = async (id) => {
    if (!window.confirm('Supprimer ce rendez-vous ?')) return;
    try {
      await api.delete(`/rendezvous/${id}`);
      chargerRdvs();
    } catch (err) {
      gererErreur(err, 'Erreur lors de la suppression');
    }
  };

  const changerStatut = async (id, statut) => {
    try {
      await api.put(`/rendezvous/${id}`, { statut });
      chargerRdvs();
    } catch (err) {
      gererErreur(err, 'Erreur lors de la modification');
    }
  };

  return (
    <div>
      <Menu />
      <div className="page">
        <h1>Rendez-vous</h1>

        {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

        <h3>Ajouter un rendez-vous</h3>
        <form onSubmit={ajouterRdv} style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          <select value={patient} onChange={(e) => setPatient(e.target.value)} required>
            <option value="">-- Choisir un patient --</option>
            {patients.map((p) => (
              <option key={p._id} value={p._id}>
                {p.nom} {p.prenom}
              </option>
            ))}
          </select>
          <input
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <input
            placeholder="Motif (ex : Détartrage)"
            value={motif}
            onChange={(e) => setMotif(e.target.value)}
            required
          />
          <button type="submit">Ajouter</button>
        </form>

        <h3>Liste ({rdvs.length})</h3>
        {rdvs.length === 0 ? (
          <div className="vide">Aucun rendez-vous pour le moment. Ajoutez le premier ci-dessus.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Patient</th>
                <th>Motif</th>
                <th>Statut</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {rdvs.map((r) => (
                <tr key={r._id}>
                  <td>{new Date(r.date).toLocaleString('fr-FR')}</td>
                  <td>
                    {r.patient ? `${r.patient.nom} ${r.patient.prenom}` : 'Patient supprimé'}
                  </td>
                  <td>{r.motif}</td>
                                    <td>
                    <span className={`badge ${r.statut}`}>
                      {r.statut === 'prevu' ? 'Prévu' : r.statut === 'termine' ? 'Terminé' : 'Annulé'}
                    </span>{' '}
                    <select
                      value={r.statut}
                      onChange={(e) => changerStatut(r._id, e.target.value)}
                    >
                      <option value="prevu">Prévu</option>
                      <option value="termine">Terminé</option>
                      <option value="annule">Annulé</option>
                    </select>
                  </td>
                  <td>
                    <button className="danger" onClick={() => supprimerRdv(r._id)}>Supprimer</button>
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

export default RendezVous;