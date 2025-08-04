"use client"
import React, { useEffect, useRef } from 'react'
import Button from '@mui/material/Button';
import { styled } from '@mui/material';
import { gsap } from 'gsap';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';

const MainSectionMobile = () => {
    const { headerLoaded } = useSelector((state: RootState) => state.home)
    const containerRefs = useRef<(HTMLDivElement | null)[]>([]);
    const availableButton = useRef<HTMLDivElement | null>(null);
    // const prn1url = typeof Prn1 === 'string' ? Prn1 : Prn1.src;
    const prn1url = '/assets/images/Prn1.png'

    const spanStyle = 'text-[#646b73] text-3xl lg:text-7xl font-semibold'
    const textStyle = 'text-[#ced2d4] text-3xl lg:text-7xl font-semibold'
    const containerStyle = 'w-full flex items-start gap-2  transform translate-y-[100%] inline-block opacity-0 rotate-6'


    useEffect(() => {
        // Check if headerLoaded is true
        if (headerLoaded) {
            // Create a GSAP timeline
            const tl = gsap.timeline();

            // Animate each container with stagger
            tl.to(containerRefs.current, {
                y: 0,           // Move to its original position
                opacity: 1,     // Fade in
                duration: 0.5,    // Animation duration for each container
                rotate: 0,      // Reset rotation
                stagger: 0.1,   // 0.1 second delay between each container animation
                ease: 'ease.inOut',
            })
                .to(availableButton.current, {
                    opacity: 1,
                    duration: 0.1
                });

            // Cleanup function to kill the timeline when the component unmounts
            return () => {
                tl.kill();
            };
        }
    }, [headerLoaded]);


    // Ref callback function
    const setRef = (index: number) => (el: HTMLDivElement | null) => {
        containerRefs.current[index] = el;
    };


    return (
        <>
            <div className='w-full relative flex flex-col justify-end h-screen gap-10 pb-32'>
                <div ref={availableButton} className='flex w-fit cursor-pointer items-center opacity-0 gap-2 bg-[#34383c] hover:bg-[#494c50] transition-all duration-300 rounded-3xl px-5 py-3 text-white'>
                    <div className='w-2 h-2 rounded-full bg-[#33ff00]'></div>
                    <h6 className=' whitespace-nowrap font-normal text-sm tracking-wider'>Available for work</h6>
                </div>
                <div className='flex  flex-col items-start gap-1'>
                    <div className='w-full overflow-hidden'>
                        <div
                            ref={setRef(0)}
                            className={containerStyle}
                        >
                            <div className={'flex items-center gap-1'}>
                                <h2 className={spanStyle}>I'm Rithik</h2>
                                <img
                                    className='w-10 h-10 mx-2 object-cover rounded-xl'
                                    src={prn1url}
                                    alt="imageUrl"
                                />
                            </div>
                            <h1 className={spanStyle}> - a </h1>
                        </div>
                    </div>
                    <div className='w-full overflow-hidden'>
                        <div
                            ref={setRef(1)}
                            className={containerStyle}
                        >
                            <h1 className={textStyle}>Mern stack developer</h1>
                        </div>
                    </div>
                    <div className='w-full overflow-hidden'>
                        <div
                            ref={setRef(2)}
                            className={containerStyle}
                        >
                            <h1 className={spanStyle}>from Bhopal,</h1>
                            <h1 className={textStyle}>focusing on </h1>
                        </div>
                    </div>
                    <div className='w-full overflow-hidden'>
                        <div
                            ref={setRef(3)}
                            className={containerStyle}
                        >
                            <h1 className={spanStyle}>building functional  </h1>
                        </div>
                    </div>
                    <div className='w-full overflow-hidden'>
                        <div
                            ref={setRef(4)}
                            className={containerStyle}
                        >
                            <h1 className={textStyle}>websites that will</h1>
                        </div>
                    </div>
                    <div className='w-full overflow-hidden'>
                        <div
                            ref={setRef(5)}
                            className={containerStyle}
                        >
                            <h1 className={spanStyle}>increase conversion</h1>
                        </div>
                    </div>
                    <div className='w-full overflow-hidden'>
                        <div
                            ref={setRef(6)}
                            className={containerStyle}
                        >
                            <h1 className={textStyle}>and help reach</h1>
                        </div>
                    </div>
                    <div className='w-full overflow-hidden'>
                        <div
                            ref={setRef(7)}
                            className={containerStyle}
                        >
                            <h1 className={spanStyle}>customers.</h1>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default MainSectionMobile
