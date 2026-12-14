import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/api';
import Menu from '../components/Menu';

function FichePatient() {
  const { id } = useParams(); // l'id du patient, lu dans l'adresse
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [solde, setSolde] = useState(null);
  const [soinsRealises, setSoinsRealises] = useState([]);
  const [paiements, setPaiements] = useState([]);
  const [catalogue, setCatalogue] = useState([]);
  const [erreur, setErreur] = useState('');

  // Formulaire : soin réalisé
  const [soinId, setSoinId] = useState('');
  const [dent, setDent] = useState('');

  // Formulaire : paiement
  const [montant, setMontant] = useState('');
  const [mode, setMode] = useState('especes');
    // Modification du patient
  const [enModif, setEnModif] = useState(false);
  const [form, setForm] = useState({});

  const gererErreur = (err, message) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      navigate('/login');
    } else {
      setErreur(err.response?.data?.message || message);
    }
  };

  // Charge toutes les données de la fiche
  const chargerTout = async () => {
    try {
      const [p, s, sr, pa, c] = await Promise.all([
        api.get(`/patients/${id}`),
        api.get(`/paiements/solde/${id}`),
        api.get(`/soinsrealises?patient=${id}`),
        api.get(`/paiements?patient=${id}`),
        api.get('/soins'),
      ]);
      setPatient(p.data);
      setSolde(s.data);
      setSoinsRealises(sr.data);
      setPaiements(pa.data);
      setCatalogue(c.data);
    } catch (err) {
      gererErreur(err, 'Impossible de charger la fiche');
    }
  };

  useEffect(() => {
    chargerTout();
  }, [id]);

  const ajouterSoin = async (e) => {
    e.preventDefault();
    setErreur('');
    try {
      await api.post('/soinsrealises', { patient: id, soin: soinId, dent });
      setSoinId('');
      setDent('');
      chargerTout();
    } catch (err) {
      gererErreur(err, "Erreur lors de l'ajout du soin");
    }
  };

  const supprimerSoin = async (sid) => {
    if (!window.confirm('Supprimer ce soin réalisé ?')) return;
    try {
      await api.delete(`/soinsrealises/${sid}`);
      chargerTout();
    } catch (err) {
      gererErreur(err, 'Erreur lors de la suppression');
    }
  };

  const ajouterPaiement = async (e) => {
    e.preventDefault();
    setErreur('');
    try {
      await api.post('/paiements', { patient: id, montant: Number(montant), mode });
      setMontant('');
      chargerTout();
    } catch (err) {
      gererErreur(err, "Erreur lors de l'enregistrement du paiement");
    }
  };

  const supprimerPaiement = async (pid) => {
    if (!window.confirm('Supprimer ce paiement ?')) return;
    try {
      await api.delete(`/paiements/${pid}`);
      chargerTout();
    } catch (err) {
      gererErreur(err, 'Erreur lors de la suppression');
    }
  };
    const commencerModifPatient = () => {
    setForm({
      nom: patient.nom || '',
      prenom: patient.prenom || '',
      telephone: patient.telephone || '',
      email: patient.email || '',
      adresse: patient.adresse || '',
      antecedents: patient.antecedents || '',
    });
    setEnModif(true);
  };

  const enregistrerPatient = async (e) => {
    e.preventDefault();
    setErreur('');
    try {
      await api.put(`/patients/${id}`, form);
      setEnModif(false);
      chargerTout();
    } catch (err) {
      gererErreur(err, 'Erreur lors de la modification');
    }
  };

  if (!patient) {
    return (
      <div>
        <Menu />
        <p style={{ textAlign: 'center', fontFamily: 'sans-serif' }}>
          {erreur || 'Chargement...'}
        </p>
      </div>
    );
  }

  return (
    <div>
      <Menu />
      <div className="page">
        <Link to="/patients">← Retour aux patients</Link>
               {enModif ? (
          <form onSubmit={enregistrerPatient} style={{ display: 'grid', gap: 8, maxWidth: 500 }}>
            <input
              placeholder="Nom"
              value={form.nom}
              onChange={(e) => setForm({ ...form, nom: e.target.value })}
              required
            />
            <input
              placeholder="Prénom"
              value={form.prenom}
              onChange={(e) => setForm({ ...form, prenom: e.target.value })}
              required
            />
            <input
              placeholder="Téléphone"
              value={form.telephone}
              onChange={(e) => setForm({ ...form, telephone: e.target.value })}
              required
            />
            <input
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              placeholder="Adresse"
              value={form.adresse}
              onChange={(e) => setForm({ ...form, adresse: e.target.value })}
            />
            <textarea
              placeholder="Antécédents (allergies, maladies...)"
              value={form.antecedents}
              onChange={(e) => setForm({ ...form, antecedents: e.target.value })}
            />
            <div>
              <button type="submit">Enregistrer</button>{' '}
              <button type="button" className="secondary" onClick={() => setEnModif(false)}>Annuler</button>
            </div>
          </form>
        ) : (
          <>
            <h1>
              {patient.prenom} {patient.nom}
            </h1>
            <p>
              Téléphone : {patient.telephone}
              {patient.email && <> | Email : {patient.email}</>}
              {patient.adresse && <> | Adresse : {patient.adresse}</>}
            </p>
            {patient.antecedents && <p>Antécédents : {patient.antecedents}</p>}
            <button className="secondary" onClick={commencerModifPatient}>Modifier le patient</button>
          </>
        )}

        {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

                {/* SOLDE */}
        {solde && (
          <div className="stats">
            <div className="carte">
              <div className="stat-label">Total des soins</div>
              <div className="stat-valeur">{solde.totalSoins} DT</div>
            </div>
            <div className="carte">
              <div className="stat-label">Total payé</div>
              <div className="stat-valeur">{solde.totalPaye} DT</div>
            </div>
            <div className="carte">
              <div className="stat-label">Reste à payer</div>
              <div className={`stat-valeur ${solde.resteAPayer > 0 ? 'rouge' : 'vert'}`}>
                {solde.resteAPayer} DT
              </div>
            </div>
          </div>
        )}

        {/* SOINS RÉALISÉS */}
        <h2>Soins réalisés</h2>
        <form onSubmit={ajouterSoin} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          <select value={soinId} onChange={(e) => setSoinId(e.target.value)} required>
            <option value="">-- Choisir un soin --</option>
            {catalogue.map((s) => (
              <option key={s._id} value={s._id}>
                {s.nom} ({s.tarif} DT)
              </option>
            ))}
          </select>
          <input
            placeholder="Dent (ex : 12)"
            value={dent}
            onChange={(e) => setDent(e.target.value)}
          />
          <button type="submit">Ajouter le soin</button>
        </form>

        {soinsRealises.length === 0 ? (
          <div className="vide">Aucun soin enregistré. Ajoutez le premier ci-dessus.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Soin</th>
                <th>Dent</th>
                <th>Prix (DT)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {soinsRealises.map((sr) => (
                <tr key={sr._id}>
                  <td>{new Date(sr.date).toLocaleDateString('fr-FR')}</td>
                  <td>{sr.soin ? sr.soin.nom : 'Soin supprimé'}</td>
                  <td>{sr.dent}</td>
                  <td>{sr.prix}</td>
                  <td>
                    <button className="danger" onClick={() => supprimerSoin(sr._id)}>Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* PAIEMENTS */}
        <h2 style={{ marginTop: 32 }}>Paiements</h2>
        <form onSubmit={ajouterPaiement} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          <input
            type="number"
            min="0.001"
            step="0.001"
            placeholder="Montant (DT)"
            value={montant}
            onChange={(e) => setMontant(e.target.value)}
            required
          />
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="especes">Espèces</option>
            <option value="carte">Carte</option>
            <option value="cheque">Chèque</option>
            <option value="virement">Virement</option>
          </select>
          <button type="submit">Enregistrer le paiement</button>
        </form>

        {paiements.length === 0 ? (
          <div className="vide">Aucun paiement enregistré. Ajoutez le premier ci-dessus.</div>
        ) : (
          <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Montant (DT)</th>
                <th>Mode</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {paiements.map((pa) => (
                <tr key={pa._id}>
                  <td>{new Date(pa.date).toLocaleDateString('fr-FR')}</td>
                  <td>{pa.montant}</td>
                  <td>{pa.mode}</td>
                  <td>
                    <button className="danger" onClick={() => supprimerPaiement(pa._id)}>Supprimer</button>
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

export default FichePatient;