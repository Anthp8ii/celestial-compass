import React from 'react';
import { ArrowTopRightOnSquareIcon } from './icons/ArrowTopRightOnSquareIcon';
import { Squares2X2Icon } from './icons/Squares2X2Icon';
import { CelestialCompassIcon } from './icons/CelestialCompassIcon';

// --- JINCX IO Branding Data ---
const JINCX_IO_INFO = {
    name: "JINCX IO",
    logoUrl: "https://storage.googleapis.com/globla-images/JINCX%20IO%20LOGO-Photoroom%20-%20BG%20Removed.png",
    featureImageUrl: "https://storage.googleapis.com/globla-images/Original%20Image.jpg",
    tagline: "Innovative Digital Experiences",
    bio: "JINCX IO is a creative studio dedicated to building innovative and engaging digital experiences. We explore the intersection of technology, art, and human-computer interaction to create apps that delight, inform, and inspire.",
    ecosystemUrl: "https://devfolio-os-anthony-pate-ii-878607348776.us-west1.run.app/#/ecosystem"
};

export const AboutDeveloper: React.FC = () => {
    return (
        <div className="animate-fade-in p-6 sm:p-8 bg-white border border-slate-200 rounded-xl shadow-lg shadow-blue-500/10">
            <header className="text-center mb-10">
                <img 
                    src={JINCX_IO_INFO.logoUrl} 
                    alt="JINCX IO Logo" 
                    className="h-20 mx-auto mb-4 object-contain" 
                />
                <h2 className="text-xl font-bold text-slate-800 tracking-wide">{JINCX_IO_INFO.tagline}</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full"></div>
            </header>

            <section className="max-w-4xl mx-auto mb-12 relative rounded-2xl overflow-hidden shadow-2xl group">
                 <img 
                    src={JINCX_IO_INFO.featureImageUrl} 
                    alt="JINCX IO Feature Image" 
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px] flex items-center justify-center p-8">
                    <p className="text-center text-white text-lg leading-relaxed max-w-2xl font-light">
                        {JINCX_IO_INFO.bio}
                    </p>
                </div>
            </section>

            <section>
                <div className="flex items-center justify-center gap-3 mb-8">
                    <Squares2X2Icon className="w-7 h-7 text-slate-700" />
                    <h3 className="text-2xl font-bold text-slate-700">
                        The Ecosystem
                    </h3>
                </div>

                {/* Ecosystem Portal Card */}
                <div className="relative overflow-hidden rounded-2xl bg-slate-900 text-white shadow-2xl transition-all hover:shadow-indigo-500/20">
                    {/* Decorative Background Elements */}
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/30 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl"></div>
                    
                    <div className="relative z-10 p-8 sm:p-12 text-center">
                        <h4 className="text-3xl sm:text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300">
                            Devfolio OS
                        </h4>
                        <p className="text-slate-300 mb-8 max-w-2xl mx-auto text-lg">
                            Access the complete interconnected universe of JINCX IO applications. A unified operating system for productivity, creativity, and cosmic exploration.
                        </p>
                        
                        <a 
                            href={JINCX_IO_INFO.ecosystemUrl}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:bg-indigo-50 hover:text-indigo-700 hover:shadow-lg hover:shadow-indigo-500/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500"
                        >
                            Enter the Ecosystem
                            <ArrowTopRightOnSquareIcon className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                {/* Current App Context */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="p-6 border border-indigo-100 rounded-xl bg-gradient-to-br from-indigo-50 to-white shadow-sm flex flex-col">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                                <CelestialCompassIcon className="w-6 h-6" />
                            </div>
                            <h4 className="text-lg font-bold text-slate-800">Celestial Compass</h4>
                        </div>
                        <p className="text-slate-600 text-sm mb-4 flex-grow">
                            Your personal AI-powered guide to the stars, astrology, and tarot. Explore your cosmic identity.
                        </p>
                        <div className="flex items-center justify-between mt-2">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
                                Active Module
                            </span>
                        </div>
                     </div>

                     <div className="p-6 border border-slate-200 rounded-xl bg-slate-50 flex flex-col justify-center items-center text-center opacity-80 hover:opacity-100 transition-opacity">
                        <div className="mb-3 p-3 bg-white rounded-full shadow-sm">
                            <Squares2X2Icon className="w-8 h-8 text-slate-400" />
                        </div>
                        <h4 className="text-lg font-bold text-slate-700 mb-2">More Modules</h4>
                        <p className="text-slate-500 text-sm mb-4">
                            Discover MindGarden, ChronoTask, RecipeGenius, and more within the main ecosystem.
                        </p>
                        <a 
                            href={JINCX_IO_INFO.ecosystemUrl}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold hover:underline"
                        >
                            View All Apps &rarr;
                        </a>
                     </div>
                </div>
            </section>
        </div>
    );
};