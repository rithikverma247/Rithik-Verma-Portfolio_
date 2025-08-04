import React from 'react'
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
// import Project1 from '../assets/images/WOLFimg.jpg'
// import Project2 from '../assets/images/SDPimg.jpg'
// import Project3 from '../assets/images/Signizyimg.jpg'
import ProjectCard from '../components/ProjectCard'
import { Parallax } from 'react-scroll-parallax';
import WorkCard from '../components/WorkCard';

const ProjectSection = () => {
    // const project1Url = typeof Project1 === 'string' ? Project1 : Project1.src;
    // const project2Url = typeof Project2 === 'string' ? Project2 : Project2.src;
    // const project3Url = typeof Project3 === 'string' ? Project3 : Project3.src;/

    const project1Url = '/assets/images/WOLFimg.jpg';
    const project2Url = '/assets/images/SDPimg.jpg'
    const project3Url = '/assets/images/Signizyimg.jpg'

    return (
        <>
            <div className='w-full py-12'>
                <div className='w-full flex items-center justify-between '>
                    <h1 className='text-[#ced2d4] text-2xl lg:text-5xl font-semibold'><span className='text-[#646b73]'>Latest </span>Projects</h1>
                    <div className='flex items-center justify-center gap-1 lg:gap-2 px-3 lg:px-6 hover:bg-[#34383c] hover:border-transparent cursor-pointer transition-all duration-300 py-3 border rounded-3xl border-white'>
                        <h6 className='text-[#FFFFFF] tracking-wider text-xs lg:text-base'>check out all</h6>
                        <ChevronRightIcon fontSize='small' sx={{ color: '#FFFFFF' }} />
                    </div>
                </div>
                <div className='w-full py-10 hidden lg:flex flex-col items-start gap-10'>
                    <div className='w-full  h-[70vh]  justify-between flex gap-6'>
                        <ProjectCard
                            width='w-3/5'
                            title='MP e Service'
                            height='full'
                            isSmall={false}
                            img={project1Url}  // Correct: passing the variable `project2Url` containing the image URL
                        />
                        <ProjectCard
                            width='w-2/5'
                            title='MP e Service'
                            height='full'
                            isSmall={true}
                            img={project2Url}  // Correct: passing the variable `project2Url` containing the image URL
                        />
                    </div>
                    <div className='w-full h-[120vh] gap-6 flex'>
                        <div className='w-1/2 h-full flex flex-col gap-6'>
                            <div className='w-full h-1/2'>
                                <ProjectCard
                                    width='w-full'
                                    height='full'
                                    title='MP e Service'   
                                    isSmall={false} 
                                    img={project3Url}  // Correct: passing the variable `project2Url` containing the image URL
                                />
                            </div>
                            <div className='w-full h-1/2 flex items-center gap-6'>
                                <div className='w-1/2 h-full'>
                                    <ProjectCard
                                        width='w-full'
                                        height='full'
                                        title='MP e Service'
                                        isSmall={true}
                                        img={project2Url}  // Correct: passing the variable `project2Url` containing the image URL
                                    />
                                </div>
                                <div className='w-1/2 h-full'>
                                    <ProjectCard
                                        width='w-full'
                                        height='full'
                                        title='MP e Service'
                                        isSmall={true}
                                        img={project1Url}  // Correct: passing the variable `project2Url` containing the image URL
                                    />
                                </div>
                            </div>
                        </div>
                        <div className='w-1/2 h-full '>
                            <ProjectCard    
                                width='w-full'
                                height='full'
                                title='MP e Service'
                                isSmall={false}
                                img={project2Url}  // Correct: passing the variable `project2Url` containing the image URL
                            />
                        </div>
                    </div>
                </div>
                <div className='w-full py-10 flex lg:hidden flex-col items-start gap-10'>
                    <div className='w-full flex-wrap flex gap-6'>
                        <div className='w-full lg:w-[49%] h-[50vh] lg:h-[70vh]'>
                            <WorkCard
                                title='MP e Service'
                                height='full'
                                img={project1Url}  // Correct: passing the variable `project2Url` containing the image URL
                            />
                        </div>
                        <div className='w-full lg:w-[49%] h-[50vh] lg:h-[70vh]'>
                            <WorkCard
                                title='Signizy'
                                height='full'
                                img={project2Url}  // Correct: passing the variable `project2Url` containing the image URL
                            />
                        </div>
                        <div className='w-full lg:w-[49%] h-[50vh] lg:h-[70vh]'>
                            <WorkCard
                                title='Signizy'
                                height='full'
                                img={project1Url}  // Correct: passing the variable `project2Url` containing the image URL
                            />
                        </div>
                        <div className='w-full lg:w-[49%] h-[50vh] lg:h-[70vh]'>
                            <WorkCard
                                title='Signizy'
                                height='full'
                                img={project2Url}  // Correct: passing the variable `project2Url` containing the image URL
                            />
                        </div>
                        <div className='w-full lg:w-[49%] h-[50vh] lg:h-[70vh]'>
                            <WorkCard
                                title='Signizy'
                                height='full'
                                img={project1Url}  // Correct: passing the variable `project2Url` containing the image URL
                            />
                        </div>
                        <div className='w-full lg:w-[49%] h-[50vh] lg:h-[70vh]'>
                            <WorkCard
                                title='Signizy'
                                height='full'
                                img={project2Url}  // Correct: passing the variable `project2Url` containing the image URL
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )    
}

export default ProjectSection
