import React, { useState, useEffect } from "react";
import {
  FaEdit,
  FaTrash,
  FaPlus,
  FaTimes,
  FaSave,
  FaBriefcase,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import API from "../../service/API";
import Swal from "sweetalert2";

const CategorieManagement = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Fetch categories from API
  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await API.getCategorie();
      setCategories(response.data.newCatégorie);
    } catch (error) {
      console.error("Erreur lors de la récupération des catégories:", error);
      toast.error("Erreur lors du chargement des catégories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Handle delete category with SweetAlert
  const handleDelete = async (id, nom, offreCount) => {
    if (offreCount > 0) {
      Swal.fire({
        icon: "error",
        title: "Opération impossible",
        text: `Impossible de supprimer "${nom}" car elle contient ${offreCount} offre(s) associée(s)`,
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    const result = await Swal.fire({
      title: `Supprimer la catégorie "${nom}" ?`,
      text: "Cette action est irréversible!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Oui, supprimer!",
      cancelButtonText: "Annuler",
    });

    if (result.isConfirmed) {
      try {
        await API.deleteCategorie(id);
        Swal.fire({
          icon: "success",
          title: "Supprimé!",
          text: `Catégorie "${nom}" supprimée avec succès!`,
          confirmButtonColor: "#3085d6",
          timer: 2000,
        });
        fetchCategories();
        // Close modal if deleting the selected category
        if (selectedCategory && selectedCategory._id === id) {
          setSelectedCategory(null);
        }
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        Swal.fire({
          icon: "error",
          title: "Erreur",
          text: "Erreur lors de la suppression de la catégorie",
          confirmButtonColor: "#3085d6",
        });
      }
    }
  };

  // Handle update category
  const handleUpdate = async () => {
    if (!selectedCategory.nom.trim() || !selectedCategory.description.trim()) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }

    try {
      await API.updateCategorie(selectedCategory._id, {
        nom: selectedCategory.nom,
        description: selectedCategory.description,
      });
      Swal.fire({
        icon: "success",
        title: "Mis à jour!",
        text: `Catégorie "${selectedCategory.nom}" mise à jour avec succès!`,
        confirmButtonColor: "#3085d6",
        timer: 2000,
      });
      setEditMode(false);
      setSelectedCategory(null); // Close modal after update
      fetchCategories();
    } catch (error) {
      console.error("Erreur lors de la mise à jour:", error);
      Swal.fire({
        icon: "error",
        title: "Erreur",
        text: "Erreur lors de la mise à jour de la catégorie",
        confirmButtonColor: "#3085d6",
      });
    }
  };

  // Filter categories based on search term
  const filteredCategories = categories.filter(
    (category) =>
      category.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredCategories.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(filteredCategories.length / itemsPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Handle items per page change
  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
      let endPage = startPage + maxPagesToShow - 1;

      if (endPage > totalPages) {
        endPage = totalPages;
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  return (
    <div className="container-fluid py-4">
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white py-3">
          <div className="d-flex justify-content-between align-items-center">
            <h2 className="mb-0">Gestion des Catégories</h2>
            <div className="d-flex gap-3">
              <div className="input-group" style={{ width: "300px" }}>
                <span className="input-group-text bg-white">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Rechercher des catégories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="card-body">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Chargement...</span>
              </div>
              <p className="mt-3 text-muted">Chargement des catégories...</p>
            </div>
          ) : (
            <>
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Nom</th>
                      <th>Description</th>
                      <th className="text-center">Offres associées</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentItems.length > 0 ? (
                      currentItems.map((category) => (
                        <tr key={category._id}>
                          <td className="fw-medium">{category.nom}</td>
                          <td className="text-muted">
                            {category.description || "Aucune description"}
                          </td>
                          <td className="text-center">
                            <span
                              className={`badge ${
                                category.offre?.length > 0
                                  ? "bg-primary"
                                  : "bg-secondary"
                              }`}
                            >
                              {category.offre?.length || 0}
                            </span>
                          </td>
                          <td className="text-end">
                            <div className="d-flex justify-content-end gap-2">
                              <button
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => {
                                  setSelectedCategory(category);
                                  setEditMode(false);
                                }}
                              >
                                <FaBriefcase className="me-1" /> Voir
                              </button>
                              <button
                                className="btn btn-sm btn-outline-warning"
                                onClick={() => {
                                  setSelectedCategory(category);
                                  setEditMode(true);
                                }}
                              >
                                <FaEdit className="me-1" /> Modifier
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() =>
                                  handleDelete(
                                    category._id,
                                    category.nom,
                                    category.offre?.length || 0
                                  )
                                }
                                disabled={category.offre?.length > 0}
                                title={
                                  category.offre?.length > 0
                                    ? "Impossible de supprimer - offres associées"
                                    : "Supprimer"
                                }
                              >
                                <FaTrash className="me-1" /> Supprimer
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center py-5">
                          <div className="mb-3">
                            <i className="bi bi-grid fs-1 text-muted"></i>
                          </div>
                          <h4 className="fw-medium">
                            Aucune catégorie trouvée
                          </h4>
                          <p className="text-muted">
                            Essayez de modifier vos critères de recherche ou
                            ajoutez une nouvelle catégorie
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination Controls */}
              {filteredCategories.length > 0 && (
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <div className="d-flex align-items-center">
                    <span className="me-2">Afficher:</span>
                    <select
                      className="form-select form-select-sm"
                      style={{ width: "auto" }}
                      value={itemsPerPage}
                      onChange={handleItemsPerPageChange}
                    >
                      <option value="5">5</option>
                      <option value="10">10</option>
                      <option value="20">20</option>
                      <option value="50">50</option>
                    </select>
                    <span className="ms-2">entrées par page</span>
                  </div>

                  <div className="d-flex align-items-center">
                    <span className="me-3">
                      Page {currentPage} sur {totalPages}
                    </span>
                    <nav>
                      <ul className="pagination mb-0">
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
                            <FaChevronLeft />
                          </button>
                        </li>

                        {getPageNumbers().map((page) => (
                          <li
                            key={page}
                            className={`page-item ${
                              currentPage === page ? "active" : ""
                            }`}
                          >
                            <button
                              className="page-link"
                              onClick={() => paginate(page)}
                            >
                              {page}
                            </button>
                          </li>
                        ))}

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
                            <FaChevronRight />
                          </button>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Modal for viewing/editing category */}
      {selectedCategory && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div
                className={`modal-header ${
                  editMode ? "bg-warning" : "bg-primary"
                } text-white`}
              >
                <h5 className="modal-title">
                  {editMode
                    ? `Modifier "${selectedCategory.nom}"`
                    : `Détails de "${selectedCategory.nom}"`}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => {
                    setSelectedCategory(null);
                    setEditMode(false);
                  }}
                ></button>
              </div>
              <div className="modal-body">
                {editMode ? (
                  <>
                    <div className="mb-3">
                      <label className="form-label fw-medium">
                        Nom de la catégorie *
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={selectedCategory.nom}
                        onChange={(e) =>
                          setSelectedCategory({
                            ...selectedCategory,
                            nom: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label fw-medium">
                        Description *
                      </label>
                      <textarea
                        className="form-control"
                        rows="3"
                        value={selectedCategory.description}
                        onChange={(e) =>
                          setSelectedCategory({
                            ...selectedCategory,
                            description: e.target.value,
                          })
                        }
                      ></textarea>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mb-4">
                      <h6>Description</h6>
                      <p className="border p-3 rounded bg-light">
                        {selectedCategory.description || "Aucune description"}
                      </p>
                    </div>
                    <div className="mb-3">
                      <h6>Statistiques</h6>
                      <div className="d-flex gap-3">
                        <div className="card border-primary flex-fill">
                          <div className="card-body text-center">
                            <h3 className="card-title mb-0">
                              {selectedCategory.offre?.length || 0}
                            </h3>
                            <p className="card-text small text-muted mb-0">
                              Offres associées
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="alert alert-info mt-4">
                      <i className="bi bi-info-circle me-2"></i>
                      {selectedCategory.offre?.length > 0
                        ? `Cette catégorie ne peut pas être supprimée car elle contient ${selectedCategory.offre?.length} offre(s) associée(s)`
                        : "Cette catégorie peut être supprimée car elle ne contient aucune offre associée"}
                    </div>
                  </>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => {
                    setSelectedCategory(null);
                    setEditMode(false);
                  }}
                >
                  <FaTimes className="me-1" /> Fermer
                </button>

                {editMode ? (
                  <button
                    type="button"
                    className="btn btn-warning"
                    onClick={handleUpdate}
                  >
                    <FaSave className="me-1" /> Mettre à jour
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() =>
                      handleDelete(
                        selectedCategory._id,
                        selectedCategory.nom,
                        selectedCategory.offre?.length || 0
                      )
                    }
                    disabled={selectedCategory.offre?.length > 0}
                    title={
                      selectedCategory.offre?.length > 0
                        ? "Impossible de supprimer - offres associées"
                        : "Supprimer"
                    }
                  >
                    <FaTrash className="me-1" /> Supprimer
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategorieManagement;
