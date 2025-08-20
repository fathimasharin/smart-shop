import React from 'react'
import Hero from '../components/Navbar/Hero/Hero'
import Popular from '../components/popular/popular'
import Offers from '../components/offers/Offers'
import NewCollections from "../components/Newcollection/NewCollections"
import Footer from '../components/footer/Footer'

const Shop = () => {
  return (
    <div>
      <Hero/>
      <Popular/>
      <Offers/>
      <NewCollections/>
      {/* <Footer/> */}
    </div>
  )
}

export default Shop
