import React, { useEffect, useState } from "react";
import API from "../../service/API";
import "bootstrap-icons/font/bootstrap-icons.css";
import Swal from "sweetalert2";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ListeRecruteur = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRecruteur, setSelectedRecruteur] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const getAllRecruteur = async () => {
    try {
      setLoading(true);
      const response = await API.GetAllRecruteur();
      setData(response.data.newRecruteur);
    } catch (error) {
      console.error("Erreur lors de la récupération :", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllRecruteur();
  }, []);

  const Activier = async (id, nomEntreprise) => {
    const result = await Swal.fire({
      title: "Confirmation",
      html: `Confirmez-vous l'activation du recruteur <strong>${nomEntreprise}</strong> ?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Oui, activer",
      cancelButtonText: "Annuler",
    });

    if (result.isConfirmed) {
      try {
        await API.Aprovoid(id);
        getAllRecruteur();
        toast.success("Recruteur activé avec succès !");
      } catch (error) {
        console.log(error);
        toast.error("Erreur lors de l'activation du recruteur");
      }
    }
  };

  const Désactiver = async (id, nomEntreprise) => {
    const result = await Swal.fire({
      title: "Confirmation",
      html: `Confirmez-vous la désactivation du recruteur <strong>${nomEntreprise}</strong> ?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Oui, désactiver",
      cancelButtonText: "Annuler",
    });

    if (result.isConfirmed) {
      try {
        await API.Rejected(id);
        getAllRecruteur();
        toast.success("Recruteur désactivé avec succès !");
      } catch (error) {
        console.log(error);
        toast.error("Erreur lors de la désactivation du recruteur");
      }
    }
  };

  // Filtrer les données
  const filteredData = data.filter((recruteur) => {
    const matchesSearch =
      recruteur.nomEntreprise
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      recruteur.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recruteur.secteurActivite
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "active" && recruteur.state === "active") ||
      (activeFilter === "inactive" && recruteur.state !== "active");

    return matchesSearch && matchesFilter;
  });

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("fr-FR", options);
  };

  // Changer de page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Options pour le nombre d'éléments par page
  const itemsPerPageOptions = [5, 10, 20, 50];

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
              <h5 className="card-title mb-1 fw-bold">
                Gestion des Recruteurs
              </h5>
              <p className="text-muted mb-0">
                {filteredData.length} recruteur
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
                    setCurrentPage(1); // Reset to first page on search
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
                    activeFilter === "active"
                      ? "btn-primary"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => {
                    setActiveFilter("active");
                    setCurrentPage(1);
                  }}
                >
                  Actifs
                </button>
                <button
                  className={`btn btn-sm ${
                    activeFilter === "inactive"
                      ? "btn-primary"
                      : "btn-outline-primary"
                  }`}
                  onClick={() => {
                    setActiveFilter("inactive");
                    setCurrentPage(1);
                  }}
                >
                  Inactifs
                </button>
              </div>

              <button
                className="btn btn-outline-primary d-flex align-items-center gap-1"
                onClick={getAllRecruteur}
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
                <i className="bi bi-people fs-1 text-muted"></i>
              </div>
              <h5 className="fw-medium">Aucun recruteur trouvé</h5>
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
                  {Math.min(indexOfLastItem, filteredData.length)} sur{" "}
                  {filteredData.length}
                </div>
              </div>

              <div className="table-responsive rounded border mb-4">
                <table className="table table-hover align-middle mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="ps-4">Entreprise</th>
                      <th>Contact</th>
                      <th className="text-center">Secteur</th>
                      <th className="text-center">Inscription</th>
                      <th className="text-center">État</th>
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
                                alt={item.nomEntreprise}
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
                                <i className="bi bi-building text-primary"></i>
                              </div>
                            )}
                            <div>
                              <div className="fw-medium">
                                {item.nomEntreprise}
                              </div>
                              <div className="text-muted small">
                                {item.adresseEntreprise}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="fw-medium">
                            {item.nom} {item.prenom}
                          </div>
                          <div className="text-muted small">{item.email}</div>
                          <div className="small">{item.telephone}</div>
                        </td>
                        <td className="text-center">
                          <span className="badge bg-light text-dark border">
                            {item.secteurActivite}
                          </span>
                        </td>
                        <td className="text-center small text-muted">
                          {formatDate(item.dateInscription)}
                        </td>
                        <td className="text-center">
                          <span
                            className={`badge ${
                              item.state === "active"
                                ? "bg-success"
                                : item.state === "pending"
                                ? "bg-warning text-dark"
                                : "bg-secondary"
                            }`}
                          >
                            {item.state}
                          </span>
                        </td>
                        <td className="text-end pe-4">
                          <div className="d-flex justify-content-end gap-2">
                            <button
                              className="btn btn-sm btn-outline-secondary d-flex align-items-center"
                              onClick={() => setSelectedRecruteur(item)}
                              title="Voir détails"
                            >
                              <i className="bi bi-eye"></i>
                            </button>
                            <button
                              className="btn btn-sm btn-outline-success d-flex align-items-center"
                              onClick={() =>
                                Activier(item._id, item.nomEntreprise)
                              }
                              disabled={item.state === "active"}
                              title="Activer"
                            >
                              <i className="bi bi-check-circle"></i>
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger d-flex align-items-center"
                              onClick={() =>
                                Désactiver(item._id, item.nomEntreprise)
                              }
                              disabled={item.state !== "active"}
                              title="Désactiver"
                            >
                              <i className="bi bi-x-circle"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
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

                  {/* Première page */}
                  {currentPage > 2 && (
                    <li className="page-item">
                      <button className="page-link" onClick={() => paginate(1)}>
                        1
                      </button>
                    </li>
                  )}

                  {/* Points de suspension si nécessaire */}
                  {currentPage > 3 && (
                    <li className="page-item disabled">
                      <span className="page-link">...</span>
                    </li>
                  )}

                  {/* Pages précédentes */}
                  {currentPage > 1 && (
                    <li className="page-item">
                      <button
                        className="page-link"
                        onClick={() => paginate(currentPage - 1)}
                      >
                        {currentPage - 1}
                      </button>
                    </li>
                  )}

                  {/* Page actuelle */}
                  <li className="page-item active">
                    <button className="page-link">{currentPage}</button>
                  </li>

                  {/* Pages suivantes */}
                  {currentPage < totalPages && (
                    <li className="page-item">
                      <button
                        className="page-link"
                        onClick={() => paginate(currentPage + 1)}
                      >
                        {currentPage + 1}
                      </button>
                    </li>
                  )}

                  {/* Points de suspension si nécessaire */}
                  {currentPage < totalPages - 2 && (
                    <li className="page-item disabled">
                      <span className="page-link">...</span>
                    </li>
                  )}

                  {/* Dernière page */}
                  {currentPage < totalPages - 1 && (
                    <li className="page-item">
                      <button
                        className="page-link"
                        onClick={() => paginate(totalPages)}
                      >
                        {totalPages}
                      </button>
                    </li>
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

      {/* Modal de détails */}
      {selectedRecruteur && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">Détails du recruteur</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedRecruteur(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-4 mb-4">
                    <div className="bg-light p-3 rounded text-center">
                      {selectedRecruteur.image ? (
                        <img
                          src={`http://localhost:3000/file/${selectedRecruteur.image}`}
                          alt={selectedRecruteur.nomEntreprise}
                          className="rounded-circle mx-auto mb-3 border"
                          style={{
                            width: "100px",
                            height: "100px",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        <div
                          className="bg-white border rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                          style={{ width: "100px", height: "100px" }}
                        >
                          <i className="bi bi-building fs-1 text-primary"></i>
                        </div>
                      )}
                      <h5 className="mb-0">
                        {selectedRecruteur.nomEntreprise}
                      </h5>
                      <p className="text-muted mb-2">
                        {selectedRecruteur.secteurActivite}
                      </p>
                      <span
                        className={`badge ${
                          selectedRecruteur.state === "active"
                            ? "bg-success"
                            : selectedRecruteur.state === "pending"
                            ? "bg-warning text-dark"
                            : "bg-secondary"
                        }`}
                      >
                        {selectedRecruteur.state}
                      </span>
                    </div>
                  </div>

                  <div className="col-md-8">
                    <div className="mb-4">
                      <h6 className="border-bottom pb-2 mb-3 fw-medium">
                        Informations de contact
                      </h6>
                      <div className="row mb-2">
                        <div className="col-sm-4 text-muted">Nom complet :</div>
                        <div className="col-sm-8 fw-medium">
                          {selectedRecruteur.nom} {selectedRecruteur.prenom}
                        </div>
                      </div>
                      <div className="row mb-2">
                        <div className="col-sm-4 text-muted">Email :</div>
                        <div className="col-sm-8">
                          <a
                            href={`mailto:${selectedRecruteur.email}`}
                            className="text-decoration-none"
                          >
                            {selectedRecruteur.email}
                          </a>
                        </div>
                      </div>
                      <div className="row mb-2">
                        <div className="col-sm-4 text-muted">Téléphone :</div>
                        <div className="col-sm-8">
                          {selectedRecruteur.telephone}
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-sm-4 text-muted">Adresse :</div>
                        <div className="col-sm-8">
                          {selectedRecruteur.adresseEntreprise}
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h6 className="border-bottom pb-2 mb-3 fw-medium">
                        Activité
                      </h6>
                      <div className="row mb-2">
                        <div className="col-sm-4 text-muted">
                          Date d'inscription :
                        </div>
                        <div className="col-sm-8">
                          {formatDate(selectedRecruteur.dateInscription)}
                        </div>
                      </div>
                      <div className="row mb-2">
                        <div className="col-sm-4 text-muted">
                          Offres publiées :
                        </div>
                        <div className="col-sm-8">
                          <span className="badge bg-primary">
                            {selectedRecruteur.offre?.length || 0} offre(s)
                          </span>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-sm-4 text-muted">
                          Entretiens planifiés :
                        </div>
                        <div className="col-sm-8">
                          <span className="badge bg-info">
                            {selectedRecruteur.entretien?.length || 0}{" "}
                            entretien(s)
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h6 className="border-bottom pb-2 mb-3 fw-medium">
                        Actions
                      </h6>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => {
                            Activier(
                              selectedRecruteur._id,
                              selectedRecruteur.nomEntreprise
                            );
                            setSelectedRecruteur(null);
                          }}
                          disabled={selectedRecruteur.state === "active"}
                        >
                          <i className="bi bi-check-circle me-1"></i> Activer
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => {
                            Désactiver(
                              selectedRecruteur._id,
                              selectedRecruteur.nomEntreprise
                            );
                            setSelectedRecruteur(null);
                          }}
                          disabled={selectedRecruteur.state !== "active"}
                        >
                          <i className="bi bi-x-circle me-1"></i> Désactiver
                        </button>
                        <button
                          className="btn btn-sm btn-outline-secondary ms-auto"
                          onClick={() => setSelectedRecruteur(null)}
                        >
                          Fermer
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListeRecruteur;
