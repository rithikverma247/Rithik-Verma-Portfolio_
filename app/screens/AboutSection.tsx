import React, { useEffect, useRef } from 'react'
import SendIcon from '@mui/icons-material/Send';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { gsap } from 'gsap';

interface AboutSectionProps {
    title: string;
    icon: React.ReactNode;
    linkUrl: string;
}

const AboutSection = () => {
    const { headerLoaded } = useSelector((state: RootState) => state.home)
    const containerRefs = useRef<(HTMLDivElement | null)[]>([]);
    // const imageUrl = typeof AboutP === 'string' ? AboutP : AboutP.src;
    const imageUrl = '/assets/images/aboutp.png';
    const containerStyle = 'w-full flex items-center gap-2  transform translate-y-[200%] inline-block opacity-0 rotate-6'

    const linkdinUrl = 'https://www.linkedin.com/in/rithik-verma-682b83367/';
    const githubURl = 'https://github.com/rithikverma247';
    const instaURl = 'https://www.instagram.com/rv_verma._/';

    const SocialButtons: React.FC<{ title: string, icon: React.ReactNode, linkUrl: string }> = ({ title, icon, linkUrl }) => (
        <div
            onClick={() => window.open(linkUrl, '_blank')}
            className='flex items-center gap-2 cursor-pointer'
        >
            {icon}
            <h6 className='font-medium text-sm lg:text-base text-[#ced2d4]'>{title}</h6>
        </div>
    );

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

    // Handle button click
    const handleClick = () => {
        const phoneNumber = '918109931751'; // with country code
        const message = 'Hii Rithik';
        const whatsappLink = `https://wa.me/${phoneNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

        window.open(whatsappLink, '_blank', 'noopener,noreferrer');
    };

    return (
        <>
            <div className='w-full flex flex-col lg:flex-row pt-32 lg:pt-48'>
                <div className="pb-4 w-full  lg:w-1/2 flex flex-col items-start justify-start gap-1 lg:gap-4">
                    <div className='flex flex-col items-start gap-1'>
                        <div className='w-full overflow-hidden'>
                            <div
                                ref={setRef(1)}
                                className={containerStyle}
                            >
                                <div className='w-full  flex items-center overflow-hidden gap-2'>
                                    <img
                                        className='w-20 h-14 object-cover rounded-xl'
                                        src={imageUrl}
                                        alt="imageUrl"
                                    />
                                    <h2 className='text-[#646b73] ml-1 text-3xl lg:text-6xl font-semibold'>Hello, I'm</h2>
                                    <h2 className='text-[#ced2d4] text-3xl lg:text-6xl font-semibold'>Rithik</h2>
                                </div>
                            </div>
                        </div>
                        <div className='w-full overflow-hidden'>
                            <div
                                ref={setRef(2)}
                                className={containerStyle}
                            >
                                <h1 className='text-[#ced2d4]   text-3xl capitalize lg:text-6xl leading-0 font-bold'>Mern Stack Developer.</h1>
                            </div>
                        </div>
                    </div>
                    {/* <div className='group bg-[#000] cursor-pointer relative overflow-hidden rounded-3xl px-8 py-2 my-4 flex items-center justify-center border border-[#000]'>
                            <h6 className='text-[#FFFFFF] group-hover:text-[#000] font-semibold z-10'>Hire Now</h6>
                            <div className='w-full h-full bg-[#FFFFFF] absolute left-[-100%] group-hover:left-0 transition-all duration-300 z-0'></div>
                        </div> */}
                </div>

                <div className="w-full lg:w-1/2  flex flex-col items-start justify-between gap-2 lg:gap-4 ">
                    <div className=''>
                        <div className='w-full overflow-hidden'>
                            <div
                                ref={setRef(3)}
                                className={containerStyle}
                            >
                                <h4 className='text-[#c8d1d4] text-sm lg:text-xl font-semibold'>
                                    I am a Mern Stack Developer skilled in building dynamic, scalable web applications using React.js, Node.js, and Mongo DB.
                                </h4>
                            </div>
                        </div>
                        <div className='w-full overflow-hidden'>
                            <div
                                ref={setRef(4)}
                                className={containerStyle}
                            >
                                <h4 className='text-[#c8d1d4] text-sm lg:text-xl font-semibold'>
                                    My experience spans across fintech, e Commerce, and B2B platforms, where I’ve  contributed to both frontend and backend development  with a focus on performance and usability.
                                </h4>
                            </div>
                        </div>
                    </div>

                    <div className='w-full'>
                        <div className='w-full overflow-hidden'>
                            <div
                                ref={setRef(6)}
                                className={containerStyle}
                            >
                                <h4 className='text-[#9095a0] text-sm lg:text-lg whitespace-nowrap font-semibold'>
                                    I’ve worked on complex systems like trading platforms and auction portals, collaborating with cross-
                                </h4>
                            </div>
                        </div>
                        <div className='w-full overflow-hidden'>
                            <div
                                ref={setRef(7)}
                                className={containerStyle}
                            >
                                <h4 className='text-[#9095a0] text-sm lg:text-lg whitespace-nowrap font-semibold'>
                                    functional teams to deliver seamless user experiences. I’m passionate about clean code, responsive
                                </h4>
                            </div>
                        </div>
                        <div className='w-full overflow-hidden'>
                            <div
                                ref={setRef(8)}
                                className={containerStyle}
                            >
                                <h4 className='text-[#9095a0] text-sm lg:text-lg whitespace-nowrap font-semibold'>
                                    design, and continuously learning modern tech to build impactful digital products.
                                </h4>
                            </div>
                        </div>
                    </div>

                    <div className='w-full overflow-hidden'>
                        <div ref={setRef(9)} className='w-full transform translate-y-[200%] opacity-1 rotate-6 flex flex-col lg:flex-row items-start lg:items-center gap-3 lg:gap-6 py-6 lg:py-4'>
                            <div onClick={handleClick} className="flex group relative overflow-hidden items-center cursor-pointer gap-2 lg:gap-3 bg-[#ced2d4] rounded-3xl border border-[#ced2d4] w-fit px-4 lg:px-6 py-2">
                                <h6 className="font-medium text-sm lg:text-sm text-[#1b1e20] group-hover:text-[#ced2d4] z-10">
                                    Write a message
                                </h6>
                                <div className="text-[#1b1e20] group-hover:text-[#ced2d4] z-10 transition-colors duration-300">
                                    <SendIcon sx={{ fontSize: '16px' }} className="group-hover:text-[#ced2d4] transition-colors duration-300" />
                                </div>
                                <div className="w-full h-full bg-[#1a1c1e] absolute left-[-100%] group-hover:left-0 transition-all duration-300 z-0"></div>
                            </div>
                            <div className='w-full lg:w-fit flex items-center gap-3 lg:gap-6 pt-4 lg:pt-0'>
                                <SocialButtons
                                    title='Linkedin'
                                    linkUrl={linkdinUrl}
                                    icon={<LinkedInIcon sx={{ fontSize: '28px', color: '#ced2d4' }} />}
                                />
                                <SocialButtons
                                    title='Github'
                                    linkUrl={githubURl}
                                    icon={<GitHubIcon sx={{ fontSize: '28px', color: '#ced2d4' }} />}
                                />
                                <SocialButtons
                                    title='Instagram'
                                    linkUrl={instaURl}
                                    icon={<InstagramIcon sx={{ fontSize: '28px', color: '#ced2d4' }} />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AboutSection
