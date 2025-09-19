import React from 'react'
import Hero from '../Component/hero/Hero.jsx'
import Popular from '../Component/Popular/Popular.jsx'
import Offers from '../Component/Offers/Offers.jsx'
import NewCollections from '../Component/NewCollections/NewCollections.jsx'
import NewsLetter from '../Component/NewsLetter/NewsLetter.jsx'

const Shop = () => {
  return (
    <div>
      <Hero></Hero>
      <Popular/>
      <Offers/>
      <NewCollections/>
      <NewsLetter/>
    </div>
  )
}

export default Shop
