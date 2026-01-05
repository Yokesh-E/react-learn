import React from 'react'
import { useState,useContext } from 'react'
import Productitem from './Productitem';
import { Usercontext } from '../App';




export const Shop = () => {
    let style={backgroundColor:'red',}
    let [product,setproduct]=useState({pname:'moto',price:2000,desc:'best'});
    console.log(product);
    //  let recieve=useContext(Usercontext)
    let{user}=useContext(Usercontext)
    // console.log(recieve);
    console.log(user);
    
    
  return (
    <div style={style}>
      <h1>user:{user.name}</h1>
        <h1>{product.pname}</h1>
        
        <Productitem product1={product} />
    </div>
    
  )
}
export default Shop;
