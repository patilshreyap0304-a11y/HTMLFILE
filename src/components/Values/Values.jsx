import React from 'react'
import Heading from '../Heading/Heading'
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from 'react-icons/fa'
import Basket from '../../assets/basket-full-vegetables.png'

const Values = () => {

  // Left Side Values
  const leftValues = value.slice(0, 2).map((item) => {
    return (
      <div
        key={item.id}
        className='flex items-start gap-5'
      >

        {/* Icon */}
        <div className='text-white text-2xl flex-shrink-0'>
          <span className='flex items-center justify-center bg-gradient-to-b from-orange-400 to-orange-500 w-14 h-14 rounded-full'>
            {item.icon}
          </span>
        </div>

        {/* Content */}
        <div>
          <h3 className='text-xl font-bold mb-3'>
            {item.title}
          </h3>

          <p className='text-gray-600 leading-7'>
            {item.para}
          </p>
        </div>
      </div>
    )
  })

  // Right Side Values
  const rightValues = value.slice(2, 4).map((item) => {
    return (
      <div
        key={item.id}
        className='flex items-start gap-7'
      >

        {/* Icon */}
        <div className='text-white text-2xl flex-shrink-0'>
          <span className='flex items-center justify-center bg-gradient-to-b from-orange-400 to-orange-500 w-14 h-14 rounded-full'>
            {item.icon}
          </span>
        </div>

        {/* Content */}
        <div>
          <h3 className='text-xl font-bold mb-3'>
            {item.title}
          </h3>

          <p className='text-gray-600 leading-7'>
            {item.para}
          </p>
        </div>
      </div>
    )
  })

  return (
    <section>
      <div className='max-w-[1400px] mx-auto px-10 py-20'>

        <Heading highlight="Our" heading="Value" />

        <div className='grid grid-cols-1 md:grid-cols-3 gap-10 items-center mt-10'>

          {/* Left Values */}
          <div className='space-y-16'>
            {leftValues}
          </div>

          {/* Center Image */}
          <div>
            <img
              src={Basket}
              alt="Basket"
              className='w-full'
            />
          </div>

          {/* Right Values */}
          <div className='space-y-16'>
            {rightValues}
          </div>

        </div>
      </div>
    </section>
  )
}

export default Values


const value = [
  {
    id: 1,
    title: 'Trust',
    para:
      'It is a long established fact that a reader will be distracted by the readable.',
    icon: <FaHeart />
  },

  {
    id: 2,
    title: 'Always Fresh',
    para:
      'It is a long established fact that a reader will be distracted by the readable.',
    icon: <FaLeaf />
  },

  {
    id: 3,
    title: 'Food Safety',
    para:
      'It is a long established fact that a reader will be distracted by the readable.',
    icon: <FaShieldAlt />
  },

  {
    id: 4,
    title: '100% Organic',
    para:
      'It is a long established fact that a reader will be distracted by the readable.',
    icon: <FaSeedling />
  }
]