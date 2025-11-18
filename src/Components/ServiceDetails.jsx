import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const ServiceDetails = () => {
  const navigate = useNavigate()
  const params = useParams()

//   console.log(params.name)
  
  return (
    <div>
      <h1 className='text4xl font-thin mb-3'>More Services</h1>
      <h1 className='text2xl font-thin mb-5'>Choose us..</h1>

      <button
        onClick={() => {
          navigate(-1)
        }}
        className='bg-white text-black px-4 py-2 rounded'
      >
        Go Back
      </button>
    </div>
  )
}

export default ServiceDetails
