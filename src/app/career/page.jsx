
import Link from "next/link";

export default function Career(){

    const jobOpenings = [
        {
            title: "What It Means to Work With Us",
            description: "We collaborate with innovators to revolutionize industries. Whether it’s transforming startup ideas or scaling enterprise-level software, we work as a united team to turn visions into reality.",
        },
        {
            title: "Endless Learning & Top Talent Environment",
            description: "At our company, learning never stops. Work alongside the brightest minds in the field while continuously developing your skills. Our commitment to open-source projects ensures you’re part of an innovative, forward-thinking community.",
        },
        {
            title: "A Culture Like No Other",
            description: "Work-life balance is more than a buzzword here it’s essential. We cultivate an environment where happiness and productivity go hand in hand, so you can thrive both professionally and personally.",
        },
        {
            title: "Redesigning the Impossible",
            description: "If you’re driven by challenges and thrive on constant learning, this is the place for you. Join us in shaping the future by tackling new frontiers every day.",
        },
        {
            title: "Why Work With Us?",
            description: "Flexible hours, remote opportunities, and a culture that encourages growth. Let’s build something incredible together.",
        },
    ]
    return (
        <div className="p-4  px-8 md:p-8 md:px-32">
            <div className="w-full">
                <div className="relative left-1/2 right-1/2 -mx-[50vw] w-fit  -mt-4 md:-mt-8">
                    <div className="px-8 md:px-32 p-4 md:p-6">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl text-secondary-color font-bold break-words">Brilliant Ideas,</h2>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold break-words">Built by Brilliant People</h2>
                        <Link href="/schedule-a-call">
                            <button className="bg-secondary-color text-white px-6 py-3 rounded-2xl mt-6">Open Job Positions</button>
                        </Link>
                    </div>
                </div>
                
            </div>
            <div className="p-4 px-8 mt-10 md:p-8 md:px-16">
                <h4 className="text-5xl font-bold mb-2">Current Job Openings</h4>
                <p className="text-lg mt-4 text-gray-600">Currently, we don't have any open job positions. Stay tuned for future opportunities!</p>
            </div>
            <div className="p-4 px-8 md:p-8 md:px-16">
                {jobOpenings.map((job, index) => (
                    <div
                        key={index}
                        className={`${index === 0 ? 'py-6 md:py-8' : 'py-4 md:py-6'} border-b border-gray-200 last:border-b-0`}
                    >
                        <h3
                            className={`${index === 0 ? 'text-secondary-color text-2xl md:text-3xl font-semibold' : 'text-xl md:text-2xl font-medium'}`}
                        >
                            {job.title}
                        </h3>
                        <p className={`${index === 0 ? 'mt-2 md:mt-3' : 'mt-1.5'}`}>{job.description}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}