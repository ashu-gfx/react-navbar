import React from 'react'
import { useNavigate } from 'react-router-dom'

const Product = () => {
  const navigate = useNavigate()
  const NavigatorHandler = (name) => {
    navigate(`/product/details/${name}`)
  }

  return (
    <div>
      <h1 className='text-5xl font-thin mb-5'>Products</h1>
      <div className='mb-10'>
        <h1 className='text-3xl font-thin mb-3'>Produce 1</h1>
        <button
          onClick={()=>{NavigatorHandler('Product1')}}
          className='bg-white text-black px-4 py-2 rounded'
        >
          See Details
        </button>
      </div>
      <div className='mb-10'>
        <h1 className='text-3xl font-thin mb-3'>Produce 2</h1>
        <button
          onClick={()=>{NavigatorHandler('Product2')}}
          className='bg-white text-black px-4 py-2 rounded'
        >
          See Details
        </button>
      </div>
      <div className='mb-10'>
        <h1 className='text-3xl font-thin mb-3'>Produce 3</h1>
        <button
          onClick={()=>{NavigatorHandler('Product3')}}
          className='bg-white text-black px-4 py-2 rounded'
        >
          See Details
        </button>
      </div>
    </div>
  )
}

export default Product
