import React from 'react'
import ExperienceCard from '../components/ExperienceCard';
import experienceData from '../../workData.json';

const ExperienceSection = () => {
    return (
        <>
            <div className='w-full flex flex-col lg:flex-row  gap-10'>
                <div className='w-full lg:w-1/3 flex flex-col items-start gap-5 lg:gap-5'>
                    <h3 className='text-3xl text-[#ced2d4] lg:text-5xl font-semibold'>Work Experience</h3>
                    <p className='text-[#4a5056] text-sm lg:text-base'>
                        As a Mern-stack developer, I’ve worked on building intuitive and responsive web applications across industries like fintech, SaaS, and digital services. My focus has been on developing clean UI/UX with React.js and handling scalable backend systems using Node.js and MongoDB. I continuously enhance my skills by exploring new technologies and contributing to all stages of development.
                    </p>
                </div>
                <div className='w-full lg:w-2/3 flex flex-col items-start gap-4'>
                    {experienceData?.map((item, index) => (
                        <ExperienceCard
                            key={index}
                            title={item?.name}
                            img={item?.image}
                            designation={item?.designation}
                            startDate={item?.startDate}
                            endDate={item?.endDate}
                        />
                    ))}
                </div>
            </div>
        </>
    )
}

export default ExperienceSection
