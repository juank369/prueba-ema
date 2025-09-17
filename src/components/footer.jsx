import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white flex flex-col md:flex-row justify-around items-center py-6 px-4 md:px-8 gap-4 md:gap-8">
          <div className="space-y-2 md:space-y-3 text-center md:text-left">
          <Link href="/" aria-label="Ir al inicio">
            <button>
              <img
                        src="/logos/logo-main-2.png"
                        alt="Logo de la empresa"
                        className="h-14 w-auto mt-2"
                    />
            </button>
          </Link>
                <p className="text-sm md:text-base">Copyright © 2025 @</p>
            </div>
            <div className="space-y-2 md:space-y-3">
                <h5 className="text-xl font-bold">Service</h5>
                <div className="flex flex-col text-gray-400 md:flex-row md:justify-between md:items-start gap-4 md:gap-32">
                    <ol className="space-y-2">
                        <li><Link href="/" aria-label="go to home" className="hover:text-white transition-colors duration-200">Home</Link></li>
                        <li><button className="hover:text-white transition-colors duration-200">Process</button></li>
                        <li><button className="hover:text-white transition-colors duration-200">Privacy policy</button></li>
                    </ol>
                    <ol className="space-y-2">
                        <li><button className="hover:text-white transition-colors duration-200">Service</button></li>
                        <li><button className="hover:text-white transition-colors duration-200">Careers</button></li>
                        <li><button className="hover:text-white transition-colors duration-200">Contact</button></li>
                    </ol>
                </div>
            </div>
            <div className="space-y-2 md:space-y-3">
                <h5 className="text-lg">Social</h5>
            </div>
        </footer>
    )
}