import React,{useState} from "react";
import {Link,Routes,Route,BrowserRouter as Router} from 'react-router-dom';
import Login from './Login'
import Playground from "./Playground";
import Home from "./Home"
const App = () => {
       const [islogged,setisLogged]=useState(false);   
      const handleClick=()=>{
         setisLogged(true);
         document.getElementById("button").innerText="Log Out";
      }
  return (
    <div>
    
      <Router>
         <Routes>
        <Route path="/" element={<Home islogged={islogged}/>}/>
        <Route path="/login" element={<Login handleClick={handleClick}/>}/>
        <Route path="/playground" element={<Playground islogged={islogged}/>}/>
        </Routes>
        </Router>
    </div>
  )
}

export default App
