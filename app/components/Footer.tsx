import React from 'react'
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CallIcon from '@mui/icons-material/Call';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';

const Footer = () => {

    const labelStyle = 'text-[#ced2d4] mb-2  text-sm lg:text-xl font-semibold'
    const textStyle = 'text-[#646b73] text-sm lg:text-base cursor-pointer'
    return (
        <div className='w-full  px-2  lg:px-8'>
            <div className='w-full flex flex-col-reverse lg:flex-row items-start rounded-3xl p-4 lg:p-8'>
                <div className='w-full flex items-center justify-between py-0 lg:py-10'>
                    <div className='flex flex-col w-full items-start gap-2'>
                        <h3 className='text-[#dbddde] text-2xl  capitalize lg:text-3xl font-bold text-center'>Rithik Verma</h3>
                        <p className='text-[#72787d] font-medium text-sm lg:text-base'>
                            Crafted with passion and precision. Dedicated to building clean, scalable, and user-focused digital experiences that leave a lasting impact.
                        </p>
                        <div className='flex items-center gap-4 lg:gap-4 py-4'>
                            <div className='w-10 h-10 cursor-pointer rounded-full flex items-center justify-center bg-[#FFFFFF]'>
                                <LinkedInIcon sx={{ fontSize: '28px', color: '#000000' }} />
                            </div>
                            <div className='w-10 h-10 cursor-pointer rounded-full flex items-center justify-center bg-[#FFFFFF]'>
                                <GitHubIcon sx={{ fontSize: '28px', color: '#000000' }} />
                            </div>
                            <div className='w-10 h-10 cursor-pointer rounded-full flex items-center justify-center bg-[#FFFFFF]'>
                                <InstagramIcon sx={{ fontSize: '28px', color: '#000000' }} />
                            </div>
                        </div>
                        {/* <SentimentSatisfiedOutlinedIcon sx={{ color: '#dbddde',fontSize:'50px' }} /> */}
                    </div>
                </div>
                <div className='w-full flex flex-col lg:flex-row gap-12 lg:gap-0 py-10 items-start lg:items-start justify-between'>
                    <div>
                        {/* <h4 className={labelStyle}>Navigation</h4> */}
                        <h6 className={textStyle}>Home</h6>
                        <h6 className={textStyle}>About</h6>
                        <h6 className={textStyle}>Work</h6>
                        <h6 className={textStyle}>Contact</h6>
                    </div>
                    <div>
                        <h4 className={labelStyle}>Get In Touch</h4>
                        <div className='flex flex-col items-start gap-2'>
                            <div className='flex items-center gap-2'>
                                <LocationOnIcon sx={{ color: '#72787d' }} />
                                <h6 className={textStyle}>H no . 234 Ashoka Garden, Bhopal</h6>
                            </div>
                            <div className='flex items-center gap-2'>
                                <CallIcon sx={{ color: '#72787d' }} />
                                <h6 className={textStyle}>+91 8109931751</h6>
                            </div>
                            <div className='flex items-center gap-2'>
                                <WhatsAppIcon sx={{ color: '#72787d' }} />
                                <h6 className={textStyle}>+91 8109931751</h6>
                            </div>
                            <div className='flex items-center gap-2'>
                                <EmailIcon sx={{ color: '#72787d' }} />
                                <h6 className={textStyle}>rithikverma247@gmail.com</h6>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer
