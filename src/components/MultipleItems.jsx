
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router";

function MultipleItems({items}) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3
  };
  return (
    <div className="container mt-5" style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
 <div className="slider-container " style={{width:'1200px',height:'300px' }}>
      <Slider {...settings} >
        {items?.map(item=>(
<Link to={`/product/${item.id}`} style={{width:'250px',height:'250px'}}>
          <img src={item.image} width={300} height={300} style={{borderRadius:'20px',overflow:'hidden',backgroundcolor:' #f9f9f9'}}/>
        </Link>
        ))}
        
       
       
        
        
      </Slider>
    </div>
    </div>
   
  );
}

export default MultipleItems;
