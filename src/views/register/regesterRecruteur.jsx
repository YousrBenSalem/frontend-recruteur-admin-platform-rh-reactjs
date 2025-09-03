import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import auth from "../../service/auth";

const RegisterRecruteur = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imagePreview, setImagePreview] = useState(null);

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    adresse: "",
    telephone: "",
    motDePasse: "",
    nomEntreprise: "",
    adresseEntreprise: "",
    secteurActivite: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (error) setError("");
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Validation des champs obligatoires
    const requiredFields = [
      "nom",
      "prenom",
      "email",
      "motDePasse",
      "nomEntreprise",
      "secteurActivite",
    ];
    const missingFields = requiredFields.filter((field) => !formData[field]);

    if (missingFields.length > 0) {
      setError(
        `Veuillez remplir les champs obligatoires: ${missingFields.join(", ")}`
      );
      setLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Veuillez entrer une adresse email valide");
      setLoading(false);
      return;
    }

    if (formData.motDePasse.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      setLoading(false);
      return;
    }

    try {
      // Création de FormData
      const form = new FormData();

      // Ajout des champs de formulaire
      Object.entries(formData).forEach(([key, value]) => {
        form.append(key, value);
      });

      // Ajout du fichier image s'il existe
      if (fileInputRef.current.files[0]) {
        form.append("file", fileInputRef.current.files[0]);
      }

      // Envoi des données au backend
      const response = await auth.regesterRecruteur(form);


      if (!response) {
        throw new Error(
          response.data.message || "Erreur lors de la création du compte"
        );
      }

      console.log("Réponse du serveur:", response.data);

      navigate("/login", {
        state: {
          successMessage:
            "Votre inscription a été créée avec succès! Veuillez vous connecter.",
        },
      });
    } catch (err) {
      console.error("Erreur:", err);
      setError(
        err.message ||
          "Une erreur est survenue lors de l'inscription. Veuillez réessayer."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(to bottom right, #f0f9ff, #e6f7ff)",
        padding: "1rem",
      }}
    >
      <div style={{ width: "100%", maxWidth: "56rem" }}>
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "1rem",
            boxShadow:
              "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            overflow: "hidden",
          }}
        >
          {/* En-tête */}
          <div
            style={{
              background: "linear-gradient(to right, #3b82f6, #6366f1)",
              padding: "1.5rem",
              color: "white",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <h1 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
                  TalentTracker
                </h1>
                <p style={{ color: "#bfdbfe", marginTop: "0.25rem" }}>
                  Plateforme de suivi des candidatures RH
                </p>
              </div>
              <div
                style={{
                  backgroundColor: "white",
                  borderRadius: "9999px",
                  padding: "0.5rem",
                }}
              >
                <div
                  style={{
                    background: "linear-gradient(to right, #3b82f6, #6366f1)",
                    borderRadius: "9999px",
                    width: "2.5rem",
                    height: "2.5rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                      height: "1.5rem",
                      width: "1.5rem",
                      color: "white",
                    }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div style={{ padding: "2rem" }}>
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  color: "#1f2937",
                }}
              >
                Créer un compte recruteur
              </h2>
              <p style={{ color: "#4b5563", marginTop: "0.5rem" }}>
                Complétez les informations ci-dessous pour créer votre compte
              </p>
            </div>

            {/* Affichage des erreurs */}
            {error && (
              <div
                style={{
                  marginBottom: "1.5rem",
                  padding: "0.75rem",
                  backgroundColor: "#fef2f2",
                  color: "#b91c1c",
                  borderRadius: "0.5rem",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  style={{
                    height: "1.25rem",
                    width: "1.25rem",
                    marginRight: "0.5rem",
                  }}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              style={{ display: "grid", gap: "1.5rem" }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                  gap: "1.5rem",
                }}
              >
                {/* Section Informations personnelles */}
                <div style={{ display: "grid", gap: "1rem" }}>
                  <h3
                    style={{
                      fontSize: "1.125rem",
                      fontWeight: "600",
                      color: "#1f2937",
                      paddingBottom: "0.5rem",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    Informations personnelles
                  </h3>

                  <div>
                    <label
                      htmlFor="nom"
                      style={{
                        display: "block",
                        fontSize: "0.875rem",
                        fontWeight: "500",
                        color: "#374151",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Nom <span style={{ color: "#ef4444" }}>*</span>
                    </label>
                    <div style={{ position: "relative" }}>
                      <div
                        style={{
                          position: "absolute",
                          top: "0",
                          bottom: "0",
                          left: "0",
                          paddingLeft: "0.75rem",
                          display: "flex",
                          alignItems: "center",
                          pointerEvents: "none",
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          style={{
                            height: "1rem",
                            width: "1rem",
                            color: "#9ca3af",
                          }}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </div>
                      <input
                        type="text"
                        id="nom"
                        name="nom"
                        value={formData.nom}
                        onChange={handleChange}
                        style={{
                          display: "block",
                          width: "100%",
                          paddingLeft: "2.5rem",
                          paddingRight: "0.75rem",
                          paddingTop: "0.75rem",
                          paddingBottom: "0.75rem",
                          border: "1px solid #d1d5db",
                          borderRadius: "0.75rem",
                          outline: "none",
                          transition: "all 0.2s",
                          boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                          ":focus": {
                            borderColor: "#3b82f6",
                            boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.5)",
                          },
                        }}
                        placeholder="Votre nom"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="prenom"
                      style={{
                        display: "block",
                        fontSize: "0.875rem",
                        fontWeight: "500",
                        color: "#374151",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Prénom <span style={{ color: "#ef4444" }}>*</span>
                    </label>
                    <div style={{ position: "relative" }}>
                      <div
                        style={{
                          position: "absolute",
                          top: "0",
                          bottom: "0",
                          left: "0",
                          paddingLeft: "0.75rem",
                          display: "flex",
                          alignItems: "center",
                          pointerEvents: "none",
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          style={{
                            height: "1rem",
                            width: "1rem",
                            color: "#9ca3af",
                          }}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </div>
                      <input
                        type="text"
                        id="prenom"
                        name="prenom"
                        value={formData.prenom}
                        onChange={handleChange}
                        style={{
                          display: "block",
                          width: "100%",
                          paddingLeft: "2.5rem",
                          paddingRight: "0.75rem",
                          paddingTop: "0.75rem",
                          paddingBottom: "0.75rem",
                          border: "1px solid #d1d5db",
                          borderRadius: "0.75rem",
                          outline: "none",
                          transition: "all 0.2s",
                          boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                          ":focus": {
                            borderColor: "#3b82f6",
                            boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.5)",
                          },
                        }}
                        placeholder="Votre prénom"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      style={{
                        display: "block",
                        fontSize: "0.875rem",
                        fontWeight: "500",
                        color: "#374151",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Email professionnel{" "}
                      <span style={{ color: "#ef4444" }}>*</span>
                    </label>
                    <div style={{ position: "relative" }}>
                      <div
                        style={{
                          position: "absolute",
                          top: "0",
                          bottom: "0",
                          left: "0",
                          paddingLeft: "0.75rem",
                          display: "flex",
                          alignItems: "center",
                          pointerEvents: "none",
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          style={{
                            height: "1rem",
                            width: "1rem",
                            color: "#9ca3af",
                          }}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        style={{
                          display: "block",
                          width: "100%",
                          paddingLeft: "2.5rem",
                          paddingRight: "0.75rem",
                          paddingTop: "0.75rem",
                          paddingBottom: "0.75rem",
                          border: "1px solid #d1d5db",
                          borderRadius: "0.75rem",
                          outline: "none",
                          transition: "all 0.2s",
                          boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                          ":focus": {
                            borderColor: "#3b82f6",
                            boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.5)",
                          },
                        }}
                        placeholder="votre@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="telephone"
                      style={{
                        display: "block",
                        fontSize: "0.875rem",
                        fontWeight: "500",
                        color: "#374151",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Téléphone
                    </label>
                    <div style={{ position: "relative" }}>
                      <div
                        style={{
                          position: "absolute",
                          top: "0",
                          bottom: "0",
                          left: "0",
                          paddingLeft: "0.75rem",
                          display: "flex",
                          alignItems: "center",
                          pointerEvents: "none",
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          style={{
                            height: "1rem",
                            width: "1rem",
                            color: "#9ca3af",
                          }}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                      </div>
                      <input
                        type="tel"
                        id="telephone"
                        name="telephone"
                        value={formData.telephone}
                        onChange={handleChange}
                        style={{
                          display: "block",
                          width: "100%",
                          paddingLeft: "2.5rem",
                          paddingRight: "0.75rem",
                          paddingTop: "0.75rem",
                          paddingBottom: "0.75rem",
                          border: "1px solid #d1d5db",
                          borderRadius: "0.75rem",
                          outline: "none",
                          transition: "all 0.2s",
                          boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                          ":focus": {
                            borderColor: "#3b82f6",
                            boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.5)",
                          },
                        }}
                        placeholder="+33 1 23 45 67 89"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="adresse"
                      style={{
                        display: "block",
                        fontSize: "0.875rem",
                        fontWeight: "500",
                        color: "#374151",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Adresse personnelle
                    </label>
                    <div style={{ position: "relative" }}>
                      <div
                        style={{
                          position: "absolute",
                          top: "0",
                          bottom: "0",
                          left: "0",
                          paddingLeft: "0.75rem",
                          display: "flex",
                          alignItems: "center",
                          pointerEvents: "none",
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          style={{
                            height: "1rem",
                            width: "1rem",
                            color: "#9ca3af",
                          }}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <input
                        type="text"
                        id="adresse"
                        name="adresse"
                        value={formData.adresse}
                        onChange={handleChange}
                        style={{
                          display: "block",
                          width: "100%",
                          paddingLeft: "2.5rem",
                          paddingRight: "0.75rem",
                          paddingTop: "0.75rem",
                          paddingBottom: "0.75rem",
                          border: "1px solid #d1d5db",
                          borderRadius: "0.75rem",
                          outline: "none",
                          transition: "all 0.2s",
                          boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                          ":focus": {
                            borderColor: "#3b82f6",
                            boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.5)",
                          },
                        }}
                        placeholder="Votre adresse"
                      />
                    </div>
                  </div>
                </div>

                {/* Section Informations professionnelles */}
                <div style={{ display: "grid", gap: "1rem" }}>
                  <h3
                    style={{
                      fontSize: "1.125rem",
                      fontWeight: "600",
                      color: "#1f2937",
                      paddingBottom: "0.5rem",
                      borderBottom: "1px solid #e5e7eb",
                    }}
                  >
                    Informations professionnelles
                  </h3>

                  <div>
                    <label
                      htmlFor="nomEntreprise"
                      style={{
                        display: "block",
                        fontSize: "0.875rem",
                        fontWeight: "500",
                        color: "#374151",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Nom de l'entreprise{" "}
                      <span style={{ color: "#ef4444" }}>*</span>
                    </label>
                    <div style={{ position: "relative" }}>
                      <div
                        style={{
                          position: "absolute",
                          top: "0",
                          bottom: "0",
                          left: "0",
                          paddingLeft: "0.75rem",
                          display: "flex",
                          alignItems: "center",
                          pointerEvents: "none",
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          style={{
                            height: "1rem",
                            width: "1rem",
                            color: "#9ca3af",
                          }}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                          />
                        </svg>
                      </div>
                      <input
                        type="text"
                        id="nomEntreprise"
                        name="nomEntreprise"
                        value={formData.nomEntreprise}
                        onChange={handleChange}
                        style={{
                          display: "block",
                          width: "100%",
                          paddingLeft: "2.5rem",
                          paddingRight: "0.75rem",
                          paddingTop: "0.75rem",
                          paddingBottom: "0.75rem",
                          border: "1px solid #d1d5db",
                          borderRadius: "0.75rem",
                          outline: "none",
                          transition: "all 0.2s",
                          boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                          ":focus": {
                            borderColor: "#3b82f6",
                            boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.5)",
                          },
                        }}
                        placeholder="Nom de votre entreprise"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="secteurActivite"
                      style={{
                        display: "block",
                        fontSize: "0.875rem",
                        fontWeight: "500",
                        color: "#374151",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Secteur d'activité{" "}
                      <span style={{ color: "#ef4444" }}>*</span>
                    </label>
                    <div style={{ position: "relative" }}>
                      <div
                        style={{
                          position: "absolute",
                          top: "0",
                          bottom: "0",
                          left: "0",
                          paddingLeft: "0.75rem",
                          display: "flex",
                          alignItems: "center",
                          pointerEvents: "none",
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          style={{
                            height: "1rem",
                            width: "1rem",
                            color: "#9ca3af",
                          }}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <input
                        type="text"
                        id="secteurActivite"
                        name="secteurActivite"
                        value={formData.secteurActivite}
                        onChange={handleChange}
                        style={{
                          display: "block",
                          width: "100%",
                          paddingLeft: "2.5rem",
                          paddingRight: "0.75rem",
                          paddingTop: "0.75rem",
                          paddingBottom: "0.75rem",
                          border: "1px solid #d1d5db",
                          borderRadius: "0.75rem",
                          outline: "none",
                          transition: "all 0.2s",
                          boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                          ":focus": {
                            borderColor: "#3b82f6",
                            boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.5)",
                          },
                        }}
                        placeholder="Secteur d'activité"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="adresseEntreprise"
                      style={{
                        display: "block",
                        fontSize: "0.875rem",
                        fontWeight: "500",
                        color: "#374151",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Adresse de l'entreprise
                    </label>
                    <div style={{ position: "relative" }}>
                      <div
                        style={{
                          position: "absolute",
                          top: "0",
                          bottom: "0",
                          left: "0",
                          paddingLeft: "0.75rem",
                          display: "flex",
                          alignItems: "center",
                          pointerEvents: "none",
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          style={{
                            height: "1rem",
                            width: "1rem",
                            color: "#9ca3af",
                          }}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <input
                        type="text"
                        id="adresseEntreprise"
                        name="adresseEntreprise"
                        value={formData.adresseEntreprise}
                        onChange={handleChange}
                        style={{
                          display: "block",
                          width: "100%",
                          paddingLeft: "2.5rem",
                          paddingRight: "0.75rem",
                          paddingTop: "0.75rem",
                          paddingBottom: "0.75rem",
                          border: "1px solid #d1d5db",
                          borderRadius: "0.75rem",
                          outline: "none",
                          transition: "all 0.2s",
                          boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                          ":focus": {
                            borderColor: "#3b82f6",
                            boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.5)",
                          },
                        }}
                        placeholder="Adresse de l'entreprise"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="motDePasse"
                      style={{
                        display: "block",
                        fontSize: "0.875rem",
                        fontWeight: "500",
                        color: "#374151",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Mot de passe <span style={{ color: "#ef4444" }}>*</span>
                    </label>
                    <div style={{ position: "relative" }}>
                      <div
                        style={{
                          position: "absolute",
                          top: "0",
                          bottom: "0",
                          left: "0",
                          paddingLeft: "0.75rem",
                          display: "flex",
                          alignItems: "center",
                          pointerEvents: "none",
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          style={{
                            height: "1rem",
                            width: "1rem",
                            color: "#9ca3af",
                          }}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                          />
                        </svg>
                      </div>
                      <input
                        type="password"
                        id="motDePasse"
                        name="motDePasse"
                        value={formData.motDePasse}
                        onChange={handleChange}
                        style={{
                          display: "block",
                          width: "100%",
                          paddingLeft: "2.5rem",
                          paddingRight: "0.75rem",
                          paddingTop: "0.75rem",
                          paddingBottom: "0.75rem",
                          border: "1px solid #d1d5db",
                          borderRadius: "0.75rem",
                          outline: "none",
                          transition: "all 0.2s",
                          boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                          ":focus": {
                            borderColor: "#3b82f6",
                            boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.5)",
                          },
                        }}
                        placeholder="••••••••"
                        required
                      />
                    </div>
                    <p
                      style={{
                        marginTop: "0.25rem",
                        fontSize: "0.75rem",
                        color: "#6b7280",
                      }}
                    >
                      Le mot de passe doit contenir au moins 6 caractères
                    </p>
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.875rem",
                        fontWeight: "500",
                        color: "#374151",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Logo de l'entreprise
                    </label>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                      }}
                    >
                      <div
                        onClick={triggerFileInput}
                        style={{
                          width: "100px",
                          height: "100px",
                          borderRadius: "0.5rem",
                          border: "2px dashed #d1d5db",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          overflow: "hidden",
                          backgroundColor: imagePreview
                            ? "transparent"
                            : "#f9fafb",
                        }}
                      >
                        {imagePreview ? (
                          <img
                            src={imagePreview}
                            alt="Logo preview"
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />
                        ) : (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            style={{
                              height: "1.5rem",
                              width: "1.5rem",
                              color: "#9ca3af",
                            }}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                        )}
                      </div>
                      <div>
                        <p
                          style={{
                            fontSize: "0.875rem",
                            color: "#4b5563",
                            marginBottom: "0.5rem",
                          }}
                        >
                          {imagePreview
                            ? "Cliquez pour changer le logo"
                            : "Ajoutez un logo pour votre entreprise"}
                        </p>
                        <button
                          type="button"
                          onClick={triggerFileInput}
                          style={{
                            padding: "0.5rem 1rem",
                            backgroundColor: "#f3f4f6",
                            borderRadius: "0.375rem",
                            fontSize: "0.875rem",
                            fontWeight: "500",
                            color: "#374151",
                            border: "none",
                            cursor: "pointer",
                            transition: "all 0.2s",
                            ":hover": {
                              backgroundColor: "#e5e7eb",
                            },
                          }}
                        >
                          {imagePreview ? "Changer" : "Sélectionner"}
                        </button>
                      </div>
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageChange}
                        accept="image/*"
                        style={{ display: "none" }}
                      />
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        height: "1.25rem",
                      }}
                    >
                      <input
                        id="terms"
                        name="terms"
                        type="checkbox"
                        style={{
                          height: "1rem",
                          width: "1rem",
                          color: "#3b82f6",
                          borderColor: "#d1d5db",
                          borderRadius: "0.25rem",
                          ":focus": {
                            ring: "2px",
                            ringColor: "#3b82f6",
                          },
                        }}
                        required
                      />
                    </div>
                    <div
                      style={{ marginLeft: "0.75rem", fontSize: "0.875rem" }}
                    >
                      <label
                        htmlFor="terms"
                        style={{ fontWeight: "500", color: "#374151" }}
                      >
                        J'accepte les{" "}
                        <a
                          href="#"
                          style={{
                            color: "#3b82f6",
                            ":hover": { color: "#2563eb" },
                          }}
                        >
                          conditions d'utilisation
                        </a>{" "}
                        et la{" "}
                        <a
                          href="#"
                          style={{
                            color: "#3b82f6",
                            ":hover": { color: "#2563eb" },
                          }}
                        >
                          politique de confidentialité
                        </a>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "2rem" }}>
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    paddingTop: "0.75rem",
                    paddingBottom: "0.75rem",
                    paddingLeft: "1rem",
                    paddingRight: "1rem",
                    border: "1px solid transparent",
                    borderRadius: "0.75rem",
                    fontSize: "0.875rem",
                    fontWeight: "500",
                    color: "white",
                    background: "linear-gradient(to right, #3b82f6, #6366f1)",
                    transition: "all 0.2s",
                    boxShadow:
                      "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                    ":hover": {
                      background: "linear-gradient(to right, #2563eb, #4f46e5)",
                      boxShadow:
                        "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                    },
                    ":focus": {
                      outline: "none",
                      ring: "2px",
                      ringOffset: "2px",
                      ringColor: "#3b82f6",
                    },
                    ...(loading && {
                      opacity: "0.7",
                      cursor: "not-allowed",
                    }),
                    ...(!loading && {
                      boxShadow:
                        "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                      ":hover": {
                        boxShadow:
                          "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                      },
                    }),
                  }}
                >
                  {loading ? (
                    <>
                      <svg
                        style={{
                          animation: "spin 1s linear infinite",
                          marginLeft: "-0.25rem",
                          marginRight: "0.75rem",
                          height: "1.25rem",
                          width: "1.25rem",
                          color: "white",
                        }}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          style={{ opacity: "0.25" }}
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          style={{ opacity: "0.75" }}
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Création du compte...
                    </>
                  ) : (
                    "Créer mon compte"
                  )}
                </button>
              </div>
            </form>

            <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
              <p style={{ fontSize: "0.875rem", color: "#4b5563" }}>
                Vous avez déjà un compte?{" "}
                <Link
                  to="/login"
                  style={{
                    fontWeight: "500",
                    color: "#3b82f6",
                    ":hover": { color: "#2563eb" },
                  }}
                >
                  Connectez-vous ici
                </Link>
              </p>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#f9fafb",
              paddingLeft: "2rem",
              paddingRight: "2rem",
              paddingTop: "1rem",
              paddingBottom: "1rem",
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "0.75rem", color: "#6b7280" }}>
              © {new Date().getFullYear()} TalentTracker. Tous droits réservés.
              <br />
              <a
                href="#"
                style={{ color: "#6b7280", ":hover": { color: "#4b5563" } }}
              >
                Conditions d'utilisation
              </a>{" "}
              •
              <a
                href="#"
                style={{
                  color: "#6b7280",
                  marginLeft: "0.25rem",
                  ":hover": { color: "#4b5563" },
                }}
              >
                Politique de confidentialité
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterRecruteur;
