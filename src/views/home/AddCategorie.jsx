import React, { useState } from "react";
import axios from "axios";
import { FaPlus, FaSave, FaTimes } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import API from "../../service/API";

const AddCategorie = () => {
  const [formData, setFormData] = useState({
    nom: "",
    description: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null,
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.nom.trim()) {
      newErrors.nom = "Le nom est obligatoire";
    } else if (formData.nom.trim().length < 3) {
      newErrors.nom = "Le nom doit contenir au moins 3 caractères";
    }

    if (!formData.description.trim()) {
      newErrors.description = "La description est obligatoire";
    } else if (formData.description.trim().length < 10) {
      newErrors.description =
        "La description doit contenir au moins 10 caractères";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Veuillez corriger les erreurs dans le formulaire");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await API.AddCategorie(formData);

      if (response.status === 200 || response.status === 201) {
        toast.success("Catégorie ajoutée avec succès!");
        // Reset form
        setFormData({ nom: "", description: "" });
      } else {
        toast.error("Erreur lors de l'ajout de la catégorie");
      }
    } catch (error) {
      console.error("Erreur API:", error);
      toast.error("Erreur lors de la communication avec le serveur");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card border-0 shadow-lg">
            <div className="card-header bg-primary text-white py-3">
              <div className="d-flex align-items-center">
                <FaPlus className="me-2" />
                <h3 className="mb-0">Ajouter une nouvelle catégorie</h3>
              </div>
            </div>

            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label htmlFor="nom" className="form-label fw-medium">
                    Nom de la catégorie <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.nom ? "is-invalid" : ""}`}
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    placeholder="Ex: Développement Web"
                  />
                  {errors.nom && (
                    <div className="invalid-feedback">{errors.nom}</div>
                  )}
                  <div className="form-text">
                    Le nom doit être unique et descriptif
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="description" className="form-label fw-medium">
                    Description <span className="text-danger">*</span>
                  </label>
                  <textarea
                    className={`form-control ${
                      errors.description ? "is-invalid" : ""
                    }`}
                    id="description"
                    name="description"
                    rows="4"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Décrivez cette catégorie..."
                  ></textarea>
                  {errors.description && (
                    <div className="invalid-feedback">{errors.description}</div>
                  )}
                  <div className="form-text">
                    Décrivez en détail le type d'offres que cette catégorie
                    contient
                  </div>
                </div>

                <div className="d-flex justify-content-between mt-5">
                  <button
                    type="reset"
                    className="btn btn-outline-secondary"
                    onClick={() => setFormData({ nom: "", description: "" })}
                  >
                    <FaTimes className="me-1" /> Annuler
                  </button>

                  <button
                    type="submit"
                    className="btn btn-primary px-4"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        En cours...
                      </>
                    ) : (
                      <>
                        <FaSave className="me-2" /> Enregistrer
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="mt-4 text-center">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h5 className="card-title mb-3">
                  Conseils pour créer une bonne catégorie
                </h5>
                <ul className="list-unstyled text-start">
                  <li className="mb-2">
                    <span className="badge bg-primary me-2">1</span>
                    Choisissez un nom court mais descriptif
                  </li>
                  <li className="mb-2">
                    <span className="badge bg-primary me-2">2</span>
                    Assurez-vous que la catégorie n'existe pas déjà
                  </li>
                  <li className="mb-2">
                    <span className="badge bg-primary me-2">3</span>
                    La description doit aider les recruteurs à choisir la bonne
                    catégorie
                  </li>
                  <li>
                    <span className="badge bg-primary me-2">4</span>
                    Évitez les catégories trop spécifiques ou trop générales
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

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
    </div>
  );
};

export default AddCategorie;
