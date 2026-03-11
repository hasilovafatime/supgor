import { useSelector } from "react-redux"; 
import Feature from "../../components/Feature";
import MultipleItems from "../../components/MultipleItems";
import adobeSliderImg from "../../assets/img/Adobe Express - file.png";

const Home = () => {
  const { products } = useSelector((state) => state.product);

  return (
    <div>
      <div className="hero">
        <div id="carouselExampleIndicators" className="carousel slide">
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to={0} className="active" aria-current="true" aria-label="Slide 1" />
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to={1} aria-label="Slide 2" />
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <div className="text">
                <div className="sale">
                  <button>-50%</button>
                  <p>Special discount for a limited number, hurry and don't miss out.</p>
                </div>
                <h1>Curated marketplace<br/> collections built for<br/> quality everyday living.</h1>
                <p>Carefully curated products from trusted sellers, designed to deliver quality, value, and a seamless shopping experience for everyday needs.</p>
                <div className="butto">
                  <button>Shop Now</button>
                  <span>$ 24.99</span>
                  <p>With prices starting from</p>
                </div>
              </div>
              <img src={adobeSliderImg} className="img1" alt="Slider 1" />
            </div>
            <div className="carousel-item">
              <div className="text">
                <div className="sale">
                  <button>-50%</button>
                  <p>Special discount for a limited number, hurry and don't miss out.</p>
                </div>
                <h1>Smart marketplace<br/> essentials created for<br/> modern daily needs.</h1>
                <p>Carefully curated products from trusted sellers, designed to deliver quality, value, and a seamless shopping experience for everyday needs.</p>
                <div className="butto">
                  <button>Shop Now</button>
                  <span>$ 24.99</span>
                  <p>With prices starting from</p>
                </div>
              </div>
              <img src="https://klbtheme.com/supgor/wp-content/uploads/2025/12/slider-01-b.webp" className="img2" alt="Slider 2" />
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

      <div className="ship mt-5">
        <Feature iconName="shipping" title="Fast Shipping" description="Receive your order anywhere in the world" />
        <Feature iconName="return" title="Return Policy" description="Talk to our experts by chat or e-mail" />
        <Feature iconName="security" title="Payment Security" description="Don’t worry, all orders are processed securely" />
        <Feature iconName="free" title="Free Shipping" description="Collect points and enjoy a host of benefits!" />
      </div>

      <div className="multi" style={{ paddingLeft: '20px', paddingRight: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '40px' }}>
        <h3>Our Best Selling Products</h3>
        <h6 style={{ paddingTop: '5px', cursor: 'pointer' }}>View All</h6>
      </div>

      <MultipleItems items={products} />
    </div>
  );
};

export default Home;