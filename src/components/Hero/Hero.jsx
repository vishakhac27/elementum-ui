import "./Hero.css"
import img1 from "../../assets/images/image1.avif"
import img2 from "../../assets/images/image2.avif"
import img3 from "../../assets/images/image3.avif"
import img4 from "../../assets/images/image4.avif"
import img5 from "../../assets/images/image5.avif"
import img6 from "../../assets/images/image6.avif"
import img7 from "../../assets/images/image7.avif"
import img8 from "../../assets/images/image8.avif"
import studio1 from "../../assets/images/studio1.png"
import studio2 from "../../assets/images/studio2.png"
import cus1 from "../../assets/images/custumer1.avif"
import cus2 from "../../assets/images/customer2.avif"
import cus3 from "../../assets/images/customer3.avif"
import cus4 from "../../assets/images/customer4.avif"
import cus5 from "../../assets/images/customer5.avif"
import cus6 from "../../assets/images/customer6.avif"
import cus7 from "../../assets/images/customer7.avif"
import cus8 from "../../assets/images/customer8.avif"
export default function Hero() {
  return (
  <div className="mt-0 main d-flex flex-column align-items-center">
  <section id="home" className="hero">

    <div className="text-section">

      <div className="title">
        The thinkers and doers were{" "}
        <span>cha</span>
        <span className="highlight-pink">nging</span>
        the{" "}
        <span className="highlight-green">status</span> Quo with
      </div>

      <p className=" subtitle">
        We are a team of strategists, designers communicators, researchers.
        Together, we believe that progress only happens when you refuse to play things safe.
      </p>

    </div>

    <div className="team-section">

      <img src={img1} className="avatar a1" />
      <img src={img2} className="avatar a2" />
      <img src={img3} className="avatar a3" />
      <img src={img4} className="avatar a4" />
      <img src={img5} className="avatar a5" />
      <img src={img6} className="avatar a6" />
      <img src={img7} className="avatar a7" />
      <img src={img8} className="avatar a8" />

    </div>

  </section>


  <section id="studio" className="studio py-4 ">
    <div className="part w-100 h-50">
    <div className="studio-text w-50 ">
        <h5 className="stdtext">Tommorrow should be Better than today</h5>
        <p>We are team of strategist, designer, communicator, researchers. Together, we believe that progress only happens when you refuse to play things safe</p>
        <p className="stdbtn">Read More <span className="arrow">→</span></p>
    </div>
    <div className="blur-circle"></div>
    <div className="w-50 text-end img-wrapper">

     <img  className= " studio-img"src={studio1} alt="" />
       <div className="square"></div>
    </div>

</div>
<div className="part py-5 h-50">
    <div className="w-50 img-wrapper">
        
        <img className=" studio-img" src={studio2} alt="" />
        <div className="triangle"></div>
      
    </div>
  
    <div className="studio-text w-50 ">
        <h5 className="stdtext">See how we can help you in progress</h5>
        <p className="subtitle">We add a layer of fearless insights and actions that allows changes makes to accelerate their progress in areas such as brand, design and social research</p>
        <p className="stdbtn">Read More <span className="arrow">→</span></p>
    </div>
</div>
<svg className="ribbon-line" viewBox="0 0 900 600" preserveAspectRatio="none">
  <path
    d="M100,520 
       C200,300 250,100 400,120 
       C550,140 600,420 750,100"
    stroke="#e74601"
    strokeWidth="1.5"
    fill="none"
    strokeLinecap="round"
  />
</svg>
  </section>

  <section id="services" className="services w-100 py-4">
    <div className=" service-title ">
        <div className="w-50 text-start me-5">
       <h4 className="service-text"> What we can 
        offer you !</h4> 
        </div>
        <div className="w-50">
          

        </div>
     
    </div>
    <div>
       <div className="services-description w-100">
    <p className="subtitle w-25"> Office To Multiple Intrest Content</p>
    <p className="service-subtxt w-75">Colaborative and Partnership <span className="arrow">→</span></p>
       </div>
        <div className="services-description w-100">
    <p className="subtitle w-25"> The hanger air US air force digital experimental</p>
    <p className="service-subtxt w-75">We talk about our wait <span className="arrow">→</span></p>
       </div>
       <div className="services-description last-border w-100">
    <p className="subtitle w-25"> Delta faucet content,social, digital</p>
    <p className="service-subtxt w-75">plioting digital confidence <span className="arrow">→</span></p>
       </div>
    </div>
 <div className="ribbon-wrap">



</div>
  </section>


  <section id="contact" className="contact w-100 py-5 h-100 mb-5">
   <div className="customer-img w-25 pt-8">
  <img src={cus1} alt="" className="cus1" />
  <img src={cus2} alt="" className="cus2" />
  <img src={cus3} alt="" className="cus3" />
  <img src={cus4} alt="" className="cus4" />
</div>
    <div className="w-50 p-4">
        <p className="contact-text mt-5 "> <span className="highlight-green">What</span>Our customers says About Us</p>
        <div class="comment mt-5"> <p className="quote-text">
               Elementum  delivered the site with inthe timeline
as they requested. Inthe end, the client found a 50% 
increase in traffic with in days since its launch. They
also had an impressive ability to use technologies that
the company hasn`t used, which have also proved to
be easy to use and reliable.      </p> <span className="quote-mark"></span></div>
    </div>
    <div className="w-25 customer-img pt-8 ms-5">
     <img src={cus5}className=" cus5" />
         <img src={cus6}className=" cus6" />
         <img src={cus7}className=" cus7" />
         <img src={cus8} className=" cus8" />

    </div>


  </section>
</div>
  
  


  );
}