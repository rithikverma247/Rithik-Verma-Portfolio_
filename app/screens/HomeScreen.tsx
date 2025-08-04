"use client"
import React from 'react'
import MainSection from './MainSection'
import ProjectSection from './ProjectSection'
import CardSection from './CardSection'
import ExperienceSection from './ExperienceSection'
import { Parallax, ParallaxProvider } from 'react-scroll-parallax'
import ContactSection from './ContactSection'
import SkillsSection from './SkillsSection'
import MainSectionMobile from './MainSectionMobile'

const HomeScreen = () => {

    return (
        <ParallaxProvider>
            <div className='w-full px-4 lg:px-10 flex flex-col items-start gap-10'>
                {/* <Loader /> */}
                <Parallax speed={-15}>
                    <div className='hidden lg:block w-full'>
                        <MainSection />
                    </div>
                    <div className='w-full block lg:hidden'>
                        <MainSectionMobile />
                    </div>
                </Parallax>
                <Parallax speed={15}>
                    <ProjectSection />
                </Parallax>
                <Parallax speed={20} className="w-full">
                    <div className="w-full">
                        <SkillsSection />
                    </div>
                </Parallax>
                <Parallax speed={25}>
                    <CardSection />
                </Parallax>
                <Parallax speed={25}>
                    <ExperienceSection />
                </Parallax>
                <Parallax speed={25}>
                    <ContactSection />
                </Parallax>
            </div>
        </ParallaxProvider>
    )
}

export default HomeScreen
