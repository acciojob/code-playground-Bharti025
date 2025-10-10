import React from 'react'

const Playground = ({islogged}) => {
  return (
    <div>
      {islogged? <p>Hi, Welcome to playground</p>:<p>Page Not Found</p>}
    </div>
  )
}

export default Playground
