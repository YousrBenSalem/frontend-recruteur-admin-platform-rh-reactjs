import React, { useState, useEffect } from "react";
import {
  Button,
  Card,
  Modal,
  Badge,
  Spinner,
  Container,
  Alert,
  Form,
  Row,
  Col,
  ListGroup,
} from "react-bootstrap";
import {
  BsCalendarEvent,
  BsPerson,
  BsBriefcase,
  BsGeoAlt,
  BsLink45Deg,
  BsClock,
  BsFilter,
  BsSearch,
} from "react-icons/bs";
import { format, parseISO, isAfter, isBefore } from "date-fns";
import fr from "date-fns/locale/fr";
import API from "../../service/API";

function CalendrierEntretiens() {
  const [entretiens, setEntretiens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    resultat: "tous",
    type: "tous",
    dateDebut: "",
    dateFin: "",
  });

  const userData = localStorage.getItem("user");
  const parsedUser = userData ? JSON.parse(userData) : null;
  const id = parsedUser?._id;

  useEffect(() => {
    const fetchEntretiens = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!id) throw new Error("Utilisateur non identifié");

        const response = await API.GetRecruteur(id);

        if (!response?.data?.newRecruteur?.entretien) {
          throw new Error("Structure de réponse invalide");
        }

        setEntretiens(
          Array.isArray(response.data.newRecruteur.entretien)
            ? response.data.newRecruteur.entretien
            : []
        );
      } catch (err) {
        console.error("Erreur:", err);
        setError(err.message || "Erreur lors du chargement des entretiens");
      } finally {
        setLoading(false);
      }
    };

    fetchEntretiens();
  }, [id]);

  const formatDate = (dateString) => {
    if (!dateString) return "Non spécifié";
    try {
      return format(parseISO(dateString), "eeee d MMMM yyyy 'à' HH:mm", {
        locale: fr,
      });
    } catch {
      return "Date invalide";
    }
  };

  const filteredEntretiens = entretiens.filter((entretien) => {
    // Filtre par recherche
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const matchesCandidate = [
        entretien.candidate?.nom,
        entretien.candidate?.prenom,
      ]
        .join(" ")
        .toLowerCase()
        .includes(term);
      const matchesOffre = entretien.offre?.titre?.toLowerCase().includes(term);
      if (!matchesCandidate && !matchesOffre) return false;
    }

    // Filtre par résultat
    if (
      filters.resultat !== "tous" &&
      entretien.resultat !== filters.resultat
    ) {
      return false;
    }

    // Filtre par type
    if (filters.type !== "tous" && entretien.type !== filters.type) {
      return false;
    }

    // Filtre par date
    if (filters.dateDebut) {
      const dateDebut = new Date(filters.dateDebut);
      const entretienDate = new Date(entretien.dateDebut);
      if (isBefore(entretienDate, dateDebut)) return false;
    }

    if (filters.dateFin) {
      const dateFin = new Date(filters.dateFin);
      const entretienDate = new Date(entretien.dateDebut);
      if (isAfter(entretienDate, dateFin)) return false;
    }

    return true;
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Container fluid className="py-4 bg-gray-50 min-vh-100">
      <Card className="border-0 shadow-lg overflow-hidden">
        <Card.Header className="bg-white border-bottom-0 py-3">
          <h2 className="mb-0 text-2xl font-bold text-gray-800 flex items-center">
            <BsCalendarEvent className="mr-2 text-blue-600" />
            Liste des entretiens
          </h2>
        </Card.Header>

        <Card.Body>
          {/* Barre de recherche et filtres */}
          <div className="mb-4">
            <Row>
              <Col md={6} className="mb-3">
                <div className="input-group">
                  <span className="input-group-text">
                    <BsSearch />
                  </span>
                  <Form.Control
                    type="text"
                    placeholder="Rechercher par candidat ou offre..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </Col>
              <Col md={6} className="mb-3">
                <Button
                  variant="light"
                  className="w-100"
                  onClick={() =>
                    setFilters({
                      resultat: "tous",
                      type: "tous",
                      dateDebut: "",
                      dateFin: "",
                    })
                  }
                >
                  <BsFilter className="me-2" />
                  Réinitialiser les filtres
                </Button>
              </Col>
            </Row>

            <Row className="g-3">
              <Col md={3}>
                <Form.Select
                  name="resultat"
                  value={filters.resultat}
                  onChange={handleFilterChange}
                >
                  <option value="tous">Tous les résultats</option>
                  <option value="en_attente">En attente</option>
                  <option value="accepte">Accepté</option>
                  <option value="refuse">Refusé</option>
                  <option value="a_revoir">À revoir</option>
                </Form.Select>
              </Col>
              <Col md={3}>
                <Form.Select
                  name="type"
                  value={filters.type}
                  onChange={handleFilterChange}
                >
                  <option value="tous">Tous les types</option>
                  <option value="en_ligne">En ligne</option>
                  <option value="en_personne">En personne</option>
                </Form.Select>
              </Col>
              <Col md={3}>
                <Form.Control
                  type="date"
                  name="dateDebut"
                  value={filters.dateDebut}
                  onChange={handleFilterChange}
                  placeholder="À partir du"
                />
              </Col>
              <Col md={3}>
                <Form.Control
                  type="date"
                  name="dateFin"
                  value={filters.dateFin}
                  onChange={handleFilterChange}
                  placeholder="Jusqu'au"
                />
              </Col>
            </Row>
          </div>

          {/* Liste des entretiens */}
          {loading ? (
            <div className="d-flex justify-content-center align-items-center py-12">
              <Spinner animation="border" variant="primary" />
              <span className="ml-3 text-lg text-gray-600">
                Chargement des entretiens...
              </span>
            </div>
          ) : error ? (
            <Alert variant="danger" className="m-4">
              {error}
            </Alert>
          ) : filteredEntretiens.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Aucun entretien trouvé</p>
            </div>
          ) : (
            <ListGroup variant="flush">
              {filteredEntretiens.map((entretien) => (
                <ListGroup.Item
                  key={entretien._id}
                  action
                  onClick={() => setSelectedEvent(entretien)}
                  className="py-3"
                >
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h5 className="mb-1">
                        {entretien.candidate?.nom || "Candidat"}{" "}
                        {entretien.candidate?.prenom || ""}
                      </h5>
                      <p className="mb-1 text-muted">
                        <BsBriefcase className="me-1" />
                        {entretien.offre?.titre || "Offre non spécifiée"}
                      </p>
                      <small className="text-muted">
                        <BsClock className="me-1" />
                        {formatDate(entretien.dateDebut)}
                      </small>
                    </div>
                    <Badge
                      bg={
                        entretien.resultat === "accepte"
                          ? "success"
                          : entretien.resultat === "refuse"
                          ? "danger"
                          : entretien.resultat === "a_revoir"
                          ? "warning"
                          : "info"
                      }
                    >
                      {entretien.resultat === "accepte"
                        ? "Accepté"
                        : entretien.resultat === "refuse"
                        ? "Refusé"
                        : entretien.resultat === "a_revoir"
                        ? "À revoir"
                        : "En attente"}
                    </Badge>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Card.Body>
      </Card>

      {/* Modal de détail */}
      <Modal
        show={!!selectedEvent}
        onHide={() => setSelectedEvent(null)}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <BsCalendarEvent className="mr-2 text-blue-600" />
            Détails de l'entretien
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedEvent && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-xl">
                    {selectedEvent.candidate?.nom || "Candidat"}{" "}
                    {selectedEvent.candidate?.prenom || ""}
                  </h4>
                  <p className="text-gray-500 flex items-center">
                    <BsBriefcase className="mr-1" />
                    {selectedEvent.offre?.titre || "Non spécifié"}
                  </p>
                </div>
                <Badge
                  bg={
                    selectedEvent.resultat === "accepte"
                      ? "success"
                      : selectedEvent.resultat === "refuse"
                      ? "danger"
                      : selectedEvent.resultat === "a_revoir"
                      ? "warning"
                      : "info"
                  }
                >
                  {selectedEvent.resultat === "accepte"
                    ? "Accepté"
                    : selectedEvent.resultat === "refuse"
                    ? "Refusé"
                    : selectedEvent.resultat === "a_revoir"
                    ? "À revoir"
                    : "En attente"}
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h6 className="font-semibold text-gray-700 mb-2 flex items-center">
                    <BsClock className="mr-2" /> Horaires
                  </h6>
                  <div>
                    {formatDate(selectedEvent.dateDebut)}
                    {selectedEvent.dateFin && (
                      <span className="font-medium">
                        {" "}
                        - {format(new Date(selectedEvent.dateFin), "HH:mm")}
                      </span>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h6 className="font-semibold text-gray-700 mb-2 flex items-center">
                    {selectedEvent.type === "en_ligne" ? (
                      <BsLink45Deg className="mr-2" />
                    ) : (
                      <BsGeoAlt className="mr-2" />
                    )}
                    {selectedEvent.type === "en_ligne"
                      ? "Visio-conférence"
                      : "Lieu"}
                  </h6>
                  {selectedEvent.type === "en_ligne" ? (
                    <a
                      href={selectedEvent.details?.meetingLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {selectedEvent.details?.meetingLink || "Non spécifié"}
                    </a>
                  ) : (
                    <div>{selectedEvent.details?.lieu || "Non spécifié"}</div>
                  )}
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h6 className="font-semibold text-gray-700 mb-2">Notes</h6>
                <div className="p-3 bg-white rounded border border-gray-200">
                  {selectedEvent.details?.notes ||
                    "Aucune note ajoutée pour cet entretien"}
                </div>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedEvent(null)}>
            Fermer
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default CalendrierEntretiens;
