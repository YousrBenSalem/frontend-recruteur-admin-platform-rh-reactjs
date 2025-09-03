import React from 'react'
import SidebarRecurteur from '../../components/sidebarRecurteur'
import HeaderRecruteur from '../../components/headerRecruteur'
import { Outlet } from 'react-router-dom'
import Footer from '../../components/footer'

const HomeRecruteur = () => {
  return (
    <div>
       <div className="page-wrapper" id="main-wrapper" data-layout="vertical" data-navbarbg="skin6" data-sidebartype="full" data-sidebar-position="fixed" data-header-position="fixed">
    {/* Sidebar Start */}
 <SidebarRecurteur/>
    {/*  Sidebar End */}
    {/*  Main wrapper */}
    <div className="body-wrapper">
      {/*  Header Start */}
      <HeaderRecruteur/>
      {/*  Header End */}
      <div className="container-fluid">
        <div className="row">
        <Outlet/>
         <Footer/> 
        </div>
      </div>
    </div>
  </div>
    </div>
  )
}

export default HomeRecruteur
