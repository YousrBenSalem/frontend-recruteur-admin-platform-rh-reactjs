import React, { useEffect, useState } from "react";
import API from "../../service/API";
import Swal from "sweetalert2";
import {
  FaUser,
  FaBuilding,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaEdit,
  FaSave,
} from "react-icons/fa";

const Profil = () => {
  const [data, setData] = useState({
    nom: "",
    prenom: "",
    email: "",
    adresse: "",
    telephone: "",
    file: null,
    nomEntreprise: "",
    adresseEntreprise: "",
    secteurActivite: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [previewImage, setPreviewImage] = useState("");

  const onChageHandler = (e) => {
    if (e.target.name === "file") {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviewImage(reader.result);
          setData({ ...data, [e.target.name]: file });
        };
        reader.readAsDataURL(file);
      }
    } else {
      setData({ ...data, [e.target.name]: e.target.value });
    }
  };

  const user = localStorage.getItem("user");
  const parseUser = JSON.parse(user);
  const id = parseUser?._id;

  const getInformation = async (id) => {
    setIsLoading(true);
    try {
      const response = await API.GetRecruteur(id);
      setData(response.data.newRecruteur);
      setPreviewImage(
        response.data.newRecruteur.image
          ? `http://localhost:3000/file/${response.data.newRecruteur.image}`
          : ""
      );
      setIsLoading(false);
    } catch (error) {
      console.log("Erreur lors de la récupération des données", error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      getInformation(id);
    }
  }, [id]);

  const updateRecruteur = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();

      // Ajouter tous les champs nécessaires
      formData.append("nom", data.nom);
      formData.append("prenom", data.prenom);
      formData.append("email", data.email);
      formData.append("adresse", data.adresse);
      formData.append("telephone", data.telephone);
      formData.append("nomEntreprise", data.nomEntreprise);
      formData.append("adresseEntreprise", data.adresseEntreprise);
      formData.append("secteurActivite", data.secteurActivite);

      
if (data.file) {
  formData.append("file", data.file);
}

console.log("file", data.file);
      const response = await API.UpdateRecruteur(id, formData);
      console.log("Les données ont été modifiées:", response.data);
      setIsEditing(false);

      // Mettre à jour l'image de prévisualisation
      if (data.file instanceof File) {
        setPreviewImage(URL.createObjectURL(data.file));
      }

      // Actualiser les données
      getInformation(id);

      Swal.fire({
        icon: "success",
        title: "Succès",
        text: "Profil modifié avec succès",
        confirmButtonColor: "#28A745",
      });
    } catch (error) {
      console.error("Erreur détaillée:", error.response?.data);
      Swal.fire({
        icon: "error",
        title: "Erreur",
        text: error.response?.data?.message || "Erreur inconnue",
      });
    }
  };
  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelClick = () => {
    setIsEditing(false);
    getInformation(id); // Recharger les données originales
  };

  if (isLoading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "80vh" }}
      >
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card border-0 shadow-lg rounded-3 overflow-hidden">
            <div className="card-header bg-gradient-primary text-white py-4">
              <div className="d-flex justify-content-between align-items-center">
                <h2 className="h4 mb-0">Profil Recruteur</h2>
                {!isEditing && (
                  <button
                    className="btn btn-light btn-sm d-flex align-items-center"
                    onClick={handleEditClick}
                  >
                    <FaEdit className="me-1" /> Modifier
                  </button>
                )}
              </div>
            </div>

            <div className="card-body p-4">
              <form onSubmit={updateRecruteur} encType="multipart/form-data">
                <div className="row mb-4">
                  <div className="col-md-4 text-center">
                    <div className="position-relative">
                      {previewImage ? (
                        <img
                          src={previewImage}
                          alt="Profil"
                          name="file"
                          className="img-thumbnail rounded-circle mb-3"
                          style={{
                            width: "180px",
                            height: "180px",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        <div
                          className="bg-light rounded-circle d-flex align-items-center justify-content-center mb-3"
                          style={{ width: "180px", height: "180px" }}
                        >
                          <FaUser size={80} className="text-secondary" />
                        </div>
                      )}

                      {isEditing && (
                        <div className="position-absolute bottom-0 end-0">
                          <label
                            htmlFor="image-upload"
                            className="btn btn-primary btn-sm rounded-circle p-2"
                            title="Changer l'image"
                          >
                            <FaEdit />
                          </label>
                          <input
                            type="file"
                            id="image-upload"
                            name="file"
                            accept="image/*"
                            onChange={onChageHandler}
                            className="d-none"
                          />
                        </div>
                      )}
                    </div>

                    <div className="mt-3">
                      <h4 className="mb-1">
                        {data.nom} {data.prenom}
                      </h4>
                      <p className="text-muted mb-0">{data.role}</p>
                      <p className="text-muted mb-0">
                        Membre depuis:{" "}
                        {new Date(data.dateInscription).toLocaleDateString(
                          "fr-FR"
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="col-md-8">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label fw-medium">Nom</label>
                        {isEditing ? (
                          <input
                            type="text"
                            className="form-control"
                            name="nom"
                            value={data.nom}
                            onChange={onChageHandler}
                            required
                          />
                        ) : (
                          <div className="form-control bg-light">
                            {data.nom}
                          </div>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-medium">Prénom</label>
                        {isEditing ? (
                          <input
                            type="text"
                            className="form-control"
                            name="prenom"
                            value={data.prenom}
                            onChange={onChageHandler}
                            required
                          />
                        ) : (
                          <div className="form-control bg-light">
                            {data.prenom}
                          </div>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-medium">Email</label>
                        {isEditing ? (
                          <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={data.email}
                            onChange={onChageHandler}
                            required
                          />
                        ) : (
                          <div className="form-control bg-light">
                            {data.email}
                          </div>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-medium">
                          Téléphone
                        </label>
                        {isEditing ? (
                          <input
                            type="tel"
                            className="form-control"
                            name="telephone"
                            value={data.telephone}
                            onChange={onChageHandler}
                            required
                          />
                        ) : (
                          <div className="form-control bg-light">
                            {data.telephone}
                          </div>
                        )}
                      </div>

                      <div className="col-12">
                        <label className="form-label fw-medium">
                          Adresse personnelle
                        </label>
                        {isEditing ? (
                          <input
                            type="text"
                            className="form-control"
                            name="adresse"
                            value={data.adresse}
                            onChange={onChageHandler}
                          />
                        ) : (
                          <div className="form-control bg-light">
                            {data.adresse || "Non renseignée"}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-top pt-4 mt-4">
                  <h4 className="mb-4 d-flex align-items-center">
                    <FaBuilding className="me-2 text-primary" />
                    Informations de l'entreprise
                  </h4>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-medium">
                        Nom de l'entreprise
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          className="form-control"
                          name="nomEntreprise"
                          value={data.nomEntreprise}
                          onChange={onChageHandler}
                          required
                        />
                      ) : (
                        <div className="form-control bg-light">
                          {data.nomEntreprise}
                        </div>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-medium">
                        Secteur d'activité
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          className="form-control"
                          name="secteurActivite"
                          value={data.secteurActivite}
                          onChange={onChageHandler}
                          required
                        />
                      ) : (
                        <div className="form-control bg-light">
                          {data.secteurActivite}
                        </div>
                      )}
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-medium">
                        Adresse de l'entreprise
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          className="form-control"
                          name="adresseEntreprise"
                          value={data.adresseEntreprise}
                          onChange={onChageHandler}
                        />
                      ) : (
                        <div className="form-control bg-light">
                          {data.adresseEntreprise}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {isEditing && (
                  <div className="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={handleCancelClick}
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary d-flex align-items-center"
                    >
                      <FaSave className="me-1" /> Enregistrer
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profil;
