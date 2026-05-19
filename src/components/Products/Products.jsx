import React, { useState } from 'react'
import Heading from '../Heading/Heading'

// Images
import Strawberry from '../../assets/strawberry.png'
import Apple from '../../assets/apple.png'
import Banana from '../../assets/banana.png'
import PineApple from '../../assets/PineApple.png'
import Tomato from '../../assets/tomato.png'
import Butter from '../../assets/butter.png'
import Milk from '../../assets/milk.png'
import Fish from '../../assets/fish.png'
import Shrimp from '../../assets/shrimp.png'

const Products = () => {

    // Categories
    const Categories = [
        'All',
        'Fruits',
        'Vegetables',
        'Dairy',
        'SeaFood'
    ]

    // Active Tab
    const [activeTab, setActiveTab] = useState('All')

    // Products Data
    const products = [
        // Fruits
        {
            id: 1,
            title: 'Strawberry',
            price: '$ 3.00',
            category: 'Fruits',
            image: Strawberry
        },
        {
            id: 2,
            title: 'Apple',
            price: '2.50',
            category: 'Fruits',
            image: Apple
        },

        {
            id: 3,
            title: 'Banana',
            price: '3.00',
            category: 'Fruits',
            image: Banana
        },

       {
            id: 4,
            title: 'PineApple',
            price: '5.00',
            category: 'Fruits',
            image: PineApple
        },
        
        // Vegetables
        {
            id: 4,
            title: 'Tomato',
            price: '2.00',
            category: 'Vegetables',
            image: Tomato
        },

        // Dairy
        {
            id: 5,
            title: 'Butter',
            price: '4.00',
            category: 'Dairy',
            image: Butter
        },
        {
            id: 6,
            title: 'Milk',
            price: '3.20',
            category: 'Dairy',
            image: Milk
        },

        // Seafood
        {
            id: 7,
            title: 'Fish',
            price: '8.00',
            category: 'SeaFood',
            image: Fish
        },
        {
            id: 8,
            title: 'Shrimp',
            price: '10.00',
            category: 'SeaFood',
            image: Shrimp
        },
    ]





    // Filter Products
    const filteredProducts =
        activeTab === 'All'
            ? products
            : products.filter(item => item.category === activeTab)

    return (
        <section className='bg-[#fffaf5]'>

            <div className='max-w-[1400px] mx-auto px-10 py-20'>

                {/* Heading */}
                <Heading highlight="Our" heading='Products' />

                {/* Tabs */}
                <div className='flex gap-4 justify-center mt-10 flex-wrap'>

                    {Categories.map(category => {
                        return (
                            <button
                                key={category}
                                onClick={() => setActiveTab(category)}
                                className={`
                                    px-6 py-3 rounded-full text-lg font-medium 
                                    transition-all duration-300 cursor-pointer
                                    
                                    ${activeTab === category
                                        ? 'bg-orange-500 text-white'
                                        : 'bg-white shadow-md hover:bg-orange-100'
                                    }
                                `}
                            >
                                {category}
                            </button>
                        )
                    })}

                </div>

                {/* Product Cards */}
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-16'>

                    {filteredProducts.map(item => {
                        return (

                            <div
                                key={item.id}
                                className='bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 transition-all duration-300'
                            >

                                {/* Product Image */}
                                <div className='bg-orange-50 p-6'>

                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className='w-40 h-40 object-contain mx-auto'
                                    />

                                </div>

                                {/* Product Content */}
                                <div className='p-6 text-center'>

                                    {/* Title */}
                                    <h2 className='text-2xl font-bold text-zinc-800'>
                                        {item.title}
                                    </h2>

                                    {/* Price */}
                                    <p className='text-orange-500 text-2xl font-semibold mt-3'>
                                        ${item.price}
                                    </p>

                                    {/* Shop Button */}
                                    <button className='mt-5 px-6 py-3 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-all duration-300 cursor-pointer'>
                                        Shop Now
                                    </button>

                                </div>

                            </div>

                        )
                    })}

                </div>

            </div>

        </section>
    )
}

export default Products