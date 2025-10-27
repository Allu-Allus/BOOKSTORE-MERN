import React from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'

function PaymentSuccess() {
  return (
    <>
      <Header/>
      <div className="grid grid-cols-2 py-20 px-40 justify-center items-center">
        <div className="">
            <h1 className='text-6xl text-blue-800'>Congratulations🎉🎊</h1>
            <p className='mt-10 mb-10'>Thank You for shopping With Bookstore. Hope you had a good time with us!!!</p>
            <Link to={"/all-books"} className='px-4 py-3 bg-blue-600 text-white hover:border hover:border-blue-600 hover:bg-white hover:text-blue-600'>Explore more Books</Link>
        </div>
        <div className="">
            <img src="https://i.pinimg.com/originals/94/96/e7/9496e7d9729e14408f0e21272e8885c7.gif" className='w-3/4 ms-30' alt="" />
        </div>
      </div>
    </>
  )
}

export default PaymentSuccess
