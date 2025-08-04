import React from 'react';

type ExperienceCardProps = {
    title: string;
    designation: string;
    startDate: string;
    endDate: string;
    img: string;
};

const ExperienceCard = ({
    title,
    designation,
    startDate,
    endDate,
    img,
}: ExperienceCardProps) => {
    return (
        <div className="w-full bg-[#242629] rounded-2xl flex items-center justify-between p-3 lg:p-5">
            <div className="flex w-full lg:w-4/5 items-center gap-6 lg:gap-4">
                <div className="h-16 w-1/4 lg:w-[12%] rounded-xl overflow-hidden">
                    <img
                        className="w-full h-full object-cover rounded-xl"
                        src={`/assets/images/${img}`}
                        alt={title}
                    />
                </div>
                <div>
                    {/* Mobile Date Display */}
                    <div className="flex lg:hidden items-center gap-1">
                        <p className="text-[#6b7279] whitespace-nowrap font-medium text-base">{startDate}</p>
                        <p className="text-[#6b7279] font-medium text-sm">-</p>
                        <p className="text-[#6b7279] font-medium text-sm">{endDate}</p>
                    </div>
                    <h6 className="text-[#FFFFFF] font-medium text-xl lg:text-2xl">{title}</h6>
                    <p className="text-[#6b7279] font-medium text-sm lg:text-base">{designation}</p>
                </div>
            </div>
            {/* Desktop Date Display */}
            <div className="hidden lg:flex items-center gap-1">
                <p className="text-[#6b7279] whitespace-nowrap font-medium text-sm lg:text-base">{startDate}</p>
                <p className="text-[#6b7279] font-medium text-sm lg:text-base">-</p>
                <p className="text-[#6b7279] font-medium text-sm lg:text-base">{endDate}</p>
            </div>
        </div>
    );
};

export default ExperienceCard;