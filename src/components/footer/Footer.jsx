import React from 'react'
import"./Footer.css"
import logo from '../../assets/logo.png'
import instagram_icon from '../../assets/instagram.avif'
import facebook_icon from '../../assets/facebook.webp'
import whatsapp_icon from '../../assets/whatsapp.webp'

const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-logo">
            <img src={logo} alt="" height="50px" />
        </div>
         <ul className='footer-links'>
<li>About</li>
<li>Products</li>
<li>Offices</li>
<li>Company</li>
<li>Contact</li>
        </ul>
        <div className='footer-social-icon'>
<div className="footer-icon-container">
<img src={instagram_icon} alt="" height="30px" />
</div>
<div className="footer-icon-container">
<img src={facebook_icon} alt="" height="30px"  />
</div>
<div className="footer-icon-container">
<img src={whatsapp_icon} alt=""  height="30px" />
</div>
        </div>
        <div className="footer-copyright">
            <hr/>
            <p>Copyright @ 2023 - All Right Reserved</p>
        </div>
      
    </div>
  )
}

export default Footer
