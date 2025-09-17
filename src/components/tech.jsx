export default function Tech() {
    return (
        <div id="tech" className="p-4 px-8 md:p-8 md:px-32 space-y-12 md:space-y-16">
            <header className="text-center">
                <h1 className="text-4xl md:text-6xl font-bold">Our <span className="text-secondary-color">Tech Stack</span> & Services</h1>
            </header>

            {/* Web & App Development */}
            <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold">Web & App Development</h2>
                    <p className="text-lg text-gray-700 mt-3">We build high‑performance, scalable websites and mobile applications tailored to your business needs. From landing pages to complex platforms, we ensure your digital presence is fast, secure, and user‑focused across all devices.</p>

                    <div className="overflow-x-auto mt-5">
                        <table className="min-w-full text-left border-separate border-spacing-y-2">
                            <thead className="text-secondary-color">
                                <tr>
                                    <th className="pr-6">Layer</th>
                                    <th>Primary Tech</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-800">
                                <tr className="align-top">
                                    <td className="pr-6 font-medium">Front‑End</td>
                                    <td>React / Next.js • TypeScript • Tailwind CSS</td>
                                </tr>
                                <tr className="align-top">
                                    <td className="pr-6 font-medium">Mobile</td>
                                    <td>React Native • Flutter</td>
                                </tr>
                                <tr className="align-top">
                                    <td className="pr-6 font-medium">Back‑End</td>
                                    <td>Node.js (NestJS, Express) • Python (FastAPI, Django)</td>
                                </tr>
                                <tr className="align-top">
                                    <td className="pr-6 font-medium">Databases</td>
                                    <td>PostgreSQL • MongoDB • Redis</td>
                                </tr>
                                <tr className="align-top">
                                    <td className="pr-6 font-medium">DevOps / Hosting</td>
                                    <td>Docker • Kubernetes • AWS (ECS, Lambda) • Vercel</td>
                                </tr>
                                <tr className="align-top">
                                    <td className="pr-6 font-medium">Testing / QA</td>
                                    <td>Jest • Playwright • Cypress</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="flex justify-center">
                    <img src="/tech/development-weeb.jpg" alt="Web & App Development" className="rounded-lg w-full max-w-xl h-auto object-cover" loading="lazy" />
                </div>
            </section>

            {/* UX/UI Design */}
            <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div className="order-2 md:order-1 flex justify-center">
                    <img src="/tech/UXUI Design.jpg" alt="UX/UI Design" className="rounded-lg w-full max-w-xl h-auto object-cover" loading="lazy" />
                </div>
                <div className="order-1 md:order-2">
                    <h2 className="text-3xl md:text-4xl font-bold">UX/UI Design</h2>
                    <p className="text-lg text-gray-700 mt-3">Our design team crafts intuitive and visually compelling interfaces that enhance user experience and increase engagement. Every pixel is placed with purpose to ensure your product not only looks great but also functions flawlessly.</p>
                    <div className="overflow-x-auto mt-5">
                        <table className="min-w-full text-left border-separate border-spacing-y-2">
                            <thead className="text-secondary-color">
                                <tr>
                                    <th className="pr-6">Area</th>
                                    <th>Primary Tools</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-800">
                                <tr className="align-top">
                                    <td className="pr-6 font-medium">Wireframing & Prototyping</td>
                                    <td>Figma • Adobe XD</td>
                                </tr>
                                <tr className="align-top">
                                    <td className="pr-6 font-medium">Design Systems</td>
                                    <td>Storybook • Tailwind UI</td>
                                </tr>
                                <tr className="align-top">
                                    <td className="pr-6 font-medium">Collaboration</td>
                                    <td>Zeplin • FigJam</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* AI Integration */}
            <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold">AI Integration</h2>
                    <p className="text-lg text-gray-700 mt-3">Future‑proof your business by integrating artificial intelligence into your digital ecosystem. From intelligent chatbots to predictive analytics, we help you leverage AI to improve decision‑making, automate workflows, and personalize user experiences.</p>
                    <div className="overflow-x-auto mt-5">
                        <table className="min-w-full text-left border-separate border-spacing-y-2">
                            <thead className="text-secondary-color">
                                <tr>
                                    <th>Use Case</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-800">
                                <tr><td>Chatbots & Assistants</td></tr>
                                <tr><td>Predictive Analytics</td></tr>
                                <tr><td>Data Pipelines</td></tr>
                                <tr><td>Deployment · AWS SageMaker • Docker • Kubernetes</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="flex justify-center">
                    <img src="/tech/AI Integration.jpg" alt="AI Integration" className="rounded-lg w-full max-w-xl h-auto object-cover" loading="lazy" />
                </div>
            </section>

            {/* Digital Marketing */}
            <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div className="order-2 md:order-1 flex justify-center">
                    <img src="/tech/Digital Marketing.jpg" alt="Digital Marketing" className="rounded-lg w-full max-w-xl h-auto object-cover" loading="lazy" />
                </div>
                <div className="order-1 md:order-2">
                    <h2 className="text-3xl md:text-4xl font-bold">Digital Marketing</h2>
                    <p className="text-lg text-gray-700 mt-3">Drive measurable results with our data‑driven digital marketing strategies. We offer SEO, social media marketing, PPC, and content marketing to increase your visibility, reach the right audience, and grow your brand online.</p>
                    <div className="overflow-x-auto mt-5">
                        <table className="min-w-full text-left border-separate border-spacing-y-2">
                            <thead className="text-secondary-color">
                                <tr>
                                    <th className="pr-6">Channel</th>
                                    <th>Key Platforms / Tools</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-800">
                                <tr className="align-top"><td className="pr-6 font-medium">SEO & Analytics</td><td>Google Analytics 4 • Ahrefs • Semrush</td></tr>
                                <tr className="align-top"><td className="pr-6 font-medium">Paid Ads (PPC)</td><td>Google Ads • Meta Ads • LinkedIn Campaign Manager</td></tr>
                                <tr className="align-top"><td className="pr-6 font-medium">Content & Email</td><td>HubSpot • Mailchimp • WordPress</td></tr>
                                <tr className="align-top"><td className="pr-6 font-medium">Automation & CRO</td><td>Zapier • Hotjar • Optimizely</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Ongoing Support */}
            <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold">Ongoing Support</h2>
                    <p className="text-lg text-gray-700 mt-3">We don’t stop at launch. Our team provides continuous monitoring, updates, and technical support to keep your digital platforms running smoothly, securely, and up to date with the latest industry standards.</p>
                    <div className="overflow-x-auto mt-5">
                        <table className="min-w-full text-left border-separate border-spacing-y-2">
                            <thead className="text-secondary-color">
                                <tr>
                                    <th>Area</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-800">
                                <tr><td>Monitoring & Alerts</td></tr>
                                <tr><td>CI/CD</td></tr>
                                <tr><td>Issue Tracking</td></tr>
                                <tr><td>Security</td></tr>
                                <tr><td>Documentation</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="flex justify-center">
                    <img src="/tech/Ongoing Support.jpg" alt="Ongoing Support" className="rounded-lg w-full max-w-xl h-auto object-cover" loading="lazy" />
                </div>
            </section>
        </div>
    );
}

