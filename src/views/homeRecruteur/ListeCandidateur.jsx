import React, { useState, useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import API from "../../service/API";
import {
  BsDownload,
  BsEye,
  BsArrowLeft,
  BsCalendar,
  BsLink45Deg,
  BsPinMap,
  BsRobot,
  BsEnvelope,
  BsTelephone,
  BsPerson,
  BsBriefcase,
  BsSearch,
  BsFilter,
  BsChevronLeft,
  BsChevronRight,
} from "react-icons/bs";
import {
  Button,
  Spinner,
  Alert,
  Badge,
  Modal,
  Form,
  Table,
  Card,
  Row,
  Col,
  InputGroup,
  Dropdown,
  Pagination,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const InterviewModal = ({ show, handleClose, candidate, offreId }) => {
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [lieu, setLieu] = useState("");
  const [meetingLink, setMeetingLink] = useState("");
  const [resultat, setResultat] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [interviewType, setInterviewType] = useState("presentiel");
  const [formErrors, setFormErrors] = useState({});

  const validateForm = () => {
    const errors = {};
    if (interviewType === "presentiel" && !lieu) {
      errors.lieu = "Le lieu est requis";
    }
    if (interviewType === "en_ligne" && !meetingLink) {
      errors.meetingLink = "Le lien de réunion est requis";
    }
    if (!resultat) errors.resultat = "Le résultat est requis";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const recruteurId = user?.newlogin?.user?._id || user?._id;

      if (!recruteurId) {
        throw new Error("Recruteur non identifié");
      }

      const interviewData = {
        candidate: candidate._id,
        offre: offreId,
        recruteur: recruteurId,
        dateDebut,
        dateFin,
        type: interviewType,
        resultat,
        details:
          interviewType === "presentiel"
            ? { lieu, notes }
            : { meetingLink, notes },
      };

      await API.createEntretien(interviewData);

      setLoading(false);
      handleClose();
      setDateDebut("");
      setDateFin("");
      setLieu("");
      setMeetingLink("");
      setResultat("");
      setNotes("");
      setFormErrors({});

      toast.success("Entretien planifié avec succès!", {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (error) {
      console.error("Erreur:", error);
      setLoading(false);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Erreur lors de la planification",
        {
          position: "top-right",
          autoClose: 5000,
        }
      );
    }
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title>
          <BsCalendar className="me-2" />
          Planifier un entretien avec {candidate?.nom} {candidate?.prenom}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Type d'entretien</Form.Label>
            <div className="d-flex gap-3">
              <Button
                variant={
                  interviewType === "presentiel" ? "primary" : "outline-primary"
                }
                onClick={() => setInterviewType("presentiel")}
                className="d-flex align-items-center"
              >
                <BsPinMap className="me-2" />
                Présentiel
              </Button>
              <Button
                variant={
                  interviewType === "en_ligne" ? "primary" : "outline-primary"
                }
                onClick={() => setInterviewType("en_ligne")}
                className="d-flex align-items-center"
              >
                <BsLink45Deg className="me-2" />
                En ligne
              </Button>
            </div>
          </Form.Group>

          <div className="row">
            <div className="col-md-6">
              <Form.Group className="mb-3">
                <Form.Label>
                  Date début <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="datetime-local"
                  value={dateDebut}
                  onChange={(e) => setDateDebut(e.target.value)}
                  min={new Date().toISOString().slice(0, 16)}
                  isInvalid={!!formErrors.dateDebut}
                />
              </Form.Group>
            </div>
            <div className="col-md-6">
              <Form.Group className="mb-3">
                <Form.Label>
                  Date fin <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="datetime-local"
                  value={dateFin}
                  onChange={(e) => setDateFin(e.target.value)}
                  min={dateDebut || new Date().toISOString().slice(0, 16)}
                  isInvalid={!!formErrors.dateFin}
                />
              </Form.Group>
            </div>
          </div>

          <Form.Group className="mb-3">
            <Form.Label>
              Résultat <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              as="select"
              value={resultat}
              onChange={(e) => setResultat(e.target.value)}
              isInvalid={!!formErrors.resultat}
            >
              <option value="">Sélectionner un résultat</option>
              <option value="en_attente">En attente</option>
              <option value="accepte">Accepté</option>
              <option value="refuse">Refusé</option>
              <option value="a_revoir">À revoir</option>
            </Form.Control>
            {formErrors.resultat && (
              <div className="text-danger small mt-1">
                {formErrors.resultat}
              </div>
            )}
          </Form.Group>

          {interviewType === "presentiel" ? (
            <Form.Group className="mb-3">
              <Form.Label>
                Lieu <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                type="text"
                value={lieu}
                onChange={(e) => setLieu(e.target.value)}
                placeholder="Adresse complète du lieu de l'entretien"
                isInvalid={!!formErrors.lieu}
              />
              {formErrors.lieu && (
                <div className="text-danger small mt-1">{formErrors.lieu}</div>
              )}
            </Form.Group>
          ) : (
            <Form.Group className="mb-3">
              <Form.Label>
                Lien de réunion <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                type="url"
                value={meetingLink}
                onChange={(e) => setMeetingLink(e.target.value)}
                placeholder="https://zoom.us/j/123456789"
                isInvalid={!!formErrors.meetingLink}
              />
              {formErrors.meetingLink && (
                <div className="text-danger small mt-1">
                  {formErrors.meetingLink}
                </div>
              )}
            </Form.Group>
          )}

          <Form.Group className="mb-3">
            <Form.Label>Notes supplémentaires</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Informations à communiquer au candidat..."
            />
          </Form.Group>

          <div className="d-flex justify-content-end gap-2">
            <Button variant="outline-secondary" onClick={handleClose}>
              Annuler
            </Button>
            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Spinner
                    as="span"
                    size="sm"
                    animation="border"
                    role="status"
                    aria-hidden="true"
                  />
                  <span className="ms-2">Enregistrement...</span>
                </>
              ) : (
                "Planifier l'entretien"
              )}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

const MotivationLetterModal = ({
  show,
  handleClose,
  candidateName,
  content,
}) => {
  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton className="bg-light">
        <Modal.Title>
          <BsEnvelope className="me-2" />
          Lettre de motivation - {candidateName}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body
        style={{
          backgroundColor: "#f8f9fa",
          padding: "20px",
          fontFamily: "Georgia, serif",
          lineHeight: "1.8",
          fontSize: "1.1rem",
        }}
      >
        <div
          className="p-4 border rounded bg-white"
          style={{
            whiteSpace: "pre-wrap",
            boxShadow: "0 0 10px rgba(0,0,0,0.05)",
            borderLeft: "4px solid #0d6efd",
          }}
        >
          {content || (
            <p className="text-muted fst-italic">
              Aucune lettre de motivation fournie
            </p>
          )}
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Fermer
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

const IaCandidatureModal = ({ show, handleClose, iaResults, loading }) => {
  const [selectedMotivation, setSelectedMotivation] = useState(null);

  return (
    <Modal show={show} onHide={handleClose} size="xl">
      <Modal.Header closeButton className="bg-info text-white">
        <Modal.Title>
          <BsRobot className="me-2" />
          Candidatures recommandées par l'IA
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {loading ? (
          <div className="d-flex justify-content-center align-items-center py-5">
            <Spinner animation="border" variant="info" />
            <span className="ms-3">Analyse des candidatures en cours...</span>
          </div>
        ) : iaResults && iaResults.length > 0 ? (
          <div className="table-responsive">
            <Table striped bordered hover className="rounded">
              <thead className="table-light">
                <tr>
                  <th>Nom</th>
                  <th>Email</th>
                  <th>Téléphone</th>
                  <th>Score</th>
                  <th>Lettre de motivation</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {iaResults.map((result, index) => (
                  <tr key={index}>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="bg-light rounded-circle p-2 me-2">
                          <BsPerson size={20} />
                        </div>
                        <div>
                          <div className="fw-bold">
                            {result.candidate?.nom}{" "}
                            {result.candidate?.prenom || "Candidat inconnu"}
                          </div>
                          <div className="text-muted small">
                            {result.candidate?.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>{result.candidate?.email}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        <BsTelephone className="me-2 text-muted" />
                        {result.candidate?.telephone || "-"}
                      </div>
                    </td>
                    <td>
                      <Badge
                        bg={
                          result.score > 1.5
                            ? "success"
                            : result.score > 1
                            ? "warning"
                            : "danger"
                        }
                        className="fs-6 py-2 px-3"
                      >
                        {result.score.toFixed(2)}
                      </Badge>
                    </td>
                    <td>
                      {result?.lettreDeMotivation ? (
                        <Button
                          variant="outline-info"
                          size="sm"
                          onClick={() =>
                            setSelectedMotivation({
                              candidate: `${result.candidate?.nom} ${result.candidate?.prenom}`,
                              text: result?.lettreDeMotivation,
                            })
                          }
                          className="d-flex align-items-center gap-1"
                        >
                          <BsEye /> Voir
                        </Button>
                      ) : (
                        <span className="text-muted">Non fournie</span>
                      )}
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() =>
                            window.open(
                              `http://localhost:3000/file/${result.cv_nom}`,
                              "_blank"
                            )
                          }
                          className="d-flex align-items-center"
                        >
                          <BsDownload />
                        </Button>
                        <Link
                          to={`/HomeRecruteur/candidates/${result.candidate?._id}`}
                          className="btn btn-sm btn-outline-secondary d-flex align-items-center"
                        >
                          <BsEye />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        ) : (
          <div className="text-center py-5">
            <div className="display-3 mb-3">🤖</div>
            <h4>Aucune candidature correspondante trouvée</h4>
            <p className="text-muted">
              L'IA n'a pas trouvé de candidats correspondant aux critères de
              cette offre
            </p>
          </div>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={handleClose}>
          Fermer
        </Button>
      </Modal.Footer>

      <MotivationLetterModal
        show={!!selectedMotivation}
        handleClose={() => setSelectedMotivation(null)}
        candidateName={selectedMotivation?.candidate}
        content={selectedMotivation?.text}
      />
    </Modal>
  );
};

function ListeCandidats() {
  const { offreId } = useParams();
  const [candidatures, setCandidatures] = useState([]);
  const [offreDetails, setOffreDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showInterviewModal, setShowInterviewModal] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [showMotivationModal, setShowMotivationModal] = useState(false);
  const [selectedMotivation, setSelectedMotivation] = useState("");
  const [iaResults, setIaResults] = useState([]);
  const [iaLoading, setIaLoading] = useState(false);
  const [showIaModal, setShowIaModal] = useState(false);

  // États pour recherche, filtrage et pagination
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortField, setSortField] = useState("date");
  const [sortDirection, setSortDirection] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await API.GetOffre(offreId);
        setOffreDetails(response.data.newoffre);

        // Ajouter la date de candidature à chaque candidature
        const candidaturesWithDate =
          response.data.newoffre.candidateur?.map((c) => ({
            ...c,
            dateCandidature: c.dateCandidature || new Date().toISOString(),
          })) || [];

        setCandidatures(candidaturesWithDate);
        setError(null);
      } catch (err) {
        console.error("Erreur:", err);
        setError("Erreur lors du chargement des données");
        toast.error("Erreur lors du chargement des candidatures", {
          position: "top-right",
          autoClose: 5000,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [offreId]);

  // Filtrer et trier les candidatures
  const filteredCandidatures = useMemo(() => {
    return candidatures
      .filter((candidature) => {
        const candidate = candidature.candidate || {};
        const matchesSearch =
          candidate.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          candidate.prenom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          candidate.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          candidate.telephone?.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesSearch;
      })
      .sort((a, b) => {
        if (sortField === "date") {
          const dateA = new Date(a.dateCandidature);
          const dateB = new Date(b.dateCandidature);
          return sortDirection === "asc" ? dateA - dateB : dateB - dateA;
        } else if (sortField === "name") {
          const nameA = `${a.candidate?.nom || ""} ${
            a.candidate?.prenom || ""
          }`;
          const nameB = `${b.candidate?.nom || ""} ${
            b.candidate?.prenom || ""
          }`;
          return sortDirection === "asc"
            ? nameA.localeCompare(nameB)
            : nameB.localeCompare(nameA);
        }
        return 0;
      });
  }, [candidatures, searchTerm, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(filteredCandidatures.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCandidatures = filteredCandidatures.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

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
  }, [searchTerm, statusFilter]);

  const downloadCV = (cvPath) => {
    if (cvPath) {
      window.open(`http://localhost:3000/file/${cvPath}`, "_blank");
    } else {
      toast.warning("Aucun CV disponible pour ce candidat", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const handleScheduleInterview = (candidate) => {
    setSelectedCandidate(candidate);
    setShowInterviewModal(true);
  };

  const handleIaCandidature = async () => {
    try {
      setIaLoading(true);
      setIaResults([]);
      setShowIaModal(true);

      const user = JSON.parse(localStorage.getItem("user"));
      const recruteurId = user?.newlogin?.user?._id || user?._id;

      if (!recruteurId) {
        throw new Error("Recruteur non identifié");
      }

      const response = await axios.get(
        `http://127.0.0.1:5000/match_score/${recruteurId}/${offreId}`
      );

      if (response.data.status === 200 && response.data.data) {
        const enrichedResults = await Promise.all(
          response.data.data.map(async (result) => {
            try {
              const candidatureResponse = await API.getCondidatureByID(
                result.cv_id
              );
              const candidature = candidatureResponse.data;
              return {
                ...result,
                candidate: candidature.newCandidateur.candidate,
                cv_path: candidature.cv,
                lettreDeMotivation:
                  candidature.newCandidateur.lettreDeMotivation,
              };
            } catch (error) {
              console.error(
                "Erreur lors de la récupération de la candidature:",
                error
              );
              return result;
            }
          })
        );

        setIaResults(enrichedResults);
        toast.success("Analyse IA terminée avec succès!", {
          position: "top-right",
          autoClose: 3000,
        });
      } else {
        throw new Error(response.data.message || "Erreur inconnue de l'API IA");
      }
    } catch (error) {
      console.error("Erreur API IA:", error);
      toast.error("Erreur lors de l'analyse IA: " + error.message, {
        position: "top-right",
        autoClose: 5000,
      });
    } finally {
      setIaLoading(false);
    }
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "50vh" }}
      >
        <Spinner animation="border" variant="primary" />
        <span className="ms-3">Chargement des candidatures...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-4">
        <Alert variant="danger">{error}</Alert>
        <Link to="/HomeRecruteur/listeOffre" className="btn btn-primary mt-3">
          <BsArrowLeft /> Retour aux offres
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1">
            <BsBriefcase className="me-2 text-primary" />
            {offreDetails?.titre || "Offre inconnue"}
          </h2>
          <div className="d-flex align-items-center gap-3">
            <div className="text-muted">
              <BsPinMap className="me-1" />
              {offreDetails?.localisation || "Non spécifiée"}
            </div>
            {candidatures.length > 0 && (
              <Badge bg="primary" className="py-2 px-3">
                {candidatures.length} candidat(s)
              </Badge>
            )}
          </div>
        </div>
        <div>
          <Button
            variant="info"
            onClick={handleIaCandidature}
            className="me-2"
            disabled={iaLoading}
          >
            <BsRobot className="me-2" />
            {iaLoading ? "Analyse en cours..." : "Candidatures par IA"}
          </Button>
          <Link
            to="/HomeRecruteur/listeOffre"
            className="btn btn-outline-primary"
          >
            <BsArrowLeft /> Retour aux offres
          </Link>
        </div>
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
                  placeholder="Rechercher par nom, email ou téléphone..."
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
                  Trier par: {sortField === "date" ? "Date" : "Nom"}
                  {sortDirection === "asc" ? " ↑" : " ↓"}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => handleSort("date")}>
                    Date{" "}
                    {sortField === "date" &&
                      (sortDirection === "asc" ? "↑" : "↓")}
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => handleSort("name")}>
                    Nom{" "}
                    {sortField === "name" &&
                      (sortDirection === "asc" ? "↑" : "↓")}
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Col>

            <Col md={3}>
              <Form.Select
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
              >
                <option value={5}>5 candidats/page</option>
                <option value={10}>10 candidats/page</option>
                <option value={20}>20 candidats/page</option>
                <option value={50}>50 candidats/page</option>
              </Form.Select>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {candidatures.length === 0 ? (
        <Card className="text-center p-5 border-0 shadow-sm">
          <Card.Body>
            <div className="display-2 mb-3">📭</div>
            <h4>Aucun candidat n'a postulé à cette offre</h4>
            <p className="text-muted">
              Cette offre n'a pas encore reçu de candidature.
            </p>
            <Link
              to="/HomeRecruteur/listeOffre"
              className="btn btn-primary mt-3"
            >
              Voir toutes les offres
            </Link>
          </Card.Body>
        </Card>
      ) : (
        <>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="table-responsive">
                <Table hover className="align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>
                        <Button
                          variant="link"
                          className="p-0 text-dark fw-bold text-decoration-none"
                          onClick={() => handleSort("name")}
                        >
                          Nom{" "}
                          {sortField === "name" && (
                            <span>{sortDirection === "asc" ? "↑" : "↓"}</span>
                          )}
                        </Button>
                      </th>
                      <th>Email</th>
                      <th>Téléphone</th>
                      <th className="text-center">CV</th>
                      <th className="text-center">Lettre de motivation</th>
                      <th className="text-center">Actions</th>
                      <th className="text-center">Entretien</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentCandidatures.map((candidature) => (
                      <tr key={candidature._id}>
                        <td>
                          <div className="d-flex align-items-center">
                            {candidature.candidate?.image ? (
                              <img
                                src={`http://localhost:3000/file/${candidature.candidate.image}`}
                                alt="Profile"
                                className="rounded-circle me-2"
                                style={{
                                  width: "40px",
                                  height: "40px",
                                  objectFit: "cover",
                                }}
                              />
                            ) : (
                              <div className="bg-light rounded-circle p-2 me-2">
                                <BsPerson size={18} />
                              </div>
                            )}

                            <div>
                              <div className="fw-bold">
                                {candidature.candidate?.nom}{" "}
                                {candidature.candidate?.prenom}
                              </div>
                              <div className="text-muted small">
                                Postulé le{" "}
                                {new Date(
                                  candidature.dateCandidature
                                ).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>{candidature.candidate?.email}</td>
                        <td>
                          <div className="d-flex align-items-center">
                            <BsTelephone className="me-2 text-muted" />
                            {candidature.candidate?.telephone || "-"}
                          </div>
                        </td>
                        <td className="text-center">
                          {candidature.cv ? (
                            <Button
                              variant="outline-primary"
                              size="sm"
                              onClick={() => downloadCV(candidature.cv)}
                              className="d-flex align-items-center gap-1"
                            >
                              <BsDownload /> Télécharger
                            </Button>
                          ) : (
                            <span className="text-muted">Non fourni</span>
                          )}
                        </td>
                        <td className="text-center">
                          {candidature.lettreDeMotivation ? (
                            <Button
                              variant="outline-info"
                              size="sm"
                              onClick={() => {
                                setSelectedMotivation(
                                  candidature.lettreDeMotivation
                                );
                                setShowMotivationModal(true);
                              }}
                              className="d-flex align-items-center gap-1"
                            >
                              <BsEye /> Lire
                            </Button>
                          ) : (
                            <span className="text-muted">Non fournie</span>
                          )}
                        </td>
                        <td className="text-center">
                          <Link
                            to={`/HomeRecruteur/candidates/${candidature.candidate?._id}`}
                            className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1"
                          >
                            <BsEye /> Profil
                          </Link>
                        </td>
                        <td className="text-center">
                          <Button
                            variant="outline-success"
                            size="sm"
                            onClick={() =>
                              handleScheduleInterview(candidature.candidate)
                            }
                            className="d-flex align-items-center gap-1"
                          >
                            <BsCalendar /> Planifier
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>

          {/* Pagination */}
          {filteredCandidatures.length > itemsPerPage && (
            <div className="d-flex justify-content-between align-items-center mt-4">
              <div className="text-muted">
                Affichage {indexOfFirstItem + 1} -{" "}
                {Math.min(indexOfLastItem, filteredCandidatures.length)}
                sur {filteredCandidatures.length} candidatures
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

                <div className="d-flex">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (page) => (
                      <Button
                        key={page}
                        variant={
                          currentPage === page ? "primary" : "outline-secondary"
                        }
                        onClick={() => paginate(page)}
                        className="mx-1"
                      >
                        {page}
                      </Button>
                    )
                  )}
                </div>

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
                Page {currentPage} sur {totalPages}
              </div>
            </div>
          )}
        </>
      )}

      <IaCandidatureModal
        show={showIaModal}
        handleClose={() => setShowIaModal(false)}
        iaResults={iaResults}
        loading={iaLoading}
      />

      <InterviewModal
        show={showInterviewModal}
        handleClose={() => setShowInterviewModal(false)}
        candidate={selectedCandidate}
        offreId={offreId}
      />

      <MotivationLetterModal
        show={showMotivationModal}
        handleClose={() => setShowMotivationModal(false)}
        candidateName={
          selectedCandidate
            ? `${selectedCandidate.nom} ${selectedCandidate.prenom}`
            : "Candidat"
        }
        content={selectedMotivation}
      />
    </div>
  );
}

export default ListeCandidats;
