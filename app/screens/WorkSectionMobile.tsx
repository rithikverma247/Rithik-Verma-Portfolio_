import React, { useEffect, useRef } from 'react'
import SendIcon from '@mui/icons-material/Send';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { gsap } from 'gsap';

interface AboutSectionProps {
    title: string,
    icon: React.ReactNode
}

const WorkSectionMobile = () => {
    const { headerLoaded } = useSelector((state: RootState) => state.home)
    const containerRefs = useRef<(HTMLDivElement | null)[]>([]);
    const spanStyle = 'text-[#646b73] text-3xl lg:text-7xl font-semibold'
    const textStyle = 'text-[#ced2d4] text-3xl lg:text-7xl font-semibold'
    const pspanStyle = 'text-[#646b73] text-xl lg:text-2xl font-semibold'
    const ptextStyle = 'text-[#ced2d4] text-xl lg:text-2xl font-semibold'
    const containerStyle = 'w-full flex items-center gap-2  transform translate-y-[200%] inline-block opacity-0 rotate-6'

    useEffect(() => {
        // Check if headerLoaded is true
        if (headerLoaded) {
            // Create a GSAP timeline
            const tl = gsap.timeline();

            // Animate each container with stagger
            tl.to(containerRefs.current, {
                y: 0,           // Move to its original position
                opacity: 1,     // Fade in
                duration: 1,    // Animation duration for each container
                rotate: 0,      // Reset rotation
                width: '100%',
                stagger: 0.1,   // 0.1 second delay between each container animation
                ease: 'power3.out',
            })
            // .to(availableButton.current, {
            //     opacity: 1,
            //     duration: 0.1
            // });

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
            <div className='w-full flex pt-48'>
                <div className="pb-4  flex flex-col items-start justify-start gap-1 lg:gap-4">
                    <div className='flex flex-col items-start gap-1'>
                        <div className='w-full overflow-hidden'>
                            <div
                                ref={setRef(1)}
                                className={containerStyle}
                            >

                                <h1 className='text-[#ced2d4]   text-3xl capitalize lg:text-6xl leading-0 font-bold'>
                                    Check  out some  of  
                                </h1>
                            </div>
                        </div>
                        <div className='w-full overflow-hidden'>
                            <div
                                ref={setRef(2)}
                                className={containerStyle}
                            >
                                <h1 className={spanStyle}>the projects I've </h1>
                                {/* <h1 className={spanStyle}>projects I've been</h1>
                                <h1 className={textStyle}>working on</h1> */}
                            </div>
                        </div>
                        <div className='w-full overflow-hidden'>
                            <div
                                ref={setRef(3)}
                                className={containerStyle}
                            >
                                <h1 className={spanStyle}>been</h1>
                                <h1 className={textStyle}>working on</h1>
                            </div>
                        </div>
                        <div className='w-full overflow-hidden'>
                            <div
                                ref={setRef(4)}
                                className={containerStyle}
                            >
                                <h1 className='text-[#ced2d4]   text-3xl capitalize lg:text-6xl leading-0 font-bold'>
                                    recently.
                                </h1>
                            </div>
                        </div>
                        <div className='w-full overflow-hidden mt-6 lg:mt-6'>
                            <div
                                ref={setRef(5)}
                                className={containerStyle}
                            >
                                <h6 className={pspanStyle}> Clients range from</h6>
                                <h6 className={ptextStyle}>technology</h6>
                            </div>
                        </div>
                        <div className='w-full overflow-hidden lg:mt-6'>
                            <div
                                ref={setRef(6)}
                                className={containerStyle}
                            >
                                <h6 className={pspanStyle}> comapnies through</h6>
                                <h6 className={ptextStyle}>government</h6>
                                <h6 className={pspanStyle}> to</h6>
                            </div>
                        </div>
                        <div className='w-full overflow-hidden lg:mt-6'>
                            <div
                                ref={setRef(7)}
                                className={containerStyle}
                            >
                                <h6 className={ptextStyle}>education.</h6>
                            </div>
                        </div>
                    </div>
                    
                    {/* <div className='group bg-[#000] cursor-pointer relative overflow-hidden rounded-3xl px-8 py-2 my-4 flex items-center justify-center border border-[#000]'>
                            <h6 className='text-[#FFFFFF] group-hover:text-[#000] font-semibold z-10'>Hire Now</h6>
                            <div className='w-full h-full bg-[#FFFFFF] absolute left-[-100%] group-hover:left-0 transition-all duration-300 z-0'></div>
                        </div> */}
                </div>
            </div >
        </>
    )
}


export default WorkSectionMobile
