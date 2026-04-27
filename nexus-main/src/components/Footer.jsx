import React from 'react';

const Footer = () => {
    return (
        <div className='lg:pt-[80px] py-6 lg:pb-[40px] flex-wrap px-2 gap-4 flex items-center justify-between text-[14px]  border-t border-[#FFFFFF0A]'>
            <div>
                <a className='cursor-pointer' href="">
                    <img src="/images/navbar/icon.png" alt="main-icon" />
                </a>
            </div>
            <p className='text-[#8A98A6]'>© 2025 Nexus Creative Agency. All rights reserved.</p>
            <div className='font-medium flex  gap-x-[24px]'>
                <a href="">Twitter</a>
                <a href="">Instagram</a>
                <a href="">Dribbble</a>
            </div>
        </div>
    );
};

export default Footer;