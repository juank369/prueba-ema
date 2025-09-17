'use client';

import { useState } from 'react';

export default function ScheduleACall() { 
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitMessage('');

        // Simular envío para build estático
        setTimeout(() => {
            setSubmitMessage('¡Gracias por tu interés! El formulario de contacto estará disponible próximamente. Por favor contáctanos directamente en juanksoto369@gmail.com');
            e.target.reset();
            setIsSubmitting(false);
        }, 1500);
    };

    return (
        <div className="p-4 px-8 md:p-8 md:px-32">
            <div className="flex flex-col md:flex-row items-center md:items-center justify-between gap-8 md:gap-12 px-8 md:px-16">
                <div className="md:w-1/2 font-bold">
                    <h2 className="text-5xl md:text-7xl text-secondary-color font-bold">Let's bring ideas to reality</h2>
                    <h2 className="text-3xl md:text-5xl mt-2">Talk to us!</h2>
                </div>
                <img
                    className="md:w-1/3 w-full h-auto max-w-md rounded-lg object-cover"
                    src="/schedule/pexels-tima-miroshnichenko-6913317.jpg"
                    alt="schedule a call"
                    loading="lazy"
                />
            </div>
            <div>
                <h3 className="text-4xl md:text-4xl font-bold">Let's <span className="text-secondary-color">begin</span></h3>
                <div className="flex flex-col md:flex-row items-stretch md:items-start gap-8 md:gap-12">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4 md:gap-5 max-w-2xl w-full md:w-1/2">
                        <div className="flex flex-col">
                            <label htmlFor="fullName" className="mb-1 font-medium text-secondary-color">Full name *</label>
                            <input id="fullName" name="fullName" type="text" placeholder="John Doe" required className="border border-secondary-color text-black placeholder-gray-400 rounded-lg px-4 py-2 text-lg md:text-xl focus:outline-none focus:ring-2 focus:ring-secondary-color" />
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="email" className="mb-1 font-medium text-secondary-color">Email *</label>
                            <input id="email" name="email" type="email" placeholder="your@email.com" required className="border border-secondary-color text-black placeholder-gray-400 rounded-lg px-4 py-2 text-lg md:text-xl focus:outline-none focus:ring-2 focus:ring-secondary-color" />
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="subject" className="mb-1 font-medium text-secondary-color">Subject *</label>
                            <input id="subject" name="subject" type="text" placeholder="Web application development" required className="border border-secondary-color text-black placeholder-gray-400 rounded-lg px-4 py-2 text-lg md:text-xl focus:outline-none focus:ring-2 focus:ring-secondary-color" />
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="budget" className="mb-1 font-medium text-secondary-color">Budget *</label>
                            <select id="budget" name="budget" required className="border border-secondary-color text-black rounded-lg px-4 py-2 text-lg md:text-xl bg-white focus:outline-none focus:ring-2 focus:ring-secondary-color">
                                <option value="">Select a budget</option>
                                <option value="lt10k">{"< 10K"}</option>
                                <option value="10-25k">10K - 25K</option>
                                <option value="25-50k">25K - 50K</option>
                                <option value="50-75k">50K - 75K</option>
                                <option value="75-100k">75K - 100K</option>
                                <option value="gt100k">{"> 100K"}</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="referral" className="mb-1 font-medium text-secondary-color">How did you hear about us? *</label>
                            <select id="referral" name="referral" required className="border border-secondary-color text-black rounded-lg px-4 py-2 text-lg md:text-xl bg-white focus:outline-none focus:ring-2 focus:ring-secondary-color">
                                <option value="">Select an option</option>
                                <option className="text-black" value="google">Google</option>
                                <option className="text-black" value="social">Social Media</option>
                                <option className="text-black" value="referral">Referral</option>
                                <option className="text-black" value="ads">Advertisement</option>
                                <option className="text-black" value="other">Other</option>
                            </select>
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="service" className="mb-1 font-medium text-secondary-color">Service *</label>
                            <select id="service" name="service" required className="border border-secondary-color text-black rounded-lg px-4 py-2 text-lg md:text-xl bg-white focus:outline-none focus:ring-2 focus:ring-secondary-color">
                                <option value="">Select a service</option>
                                <option className="text-black" value="ux-ui">UX/UI design</option>
                                <option className="text-black" value="software-dev">Software development</option>
                                <option className="text-black" value="mobile-app">Mobile App Development</option>
                                <option className="text-black" value="ai-iot">AI development and integration / IoT</option>
                            </select>
                        </div>

                        <div className="flex items-start gap-2">
                            <input id="nda" name="nda" type="checkbox" className="mt-1 h-4 w-4 rounded border-secondary-color text-secondary-color focus:ring-secondary-color" />
                            <label htmlFor="nda" className="text-sm md:text-base text-secondary-color">My project requires an NDA (Non-Disclosure Agreement)</label>
                        </div>

                        <div className="flex flex-col">
                            <label htmlFor="details" className="mb-1 font-medium text-secondary-color">Tell us about the project *</label>
                            <textarea id="details" name="details" rows="5" placeholder="Share objectives, scope, timeline and any useful information" required className="border border-secondary-color text-black placeholder-gray-400 rounded-lg px-4 py-2 text-lg md:text-xl focus:outline-none focus:ring-2 focus:ring-secondary-color"></textarea>
                        </div>

                        <div>
                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="bg-secondary-color text-white px-6 py-3 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'SENDING...' : 'SEND'}
                            </button>
                        </div>
                        
                        {submitMessage && (
                            <div className={`p-3 rounded-lg text-center ${
                                submitMessage.includes('successfully') 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-red-100 text-red-800'
                            }`}>
                                {submitMessage}
                            </div>
                        )}
                    </form>
                    <div className="w-full md:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-0 mt-8 md:mt-12 mb-6 md:mb-10">
                    
                       <div className="p-8 md:border-r md:border-b border-gray-300/50 text-lg md:text-xl ">
                         <h5 className="font-bold text-xl md:text-2xl">New Business</h5>
                        <button className="text-gray-500">hello@company.com</button>
                       </div>
                        <div className="p-8 md:border-l md:border-b border-gray-300/50 text-lg md:text-xl">
                         <h5 className="font-bold text-xl md:text-2xl">Main Studio</h5>
                        <button className="text-gray-500">studio@company.com</button>
                       </div>
                        <div className="p-8 md:border-t md:border-r border-gray-300/50 text-lg md:text-xl">
                         <h5 className="font-bold text-xl md:text-2xl">Our Office</h5>
                        <button className="text-gray-500">Akershusstranda 20, 0150 Oslo, Norway</button>
                       </div>
                        <div className="p-8 md:border-t md:border-l border-gray-300/50 text-lg md:text-xl">
                         <h5 className="font-bold text-xl md:text-2xl">Our Socials</h5>
                        <button className="text-gray-500">here icons</button>
                       </div>
                        
                    </div>
                </div>
                
                    
                
                
            </div>
            
        </div>
    )
}