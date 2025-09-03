import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Home from "./views/home/home";
import Lyaout from "./views/home/lyaout";
import ListeRecruteur from "./views/home/listeRecruteur";
import ListeCandidate from "./views/home/listeCandidate";
import Regestre from "./views/register/regestre";

import Forget from "./views/forget";
import Reset from "./views/reset";
import HomeRecruteur from "./views/homeRecruteur/homeRecruteur";
import ListeOffre from "./views/homeRecruteur/listeOffre";
import RegesterRecruteur from "./views/register/regesterRecruteur";
import Profil from "./views/homeRecruteur/profil";
import ListeCandidateur from "./views/homeRecruteur/ListeCandidateur";
import ProfilCandidat from "./views/homeRecruteur/ProfilCandidat";
import LayoutRecruteur from "./views/homeRecruteur/LayoutRecruteur";
import Login from './views/register/Login';
import AjoutOffre from "./views/homeRecruteur/AjoutOffre";
import CalendrierEntretiens from './views/homeRecruteur/CalendrierEntretiens';
import UpdatePassword from "./views/homeRecruteur/UpdatePassword";
import OfferManagement from "./views/home/OfferManagement";
import AddCategorie from "./views/home/AddCategorie";
import CategorieManagement from "./views/home/CategorieManagement";
import AdminProfile from "./views/home/AdminProfile";


function App() {
  const PrivateRoute = ({ children }) => {
    const user = JSON.parse(localStorage.getItem("user"));
    console.log("user", user);
  
    const role = user?.role;
    console.log("role de utilisateur", role);
    if (!user ) {
      return <Navigate to="/login" />;
    }
    if (role === "admin" && window.location.pathname !== "/") {
      return <Navigate to={"/"} replace />;
    } else if (
      role === "recruteur" &&
      window.location.pathname !== "/HomeRecruteur"
    ) {
      return <Navigate to={"/HomeRecruteur"} replace />;
    }

    return children;
  };
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        >
          <Route path="/" element={<Lyaout />} />
          <Route path="/listeRecruteur" element={<ListeRecruteur />} />
          <Route path="/listeCandidate" element={<ListeCandidate />} />
          <Route path="/listeOffre" element={<OfferManagement />} />
          <Route path="/ajouter-categorie" element={<AddCategorie />} />
          <Route path="/listecategorie" element={<CategorieManagement />} />
          <Route path="/update-password" element={<UpdatePassword />} />
          <Route path="/admin-profile" element={<AdminProfile />} />
        </Route>
        <Route path="/registerRecruteur" element={<RegesterRecruteur />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forget" element={<Forget />} />

        <Route path="/auth/reset/:token" element={<Reset />} />
        <Route
          path="/HomeRecruteur"
          element={
            <PrivateRoute>
              <HomeRecruteur />
            </PrivateRoute>
          }
        >
          <Route path="/HomeRecruteur" element={<LayoutRecruteur />} />
          <Route path="/HomeRecruteur/listeOffre" element={<ListeOffre />} />
          <Route
            path="/HomeRecruteur/nouvelle-offre"
            element={<AjoutOffre />}
          />
          <Route
            path="/HomeRecruteur/listeOffre/:offreId"
            element={<ListeCandidateur />}
          />
          <Route
            path="/HomeRecruteur/candidates/:candidateId"
            element={<ProfilCandidat />}
          />
          <Route path="/HomeRecruteur/profil" element={<Profil />} />
          <Route
            path="/HomeRecruteur/update-password"
            element={<UpdatePassword />}
          />

          <Route
            path="/HomeRecruteur/entretien"
            element={<CalendrierEntretiens />}
          />
        </Route>
      </Routes>
    </Router>
  );
}
export default App;
