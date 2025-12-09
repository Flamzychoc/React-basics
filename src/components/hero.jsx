import React from 'react'
import { Typewriter } from 'react-simple-typewriter'


const Hero = () => {
  return (
    <div className='text-white'>
      <div className='max-w-[800px] -mt-24 w-full h-screen mx-auto text-center flex flex-col justify-center' >
        <p className='text-[#00df9a] font-bold p-2'>GROWING WITH DATA ANALYTICS</p>
        <h1 className='md:text-7xl sm:text-6xl text-6xl font-bold md:py-6'>Grow with data.</h1>
        <div className='flex justify-center items-center'>
          <p className='md:text-5xl sm:text-4xl text-xl font-bold'>fast, flexible financing for</p>
            <p className='md:text-5xl sm:text-4xl text-xl font-bold py-4 md:pl-4 pl-2' ><Typewriter
              words={['BTB', 'BTC', 'SASS']}
              loop={0}
              cursor
              cursorStyle='|'
              typeSpeed={120}
              deleteSpeed={140}
              delaySpeed={1000}
            />
            </p>
        </div>
        <p className='md:text-2xl text-xl font-bold text-gray-500'>
          Monitor your data analytics to increase your revenue for BTB, BTC, & SASS platforms.
        </p>
        <button className='bg-[#00df9a] w-[200px] rounded-md font-medium my-6 mx-auto py-3 text-black'>Get Started</button>
      </div>  
    </div>
  )
}

export default Hero
