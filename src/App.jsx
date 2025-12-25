import { useState } from "react";
import Papa from "papaparse";
import axios from "axios";
import "./App.css";
import CashFlowLensDashboard from "./CashFlowLensDashboard";

function App() {
  const [data, setData] = useState([]);
  const [classement, setClassement] = useState([]);
  const [kpi, setKpi] = useState(null);
  const [selectedClient, setSelectedClient] = useState(null);
  const [loading, setLoading] = useState(false);

  const [factures, setFactures] = useState([]);
  const [erreur, setErreur] = useState(null);
  const [csvErrors, setCsvErrors] = useState([]);

  const API_URL = "http://127.0.0.1:8000/analyse";

  // Colonnes attendues
  const colonnesAttendues = [
    "client",
    "facture_id",
    "montant",
    "date_emission",
    "date_echeance",
    "date_paiement",
    "derniere_reponse",
    "tresorerie_actuelle",
  ];

  // Vérifie si une date est valide
  const isValidDate = (str) => {
    if (!str) return true;
    const d = new Date(str);
    return !isNaN(d.getTime());
  };

  // Vérifie si une valeur est un nombre
  const isNumber = (v) => v !== "" && !isNaN(Number(v));

  // VALIDATION PREMIUM CSV
  const validerEtCorrigerCSV = (lignes) => {
    const erreurs = [];
    const colonnesTrouvees = Object.keys(lignes[0]);

    // 1. Colonnes manquantes
    const manquantes = colonnesAttendues.filter(
      (col) => !colonnesTrouvees.includes(col)
    );

    // 2. Colonnes inconnues
    const inconnues = colonnesTrouvees.filter(
      (col) => !colonnesAttendues.includes(col)
    );

    if (manquantes.length > 0) {
      erreurs.push(`Colonnes manquantes : ${manquantes.join(", ")}`);
    }

    if (inconnues.length > 0) {
      erreurs.push(`Colonnes inconnues : ${inconnues.join(", ")}`);
    }

    // 3. Auto‑correction : ajouter colonnes manquantes
    const lignesCorrigees = lignes.map((row) => {
      const newRow = { ...row };
      manquantes.forEach((col) => {
        newRow[col] = "";
      });
      return newRow;
    });

    // 4. Validation des valeurs obligatoires + types + dates
    lignesCorrigees.forEach((row, index) => {
      const ligne = index + 1;

      if (!row.client || row.client.trim() === "") {
        erreurs.push(`Ligne ${ligne} : client est vide`);
      }

      if (!isNumber(row.facture_id)) {
        erreurs.push(`Ligne ${ligne} : facture_id doit être un nombre`);
      }

      if (!isNumber(row.montant)) {
        erreurs.push(`Ligne ${ligne} : montant doit être un nombre`);
      }

      if (!isNumber(row.tresorerie_actuelle)) {
        erreurs.push(`Ligne ${ligne} : tresorerie_actuelle doit être un nombre`);
      }

      ["date_emission", "date_echeance", "date_paiement", "derniere_reponse"].forEach((col) => {
        if (row[col] && !isValidDate(row[col])) {
          erreurs.push(
            `Ligne ${ligne} : ${col} n'est pas une date valide (format attendu YYYY-MM-DD)`
          );
        }
      });
    });

    setCsvErrors(erreurs);

    return erreurs.length === 0 ? lignesCorrigees : null;
  };

  // Lecture CSV + validation premium
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        let lignes = results.data;

        const lignesValides = validerEtCorrigerCSV(lignes);

        // 🔥 FIX : si le CSV est bon → reset des erreurs
        if (lignesValides) {
          setCsvErrors([]);
        } else {
          setFactures([]);
          return;
        }

        const facturesFormatees = lignesValides.map((row, index) => ({
          client: row.client,
          facture_id: Number(row.facture_id || index + 1),
          montant: Number(row.montant),
          date_emission: row.date_emission,
          date_echeance: row.date_echeance,
          date_paiement: row.date_paiement || null,
          derniere_reponse: row.derniere_reponse || null,
          tresorerie_actuelle: Number(row.tresorerie_actuelle || 0),
        }));

        setFactures(facturesFormatees);
        setErreur(null);
      },
      error: () => {
        setErreur("Erreur lors de la lecture du fichier CSV");
      },
    });
  };

  // Bouton CLEAR CSV
  const clearCSV = () => {
    setFactures([]);
    setData([]);
    setClassement([]);
    setKpi(null);
    setSelectedClient(null);
    setCsvErrors([]);
    setErreur(null);
  };

  // Appel API /analyse
  const analyserFactures = async () => {
    if (factures.length === 0) {
      setErreur("Aucune facture chargée. Importez un CSV d'abord.");
      return;
    }

    if (csvErrors.length > 0) {
      setErreur("Corrigez les erreurs CSV avant d'analyser.");
      return;
    }

    try {
      setLoading(true);
      const payload = { factures };
      const response = await axios.post(API_URL, payload);

      const { kpi, resultats_clients, classement_risque } = response.data;

      setKpi(kpi);
      setData(resultats_clients || []);
      setClassement(classement_risque || []);

      if (classement_risque && classement_risque.length > 0) {
        setSelectedClient(classement_risque[0].client);
      }

      setErreur(null);
    } catch (err) {
      console.error(err);
      setErreur("Erreur lors de l'analyse des factures");
    } finally {
      setLoading(false);
    }
  };

  const aucuneDonnee = !data || data.length === 0;

  const facturesClient =
    !aucuneDonnee && selectedClient
      ? data.filter((f) => f.client === selectedClient)
      : [];

  const clientInfo = facturesClient.length > 0 ? facturesClient[0] : null;

  return (
    <CashFlowLensDashboard
      loading={loading}
      erreur={erreur}
      csvErrors={csvErrors}
      handleFileChange={handleFileChange}
      analyserFactures={analyserFactures}
      clearCSV={clearCSV}
      factures={factures}
      aucuneDonnee={aucuneDonnee}
      classement={classement}
      selectedClient={selectedClient}
      setSelectedClient={setSelectedClient}
      clientInfo={clientInfo}
      facturesClient={facturesClient}
      kpi={kpi}
    />
  );
}

export default App;