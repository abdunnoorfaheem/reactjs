import React, { useEffect, useState } from 'react'
import ProductCard from '../ProductCard'
import Container from '../Container'
import Burger from "../../assets/burgerOne.png"
import BurgerTwo from "../../assets/burgerTwo.jpg"
import BurgerTr from "../../assets/burgerThreeTr.png"
import axios from 'axios'
import Image from '../Image'
import Button from '../Button'
const Product = () => {
 

    // https://dummyjson.com/products
      

    let [data,setData]=useState([])
     
     useEffect(()=>{
      
       async function viewData(){

          
           let productApi =await axios.get("https://dummyjson.com/products?limit=0");
           
           setData(productApi.data.products);


        }

        viewData()


     },[])

    
   

    return (
        <>
       
            <Container>
               <div className="flex flex-wrap justify-between gap-y-5">
                {
                    data.map((item)=>( 
                        <div className="w-[24%] shadow-2xl px-8 py-3 rounded-2xl" key={item.id}>
                            <Image imgSrc={item.thumbnail}/>
                            <h3 className='text-2xl hover:text-red-700 line-clamp-1'>{item.title}</h3>
                            <p className='text-gray-400 my-4 line-clamp-3'>{item.description}</p>
                            <Button className={"text-2xl text-amber-400 bg-slate-800 w-full"}>Add</Button>
                        </div>
                    ))
                }
               </div>
            </Container>
        </>
    )
}

export default Product
