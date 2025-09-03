import React, { useState, useEffect } from "react";
import {
  FaUsers,
  FaBriefcase,
  FaFolder,
  FaChartBar,
  FaBuilding,
  FaLaptop,
  FaMobileAlt,
  FaTabletAlt,
  FaCalendarAlt,
} from "react-icons/fa";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import API from "../../service/API";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Lyaout = () => {
  const [stats, setStats] = useState({
    recruiters: 0,
    candidates: 0,
    offers: 0,
    categories: 0,
  });
  const [offersByCategory, setOffersByCategory] = useState([]);
  const [recentOffers, setRecentOffers] = useState([]);
  const [recentCandidates, setRecentCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all data in parallel
        const [recruteursRes, candidatesRes, offersRes, categoriesRes] =
          await Promise.all([
            API.GetAllRecruteur(),
            API.GetAllcandidate(),
            API.getOffre(),
            API.getCategorie(),
          ]);

        // Process data
        const recruteurs = recruteursRes.data.newRecruteur || [];
        const candidates = candidatesRes.data.newCandidate || [];
        const offers = offersRes.data.newoffre || [];
        const categories = categoriesRes.data.newCatégorie || [];

        // Set stats
        setStats({
          recruiters: recruteurs.length,
          candidates: candidates.length,
          offers: offers.length,
          categories: categories.length,
        });

        // Prepare category data for chart
        const categoryData = categories.map((category) => ({
          name: category.nom,
          count: category.offre?.length || 0,
        }));
        setOffersByCategory(categoryData);

        // Get recent offers (last 3)
        setRecentOffers(offers.slice(0, 3));

        // Get recent candidates (last 3)
        setRecentCandidates(candidates.slice(0, 3));

        setLoading(false);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Chart configuration
  const chartData = {
    labels: offersByCategory.map((item) => item.name),
    datasets: [
      {
        label: "Offres par Catégorie",
        data: offersByCategory.map((item) => item.count),
        backgroundColor: "rgba(54, 162, 235, 0.7)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "Répartition des Offres par Catégorie",
      },
    },
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      <div className="row">
        {/* Stats Cards */}
        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-start border-primary border-4 shadow h-100 py-2">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col mr-2">
                  <div className="text-xs fw-bold text-primary text-uppercase mb-1">
                    Recruteurs
                  </div>
                  <div className="h5 mb-0 fw-bold text-gray-800">
                    {stats.recruiters}
                  </div>
                </div>
                <div className="col-auto">
                  <FaUsers className="fa-2x text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-start border-success border-4 shadow h-100 py-2">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col mr-2">
                  <div className="text-xs fw-bold text-success text-uppercase mb-1">
                    Candidats
                  </div>
                  <div className="h5 mb-0 fw-bold text-gray-800">
                    {stats.candidates}
                  </div>
                </div>
                <div className="col-auto">
                  <FaUsers className="fa-2x text-success" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-start border-info border-4 shadow h-100 py-2">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col mr-2">
                  <div className="text-xs fw-bold text-info text-uppercase mb-1">
                    Offres d'emploi
                  </div>
                  <div className="h5 mb-0 fw-bold text-gray-800">
                    {stats.offers}
                  </div>
                </div>
                <div className="col-auto">
                  <FaBriefcase className="fa-2x text-info" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6 mb-4">
          <div className="card border-start border-warning border-4 shadow h-100 py-2">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col mr-2">
                  <div className="text-xs fw-bold text-warning text-uppercase mb-1">
                    Catégories
                  </div>
                  <div className="h5 mb-0 fw-bold text-gray-800">
                    {stats.categories}
                  </div>
                </div>
                <div className="col-auto">
                  <FaFolder className="fa-2x text-warning" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Chart Section */}
        <div className="col-xl-12 col-lg-12">
          <div className="card shadow mb-4">
            <div className="card-header py-3 d-flex flex-row align-items-center justify-content-between">
              <h6 className="m-0 fw-bold text-primary">
                Statistiques des Offres
              </h6>
            </div>
            <div className="card-body">
              <div className="chart-area">
                <Bar data={chartData} options={chartOptions} height={100} />
              </div>
            </div>
          </div>
        </div>

      
      </div>

      <div className="row">
        {/* Recent Job Offers */}
        <div className="col-xl-6 col-lg-6">
          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 fw-bold text-primary">Offres Récentes</h6>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Titre</th>
                      <th>Entreprise</th>
                      <th>Salaire</th>
                      <th>Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOffers.map((offer) => (
                      <tr key={offer._id}>
                        <td>
                          <div className="fw-bold">{offer.titre}</div>
                          <div className="small text-muted">
                            {offer.localisation}
                          </div>
                        </td>
                        <td>{offer.recruteur?.nomEntreprise || "N/A"}</td>
                        <td className="fw-bold">
                          {offer.salaire
                            ? `${offer.salaire} DT`
                            : "Non spécifié"}
                        </td>
                        <td>
                          <span
                            className={`badge ${
                              offer.statut === "ouverte"
                                ? "bg-success"
                                : "bg-secondary"
                            }`}
                          >
                            {offer.statut || "inactive"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Candidates */}
        <div className="col-xl-6 col-lg-6">
          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 fw-bold text-primary">Candidats Récents</h6>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Nom</th>
                      <th>Email</th>
                      <th>Compétences</th>
                      <th>Inscription</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentCandidates.map((candidate) => (
                      <tr key={candidate._id}>
                        <td>
                          <div className="fw-bold">
                            {candidate.prenom} {candidate.nom}
                          </div>
                          <div className="small text-muted">
                            {candidate.adresse}
                          </div>
                        </td>
                        <td className="small">{candidate.email}</td>
                        <td>
                          {candidate.compétence
                            ?.slice(0, 2)
                            .map((comp, idx) => (
                              <span key={idx} className="badge bg-info me-1">
                                {comp.nomCompetence}
                              </span>
                            ))}
                        </td>
                        <td>
                          <FaCalendarAlt className="me-1" />
                          {new Date().toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

  
    </div>
  );
};

export default Lyaout;
