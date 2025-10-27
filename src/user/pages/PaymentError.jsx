import React from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'

function PaymentError() {
  return (
    <>

         <Header/>
      <div className="grid grid-cols-2 py-20 px-40 justify-center items-center">
        <div className="">
            <h1 className='text-6xl text-blue-800'>Sorry!😑  Your Payment is Unsuccessful</h1>
            <p className='mt-10 mb-10'>Sorry for the inconvenience. Visit again!!😊</p>
            <Link to={"/all-books"} className='px-4 py-3 bg-blue-600 text-white hover:border hover:border-blue-600 hover:bg-white hover:text-blue-600'>Explore more Books</Link>
        </div>
        <div className="">
            <img src="https://cdn.dribbble.com/userupload/21333154/file/original-d373e3fc29335ed66389a37c09208855.gif" className='w-3/4 ms-30' alt="" />
        </div>
      </div> 
    </>
  )
}

export default PaymentError