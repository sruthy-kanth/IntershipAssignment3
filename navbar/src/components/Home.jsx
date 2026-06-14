//import React from 'react'

import NavBar from "./NavBar"

const Home = () => {
  return (
    <div>
      <NavBar />
        <h1 class="m-3">Home Page</h1>
        <h5>Select any Page from the Navigation Bar</h5>
        <img src="https://th.bing.com/th/id/OIP.bB90e3wJng2nkcww9JC6LgHaLH?w=123&h=185&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" style={{width:500, height:500, objectFit:"contain"}} />
      
    </div>
  )
}

export default Home
