import React, { useEffect, useState } from "react";
import { Line, Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import API from "../../service/API";
import { format } from "date-fns";
import fr from "date-fns/locale/fr";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

function LayoutRecruteur() {
  const [offres, setOffres] = useState([]);
  const [entretiens, setEntretiens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalOffres: 0,
    offresActives: 0,
    offresCloturees: 0,
    totalCandidatures: 0,
    totalEntretiens: 0,
    tauxConversion: 0,
    entretiensAujourdhui: 0,
  });
  const [activeTab, setActiveTab] = useState("offres");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  const userData = localStorage.getItem("user");
  const parsedUser = JSON.parse(userData);
  const id = parsedUser?._id;

  const getRecruteur = async () => {
    try {
      const response = await API.GetRecruteur(id);
      setOffres(response.data.newRecruteur.offre || []);
      setEntretiens(response.data.newRecruteur.entretien || []);

      // Calculer les statistiques
      const offresActives = response.data.newRecruteur.offre.filter(
        (o) => o.statut === "active"
      );
      const offresCloturees = response.data.newRecruteur.offre.filter(
        (o) => o.statut === "cloturee"
      );
      const totalCandidatures = response.data.newRecruteur.offre.reduce(
        (sum, offre) => sum + (offre.candidateur?.length || 0),
        0
      );
      const totalEntretiens = response.data.newRecruteur.entretien.length;

      setStats({
        totalOffres: response.data.newRecruteur.offre.length,
        offresActives: offresActives.length,
        offresCloturees: offresCloturees.length,
        totalCandidatures: totalCandidatures,
        totalEntretiens: totalEntretiens,
        tauxConversion:
          totalCandidatures > 0
            ? ((totalEntretiens / totalCandidatures) * 100).toFixed(1)
            : 0,
        entretiensAujourdhui: response.data.newRecruteur.entretien.filter(
          (ent) => {
            const today = new Date();
            const entDate = new Date(ent.dateDebut);
            return entDate.toDateString() === today.toDateString();
          }
        ).length,
      });

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    getRecruteur();
    // Mise à jour en temps réel toutes les 30 secondes
    const interval = setInterval(getRecruteur, 30000);
    return () => clearInterval(interval);
  }, []);

  // Données pour les graphiques
  const categories = offres.reduce((acc, offre) => {
    const catName = offre.catégorie?.nom || "Non catégorisé";
    acc[catName] = (acc[catName] || 0) + 1;
    return acc;
  }, {});

  const entretiensParOffre = offres.reduce((acc, offre) => {
    acc[offre.titre] = offre.entretien?.length || 0;
    return acc;
  }, {});



  const pieData = {
    labels: Object.keys(categories),
    datasets: [
      {
        data: Object.values(categories),
        backgroundColor: [
          "rgba(79, 70, 229, 0.7)",
          "rgba(236, 72, 153, 0.7)",
          "rgba(234, 179, 8, 0.7)",
          "rgba(16, 185, 129, 0.7)",
          "rgba(245, 158, 11, 0.7)",
          "rgba(14, 165, 233, 0.7)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const barData = {
    labels: Object.keys(entretiensParOffre).slice(0, 5),
    datasets: [
      {
        label: "Entretiens par offre",
        data: Object.values(entretiensParOffre).slice(0, 5),
        backgroundColor: "rgba(79, 70, 229, 0.7)",
        borderColor: "rgba(79, 70, 229, 1)",
        borderWidth: 1,
      },
    ],
  };

  // Filtrage des offres
  const filteredOffres = offres.filter((offre) => {
    const statusMatch = filterStatus === "all" || offre.statut === filterStatus;
    const categoryMatch =
      filterCategory === "all" ||
      offre.catégorie?.nom === filterCategory ||
      (!offre.catégorie && filterCategory === "Non catégorisé");
    return statusMatch && categoryMatch;
  });

  return (
    <div className="container-fluid py-4 bg-gray-50 min-vh-100">
      <style>
        {`
          .stat-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1) !important;
          }
          .nav-pills .nav-link.active {
            background-color: #4f46e5 !important;
            color: white !important;
          }
          .table-hover tbody tr:hover {
            background-color: rgba(248, 249, 250, 0.7) !important;
          }
          .chart-container {
            position: relative;
            height: 250px;
            width: 100%;
          }
          .entretien-badge {
            min-width: 100px;
            text-align: center;
          }
          .bg-en_attente { background-color: #dbeafe; color: #2563eb; }
          .bg-accepte { background-color: #d1fae5; color: #059669; }
          .bg-refuse { background-color: #fee2e2; color: #dc2626; }
          .bg-a_revoir { background-color: #fef3c7; color: #d97706; }
        `}
      </style>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="text-2xl font-bold text-gray-800">
        </h1>
        <div className="text-sm text-gray-500">
          Dernière mise à jour: {format(new Date(), "HH:mm")}
        </div>
      </div>

      {/* Cartes statistiques */}
      <div className="row mb-4">
        <div className="col-xl-2 col-md-4 col-sm-6 mb-3">
          <StatCard
            title="Total Offres"
            value={stats.totalOffres}
            icon="📊"
            color="bg-indigo-100 text-indigo-600"
          />
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6 mb-3">
          <StatCard
            title="Offres Actives"
            value={stats.offresActives}
            icon="🟢"
            color="bg-green-100 text-green-600"
          />
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6 mb-3">
          <StatCard
            title="Candidatures"
            value={stats.totalCandidatures}
            icon="📝"
            color="bg-blue-100 text-blue-600"
          />
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6 mb-3">
          <StatCard
            title="Entretiens"
            value={stats.totalEntretiens}
            icon="👥"
            color="bg-purple-100 text-purple-600"
          />
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6 mb-3">
          <StatCard
            title="Taux de Conversion"
            value={`${stats.tauxConversion}%`}
            icon="📈"
            color="bg-yellow-100 text-yellow-600"
          />
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6 mb-3">
          <StatCard
            title="Entretiens Aujourd'hui"
            value={stats.entretiensAujourdhui}
            icon="📅"
            color="bg-red-100 text-red-600"
          />
        </div>
      </div>

      {/* Graphiques */}
      <div className="row mb-4">
        

        <div className="col-lg-6 mb-4">
          <div className="card shadow-sm h-100 border-0 rounded-lg">
            <div className="card-body">
              <h2 className="card-title h5 mb-3 d-flex align-items-center">
                <span className="me-2">🍰</span> Répartition par catégorie
              </h2>
              <div className="chart-container">
                <Pie
                  data={pieData}
                  options={{
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: "right",
                        labels: { boxWidth: 10, padding: 15 },
                      },
                    },
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6 mb-4">
          <div className="card shadow-sm h-100 border-0 rounded-lg">
            <div className="card-body">
              <h2 className="card-title h5 mb-3 d-flex align-items-center">
                <span className="me-2">📊</span> Top 5 des offres
              </h2>
              <div className="chart-container">
                <Bar
                  data={barData}
                  options={{
                    maintainAspectRatio: false,
                    indexAxis: "y",
                    plugins: {
                      legend: { display: false },
                    },
                    scales: {
                      x: {
                        beginAtZero: true,
                        grid: { color: "rgba(0, 0, 0, 0.05)" },
                      },
                    },
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Onglets */}
      <div className="card shadow-sm border-0 rounded-lg mb-4">
        <div className="card-header bg-white border-bottom-0 py-3">
          <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
            <li className="nav-item" role="presentation">
              <button
                className={`nav-link ${activeTab === "offres" ? "active" : ""}`}
                onClick={() => setActiveTab("offres")}
              >
                Offres d'emploi
              </button>
            </li>
            <li className="nav-item" role="presentation">
              <button
                className={`nav-link ${
                  activeTab === "entretiens" ? "active" : ""
                }`}
                onClick={() => setActiveTab("entretiens")}
              >
                Entretiens
              </button>
            </li>
          </ul>

          {/* Filtres pour les offres */}
          {activeTab === "offres" && (
            <div className="row g-3">
              <div className="col-md-3">
                <label className="form-label">Statut</label>
                <select
                  className="form-select"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">Tous les statuts</option>
                  <option value="ouverte">Actives</option>
                  <option value="cloturee">Clôturées</option>
                </select>
              </div>
              <div className="col-md-3">
                <label className="form-label">Catégorie</label>
                <select
                  className="form-select"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <option value="all">Toutes catégories</option>
                  {Object.keys(categories).map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-6 d-flex align-items-end">
                <button
                  className="btn btn-outline-primary"
                  onClick={() => {
                    setFilterStatus("all");
                    setFilterCategory("all");
                  }}
                >
                  Réinitialiser les filtres
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="card-body">
          {activeTab === "offres" ? (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead>
                  <tr>
                    <th>Titre</th>
                    <th>Catégorie</th>
                    <th>Statut</th>
                    <th>Candidatures</th>
                    <th>Entretiens</th>
                    <th>Conversion</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOffres.map((offre) => (
                    <tr key={offre._id}>
                      <td className="fw-semibold">{offre.titre}</td>
                      <td>{offre.catégorie?.nom || "Non catégorisé"}</td>
                      <td>
                        <span
                          className={`badge rounded-pill ${
                            offre.statut === "ouverte"
                              ? "bg-success"
                              : "bg-secondary"
                          }`}
                        >
                          {offre.statut === "ouverte" ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td>{offre.candidateur?.length || 0}</td>
                      <td>{offre.entretien?.length || 0}</td>
                      <td>
                        <span
                          className="badge rounded-pill"
                          style={{
                            backgroundColor:
                              offre.candidateur?.length &&
                              (offre.entretien?.length || 0) /
                                offre.candidateur.length >
                                0.5
                                ? "rgba(25, 135, 84, 0.1)"
                                : "rgba(255, 193, 7, 0.1)",
                            color:
                              offre.candidateur?.length &&
                              (offre.entretien?.length || 0) /
                                offre.candidateur.length >
                                0.5
                                ? "#198754"
                                : "#ffc107",
                          }}
                        >
                          {offre.candidateur?.length
                            ? `${(
                                ((offre.entretien?.length || 0) /
                                  offre.candidateur.length) *
                                100
                              ).toFixed(0)}%`
                            : "0%"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead>
                  <tr>
                    <th>Candidat</th>
                    <th>Offre</th>
                    <th>Date</th>
                    <th>Heure</th>
                    <th>Type</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {entretiens.map((entretien) => (
                    <tr key={entretien._id}>
                      <td className="fw-semibold">
                        {entretien.candidate?.nom} {entretien.candidate?.prenom}
                      </td>
                      <td>{entretien.offre?.titre}</td>
                      <td>
                        {format(new Date(entretien.dateDebut), "dd/MM/yyyy", {
                          locale: fr,
                        })}
                      </td>
                      <td>
                        {format(new Date(entretien.dateDebut), "HH:mm")} -
                        {format(new Date(entretien.dateFin), "HH:mm")}
                      </td>
                      <td>
                        {entretien.type === "en_ligne" ? "Visio" : "Présentiel"}
                      </td>
                      <td>
                        <span
                          className={`badge entretien-badge bg-${entretien.resultat}`}
                        >
                          {entretien.resultat === "en_attente" && "En attente"}
                          {entretien.resultat === "accepte" && "Accepté"}
                          {entretien.resultat === "refuse" && "Refusé"}
                          {entretien.resultat === "a_revoir" && "À revoir"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Prochains entretiens */}
      <div className="card shadow-sm border-0 rounded-lg">
        <div className="card-header bg-white border-bottom-0 py-3">
          <h2 className="card-title h5 mb-0">Prochains entretiens</h2>
        </div>
        <div className="card-body">
          {entretiens.filter((ent) => new Date(ent.dateDebut) > new Date())
            .length > 0 ? (
            <div className="row">
              {entretiens
                .filter((ent) => new Date(ent.dateDebut) > new Date())
                .slice(0, 3)
                .map((entretien) => (
                  <div className="col-md-4 mb-3" key={entretien._id}>
                    <div className="card border-0 shadow-sm h-100">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <div>
                            <h5 className="card-title mb-1">
                              {entretien.candidate?.nom}{" "}
                              {entretien.candidate?.prenom}
                            </h5>
                            <p className="card-text text-muted small mb-1">
                              {entretien.offre?.titre}
                            </p>
                          </div>
                          <span
                            className={`badge entretien-badge bg-${entretien.resultat}`}
                          >
                            {entretien.resultat === "en_attente" &&
                              "En attente"}
                          </span>
                        </div>

                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <div className="fw-bold">
                              {format(
                                new Date(entretien.dateDebut),
                                "eeee d MMMM",
                                { locale: fr }
                              )}
                            </div>
                            <div className="text-muted small">
                              {format(new Date(entretien.dateDebut), "HH:mm")} -
                              {format(new Date(entretien.dateFin), "HH:mm")}
                            </div>
                          </div>

                          <div className="text-end">
                            <div className="fw-bold">
                              {entretien.type === "en_ligne"
                                ? "Visio"
                                : "Présentiel"}
                            </div>
                            {entretien.type === "en_ligne" && (
                              <a
                                href={entretien.details?.meetingLink}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-sm btn-outline-primary mt-1"
                              >
                                Rejoindre
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <div className="text-center py-4">
              <div className="text-muted">Aucun entretien à venir</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Composant de carte statistique réutilisable
function StatCard({ title, value, icon, color }) {
  return (
    <div
      className={`card ${color.split(" ")[0]} border-0 shadow-sm stat-card`}
      style={{
        borderRadius: "0.75rem",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <p className="text-muted small mb-1">{title}</p>
            <h3
              className={`mb-0 ${color.split(" ")[1]}`}
              style={{ fontSize: "1.75rem" }}
            >
              {value}
            </h3>
          </div>
          <span style={{ fontSize: "1.75rem" }}>{icon}</span>
        </div>
      </div>
    </div>
  );
}

export default LayoutRecruteur;
