import React from 'react';
import AcademicCard from '../components/AcademicCard';

const academicData = [
    {
        title: 'Batchelor of Technology',
        year: '2020 - 2023',
        desc: 'Bachelor of Technology in Computer Science and Engineering, with a focus on software development, computer networks. Developed a strong foundation in programming language Python. Engaged in various projects of web development. Actively participated in coding competitions, hackathons.',
        institute: 'Sagar Institute of Research & Technology (SIRT), Bhopal.',
        cgpa: '🧑🏽‍🎓 8.50 CGPA',
    },
    {
        title: 'Diploma in Civil Engineering',
        year: '2016 - 2020',
        desc: 'Diploma Civil Engineering student focused on design and drafting, skilled in AutoCAD and 3ds Max. Experienced in creating 2D/3D building plans, layouts, and structural designs.',
        institute: 'Trinity Institute of Technology and Research, Bhopal.',
        cgpa: '📚 6.81 CGPA',
    },
    {
        title: 'Higher Secondary School',
        year: '2015 - 2016',
        desc: 'Completed secondary education with a focus on core subjects such as Mathematics, Science, and English. Achieved distinction in the board examinations and participated in the school’s sports and cultural events.',
        institute: 'Century Convent Hr.sec School, Bhopal',
        cgpa: '🎒 54.9 CGPA',
    },
];

const AcademicSection = () => {
    return (
        <div className="w-full flex flex-col gap-10">
            <div className="w-full flex flex-col items-start gap-5 lg:gap-5">
                <h3 className="text-3xl text-[#ced2d4] lg:text-5xl font-semibold whitespace-nowrap">
                    /Academic Experience_
                </h3>
            </div>
            <div className="w-full flex flex-col items-start gap-4 lg:gap-10 py-4 lg:py-6">
                {academicData.map((item, index) => (
                    <AcademicCard
                        key={index}
                        title={item.title}
                        year={item.year}
                        desc={item.desc}
                        institute={item.institute}
                        cgpa={item.cgpa}
                    />
                ))}
            </div>
        </div>
    );
};

export default AcademicSection;