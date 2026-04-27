import React from 'react';
import { Link } from 'react-router';

const Navbar = () => {
    return (
        <div className='border-[1px] backdrop-blur-xl bg-[#0F142066]/40 mt-2.5 sm:mt-5 rounded-[16px] border-white/10 sm:px-[32px] px-3 py-4.5 sm:py-[16px] text-[#E6F0FF] flex items-center justify-between sm:h-[81px] '>
            <div>
                <a className='cursor-pointer' href="">
                    <img src="/images/navbar/icon.png" alt="main-icon" />
                </a>
            </div>
            <div className='capitalize  hidden text-[14px] font-medium sm:flex items-center justify-center gap-x-4'>
                <a className='cursor-pointer ' href="">Work</a>

                <a className='cursor-pointer ' href="">studio</a>
                <a className='cursor-pointer ' href="">services</a>
                <a className='cursor-pointer ' href="">insights</a>
                <Link to='/edit'></Link>
            </div>
            <div className='capitalize'>
                <a className=' border-[1px] border-white/10 font-semibold rounded-[16px] px-[24px] py-[12px]' href="">let's talk</a>
            </div>
        </div>
    );
};

export default Navbar;