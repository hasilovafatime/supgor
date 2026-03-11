import Blogimg from "../components/Blogimg"
import Post from "../components/Post"

const Blog = () => {
  return (
    <div>
      <h1>Blog</h1>
      <div className="blog">
        <div className="left">
          <Blogimg
          image="https://www.getcanopy.com/hubfs/Legacy/Imported_Blog_Media/Good%20online%20review-2.jpg"
          title="Unlocking the Power of Product Reviews"
          desc="Integer mattis ultricies augue, ac bibendum arcu viverra vel. Etiam eu facilisis velit. Mauris auctor efficitur turpis feugiat laoreet. Nam ac posuere eros. Sed blandit et ipsum a porttitor. Curabitur sagittis ligula in ullamcorper vehicula. Sed consequat ipsum vitae ante ultricies tincidunt. Nulla egestas nisi non elementum semper. Aenean molestie mi purus, at commodo massa"
          buttontext="Read More"
          />
          <Blogimg
          image="https://t4.ftcdn.net/jpg/06/48/44/85/240_F_648448579_HnVYYCok3RZaPUCx7K6DDp3GttpvSLiZ.jpg"
          title="Understanding Customer Behavior in E-commerce"
          desc="Integer mattis ultricies augue, ac bibendum arcu viverra vel. Etiam eu facilisis velit. Mauris auctor efficitur turpis feugiat laoreet. Nam ac posuere eros. Sed blandit et ipsum a porttitor. Curabitur sagittis ligula in ullamcorper vehicula. Sed consequat ipsum vitae ante ultricies tincidunt. Nulla egestas nisi non elementum semper. Aenean molestie mi purus, at commodo massa"
          buttontext="Read More"
          />
          <Blogimg
          image="https://d22k7geae6sy8h.cloudfront.net/files/6943dcddd9cf5d00107d845a/Definingyourdeployment.jpg"
          title="Maximize Your Marketplace Success: Tips & Strategies"
          desc="Integer mattis ultricies augue, ac bibendum arcu viverra vel. Etiam eu facilisis velit. Mauris auctor efficitur turpis feugiat laoreet. Nam ac posuere eros. Sed blandit et ipsum a porttitor. Curabitur sagittis ligula in ullamcorper vehicula. Sed consequat ipsum vitae ante ultricies tincidunt. Nulla egestas nisi non elementum semper. Aenean molestie mi purus, at commodo massa"
          buttontext="Read More"
          />

        </div>
        <div className="right">
          <h5>Post Widget</h5>
          <div className="post">
            <Post
            img="https://www.getcanopy.com/hubfs/Legacy/Imported_Blog_Media/Good%20online%20review-2.jpg"
            title="Unlocking the Power of Product Reviews"
            date="November 4, 2025"
            />
            <Post
            img="https://t4.ftcdn.net/jpg/06/48/44/85/240_F_648448579_HnVYYCok3RZaPUCx7K6DDp3GttpvSLiZ.jpg"
            title="Understanding Customer Behavior in E-commerce"
            date="November 4, 2025"/>
            <Post
            img="https://klbtheme.com/supgor/wp-content/uploads/2025/11/blog-01-2-100x100.webp"
            title="Buying cheap used transmissions isn’t as risky as.."
            date="November 4, 2025"
            />
<div className="social">
  <h6>Social Widget</h6>
  <button style={{ backgroundColor: 'rgb(209,228,252)',  border: 'none' }}>
    <div className="iconb">
<i className="fa-brands fa-square-facebook" style={{color:'rgb(24,119,242)'}}></i>
    <a href="#" style={{color:'rgb(24,119,242)'}}>FACEBOOK</a>
    </div>
    
    <div className="fol">
      <a href="#" style={{color:'rgb(24,119,242)'}}>FOLLOW</a>
    </div>
  </button>
  <button style={{ backgroundColor: 'rgb(204,204,204)',  border: 'none' }}>
    <div className="iconb">
 <i class="fa-brands fa-twitter"></i>
    <a href="#" style={{color:'black'}}>Twitter</a>
    </div>
   
    <div className="fol">
      <a href="#"style={{color:'black'}}>FOLLOW</a>
    </div>
  </button>
  <button style={{ backgroundColor: 'rgb(249,214,226)', border: 'none' }}>
    <div className="iconb">
<i class="fa-brands fa-instagram" style={{color:'rgb(225,48,108)'}}></i>
    <a href="#"style={{color:'rgb(225,48,108)'}}>INSTAGRAM</a>
    </div>
    
    <div className="fol">
      <a href="#"style={{color:'rgb(225,48,108)'}}>FOLLOW</a>
    </div>
  </button>
  <button style={{ backgroundColor: 'rgb(255,204,204)',  border: 'none' }}>
    <div className="iconb">
<i class="fa-brands fa-youtube" style={{color:'rgb(255,0,0)'}}></i>
    <a href="#" style={{color:'red'}}>YOUTUBE</a>
    </div>
    
    <div className="fol">
      <a href="#"style={{color:'red'}}>FOLLOW</a>
    </div>
  </button>

</div>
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

export default Blog
