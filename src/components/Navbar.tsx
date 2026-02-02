import React from "react";

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-900">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center font-bold text-zinc-950 tracking-tighter">
                        EE
                    </div>
                    <span className="text-xl font-semibold tracking-[0.2em] text-white">
                        ESTATE <span className="text-gold">ELITE</span>
                    </span>
                </div>

                <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest text-zinc-400">
                    <a href="#" className="hover:text-gold transition-colors">Properties</a>
                    <a href="#" className="hover:text-gold transition-colors">About</a>
                    <a href="#" className="hover:text-gold transition-colors">Projects</a>
                    <a href="#" className="hover:text-gold transition-colors">Contact</a>
                </div>

                <button className="px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-zinc-950 transition-all text-xs uppercase tracking-widest font-semibold">
                    Book Visit
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
