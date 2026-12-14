import { useState ,useEffect} from "react"
import Card from "./Card"

function Products() {
 const [products, setproducts] = useState([])

useEffect(() => {
    let fetchproducts=async ()=>{
      try {
         let response= await fetch('https://desistore.stackrel.com/products')
          let finalresponse= await response.json()
          setproducts(finalresponse)
      } catch (error) {
          console.log(error)
      }
    }
    fetchproducts();
 
}, [])

 
 






  return (
    <>
    {
        products.map((n)=>{
           return  <Card title={n.title} price={n.price} image={n.image}  />
        })
    }
    
    </>
  )
}

export default Products

//rfce