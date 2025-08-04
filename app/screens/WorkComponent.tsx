import React from 'react'
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import WorkCard from '../components/WorkCard';

const WorkComponent = () => {
    // const project1Url = typeof Project1 === 'string' ? Project1 : Project1.src;
    // const project2Url = typeof Project2 === 'string' ? Project2 : Project2.src;
    const project1Url = '/assets/images/Project1.webp';
    const project2Url = '/assets/images/Project2.webp';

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
                <div className='w-full py-10 flex flex-col items-start gap-10'>
                    <div className='w-full flex-wrap flex gap-6'>
                        <div className='w-full lg:w-[49%] h-[50vh] lg:h-[70vh]'>
                            <WorkCard
                                title='Tradewolf'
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

export default WorkComponent
