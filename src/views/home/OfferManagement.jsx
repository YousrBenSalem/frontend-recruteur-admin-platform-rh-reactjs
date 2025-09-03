import React, { useState, useEffect } from "react";
import API from "../../service/API";
import {
  FaBuilding,
  FaBriefcase,
  FaMoneyBillWave,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaEye,
  FaToggleOn,
  FaToggleOff,
  FaChevronLeft,
  FaChevronRight,
  FaTag,
} from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const OfferManagement = () => {
  const [activeOffers, setActiveOffers] = useState([]);
  const [inactiveOffers, setInactiveOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [activeTab, setActiveTab] = useState("active");
  const [searchTerm, setSearchTerm] = useState("");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6); // 6 items = 3 rows of 2 cards
  const [activeCurrentPage, setActiveCurrentPage] = useState(1);
  const [inactiveCurrentPage, setInactiveCurrentPage] = useState(1);

  const fetchOffers = async () => {
    try {
      setLoading(true);
      const response = await API.getOffre();
      const allOffers = response.data.newoffre;

      // Filtrer les offres actives et inactives
      const active = allOffers.filter((offer) => offer.statut === "ouverte");
      const inactive = allOffers.filter((offer) => offer.statut === "inactive");

      setActiveOffers(active);
      setInactiveOffers(inactive);
    } catch (error) {
      console.error("Erreur lors de la récupération des offres:", error);
      toast.error("Erreur lors du chargement des offres");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  const toggleOfferStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === "ouverte" ? "inactive" : "ouverte";

    try {
      await API.updateOfferStatus(id, { statut: newStatus });
      fetchOffers();
      toast.success(`Statut de l'offre mis à jour avec succès!`);
    } catch (error) {
      console.error("Erreur lors de la mise à jour du statut:", error);
      toast.error("Erreur lors de la mise à jour du statut");
    }
  };

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("fr-FR", options);
  };

  // Filtrer les offres en fonction de la recherche
  const filteredActiveOffers = activeOffers.filter(
    (offer) =>
      offer.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      offer.localisation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      offer.recruteur.nomEntreprise
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (offer.catégorie &&
        offer.catégorie.nom.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredInactiveOffers = inactiveOffers.filter(
    (offer) =>
      offer.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      offer.localisation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      offer.recruteur.nomEntreprise
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (offer.catégorie &&
        offer.catégorie.nom.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Pagination logic
  const activeIndexLast = activeCurrentPage * itemsPerPage;
  const activeIndexFirst = activeIndexLast - itemsPerPage;
  const currentActiveOffers = filteredActiveOffers.slice(
    activeIndexFirst,
    activeIndexLast
  );
  const activeTotalPages = Math.ceil(
    filteredActiveOffers.length / itemsPerPage
  );

  const inactiveIndexLast = inactiveCurrentPage * itemsPerPage;
  const inactiveIndexFirst = inactiveIndexLast - itemsPerPage;
  const currentInactiveOffers = filteredInactiveOffers.slice(
    inactiveIndexFirst,
    inactiveIndexLast
  );
  const inactiveTotalPages = Math.ceil(
    filteredInactiveOffers.length / itemsPerPage
  );

  // Change page
  const paginateActive = (pageNumber) => setActiveCurrentPage(pageNumber);
  const paginateInactive = (pageNumber) => setInactiveCurrentPage(pageNumber);

  // Handle tab change
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setActiveCurrentPage(1);
    setInactiveCurrentPage(1);
  };

  // Pagination component
  const Pagination = ({
    currentPage,
    totalPages,
    paginate,
    itemsPerPage,
    totalItems,
  }) => {
    return (
      <div className="d-flex justify-content-between align-items-center mt-4">
        <div className="text-muted small">
          Affichage {Math.min((currentPage - 1) * itemsPerPage + 1, totalItems)}{" "}
          -{Math.min(currentPage * itemsPerPage, totalItems)} sur {totalItems}
        </div>

        <div className="d-flex align-items-center gap-2">
          <select
            className="form-select form-select-sm"
            value={itemsPerPage}
            onChange={(e) => setItemsPerPage(Number(e.target.value))}
            style={{ width: "80px" }}
          >
            <option value="6">6</option>
            <option value="12">12</option>
            <option value="18">18</option>
            <option value="24">24</option>
          </select>

          <div className="btn-group">
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <FaChevronLeft />
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNumber;
              if (totalPages <= 5) {
                pageNumber = i + 1;
              } else if (currentPage <= 3) {
                pageNumber = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNumber = totalPages - 4 + i;
              } else {
                pageNumber = currentPage - 2 + i;
              }

              return (
                <button
                  key={pageNumber}
                  className={`btn btn-sm ${
                    currentPage === pageNumber
                      ? "btn-primary"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => paginate(pageNumber)}
                >
                  {pageNumber}
                </button>
              );
            })}

            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="container-fluid py-4">
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white py-3">
          <div className="d-flex justify-content-between align-items-center">
            <h2 className="mb-0">Gestion des Offres d'Emploi</h2>
            <div className="d-flex gap-3">
              <div className="input-group" style={{ width: "300px" }}>
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Rechercher des offres..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setActiveCurrentPage(1);
                    setInactiveCurrentPage(1);
                  }}
                />
              </div>
              <button className="btn btn-outline-primary" onClick={fetchOffers}>
                <i className="bi bi-arrow-repeat me-1"></i> Rafraîchir
              </button>
            </div>
          </div>
        </div>

        <div className="card-body">
          <ul className="nav nav-tabs mb-4">
            <li className="nav-item">
              <button
                className={`nav-link ${activeTab === "active" ? "active" : ""}`}
                onClick={() => handleTabChange("active")}
              >
                Offres Actives
                <span className="badge bg-primary ms-2">
                  {activeOffers.length}
                </span>
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${
                  activeTab === "inactive" ? "active" : ""
                }`}
                onClick={() => handleTabChange("inactive")}
              >
                Offres Inactives
                <span className="badge bg-secondary ms-2">
                  {inactiveOffers.length}
                </span>
              </button>
            </li>
          </ul>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Chargement...</span>
              </div>
              <p className="mt-3 text-muted">Chargement des offres...</p>
            </div>
          ) : (
            <>
              {activeTab === "active" && (
                <>
                  <div className="row">
                    {currentActiveOffers.length > 0 ? (
                      currentActiveOffers.map((offer) => (
                        <div key={offer._id} className="col-md-6 mb-4">
                          <div className="card h-100 border-0 shadow-sm">
                            <div className="card-header bg-light d-flex justify-content-between align-items-center">
                              <div className="d-flex align-items-center gap-2">
                                {offer.recruteur.image ? (
                                  <img
                                    src={`http://localhost:3000/file/${offer.recruteur.image}`}
                                    alt={offer.recruteur.nomEntreprise}
                                    className="rounded-circle"
                                    style={{
                                      width: "40px",
                                      height: "40px",
                                      objectFit: "cover",
                                    }}
                                  />
                                ) : (
                                  <div
                                    className="bg-white border rounded-circle d-flex align-items-center justify-content-center"
                                    style={{ width: "40px", height: "40px" }}
                                  >
                                    <FaBuilding className="text-primary" />
                                  </div>
                                )}
                                <div>
                                  <h5 className="mb-0">
                                    {offer.recruteur.nomEntreprise}
                                  </h5>
                                  <small className="text-muted">
                                    {offer.recruteur.secteurActivite}
                                  </small>
                                </div>
                              </div>
                              <span className="badge bg-success">Active</span>
                            </div>
                            <div className="card-body">
                              <h4 className="card-title">{offer.titre}</h4>
                              <p className="card-text text-muted">
                                {offer.description.substring(0, 150)}...
                              </p>

                              <div className="row mt-3">
                                <div className="col-6">
                                  <div className="d-flex align-items-center mb-2">
                                    <FaMoneyBillWave className="text-primary me-2" />
                                    <span>{offer.salaire} TND/mois</span>
                                  </div>
                                </div>
                                <div className="col-6">
                                  <div className="d-flex align-items-center mb-2">
                                    <FaMapMarkerAlt className="text-primary me-2" />
                                    <span>{offer.localisation}</span>
                                  </div>
                                </div>
                                <div className="col-6">
                                  <div className="d-flex align-items-center mb-2">
                                    <FaCalendarAlt className="text-primary me-2" />
                                    <span>
                                      Expire le: {formatDate(offer.dateFin)}
                                    </span>
                                  </div>
                                </div>
                                <div className="col-6">
                                  <div className="d-flex align-items-center mb-2">
                                    <FaTag className="text-primary me-2" />
                                    <span>
                                      {offer.catégorie
                                        ? offer.catégorie.nom
                                        : "Non spécifié"}
                                    </span>
                                  </div>
                                </div>
                                <div className="col-12">
                                  <div className="d-flex align-items-center mb-2">
                                    <FaBriefcase className="text-primary me-2" />
                                    <span>
                                      {offer.candidateur.length} candidature
                                      {offer.candidateur.length !== 1
                                        ? "s"
                                        : ""}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="card-footer bg-white d-flex justify-content-between">
                              <button
                                className="btn btn-outline-primary"
                                onClick={() => setSelectedOffer(offer)}
                              >
                                <FaEye className="me-1" /> Voir détails
                              </button>
                              <button
                                className="btn btn-outline-secondary"
                                onClick={() =>
                                  toggleOfferStatus(offer._id, offer.statut)
                                }
                                title="Désactiver cette offre"
                              >
                                <FaToggleOn className="me-1" /> Désactiver
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="col-12 text-center py-5">
                        <div className="mb-3">
                          <i className="bi bi-briefcase fs-1 text-muted"></i>
                        </div>
                        <h4 className="fw-medium">
                          Aucune offre active trouvée
                        </h4>
                        <p className="text-muted">
                          Essayez de modifier vos critères de recherche
                        </p>
                      </div>
                    )}
                  </div>

                  {filteredActiveOffers.length > 0 && (
                    <Pagination
                      currentPage={activeCurrentPage}
                      totalPages={activeTotalPages}
                      paginate={paginateActive}
                      itemsPerPage={itemsPerPage}
                      totalItems={filteredActiveOffers.length}
                    />
                  )}
                </>
              )}

              {activeTab === "inactive" && (
                <>
                  <div className="row">
                    {currentInactiveOffers.length > 0 ? (
                      currentInactiveOffers.map((offer) => (
                        <div key={offer._id} className="col-md-6 mb-4">
                          <div className="card h-100 border-0 shadow-sm">
                            <div className="card-header bg-light d-flex justify-content-between align-items-center">
                              <div className="d-flex align-items-center gap-2">
                                {offer.recruteur.image ? (
                                  <img
                                    src={`http://localhost:3000/file/${offer.recruteur.image}`}
                                    alt={offer.recruteur.nomEntreprise}
                                    className="rounded-circle"
                                    style={{
                                      width: "40px",
                                      height: "40px",
                                      objectFit: "cover",
                                    }}
                                  />
                                ) : (
                                  <div
                                    className="bg-white border rounded-circle d-flex align-items-center justify-content-center"
                                    style={{ width: "40px", height: "40px" }}
                                  >
                                    <FaBuilding className="text-primary" />
                                  </div>
                                )}
                                <div>
                                  <h5 className="mb-0">
                                    {offer.recruteur.nomEntreprise}
                                  </h5>
                                  <small className="text-muted">
                                    {offer.recruteur.secteurActivite}
                                  </small>
                                </div>
                              </div>
                              <span className="badge bg-secondary">
                                Inactive
                              </span>
                            </div>
                            <div className="card-body">
                              <h4 className="card-title">{offer.titre}</h4>
                              <p className="card-text text-muted">
                                {offer.description.substring(0, 150)}...
                              </p>

                              <div className="row mt-3">
                                <div className="col-6">
                                  <div className="d-flex align-items-center mb-2">
                                    <FaMoneyBillWave className="text-primary me-2" />
                                    <span>{offer.salaire} TND/mois</span>
                                  </div>
                                </div>
                                <div className="col-6">
                                  <div className="d-flex align-items-center mb-2">
                                    <FaMapMarkerAlt className="text-primary me-2" />
                                    <span>{offer.localisation}</span>
                                  </div>
                                </div>
                                <div className="col-6">
                                  <div className="d-flex align-items-center mb-2">
                                    <FaCalendarAlt className="text-primary me-2" />
                                    <span>
                                      Expirée le: {formatDate(offer.dateFin)}
                                    </span>
                                  </div>
                                </div>
                                <div className="col-6">
                                  <div className="d-flex align-items-center mb-2">
                                    <FaTag className="text-primary me-2" />
                                    <span>
                                      {offer.catégorie
                                        ? offer.catégorie.nom
                                        : "Non spécifié"}
                                    </span>
                                  </div>
                                </div>
                                <div className="col-12">
                                  <div className="d-flex align-items-center mb-2">
                                    <FaBriefcase className="text-primary me-2" />
                                    <span>
                                      {offer.candidateur.length} candidature
                                      {offer.candidateur.length !== 1
                                        ? "s"
                                        : ""}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="card-footer bg-white d-flex justify-content-between">
                              <button
                                className="btn btn-outline-primary"
                                onClick={() => setSelectedOffer(offer)}
                              >
                                <FaEye className="me-1" /> Voir détails
                              </button>
                              <button
                                className="btn btn-outline-success"
                                onClick={() =>
                                  toggleOfferStatus(offer._id, offer.statut)
                                }
                                title="Activer cette offre"
                              >
                                <FaToggleOff className="me-1" /> Activer
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="col-12 text-center py-5">
                        <div className="mb-3">
                          <i className="bi bi-briefcase fs-1 text-muted"></i>
                        </div>
                        <h4 className="fw-medium">
                          Aucune offre inactive trouvée
                        </h4>
                        <p className="text-muted">
                          Essayez de modifier vos critères de recherche
                        </p>
                      </div>
                    )}
                  </div>

                  {filteredInactiveOffers.length > 0 && (
                    <Pagination
                      currentPage={inactiveCurrentPage}
                      totalPages={inactiveTotalPages}
                      paginate={paginateInactive}
                      itemsPerPage={itemsPerPage}
                      totalItems={filteredInactiveOffers.length}
                    />
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Modal de détails de l'offre */}
      {selectedOffer && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h3 className="modal-title fw-bold">{selectedOffer.titre}</h3>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedOffer(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-8">
                    <div className="mb-4">
                      <h5 className="mb-3">Description du poste</h5>
                      <p>{selectedOffer.description}</p>
                    </div>

                    <div className="mb-4">
                      <h5 className="mb-3">Exigences</h5>
                      <p>{selectedOffer.exigences}</p>
                    </div>

                    <div className="mb-4">
                      <h5 className="mb-3">Détails</h5>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <div className="d-flex align-items-center">
                            <FaMoneyBillWave
                              className="text-primary me-2"
                              size={20}
                            />
                            <div>
                              <small className="text-muted">Salaire</small>
                              <p className="mb-0 fw-medium">
                                {selectedOffer.salaire} TND/mois
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 mb-3">
                          <div className="d-flex align-items-center">
                            <FaMapMarkerAlt
                              className="text-primary me-2"
                              size={20}
                            />
                            <div>
                              <small className="text-muted">Localisation</small>
                              <p className="mb-0 fw-medium">
                                {selectedOffer.localisation}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 mb-3">
                          <div className="d-flex align-items-center">
                            <FaCalendarAlt
                              className="text-primary me-2"
                              size={20}
                            />
                            <div>
                              <small className="text-muted">Date de fin</small>
                              <p className="mb-0 fw-medium">
                                {formatDate(selectedOffer.dateFin)}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 mb-3">
                          <div className="d-flex align-items-center">
                            <FaTag className="text-primary me-2" size={20} />
                            <div>
                              <small className="text-muted">Catégorie</small>
                              <p className="mb-0 fw-medium">
                                {selectedOffer.catégorie
                                  ? selectedOffer.catégorie.nom
                                  : "Non spécifié"}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 mb-3">
                          <div className="d-flex align-items-center">
                            <FaBriefcase
                              className="text-primary me-2"
                              size={20}
                            />
                            <div>
                              <small className="text-muted">Candidatures</small>
                              <p className="mb-0 fw-medium">
                                {selectedOffer.candidateur.length}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="card border-0 shadow-sm mb-4">
                      <div className="card-header bg-light">
                        <h5 className="mb-0">Entreprise</h5>
                      </div>
                      <div className="card-body">
                        <div className="text-center mb-3">
                          {selectedOffer.recruteur.image ? (
                            <img
                              src={`http://localhost:3000/file/${selectedOffer.recruteur.image}`}
                              alt={selectedOffer.recruteur.nomEntreprise}
                              className="rounded-circle mb-2"
                              style={{
                                width: "100px",
                                height: "100px",
                                objectFit: "cover",
                              }}
                            />
                          ) : (
                            <div
                              className="bg-light border rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2"
                              style={{ width: "100px", height: "100px" }}
                            >
                              <FaBuilding className="text-primary" size={40} />
                            </div>
                          )}
                          <h4>{selectedOffer.recruteur.nomEntreprise}</h4>
                          <p className="text-muted">
                            {selectedOffer.recruteur.secteurActivite}
                          </p>
                        </div>

                        <div className="mb-3">
                          <h6>Contact</h6>
                          <p className="mb-1">
                            <i className="bi bi-person me-2"></i>
                            {selectedOffer.recruteur.nom}{" "}
                            {selectedOffer.recruteur.prenom}
                          </p>
                          <p className="mb-1">
                            <i className="bi bi-envelope me-2"></i>
                            {selectedOffer.recruteur.email}
                          </p>
                          <p className="mb-1">
                            <i className="bi bi-telephone me-2"></i>
                            {selectedOffer.recruteur.telephone}
                          </p>
                          <p className="mb-0">
                            <i className="bi bi-geo-alt me-2"></i>
                            {selectedOffer.recruteur.adresseEntreprise}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="d-grid gap-2">
                      <button
                        className={`btn btn-lg ${
                          selectedOffer.statut === "ouverte"
                            ? "btn-outline-secondary"
                            : "btn-outline-success"
                        }`}
                        onClick={() => {
                          toggleOfferStatus(
                            selectedOffer._id,
                            selectedOffer.statut
                          );
                          setSelectedOffer(null);
                        }}
                      >
                        {selectedOffer.statut === "ouverte" ? (
                          <>
                            <FaToggleOn className="me-1" /> Désactiver l'offre
                          </>
                        ) : (
                          <>
                            <FaToggleOff className="me-1" /> Activer l'offre
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedOffer(null)}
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

export default OfferManagement;
