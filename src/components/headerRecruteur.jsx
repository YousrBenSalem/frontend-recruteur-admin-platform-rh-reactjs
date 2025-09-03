import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../service/API';

const HeaderRecruteur = () => {
  const [previewImage, setPreviewImage] = useState("");

  const user = localStorage.getItem("user");
  const parseUser = JSON.parse(user);
  const id = parseUser?._id;
  const navigate = useNavigate();
  const logOut = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };
  const getInformation = async (id) => {
    try {
      const response = await API.GetRecruteur(id);
      setPreviewImage(
        response.data.newRecruteur.image
          ? `http://localhost:3000/file/${response.data.newRecruteur.image}`
          : ""
      );
      console.log("Informations du recruteur:", response.data.newRecruteur);
    } catch (error) {
      console.log("Erreur lors de la récupération des données", error);
    }
  };
    useEffect(() => {
      if (id) {
        getInformation(id);
      }
    }, [id]);
  return (
    <div>
      <header className="app-header">
        <nav className="navbar navbar-expand-lg navbar-light">
          <ul className="navbar-nav">
            <li className="nav-item d-block d-xl-none">
              <a
                className="nav-link sidebartoggler nav-icon-hover"
                id="headerCollapse"
                href="javascript:void(0)"
              >
                <i className="ti ti-menu-2" />
              </a>
            </li>
          
          </ul>
          <div
            className="navbar-collapse justify-content-end px-0"
            id="navbarNav"
          >
            <ul className="navbar-nav flex-row ms-auto align-items-center justify-content-end">
              <li className="nav-item dropdown">
                <a
                  className="nav-link nav-icon-hover"
                  href="javascript:void(0)"
                  id="drop2"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <img
                    src={previewImage}
                    alt
                    width={35}
                    height={35}
                    className="rounded-circle"
                  />
                </a>
                <div
                  className="dropdown-menu dropdown-menu-end dropdown-menu-animate-up"
                  aria-labelledby="drop2"
                >
                  <div className="message-body">
                    <Link
                      to={"/HomeRecruteur/profil"}
                      className="d-flex align-items-center gap-2 dropdown-item"
                    >
                      <i className="ti ti-user fs-6" />
                      <p className="mb-0 fs-3">My Profile</p>
                    </Link>
                    <Link
                      to={"/HomeRecruteur/update-password"}
                      className="d-flex align-items-center gap-2 dropdown-item"
                    >
                      <i className="ti ti-mail fs-6" />
                      <p className="mb-0 fs-3">My Account</p>
                    </Link>
                
                    <a
                      onClick={() => logOut()}
                      className="btn btn-outline-primary mx-3 mt-2 d-block"
                    >
                      Logout
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </nav>
      </header>
    </div>
  );
}

export default HeaderRecruteur
