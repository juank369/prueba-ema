'use client';

import { useState } from 'react';

export default function BodyMain4(){
    const [selectedItem, setSelectedItem] = useState(null);

    const data = [
        {
            main:"Web & App Development:",
            second:"We build high-performance, scalable websites and mobile applications tailored to your business needs.",
            details:"From landing pages to complex platforms, we ensure your digital presence is fast, secure, and user-focused across all devices."
        },
        {
            main:"UX/UI Design:",
            second:"We craft intuitive and visually compelling interfaces that enhance user experience and engagement.",
            details:"Every pixel is placed with purpose so your product not only looks great but also functions flawlessly."
        },
        {
            main:"AI Integration:",
            second:"Future-proof your business by integrating artificial intelligence into your digital ecosystem.",
            details:"From intelligent chatbots to predictive analytics, we help you leverage AI to improve decision-making, automate workflows, and personalize user experiences."
        },
        {
            main:"Digital Marketing:",
            second:"Drive measurable results with our data-driven digital marketing strategies.",
            details:"We offer SEO, social media marketing, PPC, and content marketing to increase visibility, reach the right audience, and grow your brand online."
        },
        {
            main:"Ongoing Support:",
            second:"We provide continuous monitoring, updates, and technical support after launch.",
            details:"Keep your digital platforms running smoothly, securely, and up to date with the latest industry standards."
        },
        {
            main:"Need a Custom Solution?:",
            second:"Have something unique in mind? We offer tailored digital solutions to match your needs.",
            details:"Contact us to explore a bespoke approach for your business challenges and opportunities."
        },
    ]

    const handleItemClick = (index) => {
        setSelectedItem(selectedItem === index ? null : index);
    };

    return(
        <div id="service" className="w-full flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-12 px-8 md:px-8">
            <div className="w-full md:w-1/2">
                <h3 className="text-3xl md:text-4xl font-bold mb-4">At @, we specialize in a range of digital solutions that drive business success:</h3>
                <h5 className="text-3xl mb-6">About <span className="text-secondary-color">Service</span></h5>


                <div className="space-y-3 md:space-y-4">
                    {data.map((item, index) => (
                        <div key={index} className="border-b border-gray-200 last:border-b-0 my-4 md:my-5">
                            <button
                                onClick={() => handleItemClick(index)}
                                className={`w-full text-left p-4 flex items-center justify-between transition-colors duration-200 bg-white ${
                                    selectedItem === index ? 'text-secondary-color' : 'text-gray-900 hover:bg-gray-50'
                                }`}
                            >
                                <span className="font-medium text-xl md:text-2xl">{item.main}</span>
                                <svg
                                    className={`w-5 h-5 transition-transform duration-200 ${
                                        selectedItem === index ? 'rotate-180' : ''
                                    }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {selectedItem === index && (
                                <div className="px-4 pb-4 pt-2 bg-gray-50">
                                    <p className="text-gray-700 leading-relaxed text-base md:text-lg mb-2">{item.second}</p>
                                    {item.details && (
                                        <p className="text-gray-700 leading-relaxed text-sm md:text-base">{item.details}</p>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-full md:w-1/2 flex items-center">
                <img
                    src="/images-main/pexels-mikhail-nilov-7988218.jpg"
                    alt="business people shaking hands"
                    className="w-full h-full object-cover rounded-lg"
                    loading="lazy"
                />
            </div>
        </div>
    )
}