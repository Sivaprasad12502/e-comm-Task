import React from 'react'
import Products from '../components/Products'
import { Footer } from '../components/Footer'
import { ChangingBanner } from '../components/ChangingBanner'


const Home = () => {
  return (
    <div>
      <ChangingBanner/>
      <Products/>
      <Footer/>
    </div>
  )
}

export default Home