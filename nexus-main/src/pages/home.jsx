import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Feature from './Feature';
import Capablities from './Capablities';

const Home = () => {
    return (
        <div className=' flex flex-col px-2'>
            <Navbar/>
            {/* hero middle section  */}
            <Hero />
            <Feature></Feature>
            <Capablities></Capablities>
        </div>
    );
};

export default Home;