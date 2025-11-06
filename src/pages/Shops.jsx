import React from 'react'
import Hero from '../component/Hero/Hero'
import Popular from '../component/Popular/Popular'
import Offers from '../component/Offers/Offers'
import NewCollections from '../component/NewCollactions/NewCollections'
import NewsLetter from '../component/NewsLetter/NewsLetter'

export default function Shops() {
  return (
    <div>
      <Hero />
      <Popular />
      <Offers />
      <NewCollections />
      <NewsLetter/>
    </div>
  )
}
