import React from 'react';

interface AboutUsCardProps {
    title: string;
    text: string;
}

const AboutUsCard: React.FC<AboutUsCardProps> = ({ title, text }) => {
    return (
        <div className='border-2 rounded-md border-dashed border-zinc-500 flex flex-col items-center mx-auto text-white p-6 gap-4'>
            <div className='relative w-full'>
                <img src="/Buffalo.svg" alt="" />
                <div className='absolute inset-0 flex top-5 items-center justify-center'>
                    <span className='text-4xl'>{title}</span>
                </div>
            </div>
            
            <h1>{text.toUpperCase()}</h1>
        </div>
    );
};

export default AboutUsCard;
