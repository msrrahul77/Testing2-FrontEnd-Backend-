import React from 'react';

const CapCard = ({imgLink, title, des}) => {
    return (
        <div className='rounded-[10px]  border-[#FFFFFF0A] bg-[#0F142066]/40 flex flex-col sm:gap-y-4 gap-y-2 border p-3.5 sm:p-6 lg:p-10'>
            <div className='w-[64px] rounded-[8px] flex items-center justify-center bg-[#7C3AED33]/40 aspect-square'>
                <img src={imgLink} alt={title} />
            </div>
            <h4 className='text-[24px]  font-semibold'>{title}</h4>
            <p>{des}</p>
        </div>
    );
};

export default CapCard;