import React, { useState } from "react";
import {
  FaKey,
  FaEye,
  FaEyeSlash,
  FaCheck,
  FaLock,
  FaShieldAlt,
} from "react-icons/fa";
import Swal from "sweetalert2";
import API from "../../service/API";

const UpdatePassword = () => {
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  
  const userData = localStorage.getItem("user");
  const parsedUser = JSON.parse(userData);
  const id = parsedUser?._id;
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [passwordStrength, setPasswordStrength] = useState(0);
  const [requirements, setRequirements] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });
  const [isUpdating, setIsUpdating] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "newPassword") {
      const strength = calculatePasswordStrength(value);
      setPasswordStrength(strength);

      setRequirements({
        length: value.length >= 8,
        uppercase: /[A-Z]/.test(value),
        lowercase: /[a-z]/.test(value),
        number: /\d/.test(value),
        special: /[!@#$%^&*(),.?":{}|<>]/.test(value),
      });
    }
  };

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength += 20;
    if (/[A-Z]/.test(password)) strength += 20;
    if (/[a-z]/.test(password)) strength += 20;
    if (/\d/.test(password)) strength += 20;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength += 20;
    return strength;
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsUpdating(true);

    if (formData.newPassword !== formData.confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Erreur",
        text: "Les nouveaux mots de passe ne correspondent pas",
        confirmButtonColor: "#dc3545",
      });
      setIsUpdating(false);
      return;
    }

    if (passwordStrength < 80) {
      Swal.fire({
        icon: "warning",
        title: "Mot de passe faible",
        text: "Votre mot de passe ne répond pas aux exigences de sécurité minimales",
        confirmButtonColor: "#ffc107",
      });
      setIsUpdating(false);
      return;
    }

    try {
      // Simuler une requête API
      await API.updatePassword(id, formData.oldPassword, formData.newPassword);
      setFormData({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);

      Swal.fire({
        icon: "success",
        title: "Succès!",
        text: "Votre mot de passe a été mis à jour avec succès",
        confirmButtonColor: "#28a745",
      });
    } catch (error) {
      console.log("erreur d'update pass" , error)
      Swal.fire({
        icon: "error",
        title: "Erreur",
        text: "Une erreur est survenue lors de la mise à jour du mot de passe",
        confirmButtonColor: "#dc3545",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength >= 80) return "success";
    if (passwordStrength >= 60) return "warning";
    if (passwordStrength >= 40) return "info";
    return "danger";
  };

  const getStrengthText = () => {
    if (passwordStrength >= 80) return "Très fort";
    if (passwordStrength >= 60) return "Fort";
    if (passwordStrength >= 40) return "Moyen";
    return "Faible";
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center"
      style={{ backgroundColor: "#f8f9fa" }}
    >
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card border-0 shadow-lg rounded-3 overflow-hidden">
              <div className="card-header bg-primary text-white py-4">
                <div className="d-flex align-items-center">
                  <FaShieldAlt className="fs-2 me-3" />
                  <div>
                    <h1 className="h4 mb-0">Sécurité du compte</h1>
                    <p className="mb-0 opacity-75">
                      Mettez à jour votre mot de passe
                    </p>
                  </div>
                </div>
              </div>

              <div className="card-body p-4 p-md-5">
                {success && (
                  <div className="alert alert-success d-flex align-items-center mb-4">
                    <FaCheck className="fs-4 me-2" />
                    <div className="fw-medium">
                      Votre mot de passe a été mis à jour avec succès!
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label fw-medium d-flex align-items-center">
                      <FaKey className="me-2 text-primary" />
                      Mot de passe actuel
                    </label>
                    <div className="input-group">
                      <input
                        name="oldPassword"
                        type={showPasswords.current ? "text" : "password"}
                        value={formData.oldPassword}
                        onChange={handleChange}
                        required
                        className="form-control py-3 border-end-0"
                        placeholder="Entrez votre mot de passe actuel"
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary border-start-0"
                        onClick={() => togglePasswordVisibility("current")}
                      >
                        {showPasswords.current ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-medium d-flex align-items-center">
                      <FaLock className="me-2 text-primary" />
                      Nouveau mot de passe
                    </label>
                    <div className="input-group">
                      <input
                        name="newPassword"
                        type={showPasswords.new ? "text" : "password"}
                        value={formData.newPassword}
                        onChange={handleChange}
                        required
                        className="form-control py-3 border-end-0"
                        placeholder="Créez un nouveau mot de passe"
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary border-start-0"
                        onClick={() => togglePasswordVisibility("new")}
                      >
                        {showPasswords.new ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>

                    {formData.newPassword && (
                      <div className="mt-3">
                        <div className="d-flex justify-content-between mb-2">
                          <span className="small text-muted">
                            Sécurité du mot de passe
                          </span>
                          <span
                            className={`small fw-bold text-${getPasswordStrengthColor()}`}
                          >
                            {getStrengthText()}
                          </span>
                        </div>
                        <div className="progress" style={{ height: "8px" }}>
                          <div
                            className={`progress-bar bg-${getPasswordStrengthColor()}`}
                            role="progressbar"
                            style={{ width: `${passwordStrength}%` }}
                            aria-valuenow={passwordStrength}
                            aria-valuemin="0"
                            aria-valuemax="100"
                          ></div>
                        </div>

                        <div className="row mt-4 g-2">
                          <PasswordRequirement
                            met={requirements.length}
                            text="8 caractères minimum"
                          />
                          <PasswordRequirement
                            met={requirements.uppercase}
                            text="Lettre majuscule"
                          />
                          <PasswordRequirement
                            met={requirements.lowercase}
                            text="Lettre minuscule"
                          />
                          <PasswordRequirement
                            met={requirements.number}
                            text="Chiffre"
                          />
                          <PasswordRequirement
                            met={requirements.special}
                            text="Caractère spécial"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-medium d-flex align-items-center">
                      <FaLock className="me-2 text-primary" />
                      Confirmer le nouveau mot de passe
                    </label>
                    <div className="input-group">
                      <input
                        name="confirmPassword"
                        type={showPasswords.confirm ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                        className="form-control py-3 border-end-0"
                        placeholder="Confirmez votre nouveau mot de passe"
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary border-start-0"
                        onClick={() => togglePasswordVisibility("confirm")}
                      >
                        {showPasswords.confirm ? <FaEyeSlash /> : <FaEye />}
                      </button>
                    </div>
                  </div>

                  <div className="d-grid mt-5">
                    <button
                      type="submit"
                      disabled={isUpdating}
                      className={`btn btn-${
                        isUpdating ? "secondary" : "primary"
                      } btn-lg py-3 fw-bold`}
                    >
                      {isUpdating ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          ></span>
                          Mise à jour en cours...
                        </>
                      ) : (
                        "Mettre à jour le mot de passe"
                      )}
                    </button>
                  </div>
                </form>
              </div>

              <div className="card-footer bg-light py-3">
                <div className="text-center text-muted small">
                  <FaShieldAlt className="me-1" />
                  Votre sécurité est notre priorité. Nous ne stockons jamais vos
                  mots de passe en clair.
                </div>
              </div>
            </div>

            <div className="text-center mt-4">
              <p className="text-muted small">
                Vous avez des difficultés?{" "}
                <a href="#" className="text-decoration-none">
                  Contactez notre support
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Composant pour afficher les exigences du mot de passe
const PasswordRequirement = ({ met, text }) => (
  <div className="col-md-6">
    <div className="d-flex align-items-center">
      <div
        className={`d-flex align-items-center justify-content-center rounded-circle me-2 ${
          met ? "bg-success text-white" : "bg-light text-muted"
        }`}
        style={{ width: "24px", height: "24px" }}
      >
        {met && <FaCheck size={12} />}
      </div>
      <span
        className={`small ${met ? "text-success fw-medium" : "text-muted"}`}
      >
        {text}
      </span>
    </div>
  </div>
);

export default UpdatePassword;
