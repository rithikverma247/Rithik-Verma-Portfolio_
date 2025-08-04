"use client";
import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image';
import Link from 'next/link';
import Button from '@mui/material/Button';
import { styled } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
// const HeaderLogo = require('../assets/HeaderLogo.png');
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { updateHeaderLoaded } from '../store/reducer';
import { RootState } from '../store/store';
import MenuDrawer from './MenuDrawer';

const Header = () => {
    const dispatch = useDispatch();
    const { loaderEnded } = useSelector((state: RootState) => state.home)
    const linkStyle = 'text-[#FFFFFF] link group font-normal text-2xl lg:text-lg relative  hover:mb-2 transition-all overflow-hidden duration-300 transform translate-y-[300%] hidden lg:inline-block opacity-0'
    const lineRefs = useRef<Array<HTMLDivElement | null>>([]);
    const textRef = useRef<HTMLAnchorElement | null>(null);
    const lineRef = useRef<HTMLDivElement | null>(null);
    const workLinkRef = useRef<HTMLAnchorElement | null>(null);
    const aboutLinkRef = useRef<HTMLAnchorElement | null>(null);
    const contectLinkRef = useRef<HTMLAnchorElement | null>(null);
    const emailButton = useRef<HTMLDivElement | null>(null);
    const menuButton = useRef<HTMLDivElement | null>(null);
    const [open, setOpen] = React.useState(false);

    const handleDownload = () => {
        const resumeUrl = '/Rithik Verma CV.pdf'; // Path to the resume file
        const link = document.createElement('a');
        link.href = resumeUrl;
        link.download = 'Rithik Verma CV.pdf'; // Suggested name for the download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    useEffect(() => {

        const textElement = textRef.current;

        if (textElement) {
            // Split the text into individual characters
            const chars = textElement.innerText.split('').map((char, i) => {
                const span = document.createElement('span');
                span.style.display = 'inline-block';
                span.style.transform = 'translateY(100px)';
                span.style.opacity = '0';
                span.textContent = char;
                return span;
            });

            textElement.innerHTML = ''; // Clear the original text
            chars.forEach((char) => textElement.appendChild(char)); // Append each span

            // Create the GSAP timeline
            const tl = gsap.timeline({
                onComplete: () => {
                    dispatch(updateHeaderLoaded(true))
                }
            });

            tl.to(
                textElement.children,
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.03,
                    duration: 0.3,
                    ease: 'ease.inOut',
                },
            )
                .to(
                    textElement, {
                    opacity: 1,
                    delay: -0.5
                }
                )
                .to(
                    aboutLinkRef.current,
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        delay: -1,
                        ease: 'ease.inOut',
                    },
                )
                .to(
                    workLinkRef.current,
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        delay: -0.9,
                        ease: 'ease.inOut',
                    },

                )
                .to(
                    contectLinkRef.current,
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        delay: -0.9,
                        ease: 'ease.inOut',
                    },
                )
                .to(
                    emailButton.current, {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    delay: -0.9,
                    ease: 'ease.inOut',
                }
                )
                .to(
                    menuButton.current, {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    delay: -1.5,
                    ease: 'ease.inOut',
                }
                );

            // Cleanup function to kill the timeline when the component unmounts
            return () => {
                tl.kill();
            };
        }
    }, []);

    // Helper function to register line refs dynamically
    const registerLineRef = (el: HTMLDivElement | null, index: number) => {
        if (el && !lineRefs.current.includes(el)) {
            lineRefs.current[index] = el;
        }
    };

    return (
        <>
            <div id='nav' className='flex items-center  overflow-hidden justify-between p-4 py-6  lg:p-8   fixed top-0 z-50 w-full '>
                <Link
                    href="/"
                    className='text-3xl overflow-hidden opacity-0 text-[#FFFFFF] font-semibold tracking-widest'
                    ref={textRef}
                >
                    /Rithik_
                </Link>
                <div className='flex items-center gap-6 lg:gap-12'>
                    {/* <Link
                        href="/about"
                        className={linkStyle}
                        ref={aboutLinkRef}
                        onMouseEnter={() => mouseEnterEvent(0)}
                        onMouseLeave={() => mouseLeaveEvent(0)}
                    >
                        About me
                        <div
                            ref={(el) => registerLineRef(el, 0)}
                            className="w-full h-[1px] transition-all duration-300 translate-x-[-100%] opacity-1 transform bg-[#FFFFFF]"
                        ></div>
                    </Link>
                    <Link
                        href="/work"
                        ref={workLinkRef}
                        className={linkStyle}
                        onMouseEnter={() => mouseEnterEvent(1)}
                        onMouseLeave={() => mouseLeaveEvent(1)}
                    >
                        Work <span className="align-super text-xs">(6)</span>
                        <div
                            ref={(el) => registerLineRef(el, 1)}
                            className="w-full h-[1px] transition-all duration-300 translate-x-[-100%] opacity-1 transform bg-[#FFFFFF]"
                        ></div>
                    </Link>
                    <Link
                        href="#"
                        ref={contectLinkRef}
                        className={linkStyle}
                        onMouseEnter={() => mouseEnterEvent(2)}
                        onMouseLeave={() => mouseLeaveEvent(2)}
                    >
                        Contact
                        <div
                            ref={(el) => registerLineRef(el, 2)}
                            className="w-full h-[1px] transition-all duration-300 translate-x-[-100%] opacity-1 transform bg-[#FFFFFF]"
                        ></div>
                    </Link> */}
                    <Link
                        href="/about"
                        className={linkStyle}
                        ref={aboutLinkRef}
                    >
                        About me
                        <span id="line1" className="line"></span>
                        <span id="line2" className="line"></span>
                    </Link>
                    <Link
                        href="/work"
                        className={linkStyle}
                        ref={workLinkRef}
                    >
                        work <span className="align-super text-xs">(6)</span>
                        <span id="line1" className="line"></span>
                        <span id="line2" className="line"></span>
                    </Link>
                    <Link
                        href="#"
                        className={linkStyle}
                        ref={contectLinkRef}
                    >
                        Contact
                        <span id="line1" className="line"></span>
                        <span id="line2" className="line"></span>
                    </Link>
                    <MenuDrawer
                        open={open}
                        handleClose={() => setOpen(false)}  // Pass handleClose prop
                    />
                    <div
                        onClick={() => setOpen(true)}
                        ref={menuButton} className='transform translate-y-[200%] opacity-0  flex lg:hidden items-center gap-2 bg-[#34383c] hover:bg-[#494c50] transition-all duration-300 cursor-pointer rounded-3xl px-5 py-3 text-white'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M4.75 3C3.7835 3 3 3.7835 3 4.75C3 5.7165 3.7835 6.5 4.75 6.5C5.7165 6.5 6.5 5.7165 6.5 4.75C6.5 3.7835 5.7165 3 4.75 3Z" fill="#E9EBEC" />
                            <path d="M12 3C11.0335 3 10.25 3.7835 10.25 4.75C10.25 5.7165 11.0335 6.5 12 6.5C12.9665 6.5 13.75 5.7165 13.75 4.75C13.75 3.7835 12.9665 3 12 3Z" fill="#E9EBEC" />
                            <path d="M19.25 3C18.2835 3 17.5 3.7835 17.5 4.75C17.5 5.7165 18.2835 6.5 19.25 6.5C20.2165 6.5 21 5.7165 21 4.75C21 3.7835 20.2165 3 19.25 3Z" fill="#E9EBEC" />
                            <path d="M4.75 10.25C3.7835 10.25 3 11.0335 3 12C3 12.9665 3.7835 13.75 4.75 13.75C5.7165 13.75 6.5 12.9665 6.5 12C6.5 11.0335 5.7165 10.25 4.75 10.25Z" fill="#E9EBEC" />
                            <path d="M12 10.25C11.0335 10.25 10.25 11.0335 10.25 12C10.25 12.9665 11.0335 13.75 12 13.75C12.9665 13.75 13.75 12.9665 13.75 12C13.75 11.0335 12.9665 10.25 12 10.25Z" fill="#E9EBEC" />
                            <path d="M19.25 10.25C18.2835 10.25 17.5 11.0335 17.5 12C17.5 12.9665 18.2835 13.75 19.25 13.75C20.2165 13.75 21 12.9665 21 12C21 11.0335 20.2165 10.25 19.25 10.25Z" fill="#E9EBEC" />
                            <path d="M4.75 17.5C3.7835 17.5 3 18.2835 3 19.25C3 20.2165 3.7835 21 4.75 21C5.7165 21 6.5 20.2165 6.5 19.25C6.5 18.2835 5.7165 17.5 4.75 17.5Z" fill="#E9EBEC" />
                            <path d="M12 17.5C11.0335 17.5 10.25 18.2835 10.25 19.25C10.25 20.2165 11.0335 21 12 21C12.9665 21 13.75 20.2165 13.75 19.25C13.75 18.2835 12.9665 17.5 12 17.5Z" fill="#E9EBEC" />
                            <path d="M19.25 17.5C18.2835 17.5 17.5 18.2835 17.5 19.25C17.5 20.2165 18.2835 21 19.25 21C20.2165 21 21 20.2165 21 19.25C21 18.2835 20.2165 17.5 19.25 17.5Z" fill="#E9EBEC" />
                        </svg>
                        <h6 className=' font-normal text-sm tracking-wider'>Menu</h6>
                    </div>
                    <div
                        onClick={handleDownload}
                        ref={emailButton} className=' transform translate-y-[200%] opacity-0 hidden lg:flex items-center gap-2 bg-[#34383c] hover:bg-[#494c50] transition-all duration-300 cursor-pointer rounded-3xl px-5 py-3 text-white'>
                        <ContentCopyIcon fontSize='small' />
                        <h6 className=' font-normal text-sm tracking-wider'>Resume</h6>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header
