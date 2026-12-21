import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div style={{height:'90vh'}} className='d-flex justify-content-center align-items-center flex-column'>
      <img className='w-25' src="https://assets-v2.lottiefiles.com/a/0295c0a4-3532-11ef-9f29-13073c8721a8/xgrJ1gZOP5.gif" alt="page not found" />
      <h6>WE ARE SORRY, LOOK LIKE YOU LOST</h6>
      <p>Page you are looking for is not available!!!</p>
      <Link to={'/'} className='btn btn-dark'>Back to Home</Link>
    </div>
  )
}

export default Pnf