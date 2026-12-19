import React from 'react'
import Button from '../Button'
import Container from '../Container'
import Image from '../Image'
import Hero from '../../assets/hero.png'


const Home = () => {
  return (
    <>
      
   <Container>
    
    <Button className={"bg-green-700"}>
    Click ME
   </Button>

   <Button className={"bg-red-700"}>
    Enroll Now
   </Button>


    <Image imgSrc={Hero} imgAlt={"image"} className={""}/>

   </Container>
      
      

    </>
  )
}

export default Home
