'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar(){
    const pathname = usePathname();
    return (
        <div>
            <nav className="fixed top-0 left-0 right-0 z-50 glass-effect">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between h-14">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                                </svg>
                            </div>
                            <div>
                                <h1 className="text-white font-semibold text-sm">ProjectHub</h1>
                            </div>
                        </div>

                        <div className="hidden md:flex items-center bg-white/5 rounded-3xl p-1 backdrop-blur-sm border border-white/10 relative">
                            <div className={`absolute top-1 bottom-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl transition-all duration-300 ease-in-out ${
                                pathname === '/' ? 'left-1 w-[48px]' :
                                pathname === '/projects' ? 'left-[53px] w-[64px]' :
                                'opacity-0'
                            }`}></div>
                            <Link href="/" className={`relative z-10 px-4 py-2 text-xs font-medium transition-colors duration-300 ${
                                pathname === '/' ? 'text-white' : 'text-gray-400 hover:text-white'
                            }`}>Home</Link>
                            <Link href="/projects" className={`relative z-10 px-4 py-2 text-xs font-medium transition-colors duration-300 ${
                                pathname === '/projects' ? 'text-white' : 'text-gray-400 hover:text-white'
                            }`}>Projects</Link>
                            <a href="#" className="relative z-10 px-4 py-2 text-xs font-medium text-gray-400 hover:text-white transition-colors duration-300">Clients</a>
                            <a href="#" className="relative z-10 px-4 py-2 text-xs font-medium text-gray-400 hover:text-white transition-colors duration-300">Analytics</a>
                        </div>

                        <div className="flex items-center space-x-2">
                            <button className="relative p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-5 5v-5z"></path>
                                </svg>
                                <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
                                    <span className="text-white text-xs font-bold">3</span>
                                </div>
                            </button>
                            <div className="flex items-center space-x-2 bg-white/5 rounded-lg p-1.5 border border-white/10">
                                <div className="w-7 h-7 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-xs">JD</span>
                                </div>
                                <div className="hidden sm:block">
                                    <p className="text-white font-medium text-xs">Jane Doe</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    );
}
