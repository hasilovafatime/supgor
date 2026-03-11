
const Post = ({img,title,date}) => {
  return (
    <div>
<div className="postimg">
              <img src={img}/>
              <div className="posttext">
                <h6>{title}</h6>
                <span>{date}</span>
              </div>
            </div>
    </div>
  )
}

export default Post