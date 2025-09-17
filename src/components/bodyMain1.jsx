
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function BodyMain1(){

    const [imageUploaded, setImageUploaded] = useState(0)

    const imageData = [
        {
            src: "/images-main/medium-shot-business-women-high-five.jpeg",
            alt: "business women high five",
            title: "Transform Your idea into Reality-software development",
            description: "Build tailor-made software solutions that match your unique business needs. From ideation to deployment, we deliver scalable and secure applications",
            buttonText: "GET STARTED!"
        },
        {
            src: "/images-main/team-meeting-renewable-energy-project.jpeg",
            alt: "team meeting renewable energy project",
            title: "UX/UI Design Excellence - Design That Inspires",
            description: "Elevate your user experience with intuitive, engaging, and aesthetically pleasing designs that captivate and convert.",
            buttonText: "EXPLORE SERVICE"
        },
        {
            src: "/images-main/two-business-partners-working-together-office-computer.jpeg",
            alt: "two business partners working together",
            title: "Mobile & Web Applications - Future-Ready Applications",
            description: "Develop cutting-edge mobile and web apps that empower your business to thrive in a digital-first world",
            buttonText: "CONTACT US!"
        }
    ]

    useEffect(() => {
        const interval = setInterval(() => {
            setImageUploaded((prevIndex) => (prevIndex + 1) % imageData.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return(
        <div className="relative w-full">
            {/* Contenedor principal con todas las imágenes */}
            <div className="relative h-screen sm:h-screen md:h-screen lg:h-screen xl:h-screen">
                {imageData.map((image, index) => (
                    <div 
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-500 ${
                            imageUploaded === index ? 'opacity-100' : 'opacity-0'
                        }`}
                    >
                        <img 
                            className="w-full h-full object-cover object-center" 
                            src={image.src} 
                            alt={image.alt}
                            loading="eager"
                        />
                    </div>
                ))}
                
                
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 md:bottom-8 md:left-8 md:right-8 lg:bottom-16 lg:left-16 lg:right-16 z-10 max-w-4xl">
                    <h1 className="text-white font-bold text-xl sm:text-2xl md:text-3xl lg:text-5xl xl:text-6xl mb-2 sm:mb-3 md:mb-4 leading-tight drop-shadow-lg">
                        {imageData[imageUploaded].title}
                    </h1>
                    <p className="text-white text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-3 sm:mb-4 md:mb-6 leading-relaxed opacity-90 drop-shadow-lg">
                        {imageData[imageUploaded].description}
                    </p>
                    {imageData[imageUploaded].buttonText === "GET STARTED!" ? (
                        <Link href="/process-and-tech">
                            <button className="bg-white text-black font-semibold rounded-full px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 text-sm sm:text-base md:text-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-lg">
                                {imageData[imageUploaded].buttonText}
                            </button>
                        </Link>
                    ) : imageData[imageUploaded].buttonText === "EXPLORE SERVICE" ? (
                        <a href="#service">
                            <button className="bg-white text-black font-semibold rounded-full px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 text-sm sm:text-base md:text-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-lg">
                                {imageData[imageUploaded].buttonText}
                            </button>
                        </a>
                    ) : imageData[imageUploaded].buttonText === "CONTACT US!" ? (
                        <Link href="/schedule-a-call">
                            <button className="bg-white text-black font-semibold rounded-full px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 text-sm sm:text-base md:text-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-lg">
                                {imageData[imageUploaded].buttonText}
                            </button>
                        </Link>
                    ) : imageData[imageUploaded].buttonText === "Discover Our Services" ? (
                        <a href="#service">
                            <button className="bg-white text-black font-semibold rounded-full px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 text-sm sm:text-base md:text-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-lg">
                                {imageData[imageUploaded].buttonText}
                            </button>
                        </a>
                    ) : (
                        <button className="bg-white text-black font-semibold rounded-full px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 text-sm sm:text-base md:text-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-lg">
                            {imageData[imageUploaded].buttonText}
                        </button>
                    )}
                </div>
            </div>

          
            <div className="absolute right-2 bottom-2 z-20 flex flex-row space-x-2 sm:right-3 sm:bottom-3 sm:space-x-3 md:right-4 md:bottom-4 md:space-x-4 lg:right-2 lg:top-1/2 lg:transform lg:-translate-y-1/2 lg:flex-col lg:space-x-0 lg:space-y-2 xl:right-3 xl:space-y-3">
                {imageData.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setImageUploaded(index)}
                        className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 rounded-full border-2 transition-all duration-300 ${
                            imageUploaded === index 
                                ? 'bg-white border-white' 
                                : 'bg-transparent border-white hover:bg-white/50'
                        }`}
                        aria-label={`Seleccionar imagen ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    )
}