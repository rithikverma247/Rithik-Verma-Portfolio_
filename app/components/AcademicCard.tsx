import React from 'react'

interface AcademicProps{
    title:string;
    year:string;
    desc:string;
    cgpa:string;
    institute:string;
}

const AcademicCard:React.FC<AcademicProps> = ({title,year,desc,cgpa,institute}) => {
    const spanStyle = 'text-[#646b73] text-lg lg:text-2xl font-semibold'
    const textStyle = 'text-[#ced2d4] text-lg lg:text-3xl font-semibold'
    return (
        <>
            <div className='w-full flex flex-col lg:flex-row items-start'>
                <div className='w-full lg:w-1/4 flex items-start justify-between'>
                    <h4 className={spanStyle}>{year}</h4>
                    <h3 className={`text-[#ced2d4] block lg:hidden text-lg lg:text-xl font-semibold`}> {cgpa}</h3>
                </div>
                <div className='w-full lg:w-9/12 flex flex-col items-start gap-3'>
                    <div className='w-full flex flex-col lg:flex-row items-start justify-between'>
                        <div className='flex flex-col items-start gap-1'>
                            <h3 className={textStyle}>{title}</h3>
                            <h6 className={`text-[#646b73] text-lg lg:text-base font-semibold`}>{institute}</h6>
                        </div>
                        <h3 className={`text-[#ced2d4] hidden lg:block text-lg lg:text-xl font-semibold`}> {cgpa}</h3>
                    </div>
                    {/* <p className='text-[#ced2d4] text-sm lg:text-base leading-5 lg:leading-5 font-medium'>{desc}</p> */}
                    <p className='text-[#ced2d4] text-sm lg:text-base leading-6 lg:leading-5 font-medium'>{desc}</p>
                </div>
            </div>
        </>
    )
}

export default AcademicCard
