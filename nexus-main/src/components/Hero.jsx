import React from 'react';

const Hero = () => {
    return (
        <div className='flex-1 w-full flex items-center justify-center'>

            {/* top div  */}
            <div className='flex flex-col items-center text-center gap-y-[32px]'>
                <div className='flex w-fit px-[16px] py-[8px] border border-white/10 rounded-[14px] items-center bg-white/10 backdrop-blur-xl justify-center gap-x-[8px]'>
                    <img className='w-[14px] aspect-square' src="/images/hero/star.png" alt="star-img" />
                    <p className='text-[#E6F0FF]'>Award-Winning Design Agency</p>
                </div>

                {/* middle part  */}

                <div className='flex flex-col gap-y-6 sm:gap-y-[32px]'>
                    <p className='lg:text-[116px] md:text-8xl text-5xl sm:text-6xl leading-[45px] sm:leading-[60px] font-bold md:leading-[90px] lg:leading-[109.44px]'>We Build Iconic
                        Brands</p>
                    <p className='md:text-[24px] text-lg text-[#8A98A6] max-w-[600px] mx-auto'>A creative agency designing digital experiences for
                        tomorrow. We blend high-end aesthetics with
                        powerful strategy to craft legendary digital
                        products.</p>
                </div>


                {/* buttons section  */}
                <div className='text-[16px] flex-wrap justify-center flex gap-x-[16px] gap-y-4'>
                    <div className=' flex items-center justify-center gap-[8px] cursor-pointer rounded-[16px] bg-[#7C3AED] font-[600] px-[32px] py-[16px]'>
                        <a href="">View Projects</a>
                        <div>
                            <img src="/images/hero/arrow-right.png" alt="arrow-right-img" />
                        </div>
                    </div>
                    <div className='border-[1px] relative z-5 backdrop-blur-[8px] shadow-[8px] rounded-[16px] cursor-pointer  bg-[#E6F0FF]/10 border-white/10  px-[32px] py-[16px]'>
                        <p className='relative z-10'>Our Expertise</p>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Hero;