import React from 'react'
import WorkExpCard from '../components/WorkExpCard'
import experienceData from '../../workData.json';

const WorkExperience = () => {

    return (
        <>
            <div className='w-full flex flex-col  gap-10'>
                <div className='w-fullflex flex-col items-start gap-5 lg:gap-5'>
                    <h3 className='text-3xl text-[#ced2d4] lg:text-5xl font-semibold whitespace-nowrap'>/Work Experience_</h3>
                </div>
                <div className='w-full flex flex-col items-start gap-4 lg:gap-10 py-4 lg:py-6'>
                    {experienceData?.map((item, index) => (
                        <WorkExpCard
                            key={index}
                            title={item?.designation}
                            startDate={item?.startDate}
                            endDate={item?.endDate}
                            institute={item?.name}
                            desc={item?.description}
                        />
                    ))}
                </div>
            </div>
        </>
    )
}

export default WorkExperience
