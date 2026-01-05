// import Content from "./components/Content";
// import Footer from "./components/Footer";
// import Heading from "./components/Heading";
import { createContext, useState } from "react";
// import Productdetails from "./components/Productdetails";
import Productitem from "./components/Productitem";
import Shop  from "./components/Shop";




export let Usercontext=createContext()
function app(){
    let name2="muthu"
    let[user,setuser]=useState({name:'yokesh',age:'23',dept:'it'})
    return (
        
        <Usercontext.Provider value={{user}} >
            {/* <h1>hi this is my first react project</h1>
            <h1 style={{backgroundColor:"blue", color:"white"}}>my name is {name}</h1>
            <input type="text" name="name" /> */}
            {/* <Heading name={name2}/>
            <Content name="k7" />
            <Footer /> */}
            <Shop />
            {/* <Productdetails /> */}
            <Productitem />
            

        </Usercontext.Provider>
        
    )
}

export default app;