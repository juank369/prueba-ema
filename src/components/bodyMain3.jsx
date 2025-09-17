
export default function BodyMain3(){
    return(
        <div className="flex flex-col md:flex-row gap-8 items-center p-8 px-8 md:px-32">
            <div className="flex-1">
                <img 
                    src="/images-main/retail-shop-owner-mask-social-distancing-shopping.jpg" 
                    alt="Business people shaking hands" 
                    className="w-full rounded-lg shadow-lg"
                />
            </div>
            <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
                    <span className="text-secondary-color">We</span> make it happen
                </h3>
                <p className="text-lg leading-relaxed mb-6 text-gray-600">
                    At @, we specialize in app development, software solutions, UX/UI design, and AI integration. More than a service provider, we're your strategic partner in building innovative digital solutions that drive success. With passion, expertise, and a commitment to excellence, we transform ideas into results that exceed expectations. Let's shape the future together.
                </p>
                <button className="group flex items-center gap-2 py-3 px-6 cursor-pointer text-base font-medium transition-all duration-300 ease-in-out text-gray-600 hover:text-secondary-color hover:border-secondary-color rounded-lg w-fit">
                    Explore Service
                    <span className="arrow opacity-0 -translate-x-2 transition-all duration-300 ease-in-out text-sm group-hover:opacity-100 group-hover:translate-x-0">→</span>
                </button>
            </div>
        </div>
    )
}