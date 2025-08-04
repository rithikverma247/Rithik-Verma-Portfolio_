import React from 'react'
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import SentimentSatisfiedOutlinedIcon from '@mui/icons-material/SentimentSatisfiedOutlined';
import { Button } from '@mui/material';


interface SocialButtonsProps {
    title: string;
    icon: React.ReactNode; // icon can be any React node
}


// Use the interface in your functional component
const SocialButtons: React.FC<SocialButtonsProps> = ({ title, icon }) => (
    <div className="flex items-center gap-2">
        {icon}
        <h6 className="font-medium text-sm lg:text-base text-[#dbddde]">{title}</h6>
    </div>
);
const ContactSection = () => {
    // const imgUrl = typeof AvatrtImg === 'string' ? AvatrtImg : AvatrtImg.src;
    const imgUrl = '/assets/images/AvatartImg.avif'

    const email = 'rithikverma247@gmail.com';
    const subject = 'Hello,';
    const body = 'contact me'
    // Construct the mailto link
    const mailtoLink = `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

    // Handle button click
    const handleClick = () => {
        const phoneNumber = '918109931751'; // with country code
        const message = 'Hii Rithik';
        const whatsappLink = `https://wa.me/${phoneNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

        window.open(whatsappLink, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className='w-full '>
            <div className='w-full bg-[#2e3235]  rounded-3xl px-0 lg:px-8'>
                <div className='w-full flex flex-col  lg:flex-row items-center justify-start '>
                    <div className='flex  items-start justify-start  gap-2'>
                        <img src={imgUrl} className="w-96 h-96" alt="AvatrtImg" />
                    </div>
                    <div className='flex py-14 lg:py-0 flex-col lg:flex-row items-start lg:items-center justify-center  gap-12 lg:gap-44  px-6 lg:px-16'>
                        <div className='w-full lg:w-3/ flex flex-col items-start gap-3'>
                            <h1 className='text-3xl lg:text-6xl text-[#e2e2e3] font-bold'>Let's Create <br />Magic Together.</h1>
                            <p className='text-[#757b81] text-base lg:text-lg font-semibold'>If you appreciate my work or would like to connect feel free <br /> to reech out me anytime.</p>
                        </div>
                        <Button
                            variant="contained"
                            size='large'
                            sx={{
                                backgroundColor: '#FFFFFF',
                                color: '#000000',
                                width: 'fit-content',
                                height: 'fit-content',
                                textTransform: 'capitalize',
                                whiteSpace: 'nowrap',
                                '&:hover': {
                                    backgroundColor: '#FFFFFF',
                                }
                            }}
                            onClick={handleClick}
                        >
                            Get in touch
                        </Button>
                    </div>
                </div>
                {/* <div className='w-full flex border-t border-t-[#4c5258] py-10 items-center justify-between'>
                        <div>
                            <h6 className={labelStyle}>Version</h6>
                            <h4 className={textStyle}>2024 Arbaz</h4>
                        </div>
                        <div>
                            <h6 className={labelStyle}>Localtime</h6>
                            <h4 className={textStyle}>21:22 UTC+1 Poznań, Bhopal</h4>
                        </div>
                        <div>
                            <h6 className={labelStyle}>Socials</h6>
                            <div className='flex items-center gap-4 text-[#dbddde]'>
                                <SocialButtons
                                    title='Linkedin'
                                    icon={<LinkedInIcon sx={{ fontSize: '28px' }} />}
                                />
                                <SocialButtons
                                    title='Github'
                                    icon={<GitHubIcon sx={{ fontSize: '28px' }} />}
                                />
                                <SocialButtons
                                    title='Instagram'
                                    icon={<InstagramIcon sx={{ fontSize: '28px' }} />}
                                />
                            </div>
                        </div>
                    </div> */}
            </div>
        </div>
    )
}

export default ContactSection
