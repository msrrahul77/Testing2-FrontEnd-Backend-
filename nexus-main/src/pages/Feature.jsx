import React, { useEffect, useState } from 'react';
import GalleryCard from '../components/GalleryCard';

// const featureData = [
//     {
//         id: 1,
//         text1: 'Lumina Web3',
//         text2: 'Digital Product & 3D',
//         imgLink: '/images/feature/card1.jpg'
//     },
//     {
//         id: 2,
//         text1: 'Vanguard',
//         text2: 'Mobile Application',
//         imgLink: '/images/feature/card2.jpg'
//     },
//     {
//         id: 3,
//         text1: 'Kroma Studio',
//         text2: 'E-Commerce',
//         imgLink: '/images/feature/card3.jpg'
//     },
//     {
//         id: 4,
//         text1: 'Aether OS',
//         text2: 'Interface Design',
//         imgLink: '/images/feature/card4.jpg'
//     },
//     {
//         id: 5,
//         text1: 'Nova Synth',
//         text2: 'Interface Design',
//         imgLink: '/images/feature/card5.jpg'
//     },
//     {
//         id: 6,
//         text1: 'Chronos Wear',
//         text2: 'Interaction Design',
//         imgLink: '/images/feature/card6.jpg'
//     },
// ]

const Feature = () => {

    const [featureData, setFeaturedData] = useState([]);
		useEffect(() => {
			fetch('http://localhost:8000/work')
				.then(res => res.json())
				.then(data => {
                    setFeaturedData(data);
                    console.log(data)
				});
		}, []);
  return <section className="bg-gradient-to-br from-black via-[#050816] to-[#0a1f2c] text-white py-16 px-6">
			{/* Header */}
			<div className="max-w-6xl mx-auto mb-10">
				<h2 className="text-3xl font-bold mb-2">Featured Work</h2>
				<p className="text-gray-400 max-w-md">
					Explore our latest collection of premium digital products, immersive
					3D experiences, and brand identities.
				</p>
			</div>

			{/* Grid */}
			<div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
				{featureData.map(item =>
					<div className="relative group rounded-2xl overflow-hidden bg-gray-900">
						{/* Image */}
						<img
							src={item.imgLink}
							alt={item.title}
							className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
						/>

						{/* Overlay */}
						<div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition" />

						{/* Content */}
						<div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
							<div>
								<h3 className="font-semibold text-lg">
									{item.text1}
								</h3>
								<p className="text-sm text-gray-300">
									{item.text2}
								</p>
							</div>

							<button className="bg-purple-600 p-2 rounded-full hover:bg-purple-700 transition" />
						</div>
					</div>
				)}
			</div>
		</section>;
};

export default Feature;