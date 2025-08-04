import React from 'react'
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import SentimentSatisfiedOutlinedIcon from '@mui/icons-material/SentimentSatisfiedOutlined';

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
const Footer = () => {

    const labelStyle = 'text-[#5c6065] mb-2 text-sm lg:text-lg'
    const textStyle = 'text-[#e6e8e9] text-sm lg:text-xl'
    return (
        <>
            <div className='w-full  '>
                <div className='w-full   rounded-3xl p-8'>
                    <div className='w-full flex items-center justify-between py-10'>
                        <div className='flex w-full justify-center items-center gap-2'>
                            <h3 className='text-[#dbddde] text-lg  uppercase lg:text-6xl font-bold text-center'>Rithik Verma portfolio</h3>
                            {/* <SentimentSatisfiedOutlinedIcon sx={{ color: '#dbddde',fontSize:'50px' }} /> */}
                        </div>
                    </div>
                    <div className='w-full flex border-t border-t-[#4c5258] py-10 items-center justify-between'>
                        <div>
                            <h6 className={labelStyle}>Version</h6>
                            <h4 className={textStyle}>2025 Rithik</h4>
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
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer
