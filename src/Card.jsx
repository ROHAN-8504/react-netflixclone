
//rfce
function Card(props) {
  return (
    <>
    <div>
     <img src={props.image} alt="" />
     <h1>{props.title}</h1>
    </div>
    </>
  )
}

export default Card