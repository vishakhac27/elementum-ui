import React from "react";
import "./Footer.css"

const Footer = () => {
  return (
    
    <footer id="faqs"className="w-100 footer py-5 ">
      <div className="footer-head d-flex w-75 pb-5">
<p className="header-title"> Subscribe to our newsletter</p>
<p> To make our stay special and memmorable.</p>
<div class="semi-circle"></div>
<div><button className="subs-btn">Subscribe Now</button></div>
      </div>
      <div className="footer-links w-100 ps-5 pe-5 py-5">
        <ul className="w-25 ">
          <p> Company</p>
          <li> Home</li>
          <li>Studio</li>
          <li> Service</li>
          <li> Blog</li>

        </ul>
       <ul className="w-25">
          <p>  Terms & Policies</p>
          <li> Privacy Policy </li>
          <li>Terms & Condition</li>
          <li>Explore</li>
          <li> Accessiblity</li>

        </ul>
        <ul className="w-25">
          <p> Follow us</p>
          <li> Instagram</li>
          <li>Facebook</li>
          <li> Youtube</li>
          <li> Twitter</li>

        </ul>
        <ul className="w-25">
          <p> Terms and Policies</p>
          <li>1498w Fluton ste, <span> STE 2D Chicgo,</span>
 IL 63867.



 </li>
          <li>(123) 456789000</li>
          <li> Service</li>
          <li> info@elementum.com</li>

        </ul>

      </div>
      <div  className="pt-2"><p className="end-footer-text">@2026 Elementum. All rights Reserved.</p></div>
    </footer>
  );
};

export default Footer;