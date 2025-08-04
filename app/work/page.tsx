"use client"
import React from 'react'
import { Parallax, ParallaxProvider } from 'react-scroll-parallax'
import { useSelector } from 'react-redux'
import { RootState } from '../store/store'
import ProjectSection from '../screens/ProjectSection'
import CardSection from '../screens/CardSection'
import ExperienceSection from '../screens/ExperienceSection'
import AboutSection from '../screens/AboutSection'
import WorkSection from '../screens/WorkSection'
import WorkComponent from '../screens/WorkComponent'
import WorkSectionMobile from '../screens/WorkSectionMobile'

const Page = () => {

    return (
        <ParallaxProvider>
            <div className='w-full px-4 lg:px-10  flex flex-col items-start gap-10'>
                <Parallax style={{ width: '100%' }} speed={-5}>
                    <div className='w-full hidden lg:block'> 
                        <WorkSection />
                    </div>
                    <div className='w-full block lg:hidden'> 
                        <WorkSectionMobile />
                    </div>
                </Parallax>
                <Parallax speed={15}>
                    <WorkComponent />
                </Parallax>
            </div >
        </ParallaxProvider>
    )
}

export default Page
