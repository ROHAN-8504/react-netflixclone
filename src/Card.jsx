
//rfce
function Card(props) {
  return (
    <>
    <div>
     <img src={props.image} alt="" />
     <h1>{props.title}</h1>
     <h2>{props.price}</h2>
    </div>
    </>
  )
}

export default Card