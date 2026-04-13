import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 text-sm'>
            {/* -------- Left Section --------- */}
            <div>
                <img className='mb-5 w-40' src={assets.logo}></img>
                <p className='w-full md:w-2/3 text-gray-600 leading-6 '>This is step by step tutorial we will use React JS, MongoDB, Express JS and Node JS to build our own appointment booking website, so It will be a MERN Stack project. You can use thi project for your Resume or College projects. </p>
                
            </div>
            {/* -------- Center Section --------- */}
            <div>
                <p className='text-xl font-medium mb-5'>COMPANY</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Contact us</li>
                    <li>Privacy policy</li>
                </ul>
            </div>
            {/* -------- Right Section --------- */}
            <div>
                <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>0987423654</li>
                    <li>superman@gmail.com</li>
                </ul>
            </div>
            
        </div>
        {/* -------- copyright --------- */}
            <div> <hr className='text-gray-600'></hr>
            <p className='py-5 text-sm text-center'>Copyright 2026@Prescripto - All Right Reserved</p></div>
    </div>
  )
}

export default Footer
