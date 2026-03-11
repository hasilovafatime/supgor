
const Blogimg = ({image,title,desc,buttontext}) => {
  return (
    <div>
<div className="leftimg">
    <img src={image}/>
    <div className="lefttext">
        <h3><a href="#">{title}</a></h3>
        <p>{desc}</p>
        <button>
            <a href="#">{buttontext}</a>
        </button>
    </div>
</div>
    </div>
  )
}

export default Blogimg