import React from 'react';
import CapCard from '../components/CapCard';

const CapabilitiesData = [
    {
        id: 1,
        logoLink: '/images/capablities/capImg1.png',
        title: 'Digital Products',
        des: `End-to-end product design and
                engineering. We build high-performance
                web and mobile applications with
                impeccable UI/UX.`
    },
    {
        id: 2,
        logoLink: '/images/capablities/capImg2.png',
        title: '3D & Motion',
        des: `Cinematic 3D rendering and immersive
                animations that elevate your brand
                narrative and captivate your audience.`
    },
    {
        id: 3,
        logoLink: '/images/capablities/capImg3.png',
        title: 'Brand Strategy',
        des: `Data-driven strategy to position your
                brand as a market leader. We create
                cohesive identities that scale.`
    },
]

const Capablities = () => {
    return (
        <div className='py-[5%] px-2'>
            {/* top texts  */}
            <div className='text-center flex flex-col gap-y-2'>
                <h2 className='font-bold text-4xl sm:text-[48px]'>Our Capabilities</h2>
                <p className='max-w-[500px] leading-tight text-sm sm:text-[18px] mx-auto text-[#8A98A6]'>We are a multi-disciplinary studio leveraging future-
                    ready technologies to craft industry-leading platforms.</p>
            </div>

            {/* Capablities card section  */}
            <section className='py-[5%] grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3  gap-[24px]'>
                {
                    CapabilitiesData.map(item=>{
                        return <CapCard key={item.id} imgLink={item.logoLink} title={item.title} des={item.des}/>
                    })
                }
            </section>

        </div>
    );
};

export default Capablities;