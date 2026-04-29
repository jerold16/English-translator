'use client'
import React, { useState, useEffect } from 'react'

const Banner = () => {
    // We will use generated images once they are available, or placeholders.
    const images = [
        "/artifacts/banner_image_1.webp",
        "/artifacts/banner_image_2.webp",
        "/artifacts/banner_image_3.webp"
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <div className="relative w-full h-[60vh] min-h-[400px] overflow-hidden bg-slate-900 rounded-3xl shadow-2xl mt-4 mx-auto max-w-[95%]">
            {images.map((img, index) => (
                <div 
                    key={index} 
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                        index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                >
                    <div 
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${img})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent flex items-center">
                        <div className="p-10 md:p-20 text-white max-w-2xl transform transition-all duration-700 translate-y-0">
                            <span className="inline-block py-1 px-3 rounded-full bg-[#F83965]/20 text-[#F83965] border border-[#F83965]/30 text-sm font-bold tracking-widest mb-4 backdrop-blur-sm">
                                {index === 0 ? "FUTURE UI" : index === 1 ? "INNOVATION" : "PREMIUM"}
                            </span>
                            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                                {index === 0 ? "Experience The Future." 
                               : index === 1 ? "Empower Your Digital Space." 
                               : "Elegance Meets Technology."}
                            </h1>
                            <p className="text-slate-300 text-lg mb-8 max-w-lg">
                                Discover a new standard of aesthetics and functionality wrapped in a seamless glassmorphic experience.
                            </p>
                            <button className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#159A8F] to-[#4A8EFF] text-white font-bold tracking-wide shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            ))}
            
            {/* Carousel Controls */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
                {images.map((_, idx) => (
                    <button 
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            idx === currentIndex ? "bg-white w-8" : "bg-white/40 hover:bg-white/70"
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                    />
                ))}
            </div>
        </div>
    )
}

export default Banner
