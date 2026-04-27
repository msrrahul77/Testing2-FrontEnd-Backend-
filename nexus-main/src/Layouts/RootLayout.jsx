import React from 'react';
import Home from '../pages/home';
import Feature from '../pages/Feature';
import Capablities from '../pages/Capablities';
import Navbar from './../components/Navbar';
import Footer from './../components/Footer';
import { Outlet } from 'react-router';


const RootLayout = () => {
    return (
        <div className='bg-[#0b0b10] text-white'>
            <div className='mx-auto max-w-300'>
                {/* <Navbar></Navbar> */}

                <Outlet />
                {/* <Footer></Footer> */}

                {/* <Home/>
                <Feature/>
                <Capablities />

                <Footer /> */}

            </div>
        </div>
    );
};

export default RootLayout;