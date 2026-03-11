import Shipicon from "./Shipicon"

const Feature = ({iconName,title,description}) => {
  return (
    <div>
<div className="svg">
    <Shipicon name={iconName}/>
    <div className="svgtext">
        <h6>{title}</h6>
        <p>{description}</p>
    </div>

</div>
    </div>
  )
}

export default Feature