import React from 'react'

function Product(props) {
  return (
    <div>
      <li>
            <img src={props.product.image} style={{width:"200px",height:"200px"}} alt=""/>
            <h5>{props.product.title.slice(0,20)}</h5>
            <div >
                <h6>{props.product.rating.rate}<i class="bi bi-star-fill"></i></h6>
                <h6>RS.{props.product.price}</h6>
            </div>
      </li>
    </div>
  )
}

export default Product
