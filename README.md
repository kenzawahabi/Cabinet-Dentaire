# 🦷 Gestion de cabinet dentaire

Application web full-stack pour gérer les patients, les rendez-vous, l'historique des soins, les tarifs et les paiements d'un cabinet dentaire.

## Fonctionnalités

- Authentification sécurisée (JWT, mots de passe chiffrés avec bcrypt)
- Gestion des patients (ajout, modification, suppression, antécédents médicaux)
- Gestion des rendez-vous (statut : prévu, terminé, annulé)
- Catalogue des soins avec leurs tarifs
- Historique des soins réalisés pour chaque patient (le prix est conservé au moment du soin)
- Suivi des paiements et calcul du solde par patient (total des soins, total payé, reste à payer)
- Routes protégées côté API et côté interface

## Technologies

| Partie | Outils |
|---|---|
| Frontend | React, Vite, React Router, Axios |
| Backend | Node.js, Express |
| Base de données | MongoDB (Atlas), Mongoose |
| Sécurité | JWT, bcryptjs, CORS |

## Structure du projet

```
cabinet-dentaire/
├── backend/
│   ├── config/         connexion MongoDB
│   ├── controllers/    logique de chaque ressource
│   ├── middleware/     protection des routes (JWT)
│   ├── models/         schémas Mongoose
│   ├── routes/         routes de l'API REST
│   └── server.js
└── frontend/
    └── src/
        ├── api/        configuration Axios
        ├── components/ menu, route protégée
        └── pages/      Login, Patients, FichePatient, RendezVous, Soins
```

## Modèles de données

`User`, `Patient`, `RendezVous`, `Soin` (catalogue et tarifs), `SoinRealise` (historique), `Paiement`.

## API REST (principales routes)

| Ressource | Routes |
|---|---|
| Authentification | `POST /api/auth/inscription`, `POST /api/auth/connexion` |
| Patients | `GET/POST /api/patients`, `GET/PUT/DELETE /api/patients/:id` |
| Rendez-vous | `GET/POST /api/rendezvous`, `GET/PUT/DELETE /api/rendezvous/:id` |
| Soins (tarifs) | `GET/POST /api/soins`, `PUT/DELETE /api/soins/:id` |
| Soins réalisés | `GET/POST /api/soinsrealises`, `DELETE /api/soinsrealises/:id` |
| Paiements | `GET/POST /api/paiements`, `GET /api/paiements/solde/:patientId` |

Toutes les routes sauf l'authentification nécessitent un token : `Authorization: Bearer <token>`.
