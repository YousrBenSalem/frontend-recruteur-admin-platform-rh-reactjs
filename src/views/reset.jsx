// Reset.jsx
import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import auth from "../service/auth";

const Reset = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!password || !confirmPassword) {
      setError("Veuillez remplir tous les champs");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      setLoading(false);
      return;
    }

    try {
  const response =  await auth.Reset(token, { motDePasse: password });

      console.log("Réinitialisation réussie:", response);
      setSuccess(true);

      // Redirection après un délai
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (error) {
      console.error("Erreur lors de la réinitialisation:", error);
      setError("Une erreur est survenue. Veuillez réessayer.");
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
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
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
                      d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                    />
                  </svg>
                </div>
              </div>
              <h1
                style={{
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  color: "#1f2937",
                  marginTop: "1rem",
                }}
              >
                TalentTracker
              </h1>
              <p style={{ color: "#4b5563", marginTop: "0.5rem" }}>
                Réinitialisation du mot de passe
              </p>
            </div>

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

            {success ? (
              <div style={{ textAlign: "center", padding: "1.5rem" }}>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "5rem",
                    height: "5rem",
                    borderRadius: "9999px",
                    backgroundColor: "#dcfce7",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ width: "3rem", height: "3rem", color: "#22c55e" }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h2
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: "bold",
                    color: "#1f2937",
                    marginTop: "1rem",
                  }}
                >
                  Mot de passe réinitialisé!
                </h2>
                <p style={{ color: "#4b5563", marginTop: "0.5rem" }}>
                  Votre mot de passe a été modifié avec succès.
                </p>
                <p style={{ color: "#4b5563", marginTop: "0.5rem" }}>
                  Vous serez redirigé vers la page de connexion...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    htmlFor="password"
                    style={{
                      display: "block",
                      fontSize: "0.875rem",
                      fontWeight: "500",
                      color: "#374151",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Nouveau mot de passe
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
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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
                </div>

                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    htmlFor="confirmPassword"
                    style={{
                      display: "block",
                      fontSize: "0.875rem",
                      fontWeight: "500",
                      color: "#374151",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Confirmer le mot de passe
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
                      id="confirmPassword"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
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
                    ...(loading && {
                      opacity: "0.7",
                      cursor: "not-allowed",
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
                      Réinitialisation en cours...
                    </>
                  ) : (
                    "Réinitialiser le mot de passe"
                  )}
                </button>

                <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
                  <p style={{ fontSize: "0.875rem", color: "#4b5563" }}>
                    <Link
                      to="/login"
                      style={{
                        fontWeight: "500",
                        color: "#3b82f6",
                        ":hover": { color: "#2563eb" },
                      }}
                    >
                      Retour à la page de connexion
                    </Link>
                  </p>
                </div>
              </form>
            )}

            <div style={{ marginTop: "2rem", textAlign: "center" }}>
              <p style={{ fontSize: "0.75rem", color: "#6b7280" }}>
                © {new Date().getFullYear()} TalentTracker. Tous droits
                réservés.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reset;
