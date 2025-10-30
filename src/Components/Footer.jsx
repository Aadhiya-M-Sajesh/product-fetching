import React from 'react'
import { IoLogoWhatsapp } from "react-icons/io";
import { RiInstagramFill } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";



function Footer() {
  return (
    
     <div className="col" style={{backgroundColor:"grey", alignItems:'center',height:'200px'}}>
      <br />
    <h1 style={{textAlign:'center', color:'white', fontSize:'xx-large'}}>Follow Us</h1>
    <br />
   <IoLogoWhatsapp  style={{marginLeft:'650px',alignItems:'center', width:'70px', height:'60px'}}/>
   <RiInstagramFill style={{alignItems:'center', width:'70px', height:'60px'}}/>
   <FaFacebook style={{alignItems:'center', width:'70px', height:'60px'}} />

    </div>
  
  )
}

export default Footer