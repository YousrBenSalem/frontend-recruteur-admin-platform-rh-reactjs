import React, { useState } from 'react'
import auth from '../../service/auth'
import { useNavigate } from 'react-router-dom'

const Regestre = () => {
  const [data,setData]=useState({role:'admin'})
  const changeHandler=(e)=>{
      setData({
        ...data,
        [e.target.name]:e.target.value
      })
  }
  const navigate=useNavigate()
  const registerAdmin=async(e)=>{
    e.preventDefault()
    try {
      const response=await auth.registerAdmin(data)
      console.log('register admin',response)
      alert('votre inscrition est crée')
      navigate('/login')
    } catch (error) {
      console.log(error)
    }
  }
  return (
   <div>
  <div className="page-wrapper" id="main-wrapper" data-layout="vertical" data-navbarbg="skin6" data-sidebartype="full" data-sidebar-position="fixed" data-header-position="fixed">
    <div className="position-relative overflow-hidden radial-gradient min-vh-100 d-flex align-items-center justify-content-center">
      <div className="d-flex align-items-center justify-content-center w-100">
        <div className="row justify-content-center w-100">
          <div className="col-md-8 col-lg-6 col-xxl-3">
            <div className="card mb-0">
              <div className="card-body " style={{ maxHeight: '500px', overflowY: 'auto' }}>
                <a href="./index.html" className="text-nowrap logo-img text-center d-block py-3 w-100">
                  <img src="../assets/images/logos/logo-light.svg" alt />
                </a>
                <p className="text-center">Your Social Campaigns</p>
                <form onSubmit={registerAdmin}>
                  <div className="mb-3">
                    <label htmlFor="exampleInputtext1" className="form-label">Nom</label>
                    <input type="text" className="form-control" name='nom' onChange={changeHandler} id="exampleInputtext1" aria-describedby="textHelp" />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="exampleInputEmail1" className="form-label"> Prénom </label>
                    <input type="text" className="form-control" name='prenom' onChange={changeHandler} id="exampleInputEmail1" aria-describedby="emailHelp" />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="exampleInputPassword1" className="form-label">Email</label>
                    <input type="email" className="form-control" name='email' onChange={changeHandler} id="exampleInputPassword1" />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="exampleInputPassword1" className="form-label">Adresse</label>
                    <input type="text" className="form-control" name='adresse' onChange={changeHandler} id="exampleInputPassword1" />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="exampleInputPassword1" className="form-label">Telephone</label>
                    <input type="tel" className="form-control" name='telephone' onChange={changeHandler} id="exampleInputPassword1" />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="exampleInputPassword1" className="form-label"> Date Inscription </label>
                    <input type="date" className="form-control" name='dateInscription' onChange={changeHandler} id="exampleInputPassword1" />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="exampleInputPassword1" className="form-label">Mot de passe</label>
                    <input type="password" className="form-control" name='motDePasse' onChange={changeHandler} id="exampleInputPassword1" />
                  </div>
                  <button type='submit' className="btn btn-primary w-100 py-8 fs-4 mb-4">Register</button>
                  <div className="d-flex align-items-center justify-content-center">
                    <p className="fs-4 mb-0 fw-bold">Already have an Account?</p>
                    <a className="text-primary fw-bold ms-2" href="./authentication-login.html">Sign In</a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default Regestre
