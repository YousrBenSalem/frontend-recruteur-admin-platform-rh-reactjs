import axios from "axios";
import axiosContext from "./axioseContext";

const createEntretien = (data) => {
  return axiosContext.post("/entretien", data);
};
const updateEntretien = (id, data) => {
  return axiosContext.put(`/entretien/${id}`, data);
};
const getEntretien = () => {
  return axiosContext.get(`/entretien`);
};

const getEntretienById = (id) => {
  return axiosContext.get(`/entretien/getOne/${id}`);
};

const deleteEntretien = (id) => {
  return axiosContext.delete(`/entretien/${id}`);
};
const GetAllRecruteur = () => {
  return axiosContext.get("/recruteur");
};
const Aprovoid = (id) => {
  return axiosContext.put(`/recruteur/stat/${id}`);
};
const Rejected = (id) => {
  return axiosContext.put(`/recruteur/state/${id}`);
};
const GetAllcandidate = () => {
  return axiosContext.get("/candidate");
};
const AprovedCandidate = (id) => {
  return axiosContext.put(`/candidate/AprovedCandidate/${id}`);
};
const RejectedCandidate = (id) => {
  return axiosContext.put(`/candidate/RejectedCandidate${id}`);
};
const GetRecruteur = (id) => {
  return axiosContext.get(`/recruteur/${id}`);
};
const GetAdmin = (id) => {
  return axiosContext.get(`/admine/${id}`);
};
const UpdateAdmin = (id, data) => {
  return axiosContext.get(`/admine/${id}`, data);
};
const RegesterOffre = (data) => {
  return axiosContext.post("/offre", data);
};
const UpdateOffre = (id) => {
  return axiosContext.put(`/offre/${id}`);
};
const updateOfferStatus = (id, data) => {
  return axiosContext.put(`/offre/${id}`, data);
};
const GetOffre = (id) => {
  return axiosContext.get(`/offre/${id}`);
};
const getOffre = () => {
  return axiosContext.get(`/offre`);
};
const SupprimeOffre = (id) => {
  return axiosContext.delete(`/offre/${id}`);
};
const UpdateRecruteur = (id , data) => {
  return axiosContext.put(`/recruteur/${id}` , data);
};
const GetCandidate = (id) => {
  return axiosContext.get(`/candidate/getOne/${id}`);
};
const getCondidatureByID = (id) => {
  return axiosContext.get(`/candidateur/${id}`);
};
const getCategorie = () => {
  return axiosContext.get(`/categorie`);
};
const AddCategorie = (data) => {
  return axiosContext.post(`/categorie`, data);
};
const deleteCategorie = (id) => {
  return axiosContext.delete(`/categorie/${id}`);
};
const updateCategorie = (id, data) => {
  return axiosContext.put(`/categorie/${id}`, data);
};
const updatePassword = (id, oldPassword, newPassword) => {
  return axiosContext.put(`/auth/update-password/${id}`, {
    oldPassword,
    newPassword,
  });
};
const API_URL = "http://localhost:3000/commentaires";

const createCommentaire = async (data) => {
  const response = await axios.post(API_URL, data);
  return response.data;
};

const addReponse = async (commentId, data) => {
  const response = await axios.post(`${API_URL}/${commentId}/reponses`, data);
  return response.data;
};

const getCommentairesByOffre = async (offreId) => {
  const response = await axios.get(`${API_URL}/offre/${offreId}`);
  return response.data;
};

const updateCommentaire = async (commentId, data) => {
  const response = await axios.put(`${API_URL}/${commentId}`, data);
  return response.data;
};

const deleteCommentaire = async (commentId) => {
  const response = await axios.delete(`${API_URL}/${commentId}`);
  return response.data;
};
export default {
  getCondidatureByID,
  getOffre,
  GetCandidate,
  UpdateRecruteur,
  SupprimeOffre,
  UpdateOffre,
  RegesterOffre,
  GetRecruteur,
  RejectedCandidate,
  AprovedCandidate,
  GetAllcandidate,
  Rejected,
  Aprovoid,
  GetAdmin,
  AddCategorie,
  updateCategorie,
  GetAllRecruteur,
  createEntretien,
  updateEntretien,
  getEntretien,
  getEntretienById,
  deleteEntretien,
  GetOffre,
  UpdateAdmin,
  getCategorie,
  updatePassword,
  updateOfferStatus,
  deleteCategorie,
  createCommentaire,
  addReponse,
  getCommentairesByOffre,
  updateCommentaire,
  deleteCommentaire,
};
