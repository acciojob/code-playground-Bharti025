import React,{useState} from 'react'
import {Link} from "react-router-dom"
const Home = ({islogged}) => {

  return (
    <div>
         {islogged?<p>Logged In. Now you can enter Playground</p>:<p>You are not authenticated. Please login first</p>} 
      <Link to="/login" >Login</Link>
      <br></br>
      <Link to="/playground" >Playground</Link>
    </div>
  )
}

export default Home
