import React from 'react'
import SkillsAnimation from '../components/SkillsAnimation'

const ContactSection = () => {
    // const jsImgUrl = typeof JsImg === 'string' ? JsImg : JsImg.src;
    // const htmlImgUrl = typeof HtmlImg === 'string' ? HtmlImg : HtmlImg.src;
    // const cssImgUrl = typeof CssImg === 'string' ? CssImg : CssImg.src;
    // const tsImgUrl = typeof TSImg === 'string' ? TSImg : TSImg.src;

    const jsImgUrl = '/assets/images/JsImg.webp'; 
    const htmlImgUrl = '/assets/images/HtmlImg.webp';
    const cssImgUrl = '/assets/images/CssImg.webp';
    const tsImgUrl = '/assets/images/TSImg.webp';

    const containerStyle = 'w-32 lg:w-40 h-32 lg:h-40 rounded-2xl cursor-pointer hover:scale-125 transition-all duration-400 flex items-center overflow-hidden p-6 bg-[#2d2d2d] justify-center '

    return (
        <>
            <div className='w-full '>
                <div className='w-full  flex items-center pb-6 justify-center'>
                    <h1 className='text-4xl lg:text-7xl m-auto font-bold text-[#e7e9ea]'>/Tech Stack_</h1>
                </div>
                <div className='w-full flex flex-wrap items-center py-6 lg:py-14 justify-center gap-4 lg:gap-10'>
                    <div className={containerStyle}>
                        <img src={htmlImgUrl} className='w-full h-fw-full object-contain rounded-2xl' alt="AvatrtImg" />
                    </div>
                    <div className={containerStyle}>
                        <img src={cssImgUrl} className='w-full h-fw-full object-contain rounded-2xl' alt="AvatrtImg" />
                    </div>
                    <div className={containerStyle}>
                        <img src={jsImgUrl} className='w-full h-fw-full object-contain rounded-2xl' alt="AvatrtImg" />
                    </div>
                    <div className={containerStyle}>
                        <img src={tsImgUrl} className='w-full h-fw-full object-contain rounded-2xl' alt="AvatrtImg" />
                    </div>
                </div>
                <SkillsAnimation />
            </div>
        </>
    )
}

export default ContactSection
