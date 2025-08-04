import React from 'react';
import CertificateCard from '../components/CertificateCard';

const certifications = [
    {
        title: 'Frontend Development',
        year: 'March 2023',
        institute: 'Sheryians Coding School',
    },
    {
        title: 'Backend Development',
        year: 'August 2023',
        institute: 'Sheryians Coding School',
    },
    {
        title: 'React JS & Next JS',
        year: 'December 2023',
        institute: 'Sheryians Coding School',
    },
];

const CertificationsSection = () => {
    return (
        <div className="w-full flex flex-col gap-10">
            <div className="w-full flex flex-col items-start gap-5 lg:gap-5">
                <h3 className="text-3xl text-[#ced2d4] lg:text-5xl font-semibold whitespace-nowrap">
                    Certifications
                </h3>
            </div>
            <div className="w-full flex flex-col items-start gap-4 lg:gap-10 py-4 lg:py-6">
                {certifications.map((cert, index) => (
                    <CertificateCard
                        key={index}
                        title={cert.title}
                        year={cert.year}
                        institute={cert.institute}
                    />
                ))}
            </div>
        </div>
    );
};

export default CertificationsSection;