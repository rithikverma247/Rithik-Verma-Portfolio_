import React from 'react'

interface CertificateCardProps {
    title: string;
    year: string;
    institute: string;
}

const CertificateCard: React.FC<CertificateCardProps> = ({ title, year, institute }) => {
    const spanStyle = 'text-[#646b73] text-base lg:text-2xl whitespace-nowrap font-semibold'
    const textStyle = 'text-[#ced2d4] text-2xl lg:text-3xl font-semibold'
    return (
        <>
            <div className='w-full flex flex-col lg:flex-row items-start'>
                <div className='w-full lg:w-2/6'>
                    <h4 className={spanStyle}>{year}</h4>
                </div>
                <div className='w-full lg:w-4/6 flex flex-col items-start gap-3'>
                    <div className='flex flex-col items-start gap-1'>
                        <h3 className={textStyle}>{title}</h3>
                        <h6 className={`text-[#646b73] text-lg lg:text-base whitespace-nowrap font-semibold`}>{institute}</h6>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CertificateCard
