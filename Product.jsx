import axios from 'axios'
import React, { useState } from 'react'


export default function Product() {
  let[user,setuser]=useState([])
  axios.get("https://dummyjson.com/users").then((res)=>{setuser(res.)})
    )}
  .catch((e)=>{console.log(error);})
  return (
    <div>Product</div>
  )
}
