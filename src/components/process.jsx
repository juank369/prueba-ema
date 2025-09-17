export default function Process() {
    return (
        <div className="p-4 px-8 md:p-8 md:px-32 space-y-12 md:space-y-16">
            <header className="text-center">
                <h1 className="text-4xl md:text-6xl font-bold">Our <span className="text-secondary-color">Process</span></h1>
                <p className="text-lg text-gray-700 mt-4 max-w-3xl mx-auto">
                    We follow a streamlined, collaborative, and quality-driven process to bring every project to life:
                </p>
            </header>

            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                {/* Left side - Process list */}
                <div className="space-y-8">
                    {/* Discovery */}
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-secondary-color/10 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-secondary-color" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Discovery</h2>
                            <p className="text-lg text-gray-700 mt-3">
                                We begin by understanding your goals, users, and business needs through research, 
                                strategy workshops, and technical scoping.
                            </p>
                        </div>
                    </div>

                    {/* Graphic Design */}
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-secondary-color/10 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-secondary-color" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Graphic Design</h2>
                            <p className="text-lg text-gray-700 mt-3">
                                Our creative team translates ideas into engaging visuals and layout systems that reflect 
                                your brand and vision.
                            </p>
                        </div>
                    </div>

                    {/* Communication */}
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-secondary-color/10 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-secondary-color" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Communication</h2>
                            <p className="text-lg text-gray-700 mt-3">
                                Transparent and consistent communication with you ensures alignment at every stage, 
                                from planning to launch.
                            </p>
                        </div>
                    </div>

                    {/* Development */}
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-secondary-color/10 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-secondary-color" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Development</h2>
                            <p className="text-lg text-gray-700 mt-3">
                                We build scalable, secure, and responsive solutions using modern frameworks and best 
                                practices across web, app, and backend layers.
                            </p>
                        </div>
                    </div>

                    {/* QA / UAT */}
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-secondary-color/10 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-secondary-color" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">QA / UAT</h2>
                            <p className="text-lg text-gray-700 mt-3">
                                Rigorous testing, user acceptance testing, and refinement ensure everything works 
                                seamlessly before launch.
                            </p>
                        </div>
                    </div>

                    {/* Ongoing Support */}
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-secondary-color/10 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-secondary-color" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Ongoing Support</h2>
                            <p className="text-lg text-gray-700 mt-3">
                                After launch, we offer continuous support, maintenance, and feature enhancements 
                                to help you grow and scale with confidence.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right side - Image */}
                <div className="flex justify-center md:justify-end">
                    <img 
                        src="/process/pexels-mizunokozuki-12902873.jpg" 
                        alt="Our Process" 
                        className="rounded-lg w-full max-w-lg h-auto object-cover shadow-lg" 
                        loading="lazy" 
                    />
                </div>
            </div>
        </div>
    );
}