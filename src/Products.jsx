import products from "./products"
import Card from "./Card"
function Products() {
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