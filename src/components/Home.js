import React,{useState} from 'react'
import {Link} from "react-router-dom"
const Home = () => {

  return (
    <div>
      <Link to="/login" >Login</Link>
      <br></br>
      <Link to="/playground" >Playground</Link>
    </div>
  )
}

export default Home
