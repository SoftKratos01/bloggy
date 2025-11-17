
const Products = ({products}) => {
  // console.log(pros.products)
  // console.log(products)
  return (
    <div className='row text-center'>
        <div className="col-md-12">
            <h1>Products List</h1>
            <ul className="list-group">
              {
                products && products.map(function(Product,index){
                  return(
                    <li className="list-group-item" key={index}>
                      {Product}
                    </li>
                  )
                })
              }
            </ul>
        </div>
        
    </div>
  )
}

export default Products