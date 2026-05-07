import React, { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'
import "./App.css";
export default function Apifetch() {
  
  let [products,SetProducts] = useState([])


    useEffect(()=>{

  axios.get("https://dummyjson.com/products")
  .then((res)=>{
    SetProducts(res.data.products)
  })
  .catch((e)=>{
    console.log(e);
    
  })   },[])

  console.log(products);
  
  return (
    <div className="container">
      <h2>product</h2>
      <div className="product-grid">
    {products.map((product,index)=>{
      return(
        <div className="card" key={index}><h2>name:{product.title}
        </h2>
  
        <h4>{product.title}{product.rating}</h4>
        <img src={product.images[0]} alt={product.title} />
           <button >buy</button>
        
        </div>
      )
    })}</div>
 
    </div>
  )
}
