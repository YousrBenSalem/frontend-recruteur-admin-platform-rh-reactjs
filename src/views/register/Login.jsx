import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import auth from "../../service/auth";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", motDePasse: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!formData.email || !formData.motDePasse) {
      setError("Veuillez remplir tous les champs");
      setLoading(false);
      return;
    }

    try {
      const response = await auth.login(formData);
      const userData = response.data.newlogin.user;
      console.log("les données de user " , userData)

      // Vérification du rôle et du statut de vérification
      if (userData.role === "recruteur" && !userData.verify) {
        throw new Error(
          "Votre compte recruteur n'est pas encore vérifié. Veuillez contacter l'administrateur."
        );
      }

      if (userData.role !== "admin" && userData.role !== "recruteur") {
        throw new Error("Accès réservé aux administrateurs et recruteurs");
      }

      localStorage.setItem("user", JSON.stringify(userData));

      // Redirection en fonction du rôle
      if (userData.role === "admin") {
        navigate("/");
      } else {
        navigate("/HomeRecruteur");
      }
    } catch (err) {
      console.error("Erreur de connexion", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Identifiants incorrects. Veuillez réessayer."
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
      <div style={{ width: "100%", maxWidth: "28rem" }}>
        {/* Logo et titre */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <div
            style={{
              margin: "0 auto",
              backgroundColor: "white",
              borderRadius: "9999px",
              padding: "0.75rem",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
              width: "5rem",
              height: "5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                background: "linear-gradient(to right, #3b82f6, #6366f1)",
                borderRadius: "9999px",
                width: "3rem",
                height: "3rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                style={{ height: "1.5rem", width: "1.5rem", color: "white" }}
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
          <h1
            style={{
              fontSize: "1.875rem",
              fontWeight: "bold",
              color: "#1f2937",
              marginTop: "1rem",
            }}
          >
            TalentTracker
          </h1>
          <p style={{ color: "#4b5563", marginTop: "0.5rem" }}>
            Plateforme de suivi des candidatures RH
          </p>
        </div>

        {/* Carte de connexion */}
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "1rem",
            boxShadow:
              "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            overflow: "hidden",
          }}
        >
          <div style={{ padding: "2rem" }}>
            <div
              style={{
                borderBottom: "1px solid #e5e7eb",
                paddingBottom: "1rem",
                marginBottom: "1.5rem",
              }}
            >
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  color: "#1f2937",
                }}
              >
                Connexion à votre compte
              </h2>
              <p style={{ color: "#4b5563", marginTop: "0.25rem" }}>
                Gérez vos recrutements en toute simplicité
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

            {/* Formulaire */}
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "1.25rem" }}>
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
                  Email professionnel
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
                      borderColor: "#d1d5db",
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

              <div style={{ marginBottom: "1.5rem" }}>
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
                  Mot de passe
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
                    type={showPassword ? "text" : "password"}
                    id="motDePasse"
                    name="motDePasse"
                    value={formData.motDePasse}
                    onChange={handleChange}
                    style={{
                      display: "block",
                      width: "100%",
                      paddingLeft: "2.5rem",
                      paddingRight: "2.5rem",
                      paddingTop: "0.75rem",
                      paddingBottom: "0.75rem",
                      border: "1px solid #d1d5db",
                      borderRadius: "0.75rem",
                      outline: "none",
                      transition: "all 0.2s",
                      boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                      borderColor: "#d1d5db",
                      ":focus": {
                        borderColor: "#3b82f6",
                        boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.5)",
                      },
                    }}
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    style={{
                      position: "absolute",
                      top: "0",
                      bottom: "0",
                      right: "0",
                      paddingRight: "0.75rem",
                      display: "flex",
                      alignItems: "center",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        style={{
                          height: "1rem",
                          width: "1rem",
                          color: "#6b7280",
                        }}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        style={{
                          height: "1rem",
                          width: "1rem",
                          color: "#6b7280",
                        }}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "1.5rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <input
                    id="remember-me"
                    name="remember-me"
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
                  />
                  <label
                    htmlFor="remember-me"
                    style={{
                      marginLeft: "0.5rem",
                      display: "block",
                      fontSize: "0.875rem",
                      color: "#374151",
                    }}
                  >
                    Se souvenir de moi
                  </label>
                </div>
                <div style={{ fontSize: "0.875rem" }}>
                  <Link
                    to="/forget"
                    style={{
                      fontWeight: "500",
                      color: "#3b82f6",
                      ":hover": { color: "#2563eb" },
                    }}
                  >
                    Mot de passe oublié?
                  </Link>
                </div>
              </div>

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
                    Connexion en cours...
                  </>
                ) : (
                  "Se connecter"
                )}
              </button>
            </form>

            <div style={{ marginTop: "2rem", textAlign: "center" }}>
              <p style={{ fontSize: "0.875rem", color: "#4b5563" }}>
                Vous n'avez pas encore de compte?{" "}
                <Link
                  to="/registerRecruteur"
                  style={{
                    fontWeight: "500",
                    color: "#3b82f6",
                    ":hover": { color: "#2563eb" },
                  }}
                >
                  Inscrivez-vous maintenant
                </Link>
              </p>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#f9fafb",
              paddingLeft: "2rem",
              paddingRight: "2rem",
              paddingTop: "1.25rem",
              paddingBottom: "1.25rem",
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "0.75rem", color: "#6b7280" }}>
              © {new Date().getFullYear()} TalentTracker. Tous droits réservés.
              <br />
              <Link
                to="#"
                style={{ color: "#6b7280", ":hover": { color: "#4b5563" } }}
              >
                Conditions d'utilisation
              </Link>{" "}
              •
              <Link
                to="#"
                style={{
                  color: "#6b7280",
                  marginLeft: "0.25rem",
                  ":hover": { color: "#4b5563" },
                }}
              >
                Politique de confidentialité
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
