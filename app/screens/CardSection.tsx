import React from 'react'
import BrandingCard from '../components/BrandingCard'

const CardSection = () => {
    const spanStyle = 'text-[#646b73] text-2xl lg:text-4xl font-semibold'
    const textStyle = 'text-[#ced2d4] text-2xl lg:text-4xl font-semibold'

    return (
        <>
            <div className='w-full  flex flex-col lg:flex-row items-start gap-6 lg:gap-4'>
                <div className='flex w-full lg:w-1/2 flex-col items-start pb-4 lg:pb-0 gap-0 lg:gap-1'>
                    <h1 className={spanStyle}>What I can do to</h1>
                    <h1 className={textStyle}>consistently and effectively</h1>
                    <h1 className={spanStyle}>support your business?</h1>
                </div>
                <div className='w-full lg:w-1/2 flex gap-4 lg:gap-8'>
                    <div className='w-full lg:w-1/2 '>
                        <BrandingCard
                            title="Frontend Development"
                            desc="I build responsive and interactive UIs using React, Next.js, HTML, CSS, Tailwind, and Material-UI, focusing on performance and accessibility."
                            img="frontendImg"
                        />
                    </div>
                    <div className='w-full lg:w-1/2 '>
                        <BrandingCard
                            title="Backend Development"
                            desc="I design and build robust APIs using Node.js, Express, MongoDB, and integrate with third-party services to deliver scalable backend systems."
                            img="backendImg"
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default CardSection
