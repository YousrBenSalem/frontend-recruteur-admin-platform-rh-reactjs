import React, { useEffect, useState, useMemo } from "react";
import API from "../../service/API";
import {
  BsPencil,
  BsTrash,
  BsInfoCircle,
  BsPeople,
  BsX,
  BsCheck,
  BsClock,
  BsSearch,
  BsFilter,
  BsChevronLeft,
  BsChevronRight,
} from "react-icons/bs";
import {
  Button,
  Badge,
  Card,
  Row,
  Col,
  Form,
  InputGroup,
  Dropdown,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FaUser,
  FaEdit,
  FaTrash,
  FaReply,
  FaCheck,
  FaTimes,
} from "react-icons/fa";

const ListeOffre = () => {
  const [offres, setOffres] = useState([]);
  const [editModal, setEditModal] = useState(false);
  const [detailModal, setDetailModal] = useState(false);
  const [selectedOffre, setSelectedOffre] = useState(null);
  const [categories, setCategories] = useState([]);
  const userData = localStorage.getItem("user");
  const parsedUser = JSON.parse(userData);
  const id = parsedUser?._id;
  const navigate = useNavigate();

  // États pour la gestion des questions/réponses
  const [newResponses, setNewResponses] = useState({});
  const [editingResponseId, setEditingResponseId] = useState(null);
  const [editedResponse, setEditedResponse] = useState("");
  const [recruteurData, setRecruteurData] = useState(null);
  const [loadingComments, setLoadingComments] = useState(false);

  // États pour la recherche, filtrage et pagination
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortField, setSortField] = useState("dateFin");
  const [sortDirection, setSortDirection] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Fonction pour formater les dates
  const formatDate = (dateString) => {
    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString("fr-FR", options);
  };

  useEffect(() => {
    // Récupérer les données du recruteur
    const user = localStorage.getItem("user");
    if (user) {
      const parseUser = JSON.parse(user);
      setRecruteurData(parseUser);
    }

    getRecruteur();
    getCategories();
  }, []);

  const getRecruteur = async () => {
    try {
      const response = await API.GetRecruteur(id);
      setOffres(response.data.newRecruteur.offre);
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors du chargement des offres");
    }
  };

  const getCategories = async () => {
    try {
      const response = await API.getCategorie();
      setCategories(response.data.newCatégorie);
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors du chargement des catégories");
    }
  };

  const getCommentsForOffer = async (offreId) => {
    setLoadingComments(true);
    try {
      const commentsResponse = await API.getCommentairesByOffre(offreId);

      // Compléter les données des auteurs
      const commentsWithAuthors = await Promise.all(
        commentsResponse.map(async (comment) => {
          if (!comment.auteur || typeof comment.auteur === "string") {
            const userResponse = await API.getUserById(
              comment.auteur || comment.auteurId
            );
            return {
              ...comment,
              auteur: {
                _id: userResponse._id,
                nom: userResponse.nom,
                prenom: userResponse.prenom,
              },
            };
          }
          return comment;
        })
      );

      return commentsWithAuthors;
    } catch (error) {
      console.error("Erreur lors du chargement des commentaires:", error);
      toast.error("Erreur lors du chargement des questions");
      return [];
    } finally {
      setLoadingComments(false);
    }
  };

  const GetCandidateur = (id) => {
    navigate(`/HomeRecruteur/listeOffre/${id}`);
  };

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setSelectedOffre({ ...selectedOffre, [name]: value });
  };

  const updateOffre = async (e) => {
    e.preventDefault();
    try {
      await API.UpdateOffre(selectedOffre._id, selectedOffre);
      toast.success("Offre mise à jour avec succès!");
      setEditModal(false);
      getRecruteur();
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de la mise à jour de l'offre");
    }
  };

  const supprimOffre = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette offre ?")) {
      try {
        await API.SupprimeOffre(id);
        toast.success("Offre supprimée avec succès!");
        getRecruteur();
      } catch (error) {
        console.error(error);
        toast.error("Erreur lors de la suppression de l'offre");
      }
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "ouverte":
        return (
          <Badge bg="success" className="py-2 px-3">
            Active
          </Badge>
        );
      case "inactive":
        return (
          <Badge bg="secondary" className="py-2 px-3">
            Inactive
          </Badge>
        );
      case "pending":
        return (
          <Badge bg="warning" className="py-2 px-3">
            En attente
          </Badge>
        );
      case "expired":
        return (
          <Badge bg="danger" className="py-2 px-3">
            Expirée
          </Badge>
        );
      default:
        return (
          <Badge bg="info" className="py-2 px-3">
            {status}
          </Badge>
        );
    }
  };

  // Fonctions pour gérer les réponses
  const handleAddResponse = async (commentId) => {
    const responseText = newResponses[commentId];
    if (!responseText?.trim()) return;

    try {
      const response = await API.addReponse(commentId, {
        reponse: responseText,
        auteur: {
          _id: recruteurData._id,
          nom: recruteurData.nom,
          prenom: recruteurData.prenom,
          role: "recruteur",
        },
      });

      // Mettre à jour l'offre locale avec la nouvelle réponse
      setSelectedOffre((prev) => ({
        ...prev,
        commentaires: prev.commentaires.map((comment) =>
          comment._id === commentId ? response.updatedComment : comment
        ),
      }));

      // Réinitialiser le champ de réponse
      setNewResponses({
        ...newResponses,
        [commentId]: "",
      });

      toast.success("Réponse publiée avec succès!");
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de la publication de la réponse");
    }
  };

  const handleUpdateResponse = async (commentId, responseId) => {
    try {
      await API.updateReponse(responseId, {
        reponse: editedResponse,
      });

      // Mettre à jour l'offre locale
      setSelectedOffre((prev) => ({
        ...prev,
        commentaires: prev.commentaires.map((comment) => {
          if (comment._id === commentId) {
            return {
              ...comment,
              reponses: comment.reponses.map((res) =>
                res._id === responseId
                  ? { ...res, reponse: editedResponse }
                  : res
              ),
            };
          }
          return comment;
        }),
      }));

      setEditingResponseId(null);
      setEditedResponse("");
      toast.success("Réponse mise à jour avec succès!");
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de la mise à jour de la réponse");
    }
  };

  const handleDeleteResponse = async (commentId, responseId) => {
    try {
      await API.deleteReponse(responseId);

      // Mettre à jour l'offre locale
      setSelectedOffre((prev) => ({
        ...prev,
        commentaires: prev.commentaires.map((comment) => {
          if (comment._id === commentId) {
            return {
              ...comment,
              reponses: comment.reponses.filter(
                (res) => res._id !== responseId
              ),
            };
          }
          return comment;
        }),
      }));

      toast.success("Réponse supprimée avec succès!");
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de la suppression de la réponse");
    }
  };

  // Fonction pour trier les offres
  const sortOffres = (a, b) => {
    if (sortField === "dateFin") {
      const dateA = new Date(a.dateFin);
      const dateB = new Date(b.dateFin);
      return sortDirection === "asc" ? dateA - dateB : dateB - dateA;
    } else if (sortField === "salaire") {
      return sortDirection === "asc"
        ? a.salaire - b.salaire
        : b.salaire - a.salaire;
    } else if (sortField === "titre") {
      return sortDirection === "asc"
        ? a.titre.localeCompare(b.titre)
        : b.titre.localeCompare(a.titre);
    }
    return 0;
  };

  // Filtrer et trier les offres
  const filteredOffres = useMemo(() => {
    return offres
      .filter((offre) => {
        const matchesSearch =
          offre.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
          offre.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          offre.localisation.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
          statusFilter === "all" || offre.statut === statusFilter;

        const matchesCategory =
          categoryFilter === "all" ||
          (offre.catégorie && offre.catégorie._id === categoryFilter);

        return matchesSearch && matchesStatus && matchesCategory;
      })
      .sort(sortOffres);
  }, [
    offres,
    searchTerm,
    statusFilter,
    categoryFilter,
    sortField,
    sortDirection,
  ]);

  // Pagination
  const totalPages = Math.ceil(filteredOffres.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentOffres = filteredOffres.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  useEffect(() => {
    setCurrentPage(1); // Reset à la première page lorsque les filtres changent
  }, [searchTerm, statusFilter, categoryFilter]);

  // Lorsqu'on ouvre la modal de détails, charger les commentaires
  const openDetailModal = async (offre) => {
    setSelectedOffre(offre);
    setDetailModal(true);

    // Charger les commentaires si ce n'est pas déjà fait
    if (!offre.commentaires) {
      const comments = await getCommentsForOffer(offre._id);
      setSelectedOffre((prev) => ({ ...prev, commentaires: comments }));
    }
  };

  return (
    <div className="container-fluid py-4">
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Gestion des offres d'emploi</h2>
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate("/HomeRecruteur/nouvelle-offre")}
          className="d-flex align-items-center"
        >
          <BsPencil className="me-1" /> Publier une nouvelle offre
        </Button>
      </div>

      {/* Barre de recherche et filtres */}
      <Card className="mb-4 shadow-sm">
        <Card.Body>
          <Row>
            <Col md={6}>
              <InputGroup>
                <InputGroup.Text>
                  <BsSearch />
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Rechercher par titre, description ou localisation..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
            </Col>

            <Col md={3}>
              <Dropdown>
                <Dropdown.Toggle
                  variant="outline-secondary"
                  className="w-100 d-flex align-items-center"
                >
                  <BsFilter className="me-2" />
                  {statusFilter === "all"
                    ? "Tous statuts"
                    : `Statut: ${statusFilter}`}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => setStatusFilter("all")}>
                    Tous statuts
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => setStatusFilter("ouverte")}>
                    Active
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => setStatusFilter("inactive")}>
                    Inactive
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => setStatusFilter("pending")}>
                    En attente
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => setStatusFilter("expired")}>
                    Expirée
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Col>

            <Col md={3}>
              <Dropdown>
                <Dropdown.Toggle
                  variant="outline-secondary"
                  className="w-100 d-flex align-items-center"
                >
                  <BsFilter className="me-2" />
                  {categoryFilter === "all"
                    ? "Toutes catégories"
                    : "Catégorie sélectionnée"}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => setCategoryFilter("all")}>
                    Toutes catégories
                  </Dropdown.Item>
                  {categories.map((categorie) => (
                    <Dropdown.Item
                      key={categorie._id}
                      onClick={() => setCategoryFilter(categorie._id)}
                    >
                      {categorie.nom}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <Card className="shadow-sm">
        <Card.Body>
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>
                    <Button
                      variant="link"
                      className="p-0 text-dark fw-bold text-decoration-none"
                      onClick={() => handleSort("titre")}
                    >
                      Titre{" "}
                      {sortField === "titre" && (
                        <span>{sortDirection === "asc" ? "↑" : "↓"}</span>
                      )}
                    </Button>
                  </th>
                  <th className="text-center">Catégorie</th>
                  <th className="text-center">Localisation</th>
                  <th className="text-center">
                    <Button
                      variant="link"
                      className="p-0 text-dark fw-bold text-decoration-none"
                      onClick={() => handleSort("salaire")}
                    >
                      Salaire{" "}
                      {sortField === "salaire" && (
                        <span>{sortDirection === "asc" ? "↑" : "↓"}</span>
                      )}
                    </Button>
                  </th>
                  <th className="text-center">
                    <Button
                      variant="link"
                      className="p-0 text-dark fw-bold text-decoration-none"
                      onClick={() => handleSort("dateFin")}
                    >
                      Date Fin{" "}
                      {sortField === "dateFin" && (
                        <span>{sortDirection === "asc" ? "↑" : "↓"}</span>
                      )}
                    </Button>
                  </th>
                  <th className="text-center">Statut</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentOffres.map((offre) => (
                  <tr
                    key={offre._id}
                    className={
                      offre.statut === "expired" ? "table-secondary" : ""
                    }
                  >
                    <td>
                      <div className="fw-bold">{offre.titre}</div>
                      <div className="text-muted small">
                        {offre.description.substring(0, 50)}...
                      </div>
                    </td>
                    <td className="text-center">
                      <Badge bg="info" className="py-2 px-3">
                        {offre.catégorie?.nom || "Non spécifié"}
                      </Badge>
                    </td>
                    <td className="text-center">{offre.localisation}</td>
                    <td className="text-center fw-bold">{offre.salaire} Dt</td>
                    <td className="text-center">
                      <div className="d-flex flex-column align-items-center">
                        <div>
                          {new Date(offre.dateFin).toLocaleDateString()}
                        </div>
                        <div className="small text-muted">
                          {new Date(offre.dateFin) < new Date() ? (
                            <span className="text-danger">Expiré</span>
                          ) : (
                            <span className="text-success">En cours</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="text-center">
                      {getStatusBadge(offre.statut)}
                    </td>
                    <td className="text-center">
                      <div className="d-flex justify-content-center gap-2">
                        <Button
                          variant="outline-info"
                          size="sm"
                          onClick={() => openDetailModal(offre)}
                          title="Voir détails"
                        >
                          <BsInfoCircle />
                        </Button>
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => {
                            setSelectedOffre(offre);
                            setEditModal(true);
                          }}
                          title="Modifier"
                        >
                          <BsPencil />
                        </Button>
                        <Button
                          variant="outline-success"
                          size="sm"
                          onClick={() => GetCandidateur(offre._id)}
                          title="Voir candidatures"
                          disabled={offre.candidateur?.length === 0}
                        >
                          <BsPeople />
                          {offre.candidateur?.length > 0 && (
                            <span className="ms-1 badge bg-danger">
                              {offre.candidateur.length}
                            </span>
                          )}
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => supprimOffre(offre._id)}
                          title={
                            offre.candidateur?.length > 0
                              ? "Impossible de supprimer une offre avec des candidatures"
                              : "Supprimer l'offre"
                          }
                          disabled={offre.candidateur?.length > 0}
                          className={
                            offre.candidateur?.length > 0 ? "opacity-50" : ""
                          }
                        >
                          <BsTrash />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {offres.length === 0 ? (
            <div className="text-center py-5">
              <div className="display-5 mb-3">📭</div>
              <h4>Aucune offre publiée</h4>
              <p className="text-muted">
                Commencez par publier votre première offre d'emploi
              </p>
              <Button
                variant="primary"
                onClick={() => navigate("/HomeRecruteur/nouvelle-offre")}
              >
                Publier une offre
              </Button>
            </div>
          ) : filteredOffres.length === 0 ? (
            <div className="text-center py-5">
              <div className="display-5 mb-3">🔍</div>
              <h4>Aucune offre correspondante</h4>
              <p className="text-muted">
                Aucune offre ne correspond à vos critères de recherche et de
                filtrage
              </p>
              <Button
                variant="outline-primary"
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("all");
                  setCategoryFilter("all");
                }}
              >
                Réinitialiser les filtres
              </Button>
            </div>
          ) : null}
        </Card.Body>
      </Card>

      {/* Pagination */}
      {filteredOffres.length > itemsPerPage && (
        <div className="d-flex justify-content-between align-items-center mt-4">
          <div className="d-flex align-items-center">
            <span className="me-2">Offres par page:</span>
            <Form.Select
              style={{ width: "80px" }}
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </Form.Select>
          </div>

          <div className="d-flex align-items-center">
            <Button
              variant="outline-secondary"
              disabled={currentPage === 1}
              onClick={() => paginate(currentPage - 1)}
              className="me-2"
            >
              <BsChevronLeft />
            </Button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "primary" : "outline-secondary"}
                onClick={() => paginate(page)}
                className="mx-1"
              >
                {page}
              </Button>
            ))}

            <Button
              variant="outline-secondary"
              disabled={currentPage === totalPages}
              onClick={() => paginate(currentPage + 1)}
              className="ms-2"
            >
              <BsChevronRight />
            </Button>
          </div>

          <div className="text-muted">
            Affichage {indexOfFirstItem + 1} -{" "}
            {Math.min(indexOfLastItem, filteredOffres.length)}
            sur {filteredOffres.length} offres
          </div>
        </div>
      )}

      {/* Modal de détails */}
      {detailModal && selectedOffre && (
        <div
          className="modal d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header bg-light">
                <h3 className="modal-title">Détails de l'offre</h3>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setDetailModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h4 className="mb-0">{selectedOffre.titre}</h4>
                  <div>
                    {getStatusBadge(selectedOffre.statut)}
                    <Badge bg="info" className="ms-2 py-2 px-3">
                      {selectedOffre.catégorie?.nom || "Non spécifié"}
                    </Badge>
                  </div>
                </div>

                <Row className="mb-4">
                  <Col md={6}>
                    <div className="mb-3">
                      <h6 className="text-muted mb-2">Localisation</h6>
                      <div className="d-flex align-items-center">
                        <BsClock className="me-2" />
                        <span>{selectedOffre.localisation}</span>
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3">
                      <h6 className="text-muted mb-2">Salaire</h6>
                      <div className="fs-5 fw-bold">
                        {selectedOffre.salaire} Dt
                      </div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3">
                      <h6 className="text-muted mb-2">Date de publication</h6>
                      <div>{formatDate(selectedOffre.createdAt)}</div>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="mb-3">
                      <h6 className="text-muted mb-2">Date d'expiration</h6>
                      <div
                        className={
                          new Date(selectedOffre.dateFin) < new Date()
                            ? "text-danger fw-bold"
                            : ""
                        }
                      >
                        {formatDate(selectedOffre.dateFin)}
                      </div>
                    </div>
                  </Col>
                </Row>

                <div className="mb-4">
                  <h5 className="border-bottom pb-2">Description du poste</h5>
                  <p className="mt-3">{selectedOffre.description}</p>
                </div>

                <div className="mb-4">
                  <h5 className="border-bottom pb-2">
                    Exigences et compétences
                  </h5>
                  <ul className="mt-3">
                    {selectedOffre.exigences.split("\n").map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                {/* Section Questions & Réponses */}
                <div className="mt-5">
                  <h5 className="border-bottom pb-2 mb-4">
                    Questions & Réponses
                  </h5>

                  {loadingComments ? (
                    <div className="text-center py-4">
                      <div
                        className="spinner-border text-primary"
                        role="status"
                      >
                        <span className="visually-hidden">Chargement...</span>
                      </div>
                      <p>Chargement des questions...</p>
                    </div>
                  ) : selectedOffre.commentaires?.length > 0 ? (
                    selectedOffre.commentaires.map((comment) => (
                      <Card
                        key={comment._id}
                        className="mb-4 border-0 shadow-sm"
                      >
                        <Card.Body>
                          <div className="d-flex">
                            <div className="flex-shrink-0 me-3">
                              <div
                                className="avatar bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                                style={{ width: "40px", height: "40px" }}
                              >
                                <FaUser />
                              </div>
                            </div>
                            <div className="flex-grow-1">
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <strong className="text-primary">
                                  {comment.auteur?.prenom} {comment.auteur?.nom}
                                </strong>
                                <small className="text-muted">
                                  {formatDate(comment.createdAt)}
                                </small>
                              </div>
                              <p className="mb-3">{comment.commentaire}</p>

                              {/* Réponses */}
                              {comment.reponses?.length > 0 && (
                                <div className="mt-4 ms-3">
                                  {comment.reponses.map((reponse) => (
                                    <div
                                      key={reponse._id}
                                      className="mb-3 p-3 bg-light rounded"
                                    >
                                      <div className="d-flex justify-content-between align-items-center mb-2">
                                        <div className="d-flex align-items-center">
                                          <strong
                                            className={
                                              reponse.auteur.role ===
                                              "recruteur"
                                                ? "text-primary"
                                                : "text-success"
                                            }
                                          >
                                            {reponse.auteur?.prenom}{" "}
                                            {reponse.auteur?.nom}
                                            {reponse.auteur.role ===
                                              "recruteur" && (
                                              <Badge
                                                bg="primary"
                                                className="ms-2"
                                              >
                                                Recruteur
                                              </Badge>
                                            )}
                                          </strong>
                                        </div>
                                        <small className="text-muted">
                                          {formatDate(
                                            reponse.date || reponse.createdAt
                                          )}
                                        </small>
                                      </div>
                                      <div className="d-flex justify-content-between align-items-start">
                                        <p className="mb-0">
                                          {reponse.reponse}
                                        </p>
                                        {reponse.auteur._id ===
                                          recruteurData?._id && (
                                          <div className="d-flex gap-2">
                                            <Button
                                              variant="link"
                                              size="sm"
                                              className="text-primary p-0"
                                              onClick={() => {
                                                setEditingResponseId(
                                                  reponse._id
                                                );
                                                setEditedResponse(
                                                  reponse.reponse
                                                );
                                              }}
                                              title="Modifier la réponse"
                                            >
                                              <FaEdit />
                                            </Button>
                                            <Button
                                              variant="link"
                                              size="sm"
                                              className="text-danger p-0"
                                              onClick={() =>
                                                handleDeleteResponse(
                                                  comment._id,
                                                  reponse._id
                                                )
                                              }
                                              title="Supprimer la réponse"
                                            >
                                              <FaTrash />
                                            </Button>
                                          </div>
                                        )}
                                      </div>

                                      {/* Formulaire d'édition de réponse */}
                                      {editingResponseId === reponse._id && (
                                        <div className="mt-3">
                                          <Form.Control
                                            as="textarea"
                                            rows={3}
                                            value={editedResponse}
                                            onChange={(e) =>
                                              setEditedResponse(e.target.value)
                                            }
                                            className="mb-2"
                                          />
                                          <div className="d-flex gap-2 justify-content-end">
                                            <Button
                                              variant="success"
                                              size="sm"
                                              onClick={() =>
                                                handleUpdateResponse(
                                                  comment._id,
                                                  reponse._id
                                                )
                                              }
                                            >
                                              <FaCheck className="me-1" />{" "}
                                              Enregistrer
                                            </Button>
                                            <Button
                                              variant="secondary"
                                              size="sm"
                                              onClick={() =>
                                                setEditingResponseId(null)
                                              }
                                            >
                                              <FaTimes className="me-1" />{" "}
                                              Annuler
                                            </Button>
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* Formulaire de réponse */}
                              <div className="mt-3">
                                <div className="d-flex align-items-center mb-2">
                                  <div
                                    className="avatar bg-success text-white rounded-circle d-flex align-items-center justify-content-center me-2"
                                    style={{ width: "32px", height: "32px" }}
                                  >
                                    <FaUser />
                                  </div>
                                  <strong className="text-success">
                                    {recruteurData?.prenom} {recruteurData?.nom}
                                  </strong>
                                </div>
                                <Form.Control
                                  as="textarea"
                                  rows={3}
                                  placeholder="Écrire une réponse..."
                                  value={newResponses[comment._id] || ""}
                                  onChange={(e) =>
                                    setNewResponses({
                                      ...newResponses,
                                      [comment._id]: e.target.value,
                                    })
                                  }
                                  className="mb-2"
                                />
                                <div className="d-flex justify-content-end">
                                  <Button
                                    variant="primary"
                                    size="sm"
                                    onClick={() =>
                                      handleAddResponse(comment._id)
                                    }
                                    disabled={
                                      !newResponses[comment._id]?.trim()
                                    }
                                  >
                                    <FaReply className="me-1" /> Publier la
                                    réponse
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Card.Body>
                      </Card>
                    ))
                  ) : (
                    <div className="alert alert-info rounded">
                      <div className="d-flex align-items-center">
                        <BsInfoCircle className="me-2 fs-4" />
                        <span>
                          Aucune question n'a été posée pour cette offre.
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="d-flex justify-content-between align-items-center mt-4">
                  <div>
                    <Button
                      variant="success"
                      onClick={() => GetCandidateur(selectedOffre._id)}
                      disabled={selectedOffre.candidateur?.length === 0}
                    >
                      <BsPeople className="me-2" />
                      Voir les candidatures (
                      {selectedOffre.candidateur?.length || 0})
                    </Button>
                  </div>
                  <div>
                    <Button
                      variant="outline-primary"
                      onClick={() => {
                        setDetailModal(false);
                        setEditModal(true);
                      }}
                    >
                      <BsPencil className="me-2" />
                      Modifier l'offre
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal d'édition */}
      {editModal && selectedOffre && (
        <div
          className="modal d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h3 className="modal-title">Modifier l'offre</h3>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setEditModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={updateOffre}>
                  <Row>
                    <Col md={8}>
                      <div className="mb-3">
                        <label className="form-label fw-bold">
                          Titre de l'offre
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-lg"
                          name="titre"
                          value={selectedOffre.titre}
                          onChange={changeHandler}
                          required
                        />
                      </div>
                    </Col>
                    <Col md={4}>
                      <div className="mb-3">
                        <label className="form-label fw-bold">Catégorie</label>
                        <select
                          className="form-select form-select-lg"
                          name="catégorie"
                          value={selectedOffre.catégorie?._id}
                          onChange={changeHandler}
                          required
                        >
                          <option value="">Sélectionnez une catégorie</option>
                          {categories.map((categorie) => (
                            <option key={categorie._id} value={categorie._id}>
                              {categorie.nom}
                            </option>
                          ))}
                        </select>
                      </div>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6}>
                      <div className="mb-3">
                        <label className="form-label fw-bold">
                          Salaire (Dt)
                        </label>
                        <input
                          type="number"
                          className="form-control form-control-lg"
                          name="salaire"
                          value={selectedOffre.salaire}
                          onChange={changeHandler}
                          required
                        />
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-3">
                        <label className="form-label fw-bold">
                          Localisation
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-lg"
                          name="localisation"
                          value={selectedOffre.localisation}
                          onChange={changeHandler}
                          required
                        />
                      </div>
                    </Col>
                  </Row>

                  <div className="mb-3">
                    <label className="form-label fw-bold">
                      Date d'expiration
                    </label>
                    <input
                      type="date"
                      className="form-control form-control-lg"
                      name="dateFin"
                      value={
                        selectedOffre.dateFin
                          ? selectedOffre.dateFin.slice(0, 10)
                          : ""
                      }
                      onChange={changeHandler}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-bold">Statut</label>
                    <select
                      className="form-select form-select-lg"
                      name="statut"
                      value={selectedOffre.statut}
                      onChange={changeHandler}
                      required
                    >
                      <option value="ouverte">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="pending">En attente</option>
                      <option value="expired">Expirée</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-bold">
                      Description du poste
                    </label>
                    <textarea
                      className="form-control"
                      rows={4}
                      name="description"
                      value={selectedOffre.description}
                      onChange={changeHandler}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-bold">
                      Exigences et compétences
                    </label>
                    <textarea
                      className="form-control"
                      rows={4}
                      name="exigences"
                      value={selectedOffre.exigences}
                      onChange={changeHandler}
                      required
                    />
                    <div className="form-text">
                      Séparez chaque exigence par virgule
                    </div>
                  </div>

                  <div className="d-flex justify-content-end gap-2">
                    <Button
                      variant="secondary"
                      size="lg"
                      onClick={() => setEditModal(false)}
                    >
                      <BsX className="me-2" /> Annuler
                    </Button>
                    <Button variant="primary" type="submit" size="lg">
                      <BsCheck className="me-2" /> Enregistrer
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListeOffre;
