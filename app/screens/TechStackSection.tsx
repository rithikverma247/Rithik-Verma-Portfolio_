import React from 'react'
import CertificateCard from '../components/CertificateCard'
import SkillsAnimation from '../components/SkillsAnimation'

const TechStackSection = () => {

    return (
        <>
            <div className='w-full flex flex-col  gap-10'>
                <div className='w-fullflex flex-col items-start gap-5 lg:gap-5'>
                    <h3 className='text-3xl text-[#ced2d4] lg:text-5xl font-semibold whitespace-nowrap'>Tech Stacks</h3>
                </div>
                <div className='w-full flex flex-col items-start gap-4 lg:gap-10 py-4 lg:py-6'>
                    <SkillsAnimation />
                </div>
            </div>
        </>
    )
}

export default TechStackSection
