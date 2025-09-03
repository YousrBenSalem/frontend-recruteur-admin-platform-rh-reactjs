import React, { useState, useEffect } from "react";
import API from "../../service/API";
import { useNavigate } from "react-router-dom";
import { Button, Form } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const AjoutOffre = () => {
  const [categories, setCategories] = useState([]);
  const [offre, setOffre] = useState({
    titre: "",
    description: "",
    exigences: "",
    salaire: "",
    localisation: "",
    dateFin: "",
    catégorie: "",
    typeContrat:""
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const userData = localStorage.getItem("user");
  const parsedUser = JSON.parse(userData);
  const recruteurId = parsedUser?._id;

  // Récupérer les catégories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await API.getCategorie();
        setCategories(response.data.newCatégorie);
      } catch (error) {
        console.error("Erreur lors de la récupération des catégories:", error);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOffre({
      ...offre,
      [name]: value,
    });

    // Validation en temps réel
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null,
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!offre.titre) newErrors.titre = "Le titre est requis";
    if (!offre.description)
      newErrors.description = "La description est requise";
    if (!offre.exigences) newErrors.exigences = "Les exigences sont requises";
    if (!offre.salaire) newErrors.salaire = "Le salaire est requis";
    if (!offre.localisation)
      newErrors.localisation = "La localisation est requise";
    if (!offre.dateFin) newErrors.dateFin = "La date de fin est requise";
    if (!offre.catégorie) newErrors.catégorie = "La catégorie est requise";
    if (!offre.typeContrat) newErrors.typeContrat = "Le type de contrat est requise";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const offreData = {
        ...offre,
        recruteur: recruteurId,
      };

      await API.RegesterOffre(offreData);

      // Remplacer l'alerte par un toast de succès
      toast.success("Offre ajoutée avec succès!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
      });

      // Redirection après un court délai
      setTimeout(() => {
        navigate("/HomeRecruteur/listeOffre");
      }, 1500);
    } catch (error) {
      console.error("Erreur lors de la création de l'offre:", error);

      // Toast d'erreur
      toast.error(
        `Erreur lors de la création: ${
          error.response?.data?.message || error.message
        }`,
        {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "light",
        }
      );
    }
  };

  return (
    <div className="container py-4">
      <ToastContainer />

      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">Créer une nouvelle offre</h3>
        </div>

        <div className="card-body">
          <Form onSubmit={handleSubmit}>
            {/* Titre */}
            <Form.Group className="mb-3">
              <Form.Label>
                Titre de l'offre <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                type="text"
                name="titre"
                value={offre.titre}
                onChange={handleChange}
                isInvalid={!!errors.titre}
                placeholder="Développeur Fullstack"
              />
              <Form.Control.Feedback type="invalid">
                {errors.titre}
              </Form.Control.Feedback>
            </Form.Group>

            {/* Description */}
            <Form.Group className="mb-3">
              <Form.Label>
                Description <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={offre.description}
                onChange={handleChange}
                isInvalid={!!errors.description}
                placeholder="Décrivez le poste et les missions..."
              />
              <Form.Control.Feedback type="invalid">
                {errors.description}
              </Form.Control.Feedback>
            </Form.Group>

            {/* Exigences */}
            <Form.Group className="mb-3">
              <Form.Label>
                Exigences <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="exigences"
                value={offre.exigences}
                onChange={handleChange}
                isInvalid={!!errors.exigences}
                placeholder="Compétences et expériences requises..."
              />
              <Form.Control.Feedback type="invalid">
                {errors.exigences}
              </Form.Control.Feedback>
            </Form.Group>

            <div className="row">
              {/* Salaire */}
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>
                    Salaire (Dt) <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="number"
                    name="salaire"
                    value={offre.salaire}
                    onChange={handleChange}
                    isInvalid={!!errors.salaire}
                    placeholder="Ex: 40000"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.salaire}
                  </Form.Control.Feedback>
                </Form.Group>
              </div>

              {/* Localisation */}
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>
                    Localisation <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="localisation"
                    value={offre.localisation}
                    onChange={handleChange}
                    isInvalid={!!errors.localisation}
                    placeholder="Paris, France"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.localisation}
                  </Form.Control.Feedback>
                </Form.Group>
              </div>
            </div>

            <div className="row">
              {/* Date de fin */}
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>
                    Date limite <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="date"
                    name="dateFin"
                    value={offre.dateFin}
                    onChange={handleChange}
                    isInvalid={!!errors.dateFin}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.dateFin}
                  </Form.Control.Feedback>
                </Form.Group>
              </div>
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>
                    Type de contrat <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="typeContrat"
                    value={offre.typeContrat}
                    onChange={handleChange}
                    isInvalid={!!errors.typeContrat}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.typeContrat}
                  </Form.Control.Feedback>
                </Form.Group>
              </div>
            </div>

            {/* Catégorie */}
            <Form.Group className="mb-4">
              <Form.Label>
                Catégorie <span className="text-danger">*</span>
              </Form.Label>
              <Form.Select
                name="catégorie"
                value={offre.catégorie}
                onChange={handleChange}
                isInvalid={!!errors.catégorie}
              >
                <option value="">Sélectionnez une catégorie</option>
                {categories.map((categorie) => (
                  <option key={categorie._id} value={categorie._id}>
                    {categorie.nom}
                  </option>
                ))}
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                {errors.catégorie}
              </Form.Control.Feedback>
            </Form.Group>

            <div className="d-flex justify-content-end gap-2">
              <Button
                variant="secondary"
                onClick={() => navigate("/HomeRecruteur/listeOffre")}
              >
                Annuler
              </Button>
              <Button variant="primary" type="submit">
                Publier l'offre
              </Button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default AjoutOffre;
