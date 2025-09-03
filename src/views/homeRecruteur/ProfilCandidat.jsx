import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../../service/API";
import {
  BsArrowLeft,
  BsEnvelope,
  BsTelephone,
  BsGeoAlt,
  BsCalendar,
  BsBriefcase,
  BsMortarboard,
  BsAward,
  BsTools,
  BsFileEarmarkText,
  BsPerson,
} from "react-icons/bs";
import {
  Button,
  Spinner,
  Alert,
  Card,
  Tab,
  Tabs,
  Badge,
  Container,
  Row,
  Col,
} from "react-bootstrap";

function ProfilCandidat() {
  const { candidateId } = useParams();
  const [candidat, setCandidat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("profil");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await API.GetCandidate(candidateId);
        setCandidat(response.data.newCandidate);
        setError(null);
      } catch (err) {
        console.error("Erreur:", err);
        setError("Erreur lors du chargement des données du candidat");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [candidateId]);

  const renderCompetenceBadges = () => {
    return candidat?.compétence?.map((competence, index) => (
      <Badge
        key={index}
        bg="light"
        text="dark"
        className="me-2 mb-2 p-2 border"
      >
        {competence.nomCompetence} ({competence.niveau})
      </Badge>
    ));
  };

  const renderFormations = () => {
    return candidat?.formation?.map((formation, index) => (
      <Card key={index} className="mb-3 border-0 shadow-sm">
        <Card.Body>
          <div className="d-flex">
            <div className="bg-primary bg-opacity-10 p-3 rounded-circle me-3">
              <BsMortarboard size={24} className="text-primary" />
            </div>
            <div>
              <h5 className="mb-1">{formation.nomFormation}</h5>
              <p className="mb-1 text-muted">{formation.organisme}</p>
              <div className="d-flex align-items-center text-muted small mb-2">
                <BsCalendar className="me-1" />
                Obtenu le{" "}
                {new Date(formation.dateObtention).toLocaleDateString()}
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
    ));
  };

  const renderExperiences = () => {
    return candidat?.expérience?.map((experience, index) => (
      <Card key={index} className="mb-3 border-0 shadow-sm">
        <Card.Body>
          <div className="d-flex">
            <div className="bg-info bg-opacity-10 p-3 rounded-circle me-3">
              <BsBriefcase size={24} className="text-info" />
            </div>
            <div>
              <h5 className="mb-1">{experience.nomExperience}</h5>
              <p className="mb-1 text-muted">{experience.entreprise}</p>
              <div className="d-flex align-items-center text-muted small mb-2">
                <BsCalendar className="me-1" />
                {new Date(experience.dateDebut).toLocaleDateString()} -{" "}
                {experience.dateFin
                  ? new Date(experience.dateFin).toLocaleDateString()
                  : "Présent"}
              </div>
              <p className="mb-0">{experience.description}</p>
            </div>
          </div>
        </Card.Body>
      </Card>
    ));
  };

  const renderCertifications = () => {
    return candidat?.certification?.map((certification, index) => (
      <Card key={index} className="mb-3 border-0 shadow-sm">
        <Card.Body>
          <div className="d-flex">
            <div className="bg-warning bg-opacity-10 p-3 rounded-circle me-3">
              <BsAward size={24} className="text-warning" />
            </div>
            <div>
              <h5 className="mb-1">{certification.nomCertification}</h5>
              <p className="mb-1 text-muted">{certification.organisme}</p>
              <div className="d-flex align-items-center text-muted small mb-2">
                <BsCalendar className="me-1" />
                Obtenue le{" "}
                {new Date(certification.dateObtention).toLocaleDateString()}
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
    ));
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "70vh" }}
      >
        <Spinner animation="border" variant="primary" />
        <span className="ms-3">Chargement du profil...</span>
      </div>
    );
  }

  if (error) {
    return (
      <Container className="py-4">
        <Alert variant="danger" className="shadow-sm">
          <div className="d-flex justify-content-between align-items-center">
            <div>{error}</div>
            <Link
              to="/HomeRecruteur/listeOffre"
              className="btn btn-outline-primary"
            >
              <BsArrowLeft className="me-1" /> Retour aux offres
            </Link>
          </div>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="mb-0">
            {candidat?.prenom} {candidat?.nom}
          </h1>
          <p className="text-muted mb-0">Candidat</p>
        </div>
        <Link
          to="/HomeRecruteur/listeOffre"
          className="btn btn-outline-primary"
        >
          <BsArrowLeft className="me-1" /> Retour aux offres
        </Link>
      </div>

      <Row>
        <Col lg={4} className="mb-4">
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="p-4">
              <div className="text-center mb-4">
                <div className="bg-light rounded-circle p-3 d-inline-block mb-3">
                  {candidat?.image ? (
                    <img
                      src={`http://localhost:3000/file/${candidat.image}`}
                      alt="Profile"
                      className="rounded-circle me-2"
                      style={{
                        width: "120px",
                        height: "120px",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <div className="bg-primary bg-opacity-10 rounded-circle p-4">
                      <BsPerson size={40} className="text-primary" />
                    </div>
                  )}
                </div>
                <h4 className="mb-0">
                  {candidat?.prenom} {candidat?.nom}
                </h4>
                <p className="text-muted">Candidat</p>
              </div>

              <div className="mb-4">
                <h5 className="border-bottom pb-2 mb-3">
                  Informations personnelles
                </h5>
                <ul className="list-unstyled">
                  <li className="mb-3 d-flex align-items-center">
                    <BsEnvelope className="text-primary me-3" size={20} />
                    <div>
                      <small className="text-muted">Email</small>
                      <div>{candidat?.email}</div>
                    </div>
                  </li>
                  <li className="mb-3 d-flex align-items-center">
                    <BsTelephone className="text-primary me-3" size={20} />
                    <div>
                      <small className="text-muted">Téléphone</small>
                      <div>{candidat?.telephone || "Non fourni"}</div>
                    </div>
                  </li>
                  <li className="mb-3 d-flex align-items-center">
                    <BsGeoAlt className="text-primary me-3" size={20} />
                    <div>
                      <small className="text-muted">Localisation</small>
                      <div>{candidat?.adresse || "Non spécifiée"}</div>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mb-4">
                <h5 className="border-bottom pb-2 mb-3">Compétences</h5>
                <div className="d-flex flex-wrap">
                  {candidat?.compétence?.length > 0 ? (
                    renderCompetenceBadges()
                  ) : (
                    <p className="text-muted">Aucune compétence renseignée</p>
                  )}
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={8}>
          <Tabs
            activeKey={activeTab}
            onSelect={(k) => setActiveTab(k)}
            className="mb-3 border-0"
            id="candidate-tabs"
          >
            <Tab eventKey="profil" title="Profil">
              <Card className="border-0 shadow-sm">
                <Card.Body>
                  <h4 className="mb-4">À propos</h4>
                  <p className="lead">
                    {candidat?.portfolio ||
                      "Ce candidat n'a pas encore rédigé de description de profil."}
                  </p>

                  <div className="mt-5">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h4>Expériences professionnelles</h4>
                      <span className="badge bg-primary">
                        {candidat?.expérience?.length || 0}
                      </span>
                    </div>

                    {candidat?.expérience?.length > 0 ? (
                      renderExperiences()
                    ) : (
                      <Card className="border-0 bg-light">
                        <Card.Body className="text-center py-4">
                          <BsBriefcase size={32} className="text-muted mb-3" />
                          <h5>Aucune expérience renseignée</h5>
                          <p className="text-muted mb-0">
                            Ce candidat n'a pas encore ajouté d'expérience
                            professionnelle.
                          </p>
                        </Card.Body>
                      </Card>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Tab>

            <Tab eventKey="formations" title="Formations">
              <Card className="border-0 shadow-sm">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4>Formations académiques</h4>
                    <span className="badge bg-primary">
                      {candidat?.formation?.length || 0}
                    </span>
                  </div>

                  {candidat?.formation?.length > 0 ? (
                    renderFormations()
                  ) : (
                    <Card className="border-0 bg-light">
                      <Card.Body className="text-center py-4">
                        <BsMortarboard size={32} className="text-muted mb-3" />
                        <h5>Aucune formation renseignée</h5>
                        <p className="text-muted mb-0">
                          Ce candidat n'a pas encore ajouté de formation
                          académique.
                        </p>
                      </Card.Body>
                    </Card>
                  )}
                </Card.Body>
              </Card>
            </Tab>

            <Tab eventKey="certifications" title="Certifications">
              <Card className="border-0 shadow-sm">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4>Certifications</h4>
                    <span className="badge bg-primary">
                      {candidat?.certification?.length || 0}
                    </span>
                  </div>

                  {candidat?.certification?.length > 0 ? (
                    renderCertifications()
                  ) : (
                    <Card className="border-0 bg-light">
                      <Card.Body className="text-center py-4">
                        <BsAward size={32} className="text-muted mb-3" />
                        <h5>Aucune certification renseignée</h5>
                        <p className="text-muted mb-0">
                          Ce candidat n'a pas encore ajouté de certification.
                        </p>
                      </Card.Body>
                    </Card>
                  )}
                </Card.Body>
              </Card>
            </Tab>
          </Tabs>
        </Col>
      </Row>
    </Container>
  );
}

export default ProfilCandidat;
