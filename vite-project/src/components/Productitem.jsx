import React,{useContext} from 'react'
import { Usercontext } from '../App'
import Productdetails from './Productdetails'


export const Productitem = ({product1},props) => {
  let {dot}=useContext(Usercontext)
  console.log(dot);
  
  return (
    <div>
        {/* <h1>{product1.pname}</h1> */}
        {/* <Productdetails 
        dname={product1.pname}
        dprice={product1.price}
        ddesc={product1.desc}
        /> */}
        <Productdetails />
    </div>
  )
}
export default Productitem