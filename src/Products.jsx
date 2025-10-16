import React, { useEffect } from 'react'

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
    <div className="border border-2 border-primary m-4 p-4">
      <h2>Products Length:{products.length}</h2>
       <ul className='list-unstyled'>
           {
              products.map((product)=>{
                return <li>{product.title}</li>

               })
           } 
      </ul>
    </div>
  )
}

export default Products
