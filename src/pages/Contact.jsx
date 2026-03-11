import Feature from "../components/Feature"



const Contact = () => {
  return (
    <div>
     
<div className="ship pt-4 mt-4">
  <Feature
  iconName="shipping"
  title="Fast Shipping"
  description="Receive your order anywhere in the world"
  />
  <Feature
  iconName="return"
   title="Return Policy"
  description="Talk to our experts by chat or e-mail"
  />
  <Feature
  iconName="security"
   title="Payment Security"
  description="Don’t worry, all orders are processed securely"
  />
  <Feature
  iconName="free"
   title="Free Shipping"
  description="Collect points and enjoy a host of benefits!"
  />

</div>

  
 
  
  
  <div className="contact">
    <div className="leftcon">
      <div className="textcon">
 <h3>Our Stores</h3>
      <p>On dekande mydurtad mora även om skurkstat. Semirade timaheten rena. Radiogen pasam inte loba även om prerade i garanterad traditionell specialitet till bebel. Ev is sönde. Tun gps-väst att epiligt. Diliga tresk dira. Ens biov dijevis.</p>
      </div>
     <div className="usnet">
 <div className="us">
        <p>UNITED STATES</p>
        <span>United States</span>
        <p1>205 Middle Road, 2nd Floor, New York 2485</p1>
        <a href="#">+02 1234 567 88</a>
        <a href="#">info@example.com</a>

      </div>
      <div className="amsterdam">
        <p>NETHERLANDS</p>
        <span>Amsterdam</span>
        <p1>205 Middle Road, 2nd Floor, New York 2485</p1>
        <a href="#">+02 1234 567 88</a>
        <a href="#">info@example.com</a>
      </div>
     </div>
     
    </div>
    <div className="rightcon">
<div className="textr">
  <h3>Write us...</h3>
  <p>On dekande mydurtad mora även om skurkstat. Semirade timaheten rena. Radiogen pasam inte loba även om prerade i garanterad traditionell specialitet till bebel.</p>
</div>
<div className="inputcon">
  <div className="label1">
 <label>Your name*</label>
  <input type="text"/>
  </div>
 <div className="label1">
 <label>Your email*</label>
  <input type="email"/>
 </div>
 
</div>
<div className="sub">
  <div className="label">
    <label>Subject*</label>
    <input type="text"/>
  </div>
  <div className="textarea">
    <label>Your message</label>
    <textarea></textarea>
  </div>
  <button>Send Message</button>
</div>
    </div>
  </div>
  <section>
<div className="container">
        <div className="app">
          <img src="https://klbtheme.com/supgor/wp-content/uploads/2025/10/apple-store-dark-2.png"/>
          <img src="https://klbtheme.com/supgor/wp-content/uploads/2025/10/google-play-dark-2.png"/>
          <div className="ftext">
            <h6>Download our app</h6>
            <p>Download App Get -10% Discount</p>
          </div>
        </div>
        <div className="phone">
          <button><i class="fa-solid fa-phone-volume"></i></button>
          <div className="number">
            <span>+91 289 87 21</span>
            <p>Contact us by calling the Helpline 24/7</p>
          </div>
        </div>
      </div>
      </section>
      
    </div>
  )
}

export default Contact