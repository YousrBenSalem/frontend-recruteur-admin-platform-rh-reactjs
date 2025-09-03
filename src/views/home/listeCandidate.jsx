import React, { useEffect, useState } from "react";
import API from "../../service/API";
import {
  FaExternalLinkAlt,
  FaUser,
  FaBriefcase,
  FaGraduationCap,
  FaCertificate,
  FaCheckCircle,
  FaTimesCircle,
  FaStar,
  FaRegStar,
} from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ListeCandidate = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "ascending",
  });

  const getAllCandidate = async () => {
    try {
      setLoading(true);
      const response = await API.GetAllcandidate();
      setData(response.data.newCandidate);
    } catch (error) {
      console.log(error);
      toast.error("Erreur lors du chargement des candidats");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllCandidate();
  }, []);

  // Fonction de tri
  const requestSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  // Obtenir les données triées
  const getSortedData = () => {
    const sortableData = [...filteredData];
    if (sortConfig.key) {
      sortableData.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "ascending" ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "ascending" ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableData;
  };

  // Filtrer les données
  const filteredData = data.filter((candidate) => {
    const matchesSearch =
      candidate.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.prenom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.adresse?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "immediate" &&
        candidate.disponibilite === "immédiate") ||
      (activeFilter === "later" && candidate.disponibilite !== "immédiate");

    return matchesSearch && matchesFilter;
  });

  // Pagination
  const sortedData = getSortedData();
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("fr-FR", options);
  };

  // Formater la durée d'expérience
  const formatExperienceDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : new Date();

    const years = end.getFullYear() - start.getFullYear();
    const months = end.getMonth() - start.getMonth();

    let duration = "";
    if (years > 0) duration += `${years} an${years > 1 ? "s" : ""} `;
    if (months > 0) duration += `${months} mois`;

    return duration || "Moins d'un mois";
  };

  // Changer de page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Options pour le nombre d'éléments par page
  const itemsPerPageOptions = [5, 10, 20, 50];

  // Obtenir l'icône de tri
  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === "ascending" ? (
      <i className="bi bi-sort-up"></i>
    ) : (
      <i className="bi bi-sort-down"></i>
    );
  };

  return (
    <div className="container mt-4">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
            <div>
              <h5 className="card-title mb-1 fw-bold">Gestion des Candidats</h5>
              <p className="text-muted mb-0">
                {filteredData.length} candidat
                {filteredData.length !== 1 ? "s" : ""} trouvé
                {filteredData.length !== 1 ? "s" : ""}
                {filteredData.length > 0 && (
                  <span className="ms-2">
                    (Page {currentPage} sur {totalPages})
                  </span>
                )}
              </p>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <div className="input-group" style={{ maxWidth: "300px" }}>
                <span className="input-group-text bg-white border-end-0">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Rechercher..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                />
              </div>

              <div className="btn-group">
                <button
                  className={`btn btn-sm ${
                    activeFilter === "all"
                      ? "btn-primary"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => {
                    setActiveFilter("all");
                    setCurrentPage(1);
                  }}
                >
                  Tous
                </button>
                <button
                  className={`btn btn-sm ${
                    activeFilter === "immediate"
                      ? "btn-primary"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => {
                    setActiveFilter("immediate");
                    setCurrentPage(1);
                  }}
                >
                  Immédiat
                </button>
                <button
                  className={`btn btn-sm ${
                    activeFilter === "later"
                      ? "btn-primary"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => {
                    setActiveFilter("later");
                    setCurrentPage(1);
                  }}
                >
                  Plus tard
                </button>
              </div>

              <button
                className="btn btn-outline-primary d-flex align-items-center gap-1"
                onClick={getAllCandidate}
              >
                <i className="bi bi-arrow-repeat"></i>
                <span className="d-none d-md-inline">Rafraîchir</span>
              </button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Chargement...</span>
              </div>
              <p className="mt-2 text-muted">Chargement des données...</p>
            </div>
          ) : filteredData.length === 0 ? (
            <div className="text-center py-5">
              <div className="mb-3">
                <i className="bi bi-person fs-1 text-muted"></i>
              </div>
              <h5 className="fw-medium">Aucun candidat trouvé</h5>
              <p className="text-muted">
                Essayez de modifier vos critères de recherche ou de filtre
              </p>
            </div>
          ) : (
            <>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div className="d-flex align-items-center gap-2">
                  <span className="text-muted small">Éléments par page:</span>
                  <select
                    className="form-select form-select-sm w-auto"
                    value={itemsPerPage}
                    onChange={(e) => {
                      setItemsPerPage(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                  >
                    {itemsPerPageOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="text-muted small">
                  Affichage {indexOfFirstItem + 1} -{" "}
                  {Math.min(indexOfLastItem, sortedData.length)} sur{" "}
                  {sortedData.length}
                </div>
              </div>

              <div className="table-responsive rounded border mb-4">
                <table className="table table-hover align-middle mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th
                        className="ps-4 cursor-pointer"
                        onClick={() => requestSort("nom")}
                      >
                        <div className="d-flex align-items-center gap-1">
                          Candidat {getSortIcon("nom")}
                        </div>
                      </th>
                      <th>Coordonnées</th>
                      <th
                        className="text-center cursor-pointer"
                        onClick={() => requestSort("dateInscription")}
                      >
                        <div className="d-flex align-items-center gap-1 justify-content-center">
                          Inscrit le {getSortIcon("dateInscription")}
                        </div>
                      </th>
                      <th className="text-center">Expérience</th>
                      <th className="text-center">Compétences</th>
                      <th className="text-center">Disponibilité</th>
                      <th className="text-center">Portfolio</th>
                      <th className="text-end pe-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentItems.map((item) => (
                      <tr key={item._id} className="border-top">
                        <td className="ps-4">
                          <div className="d-flex align-items-center gap-2">
                            {item.image ? (
                              <img
                                src={`http://localhost:3000/file/${item.image}`}
                                alt={`${item.nom} ${item.prenom}`}
                                className="rounded-circle border"
                                style={{
                                  width: "40px",
                                  height: "40px",
                                  objectFit: "cover",
                                }}
                              />
                            ) : (
                              <div
                                className="bg-light border rounded-circle d-flex align-items-center justify-content-center"
                                style={{ width: "40px", height: "40px" }}
                              >
                                <i className="bi bi-person text-primary"></i>
                              </div>
                            )}
                            <div>
                              <div className="fw-medium">
                                {item.nom} {item.prenom}
                              </div>
                              <div className="text-muted small">
                                {item.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="small">
                            {item.adresse || "Non renseignée"}
                          </div>
                          <div className="small">{item.telephone || "-"}</div>
                        </td>
                        <td className="text-center small">
                          {item.dateInscription
                            ? formatDate(item.dateInscription)
                            : "-"}
                        </td>
                        <td className="text-center">
                          <span className="badge bg-light text-dark border">
                            {item.expérience?.length || 0} expérience
                            {item.expérience?.length !== 1 ? "s" : ""}
                          </span>
                        </td>
                        <td className="text-center">
                          <span className="badge bg-info text-white">
                            {item.compétence?.length || 0} compétence
                            {item.compétence?.length !== 1 ? "s" : ""}
                          </span>
                        </td>
                        <td className="text-center">
                          <span
                            className={`badge ${
                              item.disponibilite === "immédiate"
                                ? "bg-success"
                                : "bg-warning text-dark"
                            }`}
                          >
                            {item.disponibilite || "Non spécifié"}
                          </span>
                        </td>
                        <td className="text-center">
                          {item.portfolio ? (
                            <a
                              href={item.portfolio}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm btn-outline-primary d-inline-flex align-items-center"
                            >
                              <span>Voir</span>
                              <FaExternalLinkAlt className="ms-1" size={12} />
                            </a>
                          ) : (
                            <span className="text-muted small">Aucun</span>
                          )}
                        </td>

                        <td className="text-end pe-4">
                          <div className="d-flex justify-content-end gap-2">
                            <button
                              className="btn btn-sm btn-outline-primary d-flex align-items-center"
                              onClick={() => setSelectedCandidate(item)}
                              title="Voir détails"
                            >
                              <i className="bi bi-eye"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination simplifiée */}
              <nav>
                <ul className="pagination justify-content-center mb-0">
                  <li
                    className={`page-item ${
                      currentPage === 1 ? "disabled" : ""
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() => paginate(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <i className="bi bi-chevron-left"></i>
                    </button>
                  </li>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (number) => (
                      <li
                        key={number}
                        className={`page-item ${
                          currentPage === number ? "active" : ""
                        }`}
                      >
                        <button
                          className="page-link"
                          onClick={() => paginate(number)}
                        >
                          {number}
                        </button>
                      </li>
                    )
                  )}

                  <li
                    className={`page-item ${
                      currentPage === totalPages ? "disabled" : ""
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() => paginate(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      <i className="bi bi-chevron-right"></i>
                    </button>
                  </li>
                </ul>
              </nav>
            </>
          )}
        </div>
      </div>

      {/* Modal de détails amélioré */}
      {selectedCandidate && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-xl">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title fw-bold d-flex align-items-center gap-2">
                  <FaUser /> Détails du candidat
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setSelectedCandidate(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-4 mb-4">
                    <div className="bg-light p-3 rounded text-center h-100">
                      {selectedCandidate.image ? (
                        <img
                          src={`http://localhost:3000/file/${selectedCandidate.image}`}
                          alt={`${selectedCandidate.nom} ${selectedCandidate.prenom}`}
                          className="rounded-circle mx-auto mb-3 border"
                          style={{
                            width: "150px",
                            height: "150px",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        <div
                          className="bg-white border rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                          style={{ width: "150px", height: "150px" }}
                        >
                          <i className="bi bi-person fs-1 text-primary"></i>
                        </div>
                      )}
                      <h4 className="mb-0">
                        {selectedCandidate.nom} {selectedCandidate.prenom}
                      </h4>
                      <div className="mt-2">
                        <span
                          className={`badge ${
                            selectedCandidate.disponibilite === "immédiate"
                              ? "bg-success"
                              : "bg-warning text-dark"
                          }`}
                        >
                          {selectedCandidate.disponibilite}
                        </span>
                      </div>

                      <div className="mt-3">
                        <h6 className="border-top pt-3">Date d'inscription</h6>
                        <p className="mb-0">
                          {formatDate(selectedCandidate.dateInscription)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-8">
                    <div className="card border-0 shadow-sm mb-4">
                      <div className="card-header bg-light">
                        <h6 className="mb-0 fw-medium">
                          Informations de contact
                        </h6>
                      </div>
                      <div className="card-body">
                        <div className="row mb-2">
                          <div className="col-sm-4 text-muted fw-medium">
                            Email :
                          </div>
                          <div className="col-sm-8">
                            <a
                              href={`mailto:${selectedCandidate.email}`}
                              className="text-decoration-none"
                            >
                              {selectedCandidate.email}
                            </a>
                          </div>
                        </div>
                        <div className="row mb-2">
                          <div className="col-sm-4 text-muted fw-medium">
                            Téléphone :
                          </div>
                          <div className="col-sm-8">
                            {selectedCandidate.telephone || "-"}
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-sm-4 text-muted fw-medium">
                            Adresse :
                          </div>
                          <div className="col-sm-8">
                            {selectedCandidate.adresse || "Non renseignée"}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="card border-0 shadow-sm mb-4">
                      <div className="card-header bg-light">
                        <h6 className="mb-0 fw-medium">Portfolio</h6>
                      </div>
                      <div className="card-body">
                        {selectedCandidate.portfolio ? (
                          <a
                            href={selectedCandidate.portfolio}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline-primary d-inline-flex align-items-center"
                          >
                            <span>Voir le portfolio</span>
                            <FaExternalLinkAlt className="ms-1" size={12} />
                          </a>
                        ) : (
                          <span className="text-muted">
                            Aucun portfolio disponible
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Compétences avec niveau */}
                <div className="card border-0 shadow-sm mb-4">
                  <div className="card-header bg-light d-flex align-items-center gap-2">
                    <FaUser className="text-primary" />
                    <h6 className="mb-0 fw-medium">Compétences</h6>
                  </div>
                  <div className="card-body">
                    {selectedCandidate.compétence?.length > 0 ? (
                      <div className="d-flex flex-wrap gap-3">
                        {selectedCandidate.compétence.map((comp, index) => (
                          <div
                            key={index}
                            className="border rounded p-3 bg-light"
                            style={{ minWidth: "200px" }}
                          >
                            <h6 className="mb-2">{comp.nomCompetence}</h6>
                            <div className="d-flex align-items-center">
                              <span className="me-2 small">Niveau:</span>
                              <div>{comp.niveau}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted">Aucune compétence renseignée</p>
                    )}
                  </div>
                </div>

                {/* Expériences professionnelles */}
                <div className="card border-0 shadow-sm mb-4">
                  <div className="card-header bg-light d-flex align-items-center gap-2">
                    <FaBriefcase className="text-primary" />
                    <h6 className="mb-0 fw-medium">
                      Expériences professionnelles
                    </h6>
                  </div>
                  <div className="card-body">
                    {selectedCandidate.expérience?.length > 0 ? (
                      <div className="list-group">
                        {selectedCandidate.expérience.map((exp, index) => (
                          <div key={index} className="list-group-item border-0">
                            <div className="d-flex justify-content-between align-items-start">
                              <div>
                                <h6 className="mb-1">{exp.nomExperience}</h6>
                                <p className="mb-1 fw-medium">
                                  {exp.entreprise}
                                </p>
                                <p className="small mb-1">{exp.description}</p>
                              </div>
                              <div className="text-end">
                                <div className="text-muted small">
                                  {formatDate(exp.dateDebut)} -{" "}
                                  {exp.dateFin
                                    ? formatDate(exp.dateFin)
                                    : "Présent"}
                                </div>
                                <div className="badge bg-light text-dark mt-2">
                                  {formatExperienceDuration(
                                    exp.dateDebut,
                                    exp.dateFin
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted">Aucune expérience renseignée</p>
                    )}
                  </div>
                </div>

                {/* Formations */}
                <div className="card border-0 shadow-sm mb-4">
                  <div className="card-header bg-light d-flex align-items-center gap-2">
                    <FaGraduationCap className="text-primary" />
                    <h6 className="mb-0 fw-medium">Formations</h6>
                  </div>
                  <div className="card-body">
                    {selectedCandidate.formation?.length > 0 ? (
                      <div className="row">
                        {selectedCandidate.formation.map((formation, index) => (
                          <div key={index} className="col-md-6 mb-3">
                            <div className="border rounded p-3 h-100">
                              <h6 className="mb-1">{formation.nomFormation}</h6>
                              <p className="mb-1 text-primary fw-medium">
                                {formation.organisme}
                              </p>
                              <p className="mb-0 text-muted small">
                                Obtenu le: {formatDate(formation.dateObtention)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted">Aucune formation renseignée</p>
                    )}
                  </div>
                </div>

                {/* Certifications */}
                <div className="card border-0 shadow-sm">
                  <div className="card-header bg-light d-flex align-items-center gap-2">
                    <FaCertificate className="text-primary" />
                    <h6 className="mb-0 fw-medium">Certifications</h6>
                  </div>
                  <div className="card-body">
                    {selectedCandidate.certification?.length > 0 ? (
                      <div className="row g-3">
                        {selectedCandidate.certification.map((cert, index) => (
                          <div key={index} className="col-md-4">
                            <div className="card border h-100">
                              <div className="card-body">
                                <h6 className="card-title">
                                  {cert.nomCertification}
                                </h6>
                                <p className="card-text small mb-1">
                                  {cert.organisme}
                                </p>
                                <p className="card-text small text-muted mb-0">
                                  Obtenu le: {formatDate(cert.dateObtention)}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted">
                        Aucune certification renseignée
                      </p>
                    )}
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedCandidate(null)}
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListeCandidate;
