import React from 'react'
import Heading from '../Heading/Heading'
import FruitsCat from '../../assets/fruits-and-veggies.png'
import DairyCat from '../../assets/dairy-and-egges.png'
import SeafoodCat from '../../assets/meat-and-seafood.png'
import Button from '../Button/Button'

const Category = () => {

    const category = [
        {
            id: 1,
            title: 'Fruits & Veggies',
            description:
                'Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.',
            image: FruitsCat,
        },

        {
            id: 2,
            title: 'Dairy & Eggs',
            description:
                'Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheese.',
            image: DairyCat,
        },

        {
            id: 3,
            title: 'Meat & Seafood',
            description:
                'High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.',
            image: SeafoodCat,
        },
    ]

    return (
        <section className='bg-gray-50 py-20'>

            <div className='max-w-[1400px] mx-auto px-10'>

                {/* Heading */}
                <Heading
                    highlight="Shop"
                    heading="by Category"
                />

                {/* Category Grid */}
                <div className='flex gap-8 mt-10'>

                    {category.map((item) => (
                        <div
                            key={item.id}
                            className='bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 flex flex-col'
                        >

                            {/* Image Box */}
                            <div className='p-4'>
                                <div className='w-full h-64 overflow-hidden rounded-xl'>
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className='w-full h-full object-cover'
                                    />
                                </div>
                            </div>

                            {/* Content */}
                            <div className='px-6 pb-6 flex flex-col flex-grow'>

                                <h3 className='text-2xl font-bold'>
                                    {item.title}
                                </h3>

                                <p className='text-gray-600 mt-3 flex-grow'>
                                    {item.description}
                                </p>

                                {/* Button */}
                                <button className='mt-5 w-fit bg-orange-500 text-white px-4 py-2 text-sm rounded-lg hover:bg-orange-600 transition-all duration-300'>
                                    See All
                                </button>

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    )
}

export default Category;