import React from 'react'

interface WorkCardProps {
    title: string;
    desc: string;
    institute: string;
    startDate: string;
    endDate: string
}

const WorkExpCard: React.FC<WorkCardProps> = ({ title, desc, institute, startDate, endDate }) => {
    const spanStyle = 'text-[#646b73] text-base lg:text-2xl whitespace-nowrap font-semibold'
    const textStyle = 'text-[#ced2d4] text-lg lg:text-3xl font-semibold'
    return (
        <>
            <div className='w-full  flex flex-col lg:flex-row items-start'>
                <div className='w-full lg:w-1/4'>
                    <h4 className={spanStyle}>{startDate} - {endDate}</h4>
                </div>
                <div className='w-full lg:w-9/12  flex flex-col items-start gap-3'>
                    <div className='flex flex-col items-start gap-1'>
                        <h3 className={textStyle}>{title}</h3>
                        <h6 className={`text-[#646b73] text-lg lg:text-base whitespace-nowrap font-semibold`}>{institute}</h6>
                    </div>
                    <p className='text-[#ced2d4] text-sm lg:text-base leading-6 lg:leading-5 font-medium'>{desc}</p>
                </div>
            </div>
        </>
    )
}

export default WorkExpCard
