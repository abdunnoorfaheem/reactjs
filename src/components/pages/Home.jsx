import React from 'react'
import Button from '../Button'
import Container from '../Container'
import Image from '../Image'
import Hero from '../../assets/hero.png'
import { Link } from 'react-router-dom'


const Home = () => {
  return (
    <>

      
   <Container>

    <div className="">
      <ul className='flex gap-x-6'>
        <li><Link to={"/"}>Home</Link></li>
        <li><Link to={"/product"}>Product</Link></li>
      </ul>
    </div>
    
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
