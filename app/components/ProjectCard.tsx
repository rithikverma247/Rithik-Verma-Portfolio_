import React from 'react'
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

interface ProjectCardProps {
    title: string;
    img: string;
    width: string;
    height: string;
    isSmall: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, img, width, height, isSmall }) => {

    return (
        <>
            <div className={`${width} group transition-all duration-300 cursor-pointer relative h-${height}  overflow-hidden rounded-3xl `}>
                <img className='w-full group-hover:scale-110 transition-all duration-300 h-full object-cover' src={img} alt="Project1" />
                <div className="absolute bottom-6 opacity-0 group-hover:opacity-100 transition-all duration-300 w-full rounded-3xl">
                    <div className="w-11/12 m-auto bg-[#716e6e]/30 backdrop-blur-lg rounded-full pr-5 pl-10 py-2 flex items-center justify-between">
                        <div className="text-white">
                            <div className="flex items-center gap-2">
                                <span className="">✦</span>
                                <h5 className='text-sm lg:text-2xl text-[#FFFFFF]'>{title}</h5>
                            </div>
                            <div className="">
                                <p className='text-sm lg:text-lg text-[#FFFFFF]'>Product design — 2025</p>
                            </div>
                        </div>
                        <div className={`flex items-center gap-2 text-[#FFFFFF] border border-[#FFFFFF] rounded-full ${isSmall ? 'p-3' : ' px-5 py-3'}`}>
                            {!isSmall ?
                                <p className="tracking-wider  text-sm lg:text-base">Learn more</p>
                                : null}
                            <OpenInNewIcon fontSize='small' />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProjectCard
