import React from 'react'

const Button = ({children,className}) => {
  return (
    <>
      <button className={` px-8 py-2 rounded-2xl ${className}`}>{children}</button>
    </>
  )
}

export default Button
