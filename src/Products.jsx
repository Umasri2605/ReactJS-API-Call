import React, { useEffect } from 'react'
import "./products.css"
import Product from './Product';
function Products() {
    var[products,SetProducts]=React.useState([]);
    
    useEffect(()=>{
        fetch("https://fakestoreapi.com/products")
        .then((res)=>res.json())
        .then((data)=>{
            SetProducts([...data])
        });
    },[])
  return (
    <div className="border border-2 bg-light border-success m-4 p-4 ">
      {/* <h2>Products Length:{products.length}</h2> */}
       <ul className='products-list' >
           {
              products.map((product)=>{
                return (
                  <Product product={product}></Product>
                )

               })
           } 
      </ul>
    </div>
  )
}

export default Products
