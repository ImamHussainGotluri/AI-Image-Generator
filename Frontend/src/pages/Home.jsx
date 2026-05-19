import React from 'react'
import Steps from '../components/Steps'
import Header from '../components/Header'
import Description from '../components/Description'
import Testimonials from '../components/Testimonials'
import GenerateBtn from '../components/GenerateBtn'

function Home() {
  return (
    <div>
      <Header></Header>
      <Steps></Steps>
      <Description></Description>
      <Testimonials></Testimonials>
      <GenerateBtn/>
    </div>
  )
}

export default Home
