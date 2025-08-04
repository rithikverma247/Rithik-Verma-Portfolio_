"use client"
import React from 'react'
import { Parallax, ParallaxProvider } from 'react-scroll-parallax'
import AboutSection from '../screens/AboutSection'
import AcademicSection from '../screens/AcademicSection'
import WorkExperience from '../screens/WorkExperience'
import CertificationsSection from '../screens/CertificationsSection'
import TechStackSection from '../screens/TechStackSection'

const Page = () => {

    return (
        <ParallaxProvider>
            <div className='w-full px-4 lg:px-10 flex flex-col items-start gap-10'>
                <Parallax style={{ width: '100%' }} speed={5}>
                    <AboutSection />
                </Parallax>
                <Parallax speed={15} className='w-full'>
                    <TechStackSection />
                </Parallax>
                <Parallax speed={15} className='w-full'>
                    <div className='w-full'>
                        <WorkExperience />
                    </div>
                </Parallax>
                <Parallax speed={20} className='w-full'>
                    <div className='w-full'>
                        <AcademicSection />
                    </div>
                </Parallax>
                <Parallax speed={20} className='w-full'>
                    <CertificationsSection />
                </Parallax>
            </div >
        </ParallaxProvider>
    )   
}   

export default Page
