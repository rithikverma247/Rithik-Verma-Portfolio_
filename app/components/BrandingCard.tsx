import React from 'react';

interface BrandingCardProps {
    title: string;
    desc: string;
    img: string
}

const BrandingCard: React.FC<BrandingCardProps> = ({ title, desc, img }) => {
    const figmaImgUrl = '/assets/images/figmasvg.svg';

    return (
        <div className='w-full bg-[#242629] rounded-3xl py-12 px-6 flex flex-col items-start gap-2 lg:gap-6'>
            <div className='w-12 lg:w-16 h-12 lg:h-16 flex items-center justify-center my-4 lg:my-0 bg-[#FFFFFF] rounded-md lg:rounded-xl'>
                <img className='w-1/2 h-1/2 object-contain' src={figmaImgUrl} alt="Figma logo" />
            </div>
            <h6 className='text-[#e7e9ea] text-2xl lg:text-3xl'>{title}</h6>
            <p className='text-[#717980] text-base lg:text-base'> {desc}</p>
        </div>
    );
};

export default BrandingCard;
