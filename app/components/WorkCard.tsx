import React from 'react'
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

interface WorkCardProps {
    title: string;
    img: string;
    height: string;
}

const WorkCard: React.FC<WorkCardProps> = ({ title, img, height, }) => {
 

    return (
        <>
            <div className='w-full group h-full my-4 lg:my-16  flex flex-col items-start gap-2 lg:gap-4'>
                <div className={`w-full group transition-all duration-300 cursor-pointer relative h-${height}  overflow-hidden rounded-3xl `}>
                    <img className='w-full group-hover:scale-110 transition-all duration-300 h-full object-cover' src={img} alt="Project1" />
                </div>
                <div className="  transition-all duration-300 w-full rounded-3xl">
                    <div className="w-full    rounded-full py-2 flex items-center justify-between">
                        <div className="text-white">
                            <div className="flex items-center gap-2">
                                <span className="">✦</span>
                                <h5 className='text-sm lg:text-2xl text-[#FFFFFF]'>{title}</h5>
                            </div>
                            <div className="">
                                <p className='text-sm lg:text-lg text-[#FFFFFF]'>Product design — 2025</p>
                            </div>
                        </div>
                        <div className={`flex items-center gap-2 group-hover:bg-[#716e6e]/30 group-hover:border-transparent cursor-pointer transition-all duration-300 text-[#FFFFFF] border border-[#FFFFFF] rounded-full  px-5 py-3`}>
                            <p className="tracking-wider  text-sm lg:text-base">Learn more</p>
                            <OpenInNewIcon fontSize='small' />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default WorkCard
