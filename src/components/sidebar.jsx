import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  const isChildActive = (path) => location.pathname.startsWith(path);

  return (
    <aside
      style={{
        width: "260px",
        position: "fixed",
        left: 0,
        top: 0,
        height: "100%",
        backgroundColor: "white",
        boxShadow: "0 0 15px rgba(0, 0, 0, 0.05)",
        zIndex: 100,
        transition: "all 0.3s ease",
        overflowY: "auto",
        overflowX: "hidden",
      }}
    >
      {/* En-tête de la sidebar */}
      <div
        style={{
          padding: "24px 24px 16px",
          borderBottom: "1px solid #f0f0f0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "24px",
          }}
        >
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
            }}
          >
            <div
              style={{
                background: "linear-gradient(to right, #3b82f6, #6366f1)",
                borderRadius: "12px",
                width: "40px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginRight: "12px",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                style={{ height: "24px", width: "24px", color: "white" }}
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
            <div>
              <div
                style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#1f2937",
                  lineHeight: "1.2",
                }}
              >
                TalentTracker
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                  marginTop: "2px",
                }}
              >
                Administration
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ padding: "16px" }}>
        <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
          {/* Section Tableau de bord */}
          <li style={{ marginBottom: "8px" }}>
            <div
              style={{
                padding: "8px 12px",
                fontSize: "12px",
                fontWeight: "600",
                color: "#6b7280",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                marginBottom: "4px",
              }}
            >
              Tableau de bord
            </div>
          </li>

          <li style={{ marginBottom: "4px" }}>
            <Link
              to="/"
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 16px",
                borderRadius: "8px",
                textDecoration: "none",
                color: isActive("/") ? "#4f46e5" : "#4b5563",
                backgroundColor: isActive("/") ? "#eef2ff" : "transparent",
                transition: "all 0.2s",
                ":hover": {
                  backgroundColor: "#f3f4f6",
                },
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "24px",
                  height: "24px",
                  marginRight: "12px",
                  color: isActive("/") ? "#4f46e5" : "#9ca3af",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ height: "20px", width: "20px" }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
              </div>
              <span style={{ fontSize: "14px", fontWeight: "500" }}>
                Tableau de bord{" "}
              </span>
            </Link>
          </li>

          {/* Section Gestion Utilisateurs */}
          <li style={{ marginBottom: "8px", marginTop: "24px" }}>
            <div
              style={{
                padding: "8px 12px",
                fontSize: "12px",
                fontWeight: "600",
                color: "#6b7280",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                marginBottom: "4px",
              }}
            >
              Gestion Utilisateurs
            </div>
          </li>

          <li style={{ marginBottom: "4px" }}>
            <Link
              to="/listeRecruteur"
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 16px",
                borderRadius: "8px",
                textDecoration: "none",
                color: isActive("/listeRecruteur") ? "#4f46e5" : "#4b5563",
                backgroundColor: isActive("/listeRecruteur")
                  ? "#eef2ff"
                  : "transparent",
                transition: "all 0.2s",
                ":hover": {
                  backgroundColor: "#f3f4f6",
                },
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "24px",
                  height: "24px",
                  marginRight: "12px",
                  color: isActive("/listeRecruteur") ? "#4f46e5" : "#9ca3af",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ height: "20px", width: "20px" }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <span style={{ fontSize: "14px", fontWeight: "500" }}>
                Recruteurs
              </span>
            </Link>
          </li>

          <li style={{ marginBottom: "4px" }}>
            <Link
              to="/listeCandidate"
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 16px",
                borderRadius: "8px",
                textDecoration: "none",
                color: isActive("/listeCandidate") ? "#4f46e5" : "#4b5563",
                backgroundColor: isActive("/listeCandidate")
                  ? "#eef2ff"
                  : "transparent",
                transition: "all 0.2s",
                ":hover": {
                  backgroundColor: "#f3f4f6",
                },
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "24px",
                  height: "24px",
                  marginRight: "12px",
                  color: isActive("/listeCandidate") ? "#4f46e5" : "#9ca3af",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ height: "20px", width: "20px" }}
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
              <span style={{ fontSize: "14px", fontWeight: "500" }}>
                Candidats
              </span>
            </Link>
          </li>

          {/* Section Gestion des Offres */}
          <li style={{ marginBottom: "8px", marginTop: "24px" }}>
            <div
              style={{
                padding: "8px 12px",
                fontSize: "12px",
                fontWeight: "600",
                color: "#6b7280",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                marginBottom: "4px",
              }}
            >
              Offres d'emploi
            </div>
          </li>

          <li style={{ marginBottom: "4px" }}>
            <Link
              to="/listeOffre"
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 16px",
                borderRadius: "8px",
                textDecoration: "none",
                color: isActive("/listeOffre") ? "#4f46e5" : "#4b5563",
                backgroundColor: isActive("/listeOffre")
                  ? "#eef2ff"
                  : "transparent",
                transition: "all 0.2s",
                ":hover": {
                  backgroundColor: "#f3f4f6",
                },
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "24px",
                  height: "24px",
                  marginRight: "12px",
                  color: isActive("/listeOffre") ? "#4f46e5" : "#9ca3af",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ height: "20px", width: "20px" }}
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
              <span style={{ fontSize: "14px", fontWeight: "500" }}>
                Toutes les offres
              </span>
            </Link>
          </li>

          {/* Section Gestion des Offres */}
          <li style={{ marginBottom: "8px", marginTop: "24px" }}>
            <div
              style={{
                padding: "8px 12px",
                fontSize: "12px",
                fontWeight: "600",
                color: "#6b7280",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                marginBottom: "4px",
              }}
            >
              Gestion Catégories
            </div>
          </li>

          <li style={{ marginBottom: "4px" }}>
            <Link
              to="/listecategorie"
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 16px",
                borderRadius: "8px",
                textDecoration: "none",
                color: isActive("/listecategorie") ? "#4f46e5" : "#4b5563",
                backgroundColor: isActive("/listecategorie")
                  ? "#eef2ff"
                  : "transparent",
                transition: "all 0.2s",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "24px",
                  height: "24px",
                  marginRight: "12px",
                  color: isActive("/listecategorie") ? "#4f46e5" : "#9ca3af",
                }}
              >
                {/* Icône "grille" */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  style={{ height: "20px", width: "20px" }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h4v4H4V6zm6 0h4v4h-4V6zm6 0h4v4h-4V6zM4 12h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z"
                  />
                </svg>
              </div>
              <span style={{ fontSize: "14px", fontWeight: "500" }}>
                Toutes les catégories
              </span>
            </Link>
          </li>

          <li style={{ marginBottom: "4px" }}>
            <Link
              to="/ajouter-categorie"
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 16px",
                borderRadius: "8px",
                textDecoration: "none",
                color: isActive("/ajouter-categorie") ? "#4f46e5" : "#4b5563",
                backgroundColor: isActive("/ajouter-categorie")
                  ? "#eef2ff"
                  : "transparent",
                transition: "all 0.2s",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "24px",
                  height: "24px",
                  marginRight: "12px",
                  color: isActive("/ajouter-categorie") ? "#4f46e5" : "#9ca3af",
                }}
              >
                {/* Icône "plus dans un cercle" */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  style={{ height: "20px", width: "20px" }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <span style={{ fontSize: "14px", fontWeight: "500" }}>
                Ajouter catégorie
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
