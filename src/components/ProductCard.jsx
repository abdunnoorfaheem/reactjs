import React, { useState } from 'react'
import Image from './Image'
import BurgerOne from "../assets/burgerOne.png"
import Button from './Button'
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa";

const ProductCard = ({cardImage,cardTitle,cardDescription}) => {
    
    let [count,setCount]=useState(0);

    let handleIncrement = ()=>{

        setCount((i)=>i+1)

    }
    let handleDecrement = ()=>{

        setCount((i)=>i-1)

    }

    return (
        <>
            <div className="w-[32%] shadow-2xl p-6 border border-gray-700/35 font-oswald rounded-[35px]">
                <div className="">
                    <Image imgSrc={cardImage} className={"w-55 m-auto"} />
                </div>
                <div className="">
                    <h3 className='text-2xl'>{cardTitle}</h3>
                    <p className='text-gray-400 my-5'>{cardDescription}</p>
                    <div className="flex items-center gap-x-5" >
                        <FaPlus onClick={handleIncrement}/>
                        <h4>{count}</h4>
                        <FaMinus  onClick={handleDecrement}/>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductCard
